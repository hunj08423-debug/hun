// KURE-v2(ModernBERT) 질문 인코더와 자료 대목 비교(MaxSim)를 셈하는 SIMD 계산기.
// 가중치는 받은 그대로 BF16이고, 계산은 모두 32비트 실수로 한다. 순위는 ONNX Runtime 판과 같다.
#include "common.h"
#define T 64
#define D 768
#define F 1152
#define H 12
// out[T][N] = y[T][K] · w[N][K]ᵀ. N은 3의 배수, K는 8의 배수.
static void dots(const float*y,int K,const float*w,float*out,int stride){
  for(int r=0;r<T;r+=4){
    const float*y0=y+r*K,*y1=y0+K,*y2=y1+K,*y3=y2+K,*w0=w,*w1=w+K,*w2=w1+K;
    v128_t z=SPL(0),a0=z,a1=z,a2=z,b0=z,b1=z,b2=z,c0=z,c1=z,c2=z,d0=z,d1=z,d2=z;
    for(int k=0;k<K;k+=4){
      v128_t u0=L(w0+k),u1=L(w1+k),u2=L(w2+k),v=L(y0+k);
      a0=MADD(v,u0,a0);a1=MADD(v,u1,a1);a2=MADD(v,u2,a2);
      v=L(y1+k);b0=MADD(v,u0,b0);b1=MADD(v,u1,b1);b2=MADD(v,u2,b2);
      v=L(y2+k);c0=MADD(v,u0,c0);c1=MADD(v,u1,c1);c2=MADD(v,u2,c2);
      v=L(y3+k);d0=MADD(v,u0,d0);d1=MADD(v,u1,d1);d2=MADD(v,u2,d2);
    }
    float*o=out+r*stride;
    o[0]=hsum(a0);o[1]=hsum(a1);o[2]=hsum(a2);o+=stride;
    o[0]=hsum(b0);o[1]=hsum(b1);o[2]=hsum(b2);o+=stride;
    o[0]=hsum(c0);o[1]=hsum(c1);o[2]=hsum(c2);o+=stride;
    o[0]=hsum(d0);o[1]=hsum(d1);o[2]=hsum(d2);
  }
}
static float unpack[3*F] ALIGN;
static void mm16(const float*y,int K,const u16*w,int N,float*out){
  for(int n=0;n<N;n+=3){
    const u16*s=w+(u32)n*K;
    for(int k=0;k<3*K;k+=8){
      v128_t v=L(s+k);
      S(unpack+k,wasm_i32x4_shl(wasm_u32x4_extend_low_u16x8(v),16));
      S(unpack+k+4,wasm_i32x4_shl(wasm_u32x4_extend_high_u16x8(v),16));
    }
    dots(y,K,unpack,out+n,N);
  }
}
static void mm32(const float*y,int K,const float*w,int N,float*out){
  static float pad[3*1536] ALIGN;
  static float tmp[T*3];
  for(int n=0;n<N;n+=3){
    if(n+3<=N){dots(y,K,w+(u32)n*K,out+n,N);continue;}
    for(int k=0;k<3*K;k++)pad[k]=k<(N-n)*K?w[(u32)n*K+k]:0;
    dots(y,K,pad,tmp,3);
    for(int t=0;t<T;t++)for(int j=0;j<N-n;j++)out[t*N+n+j]=tmp[t*3+j];
  }
}
static void norm(const float*x,const float*w,float*out){
  for(int t=0;t<T;t++,x+=D,out+=D){
    v128_t s=SPL(0),q=SPL(0);
    for(int k=0;k<D;k+=4)s=wasm_f32x4_add(s,L(x+k));
    float mean=hsum(s)/D;v128_t m=SPL(mean);
    for(int k=0;k<D;k+=4){v128_t d=wasm_f32x4_sub(L(x+k),m);q=MADD(d,d,q);}
    v128_t g=SPL(1.f/__builtin_sqrtf(hsum(q)/D+1e-5f));
    for(int k=0;k<D;k+=4)S(out+k,wasm_f32x4_mul(wasm_f32x4_mul(wasm_f32x4_sub(L(x+k),m),g),L(w+k)));
  }
}
static float A[T*D] ALIGN,Q3[T*3*D] ALIGN,O[T*D] ALIGN,
 G[T*2*F] ALIGN,M[T*F] ALIGN,W1[D] ALIGN;
static float qh[T*64] ALIGN,kh[T*64] ALIGN,sc[T] ALIGN;
static const float*bf(const u16*w){for(int k=0;k<D;k++)((u32*)W1)[k]=(u32)w[k]<<16;return W1;}
static void rotate(const float*src,const float*cs,const float*sn,float*dst){ // cs,sn: [T][64]
  for(int t=0;t<T;t++,src+=3*D,cs+=64,sn+=64,dst+=64)for(int k=0;k<32;k+=4){
    v128_t a=L(src+k),b=L(src+k+32);
    S(dst+k,wasm_f32x4_sub(wasm_f32x4_mul(a,L(cs+k)),wasm_f32x4_mul(b,L(sn+k))));
    S(dst+k+32,wasm_f32x4_add(wasm_f32x4_mul(b,L(cs+k+32)),wasm_f32x4_mul(a,L(sn+k+32))));
  }
}
// x[T][D]를 제자리에서 한 층 통과시킨다. used: 가려지지 않은 토큰 수
void layer(const u16*w,float*x,const float*cs,const float*sn,int used,int first){
  const u16*an=w,*qkv=an+D,*wo=qkv+3*D*D,*mn=wo+D*D,*wi=mn+D,*mo=wi+2*F*D;
  norm(x,bf(an),A);
  mm16(A,D,qkv,3*D,Q3);
  for(int h=0;h<H;h++){
    rotate(Q3+h*64,cs,sn,qh);rotate(Q3+D+h*64,cs,sn,kh);
    const float*v=Q3+2*D+h*64;
    for(int t=0;t<T;t++){
      float mx=-1e30f;const float*q=qh+t*64;
      for(int j=0;j<used;j++){
        v128_t s=SPL(0),s2=SPL(0);const float*k=kh+j*64;
        for(int i=0;i<64;i+=8){s=MADD(L(q+i),L(k+i),s);s2=MADD(L(q+i+4),L(k+i+4),s2);}
        float y=hsum(wasm_f32x4_add(s,s2))*0.125f;sc[j]=y;if(y>mx)mx=y;
      }
      for(int j=used;j<((used+3)&~3);j++)sc[j]=-1e30f;
      v128_t m=SPL(mx),tot=SPL(0);
      for(int j=0;j<used;j+=4){v128_t e=vexp(wasm_f32x4_sub(L(sc+j),m));S(sc+j,e);}
      for(int j=used;j<((used+3)&~3);j++)sc[j]=0;
      for(int j=0;j<used;j+=4)tot=wasm_f32x4_add(tot,L(sc+j));
      float inv=1.f/hsum(tot);
      v128_t o[16];for(int i=0;i<16;i++)o[i]=SPL(0);
      for(int j=0;j<used;j++){v128_t g=SPL(sc[j]*inv);const float*p=v+(u32)j*3*D;for(int i=0;i<16;i++)o[i]=MADD(g,L(p+i*4),o[i]);}
      float*out=O+t*D+h*64;for(int i=0;i<16;i++)S(out+i*4,o[i]);
    }
  }
  static float R[T*D] ALIGN;
  mm16(O,D,wo,D,R);
  const float*base=first?A:x;
  for(int k=0;k<T*D;k+=4)S(x+k,wasm_f32x4_add(L(base+k),L(R+k)));
  norm(x,bf(mn),A);
  mm16(A,D,wi,2*F,G);
  for(int t=0;t<T;t++)for(int k=0;k<F;k+=4){
    v128_t a=L(G+t*2*F+k),b=L(G+t*2*F+F+k);
    S(M+t*F+k,wasm_f32x4_mul(vgelu(a),b));
  }
  mm16(M,F,mo,D,R);
  for(int k=0;k<T*D;k+=4)S(x+k,wasm_f32x4_add(L(x+k),L(R+k)));
}
void tail(const float*p,const float*x,float*out){ // ln[768] w1[1536][768] w2[768][1536] w3[128][768]
  static float a[T*1536] ALIGN;
  const float*w1=p+D,*w2=w1+1536*D,*w3=w2+D*1536;
  norm(x,p,A);mm32(A,D,w1,1536,a);mm32(a,1536,w2,D,O);mm32(O,D,w3,128,out);
  for(int t=0;t<T;t++){float*o=out+t*128;v128_t s=SPL(0);for(int k=0;k<128;k+=4)s=MADD(L(o+k),L(o+k),s);
    v128_t g=SPL(1.f/__builtin_sqrtf(hsum(s)));for(int k=0;k<128;k+=4)S(o+k,wasm_f32x4_mul(L(o+k),g));}
}
// 자료마다 질문 토큰 64개의 최대 내적을 더한다.
void maxsim(const float*vec,const u32*len,int docs,const float*q,float*score){
  static float best[T] ALIGN;
  for(int d=0;d<docs;d++){
    for(int i=0;i<T;i++)best[i]=-1e30f;
    int n=len[d];
    for(int j=0;j<n;j+=3){
      int m=n-j<3?n-j:3;const float*v0=vec,*v1=m>1?vec+128:vec,*v2=m>2?vec+256:vec;vec+=m*128;
      for(int t=0;t<T;t+=4){
        const float*y0=q+t*128,*y1=y0+128,*y2=y1+128,*y3=y2+128;
        v128_t z=SPL(0),a0=z,a1=z,a2=z,b0=z,b1=z,b2=z,c0=z,c1=z,c2=z,d0=z,d1=z,d2=z;
        for(int k=0;k<128;k+=4){
          v128_t u0=L(v0+k),u1=L(v1+k),u2=L(v2+k),v=L(y0+k);
          a0=MADD(v,u0,a0);a1=MADD(v,u1,a1);a2=MADD(v,u2,a2);
          v=L(y1+k);b0=MADD(v,u0,b0);b1=MADD(v,u1,b1);b2=MADD(v,u2,b2);
          v=L(y2+k);c0=MADD(v,u0,c0);c1=MADD(v,u1,c1);c2=MADD(v,u2,c2);
          v=L(y3+k);d0=MADD(v,u0,d0);d1=MADD(v,u1,d1);d2=MADD(v,u2,d2);
        }
        v128_t bst=L(best+t);
        bst=wasm_f32x4_pmax(bst,hsum4(a0,b0,c0,d0));bst=wasm_f32x4_pmax(bst,hsum4(a1,b1,c1,d1));bst=wasm_f32x4_pmax(bst,hsum4(a2,b2,c2,d2));
        S(best+t,bst);
      }
    }
    float s=0;for(int i=0;i<T;i++)s+=best[i];score[d]=s;
  }
}
