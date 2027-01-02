'use strict';
// The game board and the print share a single layout in poster coordinates.
const PilgrimWindow=(()=>{
const pi=Math.PI,TAU=pi*2,C=500,H=677;
const tiles=Array.from({length:16},(_,i)=>{
 const a=i<12?i*pi/6:(i-12)*pi/2+pi/4,d=i<12?336:152;
 return {x:C+Math.sin(a)*d,y:H-Math.cos(a)*d,r:i<12?77:75,i};
});
function painter(canvas,scale=1,atlas,items,order,getName){
const ctx=canvas.getContext('2d');
let c=ctx,seed=7;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
function layer(w=1000,h=1420){const b=document.createElement('canvas');b.width=w*scale;b.height=h*scale;const k=b.getContext('2d');k.scale(scale,scale);return k}
function group(x,y,a,fn){c.save();c.translate(x,y);c.rotate(a);fn();c.restore()}
function circle(x,y,r,fill,stroke,sw=1){
 c.beginPath();c.arc(x,y,r,0,TAU);paint(fill,stroke,sw)
}
function paint(fill,stroke,sw){if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=sw;c.strokeStyle=stroke;c.stroke()}}
function line(p,fill,stroke,sw=1,close=true){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(close)c.closePath();paint(fill,stroke,sw)}
function seg(x,y,X,Y,color,width=1){line([[x,y],[X,Y]],null,color,width,false)}
function grad(x,y,x1,y1,colors){let g=c.createLinearGradient(x,y,x1,y1);colors.forEach((clr,i)=>g.addColorStop(i/(colors.length-1),clr));return g}
function halo(x,y,r,colors){let g=c.createRadialGradient(x,y,0,x,y,r);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));circle(x,y,r,g)}
function star(x,y,r,color,arms=4,thin=.24){
 line(Array.from({length:arms*2},(_,i)=>{let a=pi*i/arms,b=i%2?thin:1;return [x+Math.sin(a)*b*r,y+Math.cos(a)*b*r*(arms===4?1.32:1)]}),color)
}
function lettering(s,x,y,size,clr,limit=900,spacing=0){
 c.textAlign='center';c.textBaseline='middle';if('letterSpacing'in c)c.letterSpacing=spacing+'px';
 do{c.font='700 '+size--+'px MaruBuri,serif'}while(c.measureText(s).width>limit&&size>24)
 c.fillStyle=clr;c.fillText(s,x,y,limit);if('letterSpacing'in c)c.letterSpacing='0px'
}
function at(n,fn,offset=0){for(let i=0;i<n;i++)group(0,0,(i+offset)*TAU/n,()=>fn(i))}
const ink='#071d28',brass='#ce9951',gold='#ffdb8a',ivory='#fff2c0';
function frame(){
 c.fillStyle=grad(0,0,0,1420,['#071f29','#154548','#113539','#193e3a','#083032']);c.fillRect(0,0,1000,1420);
 halo(C,H,615,['#4f7961','#47817c55','#00364100']);
 for(let i=0;i<1250;i++){
  let x=rand()*1000,y=rand()*1420;
  c.globalAlpha=.12+.57*rand();
  if(i%24===0)star(x,y,rand()*5+2,gold);else circle(x,y,.3+rand()*1.55,ivory);
 }
 c.globalAlpha=1;
 for(let i=0;i<4;i++)group(i%2?1000:0,i>1?1420:0,0,()=>{
  c.scale(i%2?-1:1,i>1?-1:1);
  seg(20,20,501,20,brass,2);seg(20,20,20,712,brass,2);
  seg(78,33,501,33,'#e7bf77ae',1.5);seg(33,78,33,712,'#e7bf77ae',1.5);
  c.beginPath();c.arc(33,33,45,0,pi/2);paint(null,brass,2);
  star(49,49,14,gold);star(95,33,5,gold);star(33,95,5,gold);
 });
 for(let s of [-1,1])group(C,92,0,()=>{
  c.scale(s,1);seg(186,0,311,0,brass,1.6);star(184,0,7,gold);circle(317,0,2.8,gold)
 });
 lettering('순례 수첩  ·  완주 기념',C,92,30,gold,334,4.1);
}
function woods(){
 halo(669,1333,306,['#ffbe65aa','#c6834030','#ffa84300']);
 const ridge=(y,a,b,color)=>{const p=[[0,1420]];for(let x=0;x<=1000;x+=10)p.push([x,y+a*Math.cos(b+x/145)+.24*a*Math.cos(x/44+b)+rand()*5]);p.push([1000,1420]);line(p,color)};
 ridge(1293,29,2.8,'#38665d');ridge(1323,32,4.5,'#1f514a');ridge(1356,48,0,'#0e3938');
 function fir(x,y,h,color){group(x,y,0,()=>{seg(0,0,0,-h,color,h*.019);
 for(let i=1;i<11;i++){
  const yy=-h+i*h*.085,rr=h*i*.018;
  line([[0,yy-h*.14],[-rr*(.7+rand()*.45),yy+rand()*5],[-rr*.51,yy-3],[0,yy+5],[rr*.56,yy-3],[rr*(.62+rand()*.55),yy+2]],color)
 }})}
 for(let i=0;i<125;i++){
  let x=rand()*1000,edge=Math.abs((x-C)/500);
  if(x<695||x>835)fir(x,1358+25*rand()-edge**3*122,(15+rand()*74)*(.45+edge),'#103d39')
 }
 group(775,1325,0,()=>{
  c.fillStyle='#f3cf81';c.fillRect(-34,-49,68,51);
  line([[-41,-47],[-9,-72],[11,-49],[41,-49],[11,-73],[-10,-74]],'#74432e');
  line([[-34,-48],[-10,-69],[10,-48]],'#f8dfa1');
  c.fillStyle='#bc7542';c.fillRect(9,-48,25,48);
  c.fillStyle='#ffebae';c.fillRect(-19,-87,17,31);
  line([[-23,-85],[-11,-112],[2,-85]],'#783f27');
  seg(-11,-125,-11,-107,ivory,2.6);seg(-17,-119,-5,-119,ivory,2.4);
  function arch(x,y,w,h,lit){c.fillStyle=lit;c.fillRect(x-w/2,y,w,h);circle(x,y,w/2,lit)}
  arch(-11,-79,6,9,'#704224');arch(-11,-27,15,27,'#573929');arch(-11,-27,10,27,'#ffed99');
  arch(17,-30,5,15,'#ffeda6');arch(27,-30,5,15,'#ffeda6')
 });
 line([[0,1420],[0,1310],[188,1341],[341,1367],[535,1332],[691,1306],[786,1311],[1000,1210],[1000,1420]],'#143c33');
 c.beginPath();c.moveTo(769,1310);c.bezierCurveTo(697,1348,359,1321,442,1420);c.lineTo(525,1420);c.bezierCurveTo(385,1341,715,1353,764,1310);paint(grad(0,1310,0,1420,['#ffdb80','#ad813c','#876539']));
 for(let i=0;i<140;i++){
  const x=rand()*1000,k=Math.abs((x-C)/500);
  if(x<390||x>857)fir(x,1420+rand()*38-65*k*k,25+rand()*k*k*200,'#061f23')
 }
 for(let j=0;j<500;j++){
  let x=rand()*1000,y=1321+rand()*98;
  if(y>1360-(x-300)*.08)circle(x,y,rand()*2,j%2?'#f8cd6475':'#f1ce9780')
 }
}
function jewel(y,r,col){
 line([[0,y-r],[-r*.54,y],[0,y+r],[r*.54,y]],col,ink,3);
 line([[0,y-r*.8],[-r*.4,y],[0,y+r*.4]],'#fffcad70');
}
function glass(stars=4){
 const glaze=['#256273','#136957','#2c5580','#9b3c34','#147579','#33656c','#a54c31','#385c84','#308478','#285573','#116153','#824648'];
 const metal=grad(0,-457,0,457,['#ffe3a3','#a6723c','#f4c46b','#825827','#fbd79d']);
 circle(0,0,456,'#061e24',metal,4);
 circle(0,0,449,'#184c52','#756542',1.6);
 at(96,i=>{
   const p=(r,a)=>[Math.sin(a)*r,-Math.cos(a)*r],a=pi/96;
   line([p(428,-a),p(448,-a),p(448,a),p(428,a)],i%4===0?'#ab6330':i%2?'#25565e':'#1a413e',ink,2);
   if(i%4===0)star(0,-438,6,gold);else circle(0,-438,2,i%2?'#caa762':'#f1d484')
 });
 circle(0,0,428,ink,metal,3);
 at(12,(i)=>{
  const tone=glaze[i],q=pi/12;
  const p=(r,t)=>[r*Math.sin(t),-r*Math.cos(t)];
  line([p(82,0),p(295,-q),p(417,-q),p(424,0),p(417,q),p(295,q)],tone,ink,7);
  for(let s of [-1,1]){
   const pieces=[[p(242,0),p(307,s*q),p(238,s*q)],[p(297,s*q),p(420,s*q),p(424,s*.05)],[p(335,s*q),p(419,s*.14),p(424,0)]];
   pieces.forEach((piece,j)=>line(piece,j===1?'#2f7880':j===0?'#18736a':'#75552c',ink,3))
  }
 });
 at(12,i=>{
  c.beginPath();c.moveTo(0,-413);c.bezierCurveTo(-25,-386,-18,-354,0,-342);c.bezierCurveTo(18,-354,25,-386,0,-413);paint('#ac6626',ink,5);
  jewel(-390,19,'#ffc657');jewel(-297,28,i%3?'#ef9a37':'#ef633b');jewel(-257,15,'#ffdb80')
 },.5);
 for(let r of [222,228,237])circle(0,0,r,r===222?null:undefined,r===237?metal:ink,r===237?3:6);
 circle(0,0,231,'#152f3d','#be8747',2.6);
 at(48,i=>{jewel(-223,7,i%2?'#1f7669':'#e1ae52')});
 at(4,i=>{
   c.beginPath();c.moveTo(0,-227);c.bezierCurveTo(-60,-193,-52,-137,0,-83);c.bezierCurveTo(52,-137,60,-193,0,-227);paint('#175e63',metal,2);
   jewel(-177,41,i<stars?'#f19737':'#316175');jewel(-116,20,i<stars?'#a4cabb':'#294c5a');
   jewel(-159,8,i<stars?'#fff999':'#698e94');
 });
 circle(0,0,85,ink,metal,3);
 at(24,i=>{line([[0,-81],[-10,-49],[10,-49]],i%2?'#f8b33c':'#b96823',ink,2)});
 circle(0,0,60,'#092d31',gold,4);
 circle(0,0,53,null,brass,1.5);
 star(0,0,47,'#305353',8,.63);
}
function light(){
 halo(0,0,114,['#fcba00a8','#ffbe3920','#ffc15600']);
 const pale=grad(0,-43,0,43,['#fff7ce','#f9d379','#ffeab9']);
 line([[-6,-38],[6,-38],[6,-16],[30,-16],[30,-5],[6,-5],[6,38],[-6,38],[-6,-5],[-30,-5],[-30,-16],[-6,-16]],pale,'#fcb944',1.6);
}
function fade(t){return Math.min(1,Math.max(0,t))}
function texture(k){
 const pat=document.createElement('canvas');pat.width=320;pat.height=320;const dest=pat.getContext('2d');
 const d=dest.createImageData(320,320);
 for(let i=0;i<d.data.length;i+=4){d.data[i]=d.data[i+1]=d.data[i+2]=rand()*255;d.data[i+3]=25}
 dest.putImageData(d,0,0);k.save();k.fillStyle=k.createPattern(pat,'repeat');k.globalCompositeOperation='overlay';k.fillRect(0,0,1000,1420);k.restore();
}
let background,seal,active=-1;
function render(){
 seed=17;const bg=layer();c=bg;
 frame();woods();group(C,H,0,glass);
 for(let t of tiles)group(t.x,t.y,0,()=>{
   const r=t.r;
   circle(0,0,r+10,ink);circle(0,0,r+6,'#122931',grad(0,-r,0,r,['#fee6a5','#a27734','#e0b353']),3.1);
   circle(0,0,r+1,'#0a212a',gold,1.6);
 });
 for(let i of [-1,1])group(C,H,0,()=>{
   c.scale(i,1);
   for(let j=0;j<5;j++)star(285+40*j,-420+31*j,4+(j%3)*3,'#fadd96');
   star(371,328,9,'#ffda86');star(400,295,5,'#fddb86');
 });
 for(let i of [0,1,2,3])group(i%2===1?1000:0,i>1?1420:0,0,()=>{
  c.scale(i%2?-1:1,i>1?-1:1);
  seg(20,20,501,20,brass,2);seg(20,20,20,712,brass,2);
  seg(78,33,501,33,'#e7bf77ce',1.5);seg(33,78,33,712,'#e7bf77ce',1.5);
  c.beginPath();c.arc(33,33,45,0,pi/2);paint(null,brass,2);
  star(49,49,14,gold);star(95,33,5,gold);star(33,95,5,gold);
 });
 texture(bg);background=bg.canvas;
 seal=tiles.map(({i,r})=>{
  const b=layer(2*r,2*r),w=atlas.naturalWidth/4;
  b.beginPath();b.arc(r,r,r,0,TAU);b.clip();
  const tile=i<12?i:S.stamps.findIndex(s=>s.id===items[i].id);
  if(tile<0){Trail.draw(b,items[i],r,r,2*r);return b.canvas}
  b.drawImage(atlas,tile%4*w+4,Math.floor(tile/4)*w+4,w-8,w-8,0,0,2*r,2*r);
  return b.canvas
 });
 c=ctx;ctx.scale(scale,scale)
}
function draw(t){
 c.drawImage(background,0,0,1000,1420);
 const name=getName();
 lettering(name+'의 장미창',500,168,79,'#fff3ce',796,1);
 for(let {x,y,i,r} of tiles){
  const f=fade((t-170*order.indexOf(i))/440);
  if(f<1||i===active){
   c.save();c.globalAlpha=i===active?1:4*f*(1-f);
   halo(x,y,r+38,['#fff9ae','#ffe580','#ffbe3800']);c.restore()
  }
  c.save();c.globalAlpha=.1+.9*f;c.drawImage(seal[i],x-r,y-r,2*r,2*r);
  c.restore();
  if(f>0&&f<1){c.globalAlpha=4*f*(1-f);star(x+r*.64,y-r*.65,28,ivory);c.globalAlpha=1}
 }
 c.save();const g=fade((t-2930)/740);
 c.globalAlpha=.25+g*.75;group(C,H,0,light);c.restore();
 if(g>0&&g<1){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.72*Math.sin(pi*g);
  halo(C,H,96+g*400,['#fffab9','#ffe29977','#e9a85000']);c.restore()
 }
 c.save();c.globalAlpha=g;
 if(active<0)lettering('열두 가지 활동과 네 곳의 발자취',C,1190,34,'#f9de9d',612,.8);
 else lettering(items[active].name,C,1190,36,'#fff6d1',615,0);
 for(let s of [1,-1])star(500+326*s,1190,8,gold);
 c.restore();
}

function board(n){
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,canvas.width,canvas.height);
 ctx.scale(canvas.width/960,canvas.height/960);ctx.translate(480,480);
 glass(Math.floor(n/4));
 for(let i=0;i<4;i++)group(0,0,i*pi/2,()=>{
  if(i>=Math.floor(n/4))return;
  halo(0,-178,76,['#fff6b1','#ffad2899','#e79f2900']);star(0,-178,28,ivory)
 });
 ctx.globalAlpha=n===16?1:.48;light();ctx.globalAlpha=1;
}
function night(){
 ctx.scale(canvas.width/1000,canvas.height/780);
 ctx.translate(0,-640);
 ctx.fillStyle=grad(0,640,0,1420,['#0b292b','#0b3032','#17484a','#28605a']);ctx.fillRect(0,640,1000,780);
 halo(761,1260,305,['#fbc56170','#ffc25523','#ffc15500']);
 for(let i=0;i<470;i++){
  ctx.globalAlpha=.14+.55*rand();circle(rand()*1000,640+720*rand(),.65+rand()*1.35,ivory);
 }
 ctx.globalAlpha=1;woods();
}
return {board,night,render,draw,highlight:i=>{active=i;draw(5000)}};
}
function position(i){const t=tiles[i];return 'left:'+(50+(t.x-C)/9.6)+'%;top:'+(50+(t.y-H)/9.6)+'%'}
function paintBoard(canvas,n){painter(canvas).board(n)}
async function poster(canvas,scale,items,order,getName){
 const img=new Image();img.src='pilgrim-seals.webp';
 await Promise.all([img.decode(),document.fonts.load('700 44px MaruBuri'),Trail.prepare(items)]);
 canvas.width=1000*scale;canvas.height=1420*scale;
 const scene=painter(canvas,scale,img,items,order,getName);scene.render();
 return scene;
}
async function complete(items,order,getName){
 const out=document.createElement('canvas');
 const p=await poster(out,1.5,items,order,getName);p.draw(5000);return out;
}
function play(items,order,openMemory,last){
 const dialog=document.createElement('dialog');
 dialog.className='rose-celebration';
 dialog.setAttribute('aria-label','순례 완주 기념 장미창');
 dialog.innerHTML=`<div class="rose-pad">
  <button aria-label="닫기" class="rose-x icon-btn" autofocus>${icon('close',23)}</button>
  <button aria-label="장미창 불빛 다시 보기" class="rose-replay icon-btn" disabled>${icon('refresh',21)}</button>
  <canvas role="img" aria-label="모든 도장에 불이 들어온 장미창" width="1000" height="1420"></canvas>
  <div class="rose-control"><label>반 이름<input maxlength="14" autocomplete="off" placeholder="우리 반"></label>
  <div><button class="rose-again" aria-label="엔딩 보기 · 이 기기의 사진과 글을 함께 봐요" disabled>${icon('play',17)} 엔딩 보기</button><button class="rose-save" disabled>${icon('save',18)} 그림 저장</button></div>
  <button class="rose-last">${icon('camera',20)} ${last?'마지막 도장에 추억 남기기':'도장과 추억 보기'}</button>
  <p role="status"></p></div></div>`;
 const q=sel=>dialog.querySelector(sel),field=q('input'),canvas=q('canvas'),status=q('p'),again=q('.rose-again'),save=q('.rose-save');
 field.value=local.pilgrimClass||'';
 const name=()=>field.value.trim()||'우리 반';
 const close=()=>dialog.close();
 let timer=0,frame=0;
 const stop=()=>{clearTimeout(timer);cancelAnimationFrame(frame)};
 q('.rose-x').onclick=close;
 q('.rose-last').onclick=()=>{close();if(last)openMemory(last)};
 dialog.onclick=e=>{if(e.target===dialog)close()};
 field.onchange=()=>{local.pilgrimClass=field.value.trim();if(!persist())status.textContent='반 이름을 이 기기에 저장하지 못했어요.'};
 document.body.append(dialog);dialog.showModal();
 window.addEventListener('popstate',close,{once:true});
 dialog.addEventListener('close',()=>{stop();window.removeEventListener('popstate',close);dialog.remove()},{once:true});
 poster(canvas,1,items,order,name).then(p=>{
  if(!dialog.open)return;
  function finish(){stop();p.highlight(-1)}
  function replay(){
   stop();
   if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}
   const start=performance.now();
   const tick=now=>{if(!dialog.open)return;p.draw(now-start);if(now-start<3700)frame=requestAnimationFrame(tick)};
   tick(start);
  }
  canvas.onclick=e=>{
   const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1000/b.width,y=(e.clientY-b.top)*1420/b.height;
   const tile=tiles.find(t=>Math.hypot(t.x-x,t.y-y)<t.r+8);if(!tile)return;
   stop();p.highlight(tile.i);timer=setTimeout(finish,2600);
  };
  const loop=q('.rose-replay');
  loop.disabled=again.disabled=save.disabled=false;loop.onclick=replay;field.oninput=finish;
  again.onclick=()=>{finish();PilgrimReel.open(items,()=>{if(dialog.open)replay()})};
  save.onclick=async()=>{
   finish();save.disabled=true;
   try{
    const title=name();
    const c=await complete(items,order,()=>title);
    PilgrimBook.download(await PilgrimBook.encode(c,'image/png'),title+'의 장미창.png');
    c.width=0;
   }catch{status.textContent='그림을 저장하지 못했어요. 다시 시도해 주세요.'}
   finally{save.disabled=false}
  };
  replay();
 }).catch(()=>{status.textContent='장미창을 불러오지 못했어요. 연결을 확인해 주세요.'});
}
return {position,paintBoard,complete,play,night:canvas=>painter(canvas).night()};
})();
