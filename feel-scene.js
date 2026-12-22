/* 가 볼 곳 가운데 칸의 그림들 (2026-12-22 지훈님 요청(19:27 '네, 배포 후 다른 것들도 이어서 만들어주세요')).
   곳마다 '가서' 칸이 달라야 해서 그림이 많아졌어요. feel.html이 길어지지 않게 여기에 따로 모았어요.
   쓰는 법: feel-places.js의 sum.name에서 kind(또는 bg · pane)로 이름을 부르면 돼요.
   - 적는 칸: box = 글자가 놓일 자리[왼쪽,위,너비,높이](160×128 기준), ink = 글자색, fs = 글자 크기, long = 여러 줄(글자 수), num = 숫자만(자릿수)
   - 그리는 칸(bg): svg = 바탕 그림, ink = 그리는 색, w = 굵기
   - 누르는 칸(pane): panes = 누를 조각, colors = 누를 때마다 바뀌는 색
   - hy = '눌러요' 같은 안내 글자의 높이(%)
   - 더하는 칸(add): items = 누를 때마다 하나씩 나타나는 것
   class="on"은 적거나 그린 뒤에 나타나는 부분이에요 */
(()=>{
const S=(b,c="")=>`<svg${c?` class="${c}"`:""} viewBox="0 0 160 128" aria-hidden="true">${b}</svg>`;
const L=(d,c,w=1.6,x="",k="")=>`<path${k?` class="${k}"`:""} d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round;${x}"/>`;
const F=(d,c,k="",x="")=>`<path${k?` class="${k}"`:""} d="${d}" style="fill:${c};stroke:none;${x}"/>`;
const C=(x,y,r,c,k="",e="")=>`<circle${k?` class="${k}"`:""} cx="${x}" cy="${y}" r="${r}" style="fill:${c};stroke:none;${e}"/>`;
const wave=(y,c)=>L(`M8 ${y}q6-4 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0`,c,1.3);
const tx=(b,o)=>Object.assign({svg:S(b)},o);
const bg=(b,o={})=>Object.assign({svg:S(b,"bgd")},o);
window.FEEL_SCENE={
  /* 강화성당: 성당 터가 배 모양이라, 성당 아래에 배를 그려요 */
  ark:bg(F("M44 60h72v15H44z","#94503f")+L("M54 60v15M67 60v15M80 60v15M93 60v15M106 60v15","#5f2d22",2)+F("M34 62q12-4 17-13h58q5 9 17 13z","#4c5a61")+F("M58 40h44v9H58z","#94503f")+F("M48 42q11-4 16-12h32q5 8 16 12z","#4c5a61")+L("M80 29V15M74.500 20h11","#80592a",2.4)+L("M28 80q6 30 34 32h38q28-2 34-32","#a58f63",1.4,"stroke-dasharray:2 5;opacity:.75")+wave(121,"#8fa9ad"),{color:"#fbf5e6",ink:"#6b4a1e",w:5.5,hy:68}),
  /* 송암: 여섯 점 세 칸. 누르면 점이 도드라져요 */
  braille:{color:"#f4edd9",hy:81,colors:["#3a2c12"],svg:L("M8 6h48v92H8zM56 6h48v92H56zM104 6h48v92h-48z","#d8c9a4",1.2),
    panes:[32,80,128].flatMap(x=>[-12,12].flatMap(d=>[26,52,78].map(y=>[x+d,y])))},
  /* 내리교회: 막 내린 사람이 쓰는 엽서 */
  post:tx(F("M7 8h146v112H7z","#fffdf5","","filter:drop-shadow(0 1px 2px rgba(60,44,16,.3))")+L("M16 66h128M16 90h128M16 113h128","#d5c8a8",1)+F("M122 14h24v26h-24z","#e9efe9")+L("M122 14h24v26h-24z","#7f9a95",1,"stroke-dasharray:1.5 2.5")+F("M126 31h16l-3 5h-10z","#49676b")+L("M134 30V19l7 9h-7","#49676b",1.3)+L("M100 16a11 11 0 1 0 .1 0M112 21q5-3 10 0t10 0M112 27q5-3 10 0t10 0","#8c3f34",1.2,"","on"),{color:"#d9cdb0",ink:"#2d3a55",fs:21,long:18,box:[13,42,134,74]}),
  /* 강화기독교 역사기념관: 1901년 축구팀에 들어간다면 */
  jersey:tx(F("M54 12 66 8q14 13 28 0l12 4 30 25-17 19-9-8v72H50V48l-9 8-17-19z","#b9b199")+F("M54 12 66 8q14 13 28 0l12 4 30 25-17 19-9-8v72H50V48l-9 8-17-19z","#1e4a3d","on")+L("M66 8q14 13 28 0","#f3ead2",3)+L("M29 42l10 10M131 42l-10 10","#f3ead2",3),{color:"#e6dfcb",ink:"#fffaf0",fs:46,num:2,box:[50,44,60,58]})
};
})();
