// Regional boundaries, ordering, access notes and photo credits follow the existing
// '함께 가 볼 곳' guide (feel-places.js and feel-data.js). No image files are copied.
const PlaceGuide=(()=>{
 'use strict';
 const photos={
  ganghwa:{"file":"ganghwa-1.jpg","cap":"기와지붕 위에 십자가, 현판에는 '天主聖殿(천주성전)'. 하나님의 거룩한 집이라는 뜻이에요.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  yanghwajin:{"file":"yanghwajin-1.jpg","cap":"언더우드 목사 부인의 비석. 한국 이름 '원두우'가 한자로 새겨져 있어요.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  cheongna:{"file":"cheongna-1.jpg","thumb":"cheongna-1-s.jpg","cap":"붉은 벽돌 위에 한옥 기와를 얹은 선교사 주택. 뒤로 교회 첨탑이 보여요.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  kwon:{"file":"kwon-1.jpg","cap":"책 속에서 걸어 나온 몽실 언니가 문 앞에서 맞아 줘요.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  geumsan:{"file":"geumsan-1.jpg","cap":"ㄱ자로 꺾인 한옥 예배당. 남자와 여자가 따로 앉던 시절에 지은 집이에요.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  yangnim:{"file":"yangnim-1.jpg","thumb":"yangnim-1-s.jpg","cap":"광주와 전남에 복음을 전한 선교사들이 잠든 언덕.","source":"https://korean.visitkorea.or.kr/","credit":"한국관광공사(TourAPI·포토코리아, 공공누리) · 원본 비율로 표시"},
  history:{"file":"gallery-history-1.jpg","thumb":"gallery-history-1-s.jpg","cap":"1887년에 한글로 펴낸 『예수성교전서』예요. 맨 오른쪽 줄에서 읽을 수 있는 글자를 하나 찾아보세요.","source":"https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4411106690000&pageNo=1_1_1_1&sngl=Y","credit":"예수성교전서 · 국가유산청 · 공공누리 제1유형","license":"https://www.kogl.or.kr/info/licenseType1.do"},
  soongsil:{"file":"gallery-soongsil-1.jpg","cap":"숭실대에도 있는 『천로역정』이에요. 사진은 연세대가 소장한 두 판본으로, 책 크기가 서로 달라요.","source":"https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4411106850000&pageNo=1_1_1_1&sngl=Y","credit":"천로역정 두 판본 · 국가유산청 · 공공누리 제1유형","license":"https://www.kogl.or.kr/info/licenseType1.do"},
  bskorea:{"file":"gallery-bskorea-2.jpg","cap":"1882년 우리말로 나온 『예수성교 누가복음전서』예요. 낡은 표지에 세로로 붙인 제목이 보여요.","source":"https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4411106680000&pageNo=1_1_1_1&sngl=Y","credit":"누가복음전서의 표지 · 국가유산청 · 공공누리 제1유형","license":"https://www.kogl.or.kr/info/licenseType1.do"},
  underwood:{"file":"gallery-underwood-1.jpg","thumb":"gallery-underwood-1-s.jpg","cap":"나무 그늘 아래 돌집이 가족이 살던 집이에요. 창문 가장자리를 따라 돌을 어떻게 쌓았나요?","source":"https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=4411108070000&pageNo=1_1_1_1&sngl=Y","credit":"언더우드 가옥 앞면 · 국가유산청 · 공공누리 제2유형 · 상업적 이용 금지","license":"https://www.kogl.or.kr/info/licenseType2.do"},
  icheon:{"file":"go-icheon.jpg","cap":"담쟁이가 오르는 벽돌 건물 앞에 붉은 지붕의 작은 종탑이 서 있어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  choiyongshin:{"file":"go-choiyongshin-2.jpg","cap":"봄꽃 사이로 보이는 최용신기념관. 지붕에 기와를 얹었어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  namgung:{"file":"go-namgung.jpg","cap":"무궁화를 심은 뜰과 기념관. 남궁억 선생의 동상 너머로 기와지붕의 예배당이 보여요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  tapdong:{"file":"go-tapdong.jpg","cap":"붉은 벽돌로 지은 이층집에 우리 기와를 얹었어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩-청주시 공식 블로그 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  bugang:{"file":"go-bugang.jpg","cap":"1962년에 지은 성당. 아치 모양 문이 셋이고, 오른쪽에 벽돌 종탑이 서 있어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩-세종특별자치시 공식 블로그 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  busanmuseum:{"file":"go-busanmuseum.jpg","cap":"둥근 기둥 둘레의 유리장에 옛 성경과 책이 들어 있어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  salvation:{"file":"visit-salvation-1.png","cap":"붉은 벽돌 건물에 초록 화환이 걸렸어요. 문 옆에서 박물관 이름을 찾아보세요.","source":"https://mediahub.seoul.go.kr/archives/2016422","credit":"서울시 내 손안에 서울 · 시민기자 백진숙(2025) 「연말이 되면 더 생각나는 곳, 구세군역사박물관 다녀왔어요!」 · 공공누리 제4유형 · 상업적 이용 금지, 변경 금지","license":"https://www.kogl.or.kr/info/licenseType4.do"},
  saemunan:{"file":"field-saemunan-1.jpg","cap":"저녁빛이 켜진 새문안교회예요. 벽이 양팔처럼 휘어져 있어요.","source":"https://commons.wikimedia.org/wiki/File:10_%EC%96%B4%EB%A8%B8%EB%8B%88_%ED%92%88_%ED%98%95%EC%83%81%EC%9D%98_%EC%A0%95%EB%A9%B4.jpg","credit":"10 어머니 품 형상의 정면 · 임준영 · 위키미디어 공용 · CC BY-SA 4.0","license":"https://creativecommons.org/licenses/by-sa/4.0/"},
  martyrs:{"file":"gallery-martyrs-1.jpg","thumb":"gallery-martyrs-1-s.jpg","cap":"가을 산에 둘러싸인 하얀 기념관이에요. 이곳에 순교자 260명의 이름이 모셔져 있어요.","source":"https://www.martyr.or.kr/","credit":"한국기독교순교자기념관 제공 · 이 사이트의 기념관 안내에만 허락된 사진입니다. 재사용은 기념관에 문의해 주세요."},
  hwajinpo:{"file":"go-hwajinpo.jpg","cap":"둥근 벽을 돌로 쌓은 화진포의 성. 1938년에 지은 집을 1964년에 다시 지었어요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"},
  munjunkyung:{"file":"go-munjunkyung.jpg","cap":"소나무와 높은 십자가가 있는 기념관이에요.","source":"https://datalab.visitkorea.or.kr/","credit":"ⓒ한국관광콘텐츠랩 · 공공누리 제3유형 · 변경 금지","license":"https://www.kogl.or.kr/info/licenseType3.do"}
 };
 const root='https://christculture.net/_read/n/img/';
 for(const place of S.places){
  const photo=photos[place.id];
  if(place.img||!photo)continue;
  const {file,thumb,...description}=photo;
  place.img=root+(thumb||file);
  place.gallery=[{...description,src:root+file,contain:true}];
  place.contain=true;
 }
 // Use the guide's larger copy of the same church photograph only for the lead and zoom.
 const bethel=S.places.find(p=>p.id==='jeongdong')?.gallery?.[0];
 if(bethel?.src.endsWith('/go-bethel-s.webp'))bethel.src=root+'go-bethel.jpg';
 const land={
  gyeonggi:"M136 88L134 77L142 73L150 63L156 58L160 50L164 53L168 59L176 64L178 57L180 60L186 57L186 63L192 65L198 64L200 75L202 76L206 76L208 79L210 80L212 83L212 88L206 92L206 100L204 103L204 104L206 103L206 110L226 118L228 120L224 126L224 131L210 159L204 170L202 171L200 170L194 177L192 180L182 183L180 183L172 178L166 181L158 180L162 178L162 174L166 172L160 173L160 177L158 178L154 178L148 173L148 171L152 170L152 169L154 170L152 164L154 161L152 162L150 167L142 166L142 164L144 158L150 156L152 154L148 155L146 154L146 152L138 158L136 157L138 154L136 155L136 152L140 150L136 149L134 146L136 145L144 146L144 149L148 144L152 144L150 142L140 140L136 138L140 133L144 131L146 127L144 125L142 120L138 116L130 116L126 110L124 94L134 95L134 104L142 107L136 102L138 97L136 92L138 88L136 88ZM122 111L120 110L114 111L112 108L114 106L110 98L112 91L116 89L122 94L124 108L122 111ZM104 91L108 91L108 94L106 95L100 95L98 94L102 90L104 91ZM110 102L112 104L110 105L104 101L106 97L108 96L110 102ZM130 146L130 148L124 151L126 144L124 143L128 142L128 144L130 146ZM120 143L122 145L118 148L116 147L116 145L120 143ZM90 148L88 148L90 144L94 147L92 150L90 148Z",
  gangwon:"M240 41L252 39L260 31L266 23L266 13L272 9L294 56L318 91L328 103L330 110L332 111L336 120L338 124L346 139L350 143L354 158L358 165L356 169L362 198L358 209L354 209L352 210L346 208L346 205L346 198L348 193L346 191L346 189L340 189L336 187L336 183L332 179L332 173L338 171L338 169L336 168L332 167L328 168L318 166L314 168L314 165L308 162L304 164L304 171L302 171L288 166L284 164L276 165L274 159L264 160L264 159L268 154L258 151L246 156L244 152L242 149L236 152L236 157L234 160L228 159L228 154L210 158L224 131L224 126L228 120L226 118L206 110L206 103L204 104L204 103L206 100L206 92L212 88L212 83L210 80L208 79L206 76L202 76L200 75L198 64L192 65L186 63L186 57L180 60L178 57L176 64L168 59L164 53L160 50L170 42L174 40L192 39L200 41L222 38L226 42L240 41Z",
  chungbuk:"M202 171L210 158L228 154L228 159L234 160L236 157L236 152L242 149L244 152L246 156L258 151L268 154L264 159L264 160L274 159L276 165L284 164L296 169L280 180L276 186L278 188L276 192L270 195L268 194L262 188L258 193L252 192L250 194L248 193L244 199L248 204L238 201L236 204L232 207L230 212L226 214L226 217L230 217L234 223L232 227L230 235L232 238L228 242L230 246L232 246L238 249L242 248L244 249L246 255L242 254L240 256L240 262L236 269L230 272L228 270L222 273L212 268L208 262L206 252L202 250L200 251L200 241L206 232L204 231L200 234L198 228L194 229L192 228L192 227L190 224L192 217L178 217L180 210L186 200L188 199L190 194L188 190L182 183L192 180L194 177L200 170L202 171Z",
  chungnam:"M146 266L138 271L132 263L134 262L128 258L126 258L124 256L120 258L122 255L124 254L130 254L124 249L128 242L122 239L128 236L128 234L124 234L122 229L130 224L126 224L124 227L122 226L120 221L122 218L120 217L118 211L122 211L124 208L120 206L122 204L120 202L120 199L122 199L120 196L116 199L116 207L116 210L110 208L112 201L110 198L108 197L108 201L106 201L108 210L104 213L106 208L104 204L104 199L100 202L96 204L94 201L98 200L98 198L94 195L92 201L92 195L94 189L96 193L98 193L96 190L98 191L100 189L98 189L98 185L96 182L100 181L100 184L104 184L104 175L106 174L108 183L106 185L106 188L104 190L104 192L108 190L110 192L108 186L108 185L110 188L114 185L112 183L114 181L114 177L110 176L110 174L110 175L112 174L108 172L110 171L112 172L112 170L118 171L118 172L116 175L116 176L118 175L120 177L118 180L120 186L124 176L128 181L126 177L120 171L122 170L124 173L128 173L122 169L122 166L124 166L132 171L132 180L134 174L136 172L142 173L146 175L144 182L146 179L148 180L148 187L150 192L148 194L150 196L152 191L150 188L154 189L150 184L158 180L166 181L172 178L180 183L182 183L188 190L190 194L188 199L186 200L182 206L170 202L168 207L168 222L166 225L174 227L180 225L186 235L188 248L192 247L198 242L200 234L204 231L206 232L200 241L200 248L200 251L202 250L206 252L208 262L212 268L208 272L196 272L196 269L192 268L186 259L184 262L172 265L170 263L170 258L168 258L150 262L146 266ZM114 225L116 230L110 230L112 226L108 227L110 224L108 224L106 213L110 210L112 212L110 214L114 222L112 222L114 223L114 225Z",
  daejeon:"M188 248L186 235L180 225L190 223L192 228L194 229L198 227L200 229L200 234L198 242L192 247L188 248ZM170 202L182 206L178 217L192 217L190 221L190 223L174 227L166 225L168 222L168 207L170 202Z",
  jeonbuk:"M116 334L114 332L116 329L120 318L130 317L134 314L138 318L136 312L122 313L118 311L118 307L130 300L132 294L134 292L140 292L144 295L144 292L138 286L140 284L146 285L148 282L146 280L140 282L130 282L130 278L128 276L124 277L124 274L142 272L152 266L152 265L146 266L150 262L168 258L170 258L170 263L172 265L184 262L186 259L192 268L196 269L196 272L204 272L208 272L212 268L222 274L228 270L230 272L232 270L236 276L236 282L232 288L224 291L218 298L212 319L214 320L216 327L218 330L212 343L208 340L202 338L196 342L186 343L182 341L176 343L172 343L170 340L170 337L168 333L168 330L168 328L164 328L162 333L160 333L156 328L152 325L148 326L144 328L146 331L142 337L130 342L128 341L128 332L126 331L116 334Z",
  jeonnam:"M226 375L222 375L220 372L220 377L216 380L214 381L210 377L210 376L208 378L210 383L214 389L218 387L224 386L222 398L218 399L214 398L212 401L214 409L208 405L210 396L206 391L206 390L204 382L200 387L192 389L196 391L192 394L190 395L194 395L194 401L200 405L202 407L198 407L202 409L202 412L198 414L194 411L190 412L190 416L196 416L198 417L192 422L190 422L188 424L190 426L188 426L180 416L176 418L176 420L172 417L172 415L180 407L178 414L182 413L182 408L182 404L184 400L188 406L190 401L188 397L186 399L182 394L178 402L172 402L170 406L162 410L162 417L156 421L158 426L154 426L154 429L146 426L146 414L144 412L142 415L142 419L140 420L142 423L138 426L140 428L136 427L136 430L132 431L130 441L124 442L124 437L120 436L122 430L120 428L120 421L124 420L122 418L124 415L120 415L118 417L112 418L110 412L106 414L106 411L108 410L106 409L104 407L102 404L106 396L106 396L110 401L110 404L112 411L118 413L120 411L116 410L114 408L114 406L112 407L112 400L118 400L118 404L124 409L124 406L124 406L130 408L132 408L126 405L126 404L122 399L112 398L110 396L112 394L118 393L124 396L126 391L132 392L132 391L134 390L134 389L128 389L128 383L126 381L124 383L126 386L122 393L120 392L122 390L120 390L112 392L116 382L114 380L114 376L116 373L114 372L112 374L112 377L110 378L106 377L108 376L106 374L110 374L110 372L112 369L108 363L106 362L106 364L104 366L102 359L104 357L106 359L108 355L108 361L110 364L114 365L116 369L118 361L114 359L112 354L110 347L106 348L112 346L110 345L114 334L118 336L116 334L126 331L128 332L128 341L130 342L142 337L146 331L144 328L152 325L156 328L160 333L162 333L164 328L168 328L168 330L168 333L170 337L170 340L172 343L176 343L182 341L186 343L196 342L202 338L208 340L212 343L214 355L226 370L226 375ZM112 421L110 430L106 429L106 431L98 435L92 436L94 432L92 431L92 433L90 431L92 425L96 424L100 418L100 419L102 419L104 417L102 414L104 414L108 418L110 416L112 421ZM142 440L144 442L140 442L136 441L138 439L134 439L134 437L132 434L134 432L136 431L140 433L142 440ZM176 423L180 423L182 426L178 429L174 429L172 427L170 424L176 423ZM224 402L228 408L228 412L226 413L222 410L222 407L224 404L224 400L226 400L224 402ZM90 366L86 365L86 361L90 359L92 357L94 357L92 359L92 363L90 366ZM108 385L110 385L110 387L108 389L108 387L106 385L100 386L100 385L104 384L106 382L106 379L110 381L106 383L108 385ZM142 433L144 430L146 427L148 427L150 430L150 432L148 432L144 436L142 433ZM82 393L82 395L78 395L76 399L72 398L72 395L74 393L80 392L82 393ZM86 380L86 378L88 379L88 383L86 385L84 384L80 384L84 380L86 380ZM96 398L96 401L92 399L90 399L86 394L94 396L96 398ZM80 400L82 402L80 405L78 405L74 402L80 398L80 400ZM88 389L86 386L90 386L92 383L94 384L90 391L88 391L88 389ZM100 366L96 364L94 362L96 360L100 361L98 363L102 365L102 368L102 369L100 368L100 366ZM150 440L142 438L146 437L148 436L154 437L152 440L150 440ZM154 451L156 452L154 455L150 455L150 454L152 450L154 450L154 451ZM130 454L130 456L128 455L126 458L122 458L122 454L126 453L130 454ZM204 426L206 428L202 430L198 426L198 424L202 425L202 424L204 426ZM90 411L90 415L86 418L84 417L86 416L84 415L88 413L86 409L90 411ZM226 420L226 422L224 422L220 419L218 418L222 416L226 420ZM130 449L130 452L128 453L126 452L126 450L126 448L130 449ZM170 436L164 440L166 438L164 436L162 435L164 433L166 435L168 435L170 436ZM36 402L38 402L32 408L32 405L34 402L36 402ZM136 456L134 459L132 457L134 451L136 452L136 456ZM94 392L92 395L90 393L90 392L94 390L94 392ZM84 414L82 414L82 410L84 408L84 410L86 413L84 414ZM88 440L88 443L86 443L82 441L84 440L88 440Z",
  gyeongbuk:"M358 209L360 222L358 230L354 237L354 251L358 261L354 267L360 272L368 263L370 269L366 277L364 296L358 307L360 310L354 308L344 309L342 305L338 303L332 304L328 306L330 310L324 313L322 314L316 312L306 318L298 316L292 317L288 312L286 307L284 311L280 311L276 313L270 310L260 310L258 305L260 300L252 292L240 289L236 284L236 276L232 270L236 269L238 266L240 262L240 256L242 254L246 255L244 249L242 248L238 249L232 246L230 246L228 242L232 238L230 235L232 227L234 223L230 217L226 217L226 214L228 214L230 210L232 207L236 204L238 201L248 204L244 199L248 193L250 194L252 192L258 193L262 188L268 194L270 195L276 192L278 188L276 186L280 180L296 169L304 171L304 164L308 162L314 165L314 168L318 166L328 168L332 167L338 169L338 171L336 173L334 172L332 173L332 179L336 183L336 187L340 189L346 189L346 191L348 193L346 198L346 205L346 208L352 210L354 209L358 209Z",
  daegu:"M298 270L302 274L304 285L300 286L300 291L298 292L290 291L290 292L288 294L280 286L284 284L284 282L286 279L286 274L290 271L298 270Z",
  gyeongnam:"M320 358L316 363L316 363L314 359L314 363L306 363L306 360L304 363L302 360L300 361L298 357L298 359L294 356L292 357L292 350L290 353L294 362L292 364L296 365L292 365L290 362L284 361L280 362L282 364L274 366L272 370L282 366L282 370L282 372L276 373L278 375L278 382L278 382L280 381L280 382L278 387L276 387L274 387L274 386L276 385L272 384L268 382L272 380L270 376L266 380L266 380L264 378L260 377L260 382L254 382L252 379L248 378L248 363L244 367L242 368L244 371L238 373L236 369L236 375L234 376L228 376L226 375L226 370L214 355L214 350L212 346L214 336L218 332L218 330L216 327L214 320L212 319L218 298L224 291L232 288L236 282L240 288L252 292L254 293L260 300L258 305L260 310L270 310L276 313L280 311L284 311L286 307L288 312L290 315L292 317L298 316L304 318L306 318L316 312L322 314L324 313L324 317L322 321L324 324L328 324L340 334L342 338L344 339L344 346L340 355L334 349L332 345L328 344L324 347L324 353L320 358ZM302 384L302 386L300 387L302 392L298 390L296 394L296 395L298 397L298 398L290 400L292 398L290 397L292 394L288 396L288 393L290 392L292 388L290 387L286 390L282 386L282 383L288 380L294 382L292 379L292 376L298 372L298 370L300 368L302 369L300 374L302 378L300 383L302 382L302 384ZM248 390L248 401L244 400L240 401L238 395L238 394L234 400L232 399L232 395L228 384L234 377L238 380L234 384L236 388L240 390L244 389L248 390ZM248 386L248 388L240 386L240 385L242 381L244 379L244 380L244 384L246 382L248 386ZM274 389L278 389L276 395L274 393L272 391L274 390L270 388L270 388L274 389ZM310 369L310 372L308 368L308 365L310 365L310 369ZM266 407L266 409L262 410L262 408L262 406L264 408L266 407Z",
  ulsan:"M360 310L360 320L358 323L356 324L354 318L354 318L352 320L354 321L354 323L352 326L352 330L352 333L352 336L346 339L344 339L342 338L340 334L328 324L324 324L322 321L324 317L324 313L330 310L328 306L332 304L338 303L342 305L344 309L354 308L360 310Z",
  busan:"M340 355L332 356L334 360L332 362L328 359L324 365L322 363L322 366L320 367L320 364L320 358L324 353L324 347L326 345L330 344L332 345L334 349L340 355Z",
  incheon:"M140 133L134 132L132 135L130 133L132 130L130 127L130 124L132 121L132 120L132 121L130 120L130 116L138 116L142 120L144 125L146 127L144 131L140 133ZM126 120L128 122L122 124L116 129L116 129L114 126L110 127L110 124L114 121L120 121L122 118L126 120Z",
  seoul:"M166 103L170 103L170 105L172 111L172 116L176 115L178 117L174 120L176 122L174 125L166 128L166 126L164 126L156 128L154 125L150 123L148 120L146 116L146 113L152 115L154 113L156 110L160 110L164 103L166 103Z",
  jeju:"M158 471L156 476L152 482L148 488L144 488L142 491L132 492L126 496L108 495L102 499L94 492L94 489L96 482L106 473L118 469L120 467L128 466L134 464L146 463L154 467L156 472L158 471Z"
 };
 const pins={
  seoul:[34,17],
  incheon:[13,22],
  gyeonggi:[35,32],
  gangwon:[62,18],
  chungbuk:[55,36],
  daejeon:[37,48],
  chungnam:[14,43],
  jeonbuk:[26,61],
  jeonnam:[27,77],
  gyeongbuk:[76,43],
  daegu:[64,56],
  gyeongnam:[52,70],
  busan:[78,75],
  ulsan:[86,58],
  jeju:[32,93]
 };
 const accessible={
  jeongdong:"교회 입구에 턱이 없고, 엘리베이터와 장애인 화장실이 있어요.",
  myeongdong:"올라가는 길이 가팔라요. 정문은 계단이라 왼쪽 옆문의 경사로로 들어가고, 안은 평평해요. 휠체어를 한 대 빌릴 수 있어요.",
  seosomun:"휠체어와 유모차를 빌릴 수 있고, 엘리베이터와 장애인 화장실(기저귀 교환대)이 있어요. 수유실은 없어요.",
  yanghwajin:"입구에 턱이 없지만, 묘원 안에는 흙길과 휠체어로 갈 수 없는 곳이 있어요.",
  jeoldusan:"주차장에서 박물관 입구까지 경사로가 있고, 휠체어를 빌릴 수 있어요.",
  soongsil:"입구와 전시실에 경사로가 있고 엘리베이터가 있어요.",
  ganghwa:"들어가는 길에 경사로가 있어요. 휠체어와 유모차는 빌릴 수 없어요.",
  gongseri:"입구에 턱이 없고 성당 안까지 휠체어로 들어갈 수 있어요. 휠체어와 유모차도 빌릴 수 있어요.",
  solmoe:"화장실과 김대건 신부 동상, 생가까지 평탄한 길로 갈 수 있어요. 휠체어를 두 대 빌릴 수 있어요.",
  jeondong:"성당 입구까지 경사로가 있어요. 성당 안쪽은 안내에 없어서 전화로 먼저 물어봐 주세요.",
  yangnim:"마을 길은 턱이 없어 휠체어로 다닐 수 있다고 안내돼 있어요. 선교사 묘원은 언덕 위에 있어요.",
  gyesan:"정문은 계단이라 왼쪽 옆문의 경사로로 들어가요. 휠체어를 빌릴 수 있어요.",
  kwon:"입구에 턱이 없고 엘리베이터와 장애인 화장실, 유아 놀이방이 있어요.",
  isidore:"동산 입구에 턱이 없어요. 장애인 화장실은 없다고 안내돼 있어요.",
  icheon:"입구에 경사로가 있고 턱이 없어요. 엘리베이터와 장애인 화장실은 없고, 휠체어도 빌릴 수 없어요.",
  jeamri:"기념관에 엘리베이터와 장애인 화장실이 있고 휠체어를 빌릴 수 있어요. 유적으로 들어가는 길에는 경사로가 있어요.",
  pungsuwon:"들어가는 길에 경사로가 있고 장애인 화장실이 있어요.",
  busanmuseum:"입구에 턱이 없고 엘리베이터와 장애인 화장실이 있어요. 문은 손으로 열어요.",
  daegujeil:"들어가는 길에 경사로가 있고 장애인 화장실이 있어요.",
  songam:"건물 안쪽 문으로 들어가면 왼쪽에 엘리베이터가 있어요. 바깥 주차장에서는 경사로로 들어가요. 화장실에 손잡이가 있고, 점자 안내판과 소리 안내도 있어요.",
  yugwansun:"기념관 입구에 경사로와 자동문이 있고, 장애인 주차 자리가 두 곳 있어요. 엘리베이터와 유모차 대여는 안내에 없어요.",
  nabawi:"입구까지 경사로가 있고 장애인 화장실이 있어요.",
  guam:"기념관 입구에 턱이 없고 문이 저절로 열려요. 엘리베이터와 화장실이 있어요."
 };
 const order=["jeongdong","myeongdong","history","yanghwajin","anglican","salvation","saemunan","seosomun","jeoldusan","soongsil","bskorea","stnicholas","underwood","ganghwa","songam","naeri","ganghwamuseum","onsuri","choiyongshin","icheon","jeamri","mirinae","pearlbuck","martyrs","namgung","pungsuwon","hwajinpo","yongsomak","baeron","tapdong","ojeong","bugang","gongseri","yugwansun","solmoe","haemi","gongju","jeondong","geumsan","chimyeong","nabawi","guam","dudong","yangnim","sorokdo","aeyang","suncheon","munjunkyung","gongsaeng","cheongna","gyesan","daegujeil","kwon","waegwan","munsan","haman","busanmuseum","eonyang","isidore","bangju","yongsu"];
 const rank=id=>order.includes(id)?order.indexOf(id):order.length;
 const domestic=S.places.filter(p=>!p.abroad).sort((a,b)=>rank(a.id)-rank(b.id));
 const overseas=S.places.filter(p=>p.abroad);
 const regions=S.regions.filter(r=>pins[r.id]);
 const conditions=[
  ['all','국내 전체',()=>true],
  ['sun','주일 오후에',p=>p.sun===1],
  ['kid','어린이와',p=>p.kid===1],
  ['step','휠체어·유모차',p=>!!accessible[p.id]]
 ];
 function list(state){
  const kind=conditions.find(([id])=>id===state.visitMode)||conditions[0];
  const eligible=domestic.filter(kind[2]);
  const choices=regions.map(r=>({...r,items:eligible.filter(p=>p.r===r.id)}));
  const away=state.place==='abroad';
  const active=away?{id:'abroad',name:'해외',items:overseas}:
   choices.find(r=>r.id===state.place&&r.items.length)||choices.find(r=>r.items.length);
  if(!active)return empty('pin','조건에 맞는 장소가 없어요.','다른 조건으로 찾아보세요.','다시 찾기','#browse/place');
  const select=conditions.map(([id,label,test])=>
   `<option value="${id}" ${kind[0]===id?'selected':''}>${label} ${domestic.filter(test).length}곳</option>`).join('');
  const paths=choices.map(({id,items})=>
   `<path data-land="${id}" class="${id===active.id?'chosen':items.length?'available':''}" d="${land[id]}"/>`).join('');
  const buttons=choices.map(({id,name,items})=>{
   const [x,y]=pins[id];
   return `<button type="button" class="region-pin" style="left:${x}%;top:${y}%" data-region="${id}"
    aria-pressed="${id===active.id}" aria-controls="area-places" aria-label="${esc(name)} ${items.length}곳" ${items.length?'':'disabled'}>
    ${esc(name)}<b>${items.length}</b></button>`;
  }).join('');
  const walk=DayWalk.forRegion(active.id,kind[0]);
  const rows=active.items.map((p,i)=>{
   const item=!walk&&i===0&&!p.contain&&p.gallery?.[0]?.src?{...p,img:p.gallery[0].src}:p;
   return row('place',item,kind[0]==='step'&&!away?p.area+' · '+accessible[p.id]:'');
  }).join('');
  return `<div class="place-atlas">
    <div class="atlas-side">
     <div class="atlas-tools">
      <label><select aria-label="국내 방문 조건" data-visit-mode>${select}</select>${icon('down',17)}</label>
      <button type="button" data-region="abroad" aria-controls="area-places" aria-pressed="${away}">
       <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2q-9 10 0 20 9-10 0-20Z"/></svg>
       해외 ${overseas.length}곳 ${icon('down',15)}</button>
     </div>
     <div class="place-map" role="group" aria-label="대한민국 지도에서 지역 고르기">
      <svg class="atlas-land" aria-hidden="true" viewBox="22 0 410 520" preserveAspectRatio="xMidYMid meet">
       ${paths}
       <path class="atlas-isle" d="M366 168l6-5 8 2 2 7-6 6-8-2z"/>
       <path class="atlas-isle" d="M390 180l2-3 3 2-1 3-4-1zm8 3 2-2 2 2-2 2z"/>
       <g class="atlas-north" transform="translate(64 43)"><text y="-21" text-anchor="middle">N</text>
        <circle r="13" fill="none" stroke="currentColor" stroke-width=".9"/>
        <path d="M0-17 4-3 17 0 4 3 0 17-4 3-17 0-4-3Z"/><path fill="#fff" d="M0-13 0 0 3-2Z M0 13 0 0-3 2Z"/>
       </g>
       <path class="atlas-waves" d="M55 287q6-5 12 0t12 0t12 0m-29 8q6-5 12 0t12 0M281 465q6-5 12 0t12 0t12 0m-29 8q6-5 12 0t12 0"/>
      </svg>
      ${buttons}<span class="atlas-islands">울릉도·독도</span>
     </div>
    </div>
    <section id="area-places" class="atlas-list" aria-labelledby="region-title">
     <div class="atlas-heading"><h2 id="region-title" tabindex="-1" aria-live="polite">${esc(active.name)} <span>${active.items.length}곳</span></h2>
      <button type="button" data-back-map>지도 보기 ${icon('down',17)}</button>
     </div>
     <div class="atlas-rows">${walk}${rows}</div>
    </section>
   </div>`;
 }
 function view(filters,focus){
  const el=$('#results');
  el.innerHTML=list(filters);
  const target=el.querySelector(focus);
  if(!target)return;
  target.focus({preventScroll:true});
  if(focus==='#region-title')$('#area-places').scrollIntoView({block:'start',behavior:motion()});
 }
 const motion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth';
 document.addEventListener('change',event=>{
  if(!event.target.matches('.place-atlas [data-visit-mode]'))return;
  const filters=searchState.filters;
  filters.visitMode=event.target.value;
  if(filters.place==='abroad')delete filters.place;
  view(filters,'[data-visit-mode]');
 });
 document.addEventListener('click',event=>{
  const control=event.target.closest('.place-atlas [data-region],.place-atlas [data-land],.place-atlas [data-back-map]');
  if(!control)return;
  if(control.hasAttribute('data-back-map')){
   const chosen=$('.place-atlas [data-region][aria-pressed=true]');
   chosen?.focus({preventScroll:true});
   $('.atlas-side').scrollIntoView({block:'start',behavior:motion()});
   return;
  }
  const id=control.dataset.region||control.dataset.land;
  const pin=$('.place-atlas [data-region="'+id+'"]');
  if(!pin||pin.disabled)return;
  const filters=searchState.filters;
  filters.place=id;
  if(id==='abroad')delete filters.visitMode;
  const small=matchMedia('(max-width:839px)').matches;
  view(filters,small?'#region-title':'[data-region="'+id+'"]');
  if(!small&&$('#area-places').getBoundingClientRect().top<$('#top').getBoundingClientRect().bottom)$('#results').scrollIntoView({block:'start',behavior:motion()});
 });
 return {list};
})();
