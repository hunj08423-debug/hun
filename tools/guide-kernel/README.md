# 자료 길잡이 계산기

자료 길잡이가 기기에서 하는 두 가지 계산(KURE-v2 검색, BGE 비교)을 맡는 C 코드예요.

- `kure.c` KURE-v2의 층, 마지막 투영, 대목과의 맞춤 점수(MaxSim)
- `bge.c` BGE(XLM-R large)의 층과 점수. 모델은 16비트로 보관하고 계산은 32비트로 해요
- `common.h` 두 파일이 함께 쓰는 행렬 곱셈과 함수

고친 뒤에는 `sh tools/guide-kernel/build.sh`로 `guide-model/simd/kernel.mjs`를 다시 만들어요. 질문을 여러 갈래로 나누는 일은 `guide-model/simd/pool.mjs`가, 화면이나 백그라운드 작업자와 잇는 일은 `ask-hybrid.js`와 `guide-lab/bge.js`가 맡아요.

확인할 때는 이전 판과 순위를 견줘 주세요. 2026-12-23에 바꿀 때는 KURE의 작품 순위 100개와 상위 대목 50개가 같았고, BGE의 40개 순위는 상위 17개까지 같았어요.
