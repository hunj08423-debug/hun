// 한국어 BGE 재정렬 모델(XLM-R large)의 층을 셈하는 SIMD 계산기.
// 가중치는 메모리를 아끼려고 FP16으로 두지만 계산은 모두 32비트 실수로 한다. 점수는 원본(FP32)과 소수 둘째 자리까지 같다.
#include "common.h"
#define D 1024
#define H 16
#define F 4096
#define MAXT 512
// FP32 → FP16 (가까운 짝수로 반올림)
void pack(const float*w,int n,u16*out){
  v128_t half=SPL(.5f),bias=wasm_i32x4_splat((int)(((15u-127u)<<23)+0xfff)),one=wasm_i32x4_splat(1);
  for(int i=0;i<n;i+=8){
    v128_t r[2];
    for(int j=0;j<2;j++){
      v128_t x=L(w+i+j*4),a=wasm_v128_and(x,wasm_i32x4_splat(0x7fffffff)),s=wasm_u32x4_shr(wasm_v128_andnot(x,wasm_i32x4_splat(0x7fffffff)),16);
      v128_t tiny=wasm_i32x4_sub(wasm_f32x4_add(a,half),half);
      v128_t norm=wasm_u32x4_shr(wasm_i32x4_add(wasm_i32x4_add(a,bias),wasm_v128_and(wasm_u32x4_shr(a,13),one)),13);
      r[j]=wasm_v128_or(s,wasm_v128_bitselect(tiny,norm,wasm_i32x4_lt(a,wasm_i32x4_splat(113<<23))));
    }
    S(out+i,wasm_u16x8_narrow_i32x4(r[0],r[1]));
  }
}
static inline v128_t unpack(v128_t h){
  v128_t m=wasm_i32x4_shl(wasm_v128_and(h,wasm_i32x4_splat(0x7fff)),13);
  return wasm_v128_or(wasm_f32x4_mul(m,SPL(5.192296858534828e33f)),wasm_v128_and(wasm_i32x4_shl(h,16),wasm_i32x4_splat(0x80000000)));
}
// out[T][N] = x·wᵀ + b. 출력 4줄의 가중치를 1024칸씩 풀어 캐시에 두고 토큰 3개씩 곱한다.
static void linear(const float*x,int T,int K,const u16*w,const float*b,int N,float*out){
  static float V[4*D] ALIGN;
  for(int n=0;n<N;n+=4)for(int g=0;g<K;g+=D){
    for(int r=0;r<4;r++){const u16*p=w+(u32)(n+r)*K+g;float*v=V+r*D;
      for(int k=0;k<D;k+=8){v128_t h=L(p+k);S(v+k,unpack(wasm_u32x4_extend_low_u16x8(h)));S(v+k+4,unpack(wasm_u32x4_extend_high_u16x8(h)));}}
    const float*w0=V,*w1=w0+D,*w2=w1+D,*w3=w2+D;v128_t vb=L(b+n);
    for(int t=0;t<T;t+=3){
      const float*x0=x+(u32)t*K+g,*x1=t+1<T?x0+K:x0,*x2=t+2<T?x0+2*K:x0;
      v128_t z=SPL(0),a0=z,a1=z,a2=z,a3=z,b0=z,b1=z,b2=z,b3=z,c0=z,c1=z,c2=z,c3=z;
      for(int k=0;k<D;k+=4){
        v128_t p=L(x0+k),q=L(x1+k),y=L(x2+k),v=L(w0+k);
        a0=MADD(v,p,a0);b0=MADD(v,q,b0);c0=MADD(v,y,c0);v=L(w1+k);a1=MADD(v,p,a1);b1=MADD(v,q,b1);c1=MADD(v,y,c1);v=L(w2+k);
        a2=MADD(v,p,a2);b2=MADD(v,q,b2);c2=MADD(v,y,c2);v=L(w3+k);a3=MADD(v,p,a3);b3=MADD(v,q,b3);c3=MADD(v,y,c3);
      }
      #define OUT(i,q0,q1,q2,q3) if(t+i<T){float*o=out+(u32)(t+i)*N+n;S(o,wasm_f32x4_add(hsum4(q0,q1,q2,q3),g?L(o):vb));}
      OUT(0,a0,a1,a2,a3) OUT(1,b0,b1,b2,b3) OUT(2,c0,c1,c2,c3)
    }
  }
}
static void norm(float*x,int T,const float*g,const float*b){
  for(int t=0;t<T;t++,x+=D){
    v128_t s=SPL(0),q=SPL(0);for(int k=0;k<D;k+=4)s=wasm_f32x4_add(s,L(x+k));
    v128_t m=SPL(hsum(s)/D);for(int k=0;k<D;k+=4){v128_t d=wasm_f32x4_sub(L(x+k),m);q=MADD(d,d,q);}
    v128_t v=SPL(1.f/__builtin_sqrtf(hsum(q)/D+1e-5f));
    for(int k=0;k<D;k+=4)S(x+k,MADD(wasm_f32x4_mul(wasm_f32x4_sub(L(x+k),m),v),L(g+k),L(b+k)));
  }
}
static float Q[MAXT*D] ALIGN,Kk[MAXT*D] ALIGN,V[MAXT*D] ALIGN,O[MAXT*D] ALIGN,G[MAXT*F] ALIGN,P[(MAXT+4)*3] ALIGN,KT[(MAXT+4)*64] ALIGN,VH[MAXT*64] ALIGN;
static void attention(int T){
  int T4=(T+3)&~3;
  for(int h=0;h<H;h++){
    // K를 [64][T]로 뒤집어 한 번에 4개 토큰씩 곱한다.
    for(int j=0;j<T;j++){const float*k=Kk+(u32)j*D+h*64;for(int i=0;i<64;i++)KT[i*T4+j]=k[i];}
    for(int j=T;j<T4;j++)for(int i=0;i<64;i++)KT[i*T4+j]=0;
    for(int j=0;j<T;j++)for(int i=0;i<64;i+=4)S(VH+j*64+i,L(V+(u32)j*D+h*64+i));
    for(int t=0;t<T;t+=3){
      int m=T-t<3?T-t:3;const float*q[3];for(int i=0;i<3;i++)q[i]=Q+(u32)(t+(i<m?i:0))*D+h*64;
      for(int j=0;j<T4;j+=16){ // 3×16 묶음
        int w=T4-j<16?T4-j:16;
        v128_t z=SPL(0),a0=z,a1=z,a2=z,a3=z,b0=z,b1=z,b2=z,b3=z,c0=z,c1=z,c2=z,c3=z;const float*k=KT+j;
        if(w==16)for(int i=0;i<64;i++,k+=T4){
          v128_t x=wasm_v128_load32_splat(q[0]+i),y=wasm_v128_load32_splat(q[1]+i),u=wasm_v128_load32_splat(q[2]+i),v=L(k);
          a0=MADD(x,v,a0);b0=MADD(y,v,b0);c0=MADD(u,v,c0);v=L(k+4);a1=MADD(x,v,a1);b1=MADD(y,v,b1);c1=MADD(u,v,c1);
          v=L(k+8);a2=MADD(x,v,a2);b2=MADD(y,v,b2);c2=MADD(u,v,c2);v=L(k+12);a3=MADD(x,v,a3);b3=MADD(y,v,b3);c3=MADD(u,v,c3);
        }
        else for(int i=0;i<64;i++,k+=T4){
          v128_t x=wasm_v128_load32_splat(q[0]+i),y=wasm_v128_load32_splat(q[1]+i),u=wasm_v128_load32_splat(q[2]+i),v=L(k);
          a0=MADD(x,v,a0);b0=MADD(y,v,b0);c0=MADD(u,v,c0);
          if(w>4){v=L(k+4);a1=MADD(x,v,a1);b1=MADD(y,v,b1);c1=MADD(u,v,c1);}
          if(w>8){v=L(k+8);a2=MADD(x,v,a2);b2=MADD(y,v,b2);c2=MADD(u,v,c2);}
        }
        float*p=P+j,*r=p+MAXT+4,*s=r+MAXT+4;
        S(p,a0);S(r,b0);S(s,c0);if(w>4){S(p+4,a1);S(r+4,b1);S(s+4,c1);}if(w>8){S(p+8,a2);S(r+8,b2);S(s+8,c2);}if(w>12){S(p+12,a3);S(r+12,b3);S(s+12,c3);}
      }
      for(int i=0;i<m;i++){
        float*p=P+i*(MAXT+4);for(int j=T;j<T4;j++)p[j]=-1e30f;
        v128_t mx=SPL(-1e30f),e=SPL(.125f);for(int j=0;j<T4;j+=4){v128_t v=wasm_f32x4_mul(L(p+j),e);S(p+j,v);mx=wasm_f32x4_pmax(mx,v);}
        float f[4];S(f,mx);float top=f[0];for(int j=1;j<4;j++)if(f[j]>top)top=f[j];
        v128_t c=SPL(top),sum=SPL(0);for(int j=0;j<T4;j+=4)S(p+j,vexp(wasm_f32x4_sub(L(p+j),c)));
        for(int j=T;j<T4;j++)p[j]=0;for(int j=0;j<T4;j+=4)sum=wasm_f32x4_add(sum,L(p+j));
        v128_t inv=SPL(1.f/hsum(sum));for(int j=0;j<T4;j+=4)S(p+j,wasm_f32x4_mul(L(p+j),inv));
        float*o=O+(u32)(t+i)*D+h*64;
        for(int k=0;k<64;k+=32){ // 32칸씩 8개 누산기
          v128_t a[8];for(int n=0;n<8;n++)a[n]=SPL(0);const float*v=VH+k;
          for(int j=0;j<T;j++,v+=64){v128_t g=SPL(p[j]);
            a[0]=MADD(g,L(v),a[0]);a[1]=MADD(g,L(v+4),a[1]);a[2]=MADD(g,L(v+8),a[2]);a[3]=MADD(g,L(v+12),a[3]);
            a[4]=MADD(g,L(v+16),a[4]);a[5]=MADD(g,L(v+20),a[5]);a[6]=MADD(g,L(v+24),a[6]);a[7]=MADD(g,L(v+28),a[7]);}
          for(int n=0;n<8;n++)S(o+k+n*4,a[n]);
        }
      }
    }
  }
}
// 층 하나의 배치: 행렬 여섯 개(FP16), 편향 여섯 개, 정규화 값 네 개(FP32)
void layer(const u8*at,float*x,int T){
  const u16*q=(const u16*)at,*k=q+D*D,*v=k+D*D,*o=v+D*D,*a=o+D*D,*b=a+F*D;
  const float*qb=(const float*)(b+D*F),*kb=qb+D,*vb=kb+D,*ob=vb+D,*ab=ob+D,*bb=ab+F,*g1=bb+D,*b1=g1+D,*g2=b1+D,*b2=g2+D;
  linear(x,T,D,q,qb,D,Q);linear(x,T,D,k,kb,D,Kk);linear(x,T,D,v,vb,D,V);
  attention(T);
  linear(O,T,D,o,ob,D,Q);
  for(int i=0;i<T*D;i+=4)S(x+i,wasm_f32x4_add(L(x+i),L(Q+i)));
  norm(x,T,g1,b1);
  linear(x,T,D,a,ab,F,G);
  for(int i=0;i<T*F;i+=4)S(G+i,vgelu(L(G+i)));
  linear(G,T,F,b,bb,D,Q);
  for(int i=0;i<T*D;i+=4)S(x+i,wasm_f32x4_add(L(x+i),L(Q+i)));
  norm(x,T,g2,b2);
}
void embed(float*x,int T,const float*g,const float*b){norm(x,T,g,b);}
// 첫 토큰으로 점수 하나를 낸다. w[D][D] b[D] u[D] c
float head(const float*x,const float*w,const float*b,const float*u,float c){
  static float h[D] ALIGN;
  for(int n=0;n<D;n++){v128_t s=SPL(0),s2=SPL(0);const float*p=w+(u32)n*D;for(int k=0;k<D;k+=8){s=MADD(L(x+k),L(p+k),s);s2=MADD(L(x+k+4),L(p+k+4),s2);}h[n]=hsum(wasm_f32x4_add(s,s2))+b[n];}
  float o=c;for(int n=0;n<D;n+=4){float t[4];v128_t e=vexp(wasm_f32x4_mul(L(h+n),SPL(2.f)));S(t,wasm_f32x4_mul(wasm_f32x4_div(wasm_f32x4_sub(e,SPL(1.f)),wasm_f32x4_add(e,SPL(1.f))),L(u+n)));o+=t[0]+t[1]+t[2]+t[3];}
  return o;
}
