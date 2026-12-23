#include <wasm_simd128.h>
#include <stdint.h>
typedef uint8_t u8; typedef int8_t i8; typedef uint16_t u16; typedef uint32_t u32; typedef int32_t i32;
#define L(p) wasm_v128_load(p)
#define S(p,v) wasm_v128_store(p,v)
#define SPL(x) wasm_f32x4_splat(x)
#define ALIGN __attribute__((aligned(16)))
#ifdef RELAXED
#define MADD(a,b,c) wasm_f32x4_relaxed_madd(a,b,c)
// a: i8, b: 7비트(또는 기기에 따라 8비트). 네 쌍의 곱을 c에 더한다.
#define DOT8(a,b,c) wasm_i32x4_relaxed_dot_i8x16_i7x16_add(a,b,c)
#else
#define MADD(a,b,c) wasm_f32x4_add(wasm_f32x4_mul(a,b),c)
static inline v128_t DOT8(v128_t a,v128_t b,v128_t c){
  v128_t p=wasm_i32x4_extadd_pairwise_i16x8(wasm_i16x8_extmul_low_i8x16(a,b)),q=wasm_i32x4_extadd_pairwise_i16x8(wasm_i16x8_extmul_high_i8x16(a,b));
  return wasm_i32x4_add(c,wasm_i32x4_add(wasm_i32x4_shuffle(p,q,0,2,4,6),wasm_i32x4_shuffle(p,q,1,3,5,7)));
}
#endif
static inline float hsum(v128_t v){
  v128_t a=wasm_f32x4_add(v,wasm_i32x4_shuffle(v,v,2,3,0,1));
  return wasm_f32x4_extract_lane(a,0)+wasm_f32x4_extract_lane(a,1);
}
// 네 벡터 각각의 합을 한 벡터로 모은다.
static inline v128_t hsum4(v128_t a,v128_t b,v128_t c,v128_t d){
  v128_t x0=wasm_i32x4_shuffle(a,b,0,4,1,5),x1=wasm_i32x4_shuffle(a,b,2,6,3,7),x2=wasm_i32x4_shuffle(c,d,0,4,1,5),x3=wasm_i32x4_shuffle(c,d,2,6,3,7);
  return wasm_f32x4_add(wasm_f32x4_add(wasm_i32x4_shuffle(x0,x2,0,1,4,5),wasm_i32x4_shuffle(x0,x2,2,3,6,7)),
                        wasm_f32x4_add(wasm_i32x4_shuffle(x1,x3,0,1,4,5),wasm_i32x4_shuffle(x1,x3,2,3,6,7)));
}
static inline v128_t isum4(v128_t a,v128_t b,v128_t c,v128_t d){
  v128_t x0=wasm_i32x4_shuffle(a,b,0,4,1,5),x1=wasm_i32x4_shuffle(a,b,2,6,3,7),x2=wasm_i32x4_shuffle(c,d,0,4,1,5),x3=wasm_i32x4_shuffle(c,d,2,6,3,7);
  return wasm_i32x4_add(wasm_i32x4_add(wasm_i32x4_shuffle(x0,x2,0,1,4,5),wasm_i32x4_shuffle(x0,x2,2,3,6,7)),
                        wasm_i32x4_add(wasm_i32x4_shuffle(x1,x3,0,1,4,5),wasm_i32x4_shuffle(x1,x3,2,3,6,7)));
}
// ONNX Runtime(MLAS)과 같은 계수의 exp·erf 근사
static inline v128_t vexp(v128_t x){
  x=wasm_f32x4_pmax(SPL(-88.3762626647949f),wasm_f32x4_pmin(x,SPL(88.3762626647950f)));
  v128_t c=SPL(12582912.f),m=MADD(x,SPL(1.44269504088896341f),c),bits=wasm_i32x4_shl(m,23);
  m=wasm_f32x4_sub(m,c);
  v128_t r=MADD(m,SPL(-6.93145752e-1f),x);r=MADD(m,SPL(-1.42860677e-6f),r);
  v128_t p=SPL(1.38319808e-3f);
  p=MADD(p,r,SPL(8.37550033e-3f));p=MADD(p,r,SPL(4.16689515e-2f));p=MADD(p,r,SPL(1.66664466e-1f));
  p=MADD(p,r,SPL(4.99999851e-1f));p=MADD(p,r,SPL(1.f));p=MADD(p,r,SPL(1.f));
  return wasm_f32x4_mul(p,wasm_i32x4_add(bits,wasm_i32x4_splat(0x3f800000)));
}
static inline v128_t verf(v128_t x){
  v128_t sign=wasm_v128_and(x,wasm_i32x4_splat(0x80000000)),a=wasm_f32x4_pmin(wasm_v128_xor(x,sign),SPL(3.925f)),s=wasm_f32x4_mul(a,a);
  v128_t p=SPL(-5.99104969e-4f);
  p=MADD(p,s,SPL(4.99339588e-3f));p=MADD(p,s,SPL(-2.67667342e-2f));p=MADD(p,s,SPL(1.12818025e-1f));
  p=MADD(p,s,SPL(-3.76124859e-1f));p=MADD(p,s,SPL(1.28379151e-1f));p=MADD(p,a,a);
  v128_t q=SPL(1.72948930e-5f);
  q=MADD(q,a,SPL(-3.83208680e-4f));q=MADD(q,a,SPL(3.88393435e-3f));q=MADD(q,a,SPL(-2.42545605e-2f));
  q=MADD(q,a,SPL(1.06777847e-1f));q=MADD(q,a,SPL(6.34846687e-1f));q=MADD(q,a,SPL(1.28717512e-1f));q=MADD(q,a,a);
  q=wasm_f32x4_sub(SPL(1.f),vexp(wasm_f32x4_neg(q)));
  return wasm_v128_or(wasm_v128_bitselect(q,p,wasm_f32x4_gt(a,SPL(0.921875f))),sign);
}
static inline v128_t vgelu(v128_t a){
  return wasm_f32x4_mul(wasm_f32x4_mul(a,SPL(.5f)),wasm_f32x4_add(SPL(1.f),verf(wasm_f32x4_mul(a,SPL(0.70710677f)))));
}
