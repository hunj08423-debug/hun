/* 첫 화면의 연습 결과와 아이별로 둘러보는 화면이 같은 대화와 전환을 사용한다. */
(() => {
'use strict';
const mobileShelf=!!document.querySelector('meta[name="qp-mobile"]');
const shelfTitle='상황별 대화 연습';
if(!Array.isArray(window.QPDialogues))return;
const catalog=mobileShelf?null:window.QPShelf;
const library=window.QPDialogues.concat(catalog?.added||[]);
// Preserve the short versions of the original questions on both shelves.
const excerpts={
  "pet": "“우리 콩이가 죽었어요. 콩이도 천국에 갔어요?”",
  "hypo": "“교회 다니는 사람들이 더 나쁜 것 같아요. 저 교회 계속 다녀야 돼요?”",
  "creation": "“과학 시간에 지구가 46억 살이래요. 그럼 성경이 틀린 거예요?”",
  "war": "“여자랑 아기까지 다 죽이라고 하셨다는데, 그게 사랑의 하나님이 맞아요?”",
  "inerrancy": "“사무엘하랑 역대상에 숫자가 달라요. 하나라도 틀리면 다 거짓말인 거예요?”",
  "loaves": "“빵 다섯 개로 오천 명 먹였다는 걸, 선생님은 진짜 믿어요?”",
  "suffer": "“하나님이 사랑이 많으시다면서 왜 전쟁이나 지진으로 아이들까지 죽어요?”",
  "jesa": "“이번 추석에 큰집 가면 할아버지 제사 지내는데, 절해도 돼요?”",
  "tongues": "“친구네 교회 수련회에서 다들 방언을 받았대요. 저는 성령을 못 받은 거예요?”",
  "catholic": "“엄마는 성모님께 기도하시는데, 그럼 엄마는 구원 못 받아요?”",
  "interfaith": "“제일 친한 친구가 무슬림이에요. 그 친구는 지옥 가요?”"
};
const template=document.createElement('template');
template.innerHTML=`<style>
:host{--ink:#173e33;--body:#2e3b35;--muted:#53665e;--line:#dadcd2;--gold:#8a5619;--paper:#fbfaf5;--serif:Gowun,"Gowun Batang","Batang",serif}
*{box-sizing:border-box}
:host{display:block;margin:0;background:var(--paper);font:1.045rem/1.78 "Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif;letter-spacing:-.028em;color:var(--body);word-break:keep-all;overflow-wrap:anywhere}
h1,h2,blockquote,p,figure{margin:0}
button,select{font:inherit;border:0;cursor:pointer;background:transparent;padding:0;min-height:46px;color:var(--ink);letter-spacing:inherit}
select{font-size:1rem}
button:hover:not(.main),summary:hover,a:hover{text-decoration:underline;text-underline-offset:.23em}
a{color:var(--ink);text-underline-offset:.21em}
:focus-visible{outline:3px solid #ae6921;outline-offset:4px}
[hidden]{display:none!important}
.page{max-width:71.5rem;padding:0 2.5rem;margin:auto}
header,footer,.nav,.book{display:flex;align-items:center;justify-content:space-between;gap:.75rem}
header{padding:1.06rem 0;border-bottom:1px solid var(--line);font-size:.9rem;color:var(--muted)}
.book{font:700 1.22rem var(--serif);letter-spacing:-.04em;color:var(--ink);gap:.57rem}
.spread{display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);gap:clamp(2.1rem,5vw,4.55rem);align-items:start;padding-top:clamp(2.25rem,7.5vh,5.7rem)}
.frame{position:relative;isolation:isolate;border-radius:.82rem;overflow:hidden;background:#27241d}
.frame img{display:block;width:100%;aspect-ratio:1.15;object-fit:cover;object-position:45% 52%}
.art{position:absolute;right:.75rem;top:.75rem;background:#241c14ae;color:white;padding:.05rem .45rem;border-radius:.32rem;font-size:.73rem}
.sub{position:absolute;inset:auto 0 0;padding:3.4rem 1.1rem 1.3rem;text-align:center;color:white;background:linear-gradient(transparent,#11120eca 53%,#11120ef2);text-shadow:0 1px 3px #111}
.sub small{display:block;font-size:.84rem;color:#f9dcab;font-weight:600;letter-spacing:.005em;margin-bottom:.17rem}
.sub p{font:700 clamp(1.15rem,1.59vw,1.34rem)/1.52 var(--serif);letter-spacing:-.025em;text-wrap:balance}
.verses{color:var(--muted);margin:1rem .2rem 0;font-size:.92rem;line-height:1.75}
.verses strong{font-size:.96rem;color:var(--ink);margin-right:.65rem}
.scene{min-width:0;outline:0}
.scene:focus{outline:0}
.kicker{display:flex;gap:.7rem;align-items:center;font-size:.96rem;color:var(--gold);font-weight:700;margin:0 0 .7rem}
.kicker:before{content:'';width:1.52rem;height:1px;background:#b88035}
h1,h2,.phrase,.quoted{font:700 1.76rem/1.58 var(--serif);letter-spacing:-.045em;color:var(--ink);text-wrap:pretty}
#first h1{font-size:1.6rem}
.quiet{color:var(--muted);font-size:1rem;line-height:1.72;margin-bottom:1.5rem}
#first .quiet{font-size:1.08rem;color:var(--body)}
.hint{color:var(--muted);font-size:1rem;margin:.8rem 0 0;text-wrap:pretty}
.nav{border-top:1px solid var(--line);margin-top:1.65rem;padding-top:1.3rem;flex-wrap:wrap}
.main{display:inline-flex;align-items:center;justify-content:center;gap:.85rem;margin-left:auto;background:var(--ink);color:white;border-radius:.56rem;font-size:1.02rem;font-weight:650;min-height:3.15rem;padding:.55rem 1.3rem}
.main:hover{background:#255849}
.back{font-size:.98rem;color:var(--muted);min-width:3.1rem;text-align:left}
details{margin-top:.83rem}
summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:.65rem;font-size:.98rem;font-weight:600;color:var(--ink);min-height:46px}
summary::-webkit-details-marker{display:none}
summary:before{content:'';display:block;width:.42rem;height:.42rem;border:solid currentColor;border-width:0 0 1.7px 1.7px;transform:rotate(-45deg);margin:0 .15rem .2rem}
details[open] summary:before{transform:rotate(135deg);margin-bottom:-.23rem}
.note{border-left:2px solid #c39b62;margin:.5rem 0 1.18rem;padding:0 0 0 1.05rem;color:#394943;font-size:1rem}
.note p+p{margin-top:.82rem}
.phrase{font-size:1.2rem}
.spread.talking{grid-template-columns:minmax(0,42fr) minmax(0,58fr);column-gap:clamp(2.2rem,5vw,4.3rem);grid-template-rows:auto 1fr;row-gap:1.55rem;padding-top:clamp(1.5rem,5vh,3.8rem)}
.talking #faith{grid-row:1/3;grid-column:2}
.talking #portrait{grid-column:1;grid-row:1}
.talking .frame img{aspect-ratio:1.30}
.talking .sub{padding-bottom:1.12rem}
#passage{grid-column:1;grid-row:2}
#passage h2{font:650 .94rem/1.6 "Malgun Gothic",sans-serif;letter-spacing:-.035em}
#passage .truth{font:700 1.12rem/1.8 var(--serif);color:#30493e;border-left:2px solid #c59c60;letter-spacing:-.035em;padding-left:1rem}
#passage .verses{margin:.74rem 0 0 1.1rem;font-size:.85rem}
.faith-title{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.25rem .8rem;margin-top:-.55rem}
.faith-title h1{font-size:1.42rem}
#compare{display:flex;align-items:center;justify-content:center;gap:.38rem;font-weight:580;font-size:.91rem;color:#3a5c50}
.tabs{margin-top:.63rem;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative;border-bottom:1px solid #cdd4cc}
.tabs:after{position:absolute;bottom:-1px;left:0;width:25%;height:3px;border-radius:3px;background:var(--ink);content:"";pointer-events:none;transform:translateX(var(--offset,0%))}
#faith .tabs button{font-size:1.02rem;min-height:3.1rem;letter-spacing:-.04em;font-weight:550;color:var(--muted);text-decoration:none}
#faith .tabs button:hover{background:#e9eee67a}
#faith .tabs [aria-selected=true]{color:var(--ink);font-weight:750}
.who{font-size:.92rem;color:var(--muted);margin:1.15rem 0 .65rem}
.lead{font:700 1.66rem/1.55 var(--serif);letter-spacing:-.044em;color:var(--ink);text-wrap:balance}
.reading{outline-offset:6px}
.bridge{margin:1.55rem 0 .45rem;font:650 .92rem/1.62 "Malgun Gothic",sans-serif;color:var(--gold);letter-spacing:-.02em}
.explain{font-size:1.01rem;line-height:1.8;text-wrap:pretty}
.explain p+p{margin-top:.74rem}
#faith .nav{margin-top:1.6rem;padding-top:1.12rem}
.lines-intro{font-size:.98rem;color:var(--muted);line-height:1.65;margin:.62rem 0 1.1rem}
#faith .line{width:100%;display:grid;grid-template-columns:5.1rem minmax(0,1fr) auto;gap:.7rem;align-items:baseline;text-align:left;font:700 1.21rem/1.66 var(--serif);letter-spacing:-.035em;padding:1.15rem .28rem;border-top:1px solid var(--line);text-decoration:none}
#faith .line:hover,#faith .line:focus-visible{background:#edf1e8}
.line .kind{font:650 .92rem/1.6 "Malgun Gothic",sans-serif;color:var(--gold)}
.line svg{align-self:center;color:#526b5f}
#faith .compare-help{margin:1.25rem 0 0;font-size:.91rem;color:var(--muted)}
#end{grid-column:1/-1;max-width:45rem;margin:auto;width:100%}
#end .kicker{margin-bottom:.75rem}
#end h1{font-size:1.76rem;line-height:1.5;text-wrap:balance}
#end .reflection{font-size:1.04rem;margin:.85rem 0 0;line-height:1.85}
#end .note .recite{font-size:.94rem;font-weight:650;color:var(--gold);margin:1.3rem 0 .35rem}
#sourceSay{margin-top:0}
.readNext{margin:2.1rem 0 0;border-top:1px solid var(--line);padding-top:1.7rem}
.readNext h2{font-size:1.42rem;color:var(--ink)}
.readNext>p{margin-top:.5rem;font-size:1rem;color:var(--muted)}
.video{display:flex;align-items:center;gap:1rem;margin-top:1.15rem;background:#eef0e7;padding:1rem 1.25rem;border-radius:.6rem;text-decoration:none;font-weight:600}
.video .play{width:2.58rem;height:2.58rem;color:white;background:#275144;border-radius:50%;display:grid;place-items:center;flex:none}
.video small{display:block;color:var(--muted);font-size:.84rem;font-weight:500}
.video>svg{margin-left:auto;flex:none}
#end .nav{justify-content:flex-start;gap:1.8rem}
#end .nav *{font-size:.95rem;color:var(--ink)}
#end .nav a{text-decoration:none}
#count{text-align:center;display:block;padding-top:1.5rem;font:700 2.5rem var(--serif)}
footer{padding:2.5rem 0 1.3rem;color:var(--muted);font-size:.83rem}
@media(prefers-reduced-motion:no-preference){
 @keyframes emerge{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
 @keyframes fade{from{opacity:0}to{opacity:1}}
 .scene:not([hidden]){animation:emerge .35s ease-out both}
 .sub:not([hidden]){animation:fade .45s .12s both}
 .sub#thought:not([hidden]){animation-delay:1.02s}
 .scene:not([hidden]) .answer{animation:emerge .48s .8s ease-out both}
 .scene:not([hidden]) .reply-note{animation:emerge .38s 1.28s ease-out both}
 .tabs:after{transition:transform .23s cubic-bezier(.2,.6,.3,1)}
 .scene:not([hidden]) .reading:not([hidden]) .lead{animation:emerge .27s ease-out both}
 .scene:not([hidden]) .reading:not([hidden]) .explain{animation:fade .32s .13s ease-out both}
 #allLines:not([hidden]){animation:emerge .26s ease-out both}
 details[open] .note{animation:emerge .25s both}
}
@media(max-width:800px){
 .page{padding:0 1.22rem;max-width:35.5rem}
 header{padding:.9rem 0;font-size:.8rem}
 .book{font-size:1.05rem}
 .book svg{display:none}
 .spread{display:block;padding-top:1.18rem}
 .frame img{aspect-ratio:1.45;object-position:center 69%}
 .sub{padding:2rem .65rem .78rem}
 .sub p{font-size:1.04rem}
 .sub small{font-size:.78rem;margin:0}
 .art{right:.5rem;top:.5rem;font-size:.7rem}
 .scene{padding-top:1.36rem}
 .kicker{margin:0 0 .42rem;font-size:.92rem}
 .quiet,#first .quiet{font-size:1rem;margin-bottom:1rem}
 h1,#first h1,#end h1{font-size:1.4rem}
 .phrase{font-size:1.14rem}
 .note,.hint{font-size:.97rem}
 .nav{margin-top:1rem;padding-top:.95rem}
 .spread.talking{padding-top:1rem}
 .talking .frame img{aspect-ratio:1.76;object-position:center 80%}
 .talking .sub{padding:1.8rem .5rem .57rem}
 .talking .sub small{font-size:.74rem}
 #passage{margin-top:1.7rem;padding-top:1.2rem;border-top:1px solid var(--line)}
 #passage .verses{display:block}
 #passage .truth{font-size:1.04rem}
 .faith-title{margin-top:-.42rem;gap:.2rem .4rem}
 .faith-title h1{font-size:1.2rem}
 #compare{font-size:.86rem}
 .tabs{margin:.2rem -.2rem 0}
 #faith .tabs button{font-size:.94rem}
 .lead{font-size:1.4rem;line-height:1.56}
 .who{margin:1rem 0 .45rem;font-size:.88rem}
 .bridge{margin-top:1.15rem}
 .explain{font-size:1rem}
 #faith .line{grid-template-columns:1fr 1.1rem;gap:.18rem .5rem;padding:.73rem .1rem;font-size:1.12rem}
 .line .kind{grid-column:1;font-size:.86rem}
 .line svg{grid-column:2;grid-row:1/3}
 .line span:nth-child(2){grid-column:1}
 .lines-intro{font-size:.95rem;margin:.5rem 0 .85rem}
 .main{padding:.55rem 1.15rem;font-size:1rem}
 .verses{display:none}
 #end .nav{gap:.4rem 1.5rem}
 #end .video{padding:.85rem 1rem;gap:.72rem}
 footer{padding-top:1.75rem}
}
@media(max-width:360px){
 #compare svg{display:none}
 #faith .tabs button{font-size:.86rem}
 .talking .frame img{aspect-ratio:1.55}
 .frame img{aspect-ratio:1.24}
 .sub p{font-size:.99rem}
 .sub{padding-inline:.35rem}
 .main{padding-inline:.8rem}
}
header{min-height:4.1rem;padding:.55rem 0}
#home{display:inline-flex;align-items:center;gap:.52rem;min-height:44px;text-decoration:none;font-size:.99rem;font-weight:650}
#home span{font-size:1.2rem}
#home:hover{text-decoration:underline}
#place{text-align:right}
.intro{padding:3rem 0 2.25rem}
.intro h1{font-size:clamp(1.9rem,3.4vw,2.4rem)}
.intro p{margin-top:.5rem;color:var(--muted);text-wrap:pretty}
#children section+section{margin-top:2.1rem}
#children h2{font:700 1.2rem/1.5 "Pretendard","Malgun Gothic",sans-serif;letter-spacing:-.035em;margin-bottom:.82rem}
#children ul{list-style:none;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 3.6rem;padding:0;margin:0}
#children li{border-top:1px solid var(--line);min-width:0}
#children a{display:grid;grid-template-columns:7.7rem minmax(0,1fr) .7rem;align-items:center;gap:1.28rem;text-decoration:none;height:100%;padding:1.32rem 0}
#children img{display:block;width:100%;aspect-ratio:1.23;object-fit:cover;border-radius:.54rem}
#children b{display:block;font-size:.93rem;font-weight:650;color:var(--gold);line-height:1.6}
#children small{color:var(--muted);font-size:.85rem;font-weight:400;margin-left:.62rem}
#children .excerpt{display:block;font:700 1.18rem/1.57 var(--serif);letter-spacing:-.042em;margin-top:.4rem;text-wrap:pretty}
#children a:after{content:"";width:.49rem;height:.49rem;border:solid #687c70;border-width:1.6px 1.6px 0 0;transform:rotate(45deg)}
#children a:is(:focus-visible,:hover) .excerpt{text-decoration:underline;text-underline-offset:.26rem;text-decoration-thickness:1px}
#shelf footer{padding:1.4rem 0 2.25rem;border-top:1px solid var(--line)}
.speaker{display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:0 .75rem;margin:-.55rem 0 .72rem}
#first .speaker .kicker{font:650 1rem/1.6 "Malgun Gothic",sans-serif;letter-spacing:-.035em;margin:0}
.tone{position:relative;display:inline-flex;align-items:center;gap:.43rem;font-size:.87rem;color:var(--muted)}
.tone select{appearance:none;padding:0 1.25rem 0 .1rem;min-height:44px;font-weight:600;font-size:.91rem;color:var(--ink);border-radius:.15rem}
.tone select:hover{background:#f1f2e9}
.tone:after{content:'';position:absolute;right:.22rem;top:41%;pointer-events:none;width:.41rem;height:.41rem;border:solid var(--ink);border-width:0 1.5px 1.5px 0;transform:rotate(45deg)}
#first h1.kicker{white-space:nowrap}
#first .quiet{margin-bottom:1.65rem}
#first .quoted{font-size:clamp(1.48rem,2vw,1.68rem);line-height:1.63}
#reply h1{font-size:clamp(1.5rem,2vw,1.76rem)}
#picture{object-position:var(--crop,50%) 54%}
#end .video .out{margin-left:auto;font-size:1.3rem}
#end div.video .play{background:transparent;border-radius:.25rem;border:1px solid #81968a;color:var(--ink);height:2.45rem;width:2.1rem}
#end .nav{flex-wrap:wrap}
#end .nav details{max-width:100%}
#end .nav details[open]{flex:1 0 100%}
#practice footer{flex-wrap:wrap}
@media(prefers-reduced-motion:no-preference){
 #children img{transition:transform .22s ease}
 #children a:is(:hover,:focus-visible) img{transform:translateY(-3px)}
}
@media(max-width:990px){
 #children ul{column-gap:2rem}
 #children a{grid-template-columns:6.4rem minmax(0,1fr) .64rem;gap:1rem}
 #children img{aspect-ratio:1.04}
 #children .excerpt{font-size:1.09rem}
}
@media(max-width:800px){
 #children ul{grid-template-columns:minmax(0,1fr)}
 #children a{grid-template-columns:5.6rem minmax(0,1fr) .64rem;padding:1.05rem 0;gap:.9rem}
 #children small{margin-left:.4rem;font-size:.8rem}
 #children .excerpt{margin-top:.26rem;line-height:1.52;font-size:1.06rem}
 .intro{padding:1.75rem 0 1.4rem}
 .intro p{font-size:.96rem;text-wrap:balance}
 header{min-height:3.45rem;padding:.32rem 0}
 #home{font-size:.9rem;flex:none;gap:.25rem}
 #place{line-height:1.45;font-size:.78rem}
 #picture{object-position:var(--crop,50%) 65%}
 .talking #picture{object-position:var(--crop,50%) 79%}
 .speaker{gap:0 .45rem;margin:-.6rem 0 .55rem}
 #first .speaker .kicker{font-size:.9rem;gap:.42rem}
 .speaker .kicker:before{width:1.06rem}
 .tone{gap:.3rem;font-size:.78rem}
 .tone select{font-size:.88rem;padding-right:1rem}
 #first .quiet{margin-bottom:1.25rem}
 #first .quoted,#reply h1{font-size:1.35rem;line-height:1.6}
 .sub p{font-size:1.02rem}
}
@media(max-width:380px){
 .speaker .kicker:before{display:none}
 #children a{grid-template-columns:4.6rem minmax(0,1fr) .6rem;gap:.72rem}
 #children .excerpt{font-size:1rem}
 #children b{font-size:.87rem}
 #children img{aspect-ratio:.9}
}
@media(max-width:345px){
 #first .speaker .kicker{font-size:.84rem}
 .tone{gap:.15rem}
 .tone select{font-size:.82rem}
}


a.book{text-decoration:none}
:host([data-embedded]) header{padding-right:2.9rem}
:host([data-embedded]) .spread{padding-top:clamp(1.25rem,4vh,2.75rem)}
:host([data-embedded]) .page{padding-bottom:1.6rem}
:host([data-embedded]) #home{font:inherit;font-weight:600;color:var(--ink)}
:host([data-embedded]) #end .note button{display:block;text-align:left}
@media(max-width:800px){
 :host([data-embedded]) .spread{padding-top:1rem}
 :host([data-embedded]) #place{font-size:.78rem;text-wrap:balance}
 :host([data-embedded]) .page{padding-inline:1rem}
 :host([data-embedded]) .frame img{max-height:34vh}
 :host([data-embedded]) header{padding-right:2.65rem}
}
</style>

<main class="page">
 <header>
  <a class="book" href="./"><svg aria-hidden="true" width="28" height="22" viewBox="0 0 34 26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M17 24C12 20 6 20 1 20V2Q10 2 17 7Q22 2 33 2V20Q24 20 17 24V7M5 7Q10 7 13 10M5 11Q10 11 13 14M25 7V16M22 10H28"/></svg>그림과 질문 노트</a>
  <a href="#all" id="home" hidden><span aria-hidden="true">←</span> 질문 목록</a>
  <span id="place">대화 연습</span>
 </header>
 <section id="shelf" aria-labelledby="shelfTitle" hidden>
  <div class="intro"><h1 id="shelfTitle" tabindex="-1">${shelfTitle}</h1>
  <p>${mobileShelf?"연습할 질문을 고르세요.":"질문을 선택하면 대화 예시와 관련 자료를 볼 수 있습니다."}</p></div>
  <div id="children"></div>
  <footer>그림은 AI로 만들었어요. 대화 연습 기록은 남지 않아요.</footer>
 </section>
 <div id="practice" hidden>
 <div class="spread">
  <figure id="portrait">
   <div class="frame">
    <img id="picture" alt="">
    <span class="art">AI 그림</span>
    <div class="sub" id="thought"><small data-copy="thoughtTitle"></small><p id="thoughtText"></p></div>
    <div class="sub" id="asked" hidden><small data-copy="name"></small><p data-copy="caption"></p></div>
   </div>
  </figure>
  <section class="scene" id="first" tabindex="-1" aria-labelledby="one">
   <div class="speaker">
    <h1 class="kicker" id="one" data-copy="who"></h1>
    <label class="tone"><span>말투</span><select id="mood" aria-label="질문하는 사람의 말투"></select></label>
   </div>
   <p class="quiet" data-copy="question"></p>
   <p class="kicker">선생님이 먼저 건넬 한마디</p>
   <div id="suggestion" aria-live="polite" aria-atomic="true">
    <blockquote class="quoted" id="greeting"></blockquote>
    <p class="hint" id="hint"></p>
   </div>
   <details><summary>다른 말로 시작하려면</summary>
     <div class="note"><p class="phrase" id="another"></p><p id="pause"></p></div>
   </details>
   <div class="nav"><button class="main" data-to="reply"><span data-copy="replyLabel"></span><span aria-hidden="true">→</span></button></div>
  </section>
  <section class="scene" id="reply" tabindex="-1" aria-labelledby="two" hidden>
   <p class="quiet" id="heard"></p>
   <div class="answer"><p class="kicker" data-copy="name"></p><h1 id="two"></h1></div>
   <div class="reply-note"><details><summary data-copy="needLabel"></summary><div class="note">
    <p class="phrase" data-copy="need"></p><p id="coach"></p>
    <p id="guide"></p></div></details>
   <details id="safety" hidden><summary>보호와 상담</summary><p class="note" id="safetyText"></p></details></div>
   <div class="nav"><button class="back" data-to="first">이전</button><button class="main" data-to="faith">믿음 이야기 이어 가기 <span aria-hidden="true">→</span></button></div>
  </section>
  <section class="scene" id="faith" tabindex="-1" aria-labelledby="three" hidden>
   <div class="faith-title">
    <h1 id="three"></h1>
    <button id="compare" type="button" aria-expanded="false" aria-controls="allLines">
     <svg aria-hidden="true" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 4h1m4 0h11M2 10h1m4 0h11M2 16h1m4 0h11"/></svg>
     <span id="compareLabel">첫마디 모아 보기</span>
    </button>
   </div>
   <div id="examples">
    <div class="tabs" role="tablist" aria-label="대화를 이어 가는 방법"></div>
    <div id="panels"></div>
    <div class="nav"><button class="back" data-to="reply">이전</button><button class="main" data-to="end">연습 마치기 <span aria-hidden="true">✓</span></button></div>
   </div>
   <div id="allLines" hidden>
    <p class="lines-intro"><span data-copy="intro"></span></p>
    <div id="lines"></div>
    <p class="compare-help">첫마디를 고르면 이어서 건넬 말을 볼 수 있어요.</p>
   </div>
  </section>
  <section id="passage" aria-labelledby="message" hidden>
   <h2 class="kicker" id="message">어느 말로 하든, 같은 핵심</h2>
   <p class="truth" data-copy="core"></p>
   <p class="verses" data-copy="refs"></p>
  </section>
  <section class="scene" id="end" tabindex="-1" aria-labelledby="done" hidden>
   <p class="kicker" id="checkTitle">선생님이 돌아볼 한 가지</p>
   <h1 id="done"></h1>
   <p class="reflection" id="miss"></p>
   <details><summary>함께 읽을 말씀</summary><div class="note">
    <p class="phrase" data-copy="core"></p>
    <p class="hint" data-copy="refs"></p>
   </div></details>
   <section class="readNext" aria-labelledby="ref">
    <h2 id="ref" data-copy="study"></h2><p data-copy="why"></p>
    <div id="resource"></div>
   </section>
   <nav class="nav" aria-label="연습 뒤에"><button class="back" data-to="faith">← 건넬 말 다시 보기</button>
    <details style="margin:0 0 0 auto"><summary>다시 연습하기</summary>
     <div class="note"><button data-to="retry" data-copy="retryLabel"></button>
      <p><a id="original" target="_blank" rel="noopener noreferrer">다른 대답도 연습하기 ↗</a></p>
     </div>
    </details>
   </nav>
  </section>
  <section class="scene" id="retry" tabindex="-1" aria-labelledby="try" hidden>
    <p class="kicker" data-copy="tryTitle"></p><h1 id="try" data-copy="question"></h1>
    <p class="hint">지금, 소리 내어 대답해 보세요.</p><output id="count" aria-live="off"></output>
  </section>
 </div>
 <footer><span>이 연습은 기록에 남지 않아요.</span><a id="own" hidden href="next-week.html?start=1">우리 반 질문 적기 →</a></footer>
</div>
</main>
<template id="tabTemplate"><section class="reading" tabindex="0" role="tabpanel">
 <p class="who"></p><blockquote class="lead"></blockquote>
 <h2 class="bridge">이렇게 이어 가 보세요</h2><div class="explain"></div>
</section></template>
<template id="lineTemplate"><button type="button" class="line"><span class="kind"></span><span class="excerpt"></span><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg></button></template>
`;
function mount(host, session){
 const root=host.attachShadow({mode:'open'}), controller=new AbortController();
 root.append(template.content.cloneNode(true));
 if(session)host.setAttribute('data-embedded','');
const get=id=>root.getElementById(id);
const put=(id,txt)=>get(id).textContent=txt;
const quote=str=>'“'+str+'”';
const single=!!session;
const rail=root.querySelector('.tabs');
const narrow=matchMedia('(max-width:800px)');
let tabs=[],current,topic,timer,lastID='',lastY=0;
function fillExamples(){
 rail.replaceChildren();get('panels').replaceChildren();get('lines').replaceChildren();
 tabs=[];
 for (const l of current.langs) {
  const tab=document.createElement('button'), panel=get('tabTemplate').content.firstElementChild.cloneNode(true);
  tab.type='button';tab.setAttribute('role','tab');tab.dataset.topic=l.id;
  tab.textContent=l.tag;tab.id='tab-'+l.id;panel.id='panel-'+l.id;
  tab.setAttribute('aria-controls',panel.id);panel.setAttribute('aria-labelledby',tab.id);
  panel.querySelector('.who').textContent=l.who;
  panel.querySelector('.lead').textContent=quote(l.entry);
  for(const part of l.parts){const p=document.createElement('p');p.textContent=part;panel.querySelector('.explain').append(p)}
  const row=get('lineTemplate').content.firstElementChild.cloneNode(true);
  row.dataset.read=l.id;row.querySelector('.kind').textContent=l.tag;
  const excerpt=row.querySelector('.excerpt');excerpt.textContent=quote(l.entry);excerpt.id='first-'+l.id;
  row.setAttribute('aria-label',l.tag+' 대화 읽기');row.setAttribute('aria-describedby',excerpt.id);
  rail.append(tab);tabs.push(tab);get('panels').append(panel);get('lines').append(row);
 }
}
function fillResource(r){
 const el=document.createElement(r.url?'a':'div');el.className='video';
 const icon=document.createElement('span');icon.className='play';icon.setAttribute('aria-hidden','true');
 icon.textContent=r.kind==='영상'?'▶':r.kind==='책'?'책':'↗';
 const desc=document.createElement('span'),by=document.createElement('small');
 by.textContent=r.by+(r.kind==='책'?'':' · '+r.kind);
 desc.append(by,r.title);el.append(icon,desc);
 if(r.url){
  el.href=r.url;el.target='_blank';el.rel='noopener noreferrer';
  const arrow=document.createElement('span');arrow.className='out';arrow.setAttribute('aria-hidden','true');arrow.textContent=r.kind==='영상'?'↗':'›';el.append(arrow)
 }
 get('resource').replaceChildren(el);
}
function selectTone(){
 const m=current.moods.find(t=>t.id===get('mood').value);
 put('thoughtText','‘'+m.thought+'’');
 put('greeting',quote(m.teacher));put('hint',m.hint);put('another',quote(m.alt));
 put('pause',m.pause||'');get('pause').hidden=!m.pause;
 put('heard','선생님　'+quote(m.teacher));put('two',quote(m.kid));put('coach',m.coach);put('guide',m.guide);get('guide').hidden=!m.guide;
 get('first').querySelector('details').open=false;
}
get('mood').addEventListener('change',()=>{
 selectTone();
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  for(const id of ['thoughtText','suggestion'])get(id).animate([{opacity:.4},{opacity:1}],{duration:260})
 }
});
function loadQuestion(d){
 current=d;lastID=d.id;
 get('practice').hidden=false;get('shelf').hidden=true;get('home').hidden=false;root.querySelector('.book').hidden=true;
 if(!single)document.title=d.who+' · '+d.topic+' | 그림과 질문 노트';
 get('safety').hidden=!d.protect;
 put('safetyText',d.protect||'');
 get('picture').src=d.photo;get('picture').alt=d.alt;
 get('portrait').style.setProperty('--crop',d.crop);
 root.querySelectorAll('[data-copy]').forEach(el=>{el.textContent=d[el.dataset.copy]});
 if(!single)get('original').href='./?scene='+d.id;
 get('mood').replaceChildren(...d.moods.map(m=>new Option(m.label,m.id)));
 if(session&&d.moods.some(m=>m.id===session.tone))get('mood').value=session.tone;
 selectTone();fillExamples();fillResource(d.resource);
 choose('reason');show('first',false);
}
function route(initial=false){
 clearInterval(timer);
 const d=single?session.story:library.find(x=>x.id===location.hash.slice(1));
 if(d){
  if(!get('shelf').hidden)lastY=window.scrollY;
  loadQuestion(d);if(!initial)get('first').focus({preventScroll:true});
 }else{
  document.title=shelfTitle+' · 그림과 질문 노트';
  get('practice').hidden=true;get('home').hidden=true;root.querySelector('.book').hidden=false;
  put('place','대화 연습');get('shelf').hidden=false;
  const previous=get('open-'+lastID);
  window.scrollTo(0,lastY);
  if(previous){previous.focus({preventScroll:true});previous.scrollIntoView({block:'nearest'})}
 }
}
function placePassage(){
 const passage=get('passage');
 if(narrow.matches&&!get('examples').hidden)get('examples').querySelector('.nav').before(passage);
 else get('faith').after(passage);
}
narrow.addEventListener('change',placePassage,{signal:controller.signal});
function choose(id){
 const line=current.langs.find(l=>l.id===id);
 if(!line)return;
 topic=id;
 tabs.forEach((tab,index)=>{
  const selected=tab.dataset.topic===id;
  tab.tabIndex=selected?0:-1;
  tab.setAttribute('aria-selected',String(selected));
  get(tab.getAttribute('aria-controls')).hidden=!selected;
  if(selected)rail.style.setProperty('--offset',(index*100)+'%');
 });
 get('done').textContent=line.check;
 get('miss').textContent=line.miss;
 get('checkTitle').textContent=line.tag+' · 선생님이 돌아볼 한 가지';
}
function compare(on,focus){
 get('compare').setAttribute('aria-expanded',String(on));
 get('compareLabel').textContent=on?'대화로 돌아가기':'첫마디 모아 보기';
 get('three').textContent=on?'네 가지 첫마디':current.title;
 get('examples').hidden=on;
 get('allLines').hidden=!on;
 placePassage();
 if(focus&&!on){
  get('tab-'+topic).focus({preventScroll:true});
  if(get('three').getBoundingClientRect().top<0)get('faith').scrollIntoView({block:'start'});
 }
}
function show(name,focus=true){
 clearInterval(timer);
 root.querySelector('.spread').classList.toggle('talking',name==='faith');
 if(name==='faith')compare(false,false);
 for(const scene of root.querySelectorAll('.scene')){
  scene.hidden=scene.id!==name;
  for(const d of scene.querySelectorAll('details'))d.open=false;
 }
 get('portrait').hidden=name==='end';
 get('own').hidden=name!=='end';
 get('thought').hidden=name!=='first';
 get('asked').hidden=name!=='faith';
 get('passage').hidden=name!=='faith';
 get('place').textContent=name==='end'?current.finished:current.where;
 if(single){
   get('home').textContent=name==='first'?'← 내 연습 돌아보기':'← 첫마디';
   get('practice').querySelector('footer').hidden=name!=='end';
 }
 if(focus)get(name).focus({preventScroll:true});
 if(single)session.scroll();else window.scrollTo(0,0);
 if(name==='retry'){
  let left=3; get('count').textContent=left;
  timer=setInterval(()=>{if(--left===0)show('first');else get('count').textContent=left},1000)
 }
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.session){session.action(b.dataset.session);return}
 if(b.dataset.to)show(b.dataset.to);
 if(b.id==='compare')compare(get('allLines').hidden,false);
 if(b.dataset.topic)choose(b.dataset.topic);
 if(b.dataset.read){choose(b.dataset.read);compare(false,true)}
});
rail.addEventListener('keydown',e=>{
 const i=tabs.indexOf(e.target);
 const j={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
 if(i<0||typeof j!=='number')return;
 e.preventDefault();
 choose(tabs[j].dataset.topic);
 tabs[j].focus({preventScroll:true});
});

if(single){
 const back=document.createElement('button');
 back.type='button';back.id='home';
 back.addEventListener('click',()=>{
   if(get('first').hidden)show('first');else session.action('review');
 });
 get('home').replaceWith(back);
 get('shelf').removeAttribute('aria-labelledby');
 get('shelf').replaceChildren();
 const again=get('end').querySelector('nav .note');
 again.innerHTML='<button data-session="again">다시 3초 연습하기</button><button data-session="toneAgain">다른 말투로 연습하기</button><button data-session="other">다른 질문 받기</button>';
 get('practice').querySelector('footer span').innerHTML='<button data-session="more">연습과 관련 자료 더 보기 →</button>';
}else{
 const remaining=new Map(library.map(d=>[d.id,d]));
 function renderGroup(heading,ids){
  const ul=document.createElement('ul');
  for(const id of ids){
   const d=remaining.get(id);
   if(!d)continue;
   remaining.delete(id);
   const li=document.createElement('li'),link=document.createElement('a');
   link.id='open-'+id;link.href='#'+id;
   const thumb=document.createElement('img');
   thumb.alt='';thumb.id='thumb-'+id;thumb.loading='lazy';
   const image=d.thumb||(mobileShelf?d.photo.replace(/\.jpg$/, '-s.jpg'):d.photo);
   if(image!==d.photo)thumb.addEventListener('error',()=>{thumb.src=d.photo},{once:true});
   thumb.src=image;
   const text=document.createElement('span'),name=document.createElement('b'),grade=document.createElement('small');
   grade.textContent=d.who.slice(d.name.length).replace(/^\s*·\s*/,'');
   name.append(d.name,' ',grade);
   const question=document.createElement('span');
   question.className='excerpt';question.textContent=d.excerpt||excerpts[id]||d.question;
   text.append(name,question);link.append(thumb,text);li.append(link);ul.append(li);
  }
  if(!ul.childElementCount)return;
  const container=get('children');
  if(!heading){container.append(ul);return}
  const group=document.createElement('section'),title=document.createElement('h2');
  title.textContent=heading;title.id='group-'+ids[0];group.setAttribute('aria-labelledby',title.id);
  group.append(title,ul);container.append(group);
 }
 for(const [heading,ids] of catalog?.groups||[])renderGroup(heading,ids);
 if(remaining.size)renderGroup('',[...remaining.keys()]);
 window.addEventListener('hashchange',()=>route());
}
route(true);
if(single)get('first').focus({preventScroll:true});
return ()=>{controller.abort();clearInterval(timer)};

}
window.QPDialogue={
  find:id=>library.find(d=>d.id===id),
  mount
};
const shelf=document.getElementById('questionShelf');
if(shelf){
 try{document.documentElement.classList.toggle('big',localStorage.getItem('qp-big')==='1')}catch(e){}
 mount(shelf,null);
}
})();
