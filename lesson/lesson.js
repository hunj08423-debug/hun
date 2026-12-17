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
 say('note',s);el('note').hidden=!s;el('related').hidden=true;el('sceneResults').hidden=true;
};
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
async function lookupPassage(p,confirmed){
 notice('');
 const version=lookupVersion;
 const paintings=matches(p);
 say('note','본문과 겹치는 장면을 찾고 있어요…');el('note').hidden=false;
 const rows=await lessonScenes.find(p);
 if(lookupVersion!==version)return;
 el('note').hidden=true;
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
 say('unavailable',rows?'이 장절에 맞는 장면 카드와 그림은 아직 없어요.':'장면 목록을 불러오지 못했어요. 잠시 후 ‘자료 찾기’를 다시 눌러 주세요.');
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
 return lookupPassage(parse(ref),false);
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
 const p=parse(el('verse').value);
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
async function readImage(blob,isSample=false){
 if(loading)return;
 clear();lock(true);
 el('candidates').replaceChildren();
 el('scan').hidden=false;el('samplePreview').hidden=!isSample;
 say('progress','이 기기에서 글자를 읽고 있어요. 처음에는 준비 시간이 조금 걸려요.');
 let worker,timer;
 try{
  const img=await createImageBitmap(blob);
  const canvas=document.createElement('canvas');
  const scale=Math.min(2,1950/Math.max(img.width,img.height));
  canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();
  if(isSample)el('samplePreview').src=canvas.toDataURL();
  const stop=new Promise((resolve,reject)=>{timer=setTimeout(()=>reject(new Error('timeout')),40000)});
  const data=await Promise.race([initOCR(),stop]);
  worker=await Promise.race([Tesseract.createWorker([{code:'kor',data}],1,{
    workerBlobURL:false,workerPath:'lesson/ocr/reader.js',cacheMethod:'none',errorHandler:()=>{},
    logger:o=>{if(o.status==='recognizing text')say('progress','장절을 찾고 있어요… '+Math.round(o.progress*100)+'%')}
  }),stop]);
  const read=async (mode,ratio,portion=1)=>{
   const buffer=document.createElement('canvas');
   buffer.width=Math.max(1,Math.round(canvas.width*ratio));
   const fullHeight=Math.max(1,Math.round(canvas.height*ratio));
   buffer.height=Math.max(1,Math.round(fullHeight*portion));
   buffer.getContext('2d').drawImage(canvas,0,0,buffer.width,fullHeight);
   const pictureData=new Uint8Array(await (await new Promise(resolve=>buffer.toBlob(resolve,'image/png'))).arrayBuffer());
   await worker.setParameters({tessedit_pageseg_mode:mode,user_defined_dpi:'180',
     tessedit_char_blacklist:"'‘’“”「」\"/;?\\|!"});
   const res=await worker.recognize(pictureData);
   return scanRefs(res.data.text);
  };
  const line=canvas.width>canvas.height*4;
  // 성경 한 쪽은 쪽수와 장 제목이 있는 상단부터 읽는다. 본문을 세로로 압축하지 않는다.
  let refs=[];
  if(canvas.height>=canvas.width*0.8){
   refs=await Promise.race([read('11',Math.min(1,1100/canvas.width),0.20),stop]);
  }
  if(!refs.length)refs=await Promise.race([read(line?'7':'6',line?Math.min(1,110/canvas.height):1),stop]);
  // 한 줄짜리 사진에서 콜론이 숫자로 뭉개지면 다른 글자 크기로 다시 읽는다.
  if(!refs.length&&line&&canvas.height>110){
   refs=await Promise.race([read('7',Math.min(1,142/canvas.height)),stop]);
  }
  if(!refs.length)refs=await Promise.race([read('11',line?1:0.8),stop]);
  if(!refs.length&&line)refs=await Promise.race([read('7',0.58),stop]);
  if(!refs.length){
    say('progress','책 이름과 장을 찾지 못했어요. ‘아모스 4장’처럼 제목 부분만 가까이 찍거나 아래에 입력해 주세요.');
  }else if(refs.length===1){
    const ref=refs[0];
    say('progress',(isSample?'예시':'사진')+'에서 장절을 읽었어요.');
    await selectRef(ref);
  }else{
    say('progress','여러 본문을 찾았어요. 하나를 골라 주세요.');
    for(const ref of refs){
      const b=document.createElement('button');b.textContent=ref;
      b.onclick=()=>selectRef(ref);
      el('candidates').append(b);
    }
  }
 }catch{
  say('progress','사진을 읽지 못했어요. 다른 사진을 고르거나 아래에 직접 입력해 주세요.');
 }finally{
  clearTimeout(timer);
  if(worker)worker.terminate();
  lock(false);
  if(el('related').hidden&&el('sceneResults').hidden)el('scan').scrollIntoView({block:'nearest'});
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
