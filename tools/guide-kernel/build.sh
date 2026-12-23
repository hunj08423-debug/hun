#!/bin/sh
# 자료 길잡이의 계산기(guide-model/simd/kernel.mjs)를 다시 만든다.
# 필요한 것: clang과 lld(wasm32 대상), python3. 쓰는 법: sh tools/guide-kernel/build.sh
set -e
cd "$(dirname "$0")"
out=$(mktemp -d)
b(){ e="";for n in $2 __heap_base;do e="$e -Wl,--export=$n";done
 clang --target=wasm32 -O3 -fno-math-errno -msimd128 -mbulk-memory $4 -nostdlib -Wl,--no-entry $e -Wl,--strip-all -o "$out/$1-$3.wasm" $1.c; }
for kind in simd relaxed;do
 extra="";[ $kind = relaxed ]&&extra="-DRELAXED -mrelaxed-simd"
 b bge "pack layer embed head" $kind "$extra"
 b kure "layer tail maxsim" $kind "$extra"
done
python3 pack.py "$out"
rm -r "$out"
