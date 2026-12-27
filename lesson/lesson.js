'use strict';
const art=window.FEEL_ART.flatMap(work=>{
  const meta=window.LESSON_WORKS[work.id];
  const m=work.ko.w.match(/([가-힣]+) (\d+):(\d+)~(\d+)/);
  if(!meta||!m)return [];
  return [{...work.ko,...meta,id:work.id,ref:[m[1],+m[2],+m[3],+m[4]],url:work.p+'#'+work.h}];
});
const fromPage=new URLSearchParams(location.search).get('from');
if(fromPage==='home'){
  const back=document.getElementById('return');
  back.href='index.html';back.textContent='← 질문과 대화';
}else if(fromPage==='library'){
  const back=document.getElementById('return');
  back.href='library.html';back.textContent='← 자료 길잡이';
}
let ocrReady;
function initOCR(){
  if(!ocrReady){
    const code=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src='lesson/ocr/tesseract.min.js';
      script.onload=resolve;script.onerror=reject;document.head.appendChild(script);
    });
    const language=fetch('lesson/ocr/kor.bin').then(r=>{
      if(!r.ok)throw new Error('language unavailable');
      return r.arrayBuffer();
    });
    ocrReady=Promise.all([code,language]).then(([,bytes])=>new Uint8Array(bytes))
      .catch(error=>{ocrReady=null;throw error;});
  }
  return ocrReady;
}
const el=id=>document.getElementById(id);
const say=(id,s)=>el(id).textContent=s;
const action=(id,fn)=>el(id).addEventListener('click',fn);
const initial=art.find(a=>a.id==='christmas-scene1')||art[0];
function picture(id,a){
  el(id).src=a.image;
  el(id).alt=a.alt;
}
picture('cover',initial);say('quote',initial.q);
function matches(p){
 return art.filter(({ref:[book,c,s,e]})=>p[0]===book&&p[1]===c&&p[2]<=e&&p[3]>=s);
}
let lookupVersion=0;
const notice=s=>{
 lookupVersion++;
 say('note',s);el('note').hidden=!s;el('related').hidden=true;el('sceneResults').hidden=true;el('roomResults').hidden=true;
};
const add=(tag,text,cls)=>{
 const e=document.createElement(tag);
 if(text)e.textContent=text;
 if(cls)e.className=cls;
 return e;
};
// 2026-12-27 지훈 님 요청(12-25 11:24 자료실과 잇기), Claude. 장면마다 맞는 자료를 보여 준다.
// 장면 이름만 한눈에 늘어놓고 첫 장면 하나만 펼친다. 나머지는 접어 둔다(지훈 님 12-15 “너무 길어요 · 핵심이 눈에 잘 안 들어와요”).
function roomItem(item){
 const a=add('a','',!item.im?'item bare':item.wide?'item wide':'item'),b=add('span');
 a.href=item.href;a.target='_blank';a.rel='noopener noreferrer';
 if(item.im){
  const img=add('img');
  // 사진 창고는 우리 사이트에서 부른 것만 내준다. referrerPolicy를 no-referrer로 두면 사진이 막힌다(12-28 올린 뒤 직접 열어 보고 고침).
  img.alt='';img.loading='lazy';img.src=item.im;
  img.onerror=()=>{img.remove();a.className='item bare'};
  a.append(img);
 }
 b.append(add('strong',item.title),add('small',item.when),add('span',item.say));
 a.append(b);
 return a;
}
// 절기 그림은 본문에 꼭 맞춰 고른 것이라 맨 위에 둔다. 누르면 아이와 함께 볼 질문이 나온다.
function artRow(a){
 const b=add('button','','item'),img=add('img'),t=add('span');
 b.type='button';img.src=a.image;img.alt='';
 t.append(add('strong',a.t),add('small','그림과 질문'),add('span',a.q));
 b.append(img,t);b.onclick=()=>result(a);
 return b;
}
function roomFold(label,items){
 const d=add('details','','fold');
 d.append(add('summary',label),...items.map(roomItem));
 return d;
}
function showRoom(passages,room,rows,paintings){
 const count=room.scenes.reduce((n,s)=>n+s.items.length,0);
 say('roomTitle',refsLabel(passages));
 say('roomSum',!room.near?'장면마다 이어 볼 자료 '+count+'점':
  (paintings.length?'':'이 절에 이은 자료는 아직 없어요. ')+'같은 장의 다른 장면에는 자료 '+count+'점이 있어요.');
 el('roomArt').replaceChildren(...paintings.slice(0,2).map(artRow));
 el('roomScenes').replaceChildren(...room.scenes.map((s,n)=>{
  const d=add('details','','scene'),m=add('summary'),now=s.items.filter(i=>!i.first),first=s.items.filter(i=>i.first);
  d.name='room';d.open=!n&&!room.near;
  m.append(add('strong',s.title),add('small',(passages.length>1?s.ch+(s.name==='시편'?'편 ':'장 '):'')+(s.a===s.b?s.a:s.a+'~'+s.b)+'절'),add('i',s.items.length+'점'));
  d.append(m,add('p',s.line),...now.slice(0,3).map(roomItem));
  if(now.length>3)d.append(roomFold('이 장면의 다른 자료 '+(now.length-3)+'점',now.slice(3)));
  if(first.length)d.append(roomFold('선생님이 먼저 읽어 보시면 좋은 자료 '+first.length+'점',first));
  if(!now.length)d.lastChild.open=true;
  return d;
 }));
 say('roomRest',room.rest.length&&!room.near?'따로 이은 자료가 없는 장면  ·  '+room.rest.map(s=>s.title).join(', '):'');
 el('roomRest').hidden=!el('roomRest').textContent;
 const outside=(label,href)=>{
  const a=add('a');
  a.href=href;a.target='_blank';a.rel='noopener noreferrer';
  a.append(add('span',label),add('span','↗'));
  return a;
 };
 el('roomMore').replaceChildren(...room.more.map(m=>outside('자료실에서 '+m.label+' 더 보기',m.href)));
 if(rows.length){
  const d=add('details','','fold');
  d.append(add('summary','성경 장면 카드 '+rows.length+'개'+(rows.some(r=>r.draft)?'  ·  시안':'')),...rows.map(r=>outside(r.title,r.href)));
  el('roomMore').append(d);
 }
 if(paintings.length>2){
  const b=add('button','그림과 질문 '+paintings.length+'점 모두 보기 →');
  b.type='button';b.onclick=()=>browse(paintings);
  el('roomMore').append(b);
 }
 el('roomResults').hidden=false;
 el('roomResults').scrollIntoView({block:'start'});
}
function showScenes(p,rows,paintings){
 say('sceneTitle',refLabel(p)+' · 장면 카드 '+rows.length+'개');
 el('sceneDraft').hidden=!rows.some(item=>item.draft);
 const list=el('sceneLinks');
 list.replaceChildren();
 for(const item of rows){
  const a=document.createElement('a');
  a.href=item.href;a.target='_blank';a.rel='noopener noreferrer';
  const label=document.createElement('small'),title=document.createElement('strong');
  label.textContent=item.label;title.textContent=item.title;
  const arrow=document.createElement('span');
  arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
  a.append(label,title,arrow);list.append(a);
 }
 if(paintings.length){
  const b=document.createElement('button');
  b.type='button';b.textContent='그림과 질문 '+paintings.length+'점 보기 →';
  b.onclick=()=>paintings.length===1?result(paintings[0]):browse(paintings);
  list.append(b);
 }
 el('sceneResults').hidden=false;
 el('sceneResults').scrollIntoView({block:'nearest'});
}
// passages: 보통 하나. ‘스가랴 5·6장’처럼 한 쪽에 두 장이 걸치면 둘을 함께 찾는다.
async function lookupPassage(passages,confirmed){
 notice('');
 const version=lookupVersion,p=passages[0];
 const paintings=[...new Set(passages.flatMap(matches))];
 say('note','본문에 맞는 자료를 찾고 있어요…');el('note').hidden=false;
 const [found,room]=await Promise.all([Promise.all(passages.map(lessonScenes.find)),lessonRoom.find(passages)]);
 if(lookupVersion!==version)return;
 const rows=found.some(r=>r)?found.flatMap(r=>r||[]):null;
 el('note').hidden=true;
 if(room?.scenes.length){
  showRoom(passages,room,rows||[],paintings);
  return;
 }
 if(rows?.length){
  showScenes(p,rows,paintings);
  return;
 }
 if(paintings.length){
  if(!confirmed){
   say('progress','읽은 장절이 맞으면 ‘자료 찾기’를 눌러 주세요.');
   el('verse').scrollIntoView({block:'nearest'});
  }else if(paintings.length>1||!p[4])browse(paintings);
  else result(paintings[0]);
  return;
 }
 const item=overview(p);
 say('unavailable',rows&&room?'이 본문에 이은 자료는 아직 없어요.':'자료 목록을 불러오지 못했어요. 잠시 후 ‘자료 찾기’를 다시 눌러 주세요.');
 say('overviewTitle',item.title+' 보기');
 el('overview').href=item.href;
 el('related').hidden=false;
 el('related').scrollIntoView({block:'nearest'});
}
el('verse').addEventListener('input',()=>{
 notice('');
 if(!el('candidates').childElementCount)el('scan').hidden=true;
});
function selectRef(ref){
 el('verse').value=ref;
 return lookupPassage(parseAll(ref),false);
}
let current=null,loading=false;
function start(){
 el('found').hidden=true;el('start').hidden=false;window.scrollTo(0,0);
}
function clear(){
 start();if(loading)return;
 el('scan').hidden=true;el('samplePreview').removeAttribute('src');el('verse').value='';notice('');
}
action('back',clear);
function result(a){
 current=a;el('found').hidden=false;el('start').hidden=true;notice('');
 picture('painting',a);say('match',a.w);say('question',a.q);say('intro',a.l);say('caution',a.c);
 el('guide').hidden=!a.c;
 say('artist',a.a);say('credit','사진: '+a.credit);say('title',a.t);
 el('src').href=a.url;window.scrollTo(0,0);el('question').focus({preventScroll:true});
}
function browse(items=art){
 lookupVersion++;el('note').hidden=true;
 const list=el('catalog');list.replaceChildren();
 el('pick').querySelector('h2').textContent=items.length===art.length?'절기 그림 '+art.length+'점':'그림을 골라 주세요';
 for(const a of items){
  const b=document.createElement('button');
  for(const text of [refLabel(a.ref),a.t]){const s=document.createElement('span');s.textContent=text;b.append(s)}
  b.onclick=()=>{el('pick').close();result(a)};list.append(b);
 }
 el('pick').showModal();el('pick').scrollTop=0;
}
action('browse',()=>browse());
action('rights',()=>el('info').showModal());
for(const dialog of document.querySelectorAll('dialog')){
 dialog.querySelector('button').onclick=()=>dialog.close();
}
el('lookup').onsubmit=e=>{
 e.preventDefault();if(loading)return;
 const p=parseAll(el('verse').value);
 if(!p){notice('책 이름과 장절을 확인해 주세요. 예) 아모스 4장, 요 1:5, 누가복음 2장 8절');return}
 lookupPassage(p,true);
};
action('show',()=>{
 picture('big',current);say('stageCredit',current.t+'  ·  사진: '+current.credit);
 say('ask',current.q);el('ask').hidden=true;say('reveal','질문 보기');
 el('site').hidden=true;el('stage').hidden=false;el('reveal').focus();
});
action('reveal',()=>{
 el('ask').hidden=!el('ask').hidden;
 say('reveal',el('ask').hidden?'질문 보기':'그림만 보기');
});
action('exit',()=>{el('site').hidden=false;el('stage').hidden=true;el('show').focus()});
document.addEventListener('keydown',e=>{
 if(!el('stage').hidden&&e.key==='Escape'){e.preventDefault();el('exit').click()}
});
function lock(flag){
 loading=flag;for(const id of ['browse','photo','find','verse','sample'])el(id).disabled=flag;
}
// 2026-12-25 지훈 님 요청(사진 인식), Claude: 책장은 한쪽이 접히거나 그늘져서 글자가 통째로 날아가곤 한다.
// 칸마다 종이 밝기를 재어 고르게 펴 준 뒤에 읽는다. 사진은 이 화면 안에서만 쓴다.
function evenLight(canvas){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,k=Math.max(24,Math.round(w/28));
 const data=ctx.getImageData(0,0,w,h),px=data.data,gw=Math.ceil(w/k),gh=Math.ceil(h/k);
 const gray=new Uint8Array(w*h),paper=new Float32Array(gw*gh);
 for(let i=0,j=0;j<gray.length;i+=4,j++)gray[j]=(px[i]*77+px[i+1]*150+px[i+2]*29)>>8;
 for(let gy=0;gy<gh;gy++)for(let gx=0;gx<gw;gx++){
  const count=new Uint32Array(256);let n=0;
  for(let y=gy*k;y<Math.min(h,gy*k+k);y+=2)for(let x=gx*k;x<Math.min(w,gx*k+k);x+=2){count[gray[y*w+x]]++;n++;}
  let v=255,left=n*0.2;
  while(v>0&&(left-=count[v])>0)v--;
  paper[gy*gw+gx]=Math.max(40,v);
 }
 for(let y=0,j=0;y<h;y++){
  const fy=Math.min(gh-1,Math.max(0,y/k-0.5)),y0=Math.floor(fy),y1=Math.min(gh-1,y0+1),ty=fy-y0;
  for(let x=0;x<w;x++,j++){
   const fx=Math.min(gw-1,Math.max(0,x/k-0.5)),x0=Math.floor(fx),x1=Math.min(gw-1,x0+1),tx=fx-x0;
   const p=(paper[y0*gw+x0]*(1-tx)+paper[y0*gw+x1]*tx)*(1-ty)+(paper[y1*gw+x0]*(1-tx)+paper[y1*gw+x1]*tx)*ty;
   const v=Math.min(255,gray[j]*245/p),i=j*4;
   px[i]=px[i+1]=px[i+2]=v;
  }
 }
 ctx.putImageData(data,0,0);
}
async function readImage(blob,isSample=false){
 if(loading)return;
 clear();lock(true);
 el('candidates').replaceChildren();
 el('scan').hidden=false;el('samplePreview').hidden=!isSample;
 say('progress','이 기기에서 글자를 읽고 있어요. 처음에는 준비 시간이 조금 걸려요.');
 let worker,timer,now='장절을 찾고 있어요';
 try{
  const img=await createImageBitmap(blob);
  const canvas=document.createElement('canvas');
  const scale=Math.min(2,1950/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();
  if(isSample)el('samplePreview').src=canvas.toDataURL();
  const stop=new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),75000)});
  const data=await Promise.race([initOCR(),stop]);
  worker=await Promise.race([Tesseract.createWorker([{code:'kor',data}],1,{
    workerBlobURL:false,workerPath:'lesson/ocr/reader.js',cacheMethod:'none',errorHandler:()=>{},
    logger:o=>{if(o.status==='recognizing text')say('progress',now+'… '+Math.round(o.progress*100)+'%')}
  }),stop]);
  // 2026-12-25 지훈 님 요청(“제대로 인식이 되는지조차 의문이네요”), Claude.
  // 쪽머리를 못 알아보면 온 쪽을 두 번 읽다가 40초를 넘겨 ‘사진을 읽지 못했어요’로 끝났다.
  // 이제 쪽 맨 위 → 맨 위만 크게 → 위쪽 절반 → 아래쪽 절반 차례로 읽고, 장절이 나오면 바로 멈춘다.
  const line=canvas.width>canvas.height*4;
  const page=canvas.height>=canvas.width*0.8;
  const wide=n=>n/canvas.width;
  let seen='';
  const read=async (mode,ratio,from=0,to=1)=>{
   const buffer=document.createElement('canvas');
   buffer.width=Math.max(1,Math.round(canvas.width*ratio));
   buffer.height=Math.max(1,Math.round(canvas.height*ratio*(to-from)));
   buffer.getContext('2d').drawImage(canvas,0,canvas.height*from,canvas.width,canvas.height*(to-from),0,0,buffer.width,buffer.height);
   if(!line)evenLight(buffer);
   const pictureData=new Uint8Array(await (await new Promise(resolve=>buffer.toBlob(resolve,'image/png'))).arrayBuffer());
   await worker.setParameters({tessedit_pageseg_mode:mode,user_defined_dpi:'180',
     tessedit_char_blacklist:"'‘’“”「」\"/;?\\|!"});
   const res=await worker.recognize(pictureData);
   seen+=res.data.text;
   return scanRefs(res.data.text);
  };
  // [읽는 방식, 크기, 어디부터, 어디까지, 화면에 보일 말]
  const steps=page?[
   ['11',Math.min(1,wide(1100)),0,0.2,'쪽 맨 위를 읽고 있어요'],
   ['6',Math.min(1.6,wide(1700)),0,0.09,'쪽 맨 위를 크게 다시 읽고 있어요'],
   ['11',Math.min(1,wide(1000)),0.16,0.55,'위쪽 절반을 읽고 있어요'],
   ['11',Math.min(1,wide(1000)),0.52,1,'아래쪽 절반을 읽고 있어요']
  ]:line?[
   // 한 줄짜리 사진에서 콜론이 숫자로 뭉개지면 다른 글자 크기로 다시 읽는다.
   ['7',Math.min(1,110/canvas.height),0,1,'글자를 읽고 있어요'],
   ...(canvas.height>110?[['7',Math.min(1,142/canvas.height),0,1,'크기를 바꿔 다시 읽고 있어요']]:[]),
   ['11',1,0,1,'글자를 하나씩 찾고 있어요'],
   ['7',0.58,0,1,'작게 줄여 다시 읽고 있어요']
  ]:[
   ['6',1,0,1,'글자를 읽고 있어요'],
   ['11',0.8,0,1,'글자를 하나씩 찾고 있어요']
  ];
  let refs=[],byText=false;
  for(const [mode,ratio,from,to,what] of steps){
   now=what;say('progress',what+'…');
   refs=await Promise.race([read(mode,ratio,from,to),stop]);
   if(refs.length&&!refs.guess)break;
   // 책 이름이 없거나 흐리면, 읽어 낸 본문 글이 성경 어느 장과 닮았는지 견주어 본다.
   const near=await Promise.race([lessonChapters.find(seen).catch(()=>[]),stop]);
   if(near.length){
    byText=!refs.some(r=>near.includes(r));
    if(byText)refs=near;
    refs.guess=false;
    break;
   }
   if(refs.length)break;
  }
  // 한 쪽에 걸친 두 장(‘스가랴 5·6장’)은 고르게 하지 않고 함께 찾는다.
  const both=!refs.guess&&refs.length===2?joinRefs(refs):'';
  if(!refs.length){
    say('progress',(/[가-힣]{2}/.test(seen)?'글자는 읽었는데 어느 본문인지 찾지 못했어요.':'사진에서 글자를 찾지 못했어요.')+' 쪽 맨 위의 ‘스가랴 5·6장’ 같은 곳이 나오게 찍거나 아래에 입력해 주세요.');
  }else if(both||refs.length===1&&!refs.guess){
    const ref=both||refs[0];
    say('progress',byText?'본문 글을 보고 찾았어요. 맞는지 확인해 주세요.':(isSample?'예시':'사진')+'에서 장절을 읽었어요.');
    await selectRef(ref);
  }else{
    say('progress',refs.guess?'혹시 이 본문인가요? 맞는 것을 골라 주세요.':'본문이 여럿 있어요. 하나를 골라 주세요.');
    for(const ref of refs){
      const b=document.createElement('button');b.textContent=ref;
      b.onclick=()=>selectRef(ref);
      el('candidates').append(b);
    }
  }
 }catch(error){
  say('progress',error?.message==='timeout'?'글자가 많아서 오래 걸려 멈췄어요. 책 이름과 장이 적힌 쪽 맨 위만 가까이 찍거나 아래에 입력해 주세요.':'사진을 읽지 못했어요. 다른 사진을 고르거나 아래에 직접 입력해 주세요.');
 }finally{
  clearTimeout(timer);
  if(worker)worker.terminate();
  lock(false);
  if(el('related').hidden&&el('sceneResults').hidden&&el('roomResults').hidden)el('scan').scrollIntoView({block:'nearest'});
 }
}
action('photo',()=>el('file').click());
el('file').onchange=()=>{
 const file=el('file').files[0];el('file').value='';if(file)readImage(file);
};
action('sample',async()=>{
 const cv=document.createElement('canvas');cv.width=930;cv.height=155;
 const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,930,155);c.fillStyle='#152344';
 await document.fonts.load('500 64px B');
 c.font='500 64px B';c.textAlign='center';c.fillText('요한복음 1:1~14',465,101);
 cv.toBlob(b=>readImage(b,true),'image/png');
});
