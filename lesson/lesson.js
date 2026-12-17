'use strict';
const art=window.FEEL_ART.flatMap(work=>{
  const meta=window.LESSON_WORKS[work.id];
  const m=work.ko.w.match(/([가-힣]+) (\d+):(\d+)~(\d+)/);
  if(!meta||!m)return [];
  return [{...work.ko,...meta,id:work.id,ref:[m[1],+m[2],+m[3],+m[4]],url:work.p+'#'+work.h}];
});
if(new URLSearchParams(location.search).get('from')==='library'){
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
const aliases={'창':'창세기','마':'마태복음','막':'마가복음','눅':'누가복음','요':'요한복음','행':'사도행전'};
const clean=s=>s.normalize('NFKC').replace(/[‐‑〜～–—−]/g,'~').replace(/[\t ]+/g,' ').trim();
function parse(s){
 const p=clean(s).replace(/\s/g,'').match(/^(창세기|마태복음|마가복음|누가복음|요한복음|사도행전|창|마|막|눅|요|행)(\d{1,3})(?:[:장](\d{1,3})절?(?:(?:~|-|부터)(\d{1,3})절?(?:까지)?)?|장)?$/);
 if(!p)return null;
 const [,book,ch,start,end]=p;
 const a=Number(start||1),b=Number(end||start||999);
 if(+ch<1||!a||a>b)return null;
 return [aliases[book]||book,+ch,a,b,!!start];
}
function refLabel([book,c,s,e,has=true]){
 return book+' '+c+(has?':'+s+(e===s?'':'~'+e):'장');
}
function matches(p){
 return art.filter(({ref:[book,c,s,e]})=>p[0]===book&&p[1]===c&&p[2]<=e&&p[3]>=s);
}
function scanRefs(text){
 const list=new Set();
 const re=/(?:^|[^가-힣])((?:창\s*세\s*기|마\s*태\s*복\s*음|마\s*가\s*복\s*음|누\s*가\s*복\s*음|요\s*한\s*복\s*음|사\s*도\s*행\s*전|창|마|막|눅|요|행)\s*\d{1,3}\s*(?:[:장]\s*\d{1,3}\s*절?(?:\s*(?:~|-|부터)\s*\d{1,3}\s*절?)?|장))(?!\s*(?:[:\d~;?'’/\-]|부터))/g;
 for(const m of clean(text).replace(/(\d);(?=\d)/g,'$1:').matchAll(re)){
  const p=parse(m[1]);if(p)list.add(refLabel(p));
 }
 return [...list];
}
const notice=s=>{say('note',s);el('note').hidden=!s};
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
 const list=el('catalog');list.replaceChildren();
 el('pick').querySelector('h2').textContent=items.length===art.length?'본문 30곳':'그림을 골라 주세요';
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
 if(!p){notice('책 이름과 장절을 하나만 입력해 주세요. 예) 요 1:5, 누가복음 2장 8절. 다른 본문은 ‘본문 30곳 보기’에서 확인하세요.');return}
 const sample=matches(p);
 if(!sample.length){notice('이 장절과 겹치는 그림은 아직 없어요. ‘본문 30곳 보기’에서 준비된 그림을 확인해 주세요.');return}
 if(sample.length>1||!p[4])browse(sample);else result(sample[0]);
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
  const read=async (mode,ratio)=>{
   const buffer=document.createElement('canvas');
   buffer.width=Math.round(canvas.width*ratio);buffer.height=Math.round(canvas.height*ratio);
   buffer.getContext('2d').drawImage(canvas,0,0,buffer.width,buffer.height);
   const pictureData=new Uint8Array(await (await new Promise(resolve=>buffer.toBlob(resolve,'image/png'))).arrayBuffer());
   await worker.setParameters({tessedit_pageseg_mode:mode,user_defined_dpi:'180',
     tessedit_char_blacklist:"'‘’“”「」\"/;?\\|!"});
   const res=await worker.recognize(pictureData);
   return scanRefs(res.data.text);
  };
  const line=canvas.width>canvas.height*4;
  let refs=await Promise.race([read(line?'7':'6',line?Math.min(1,110/canvas.height):1),stop]);
  if(!refs.length)refs=await Promise.race([read('11',line?1:0.8),stop]);
  if(!refs.length&&line)refs=await Promise.race([read('7',0.58),stop]);
  if(!refs.length){
    say('progress','장절을 정확히 읽지 못했어요. 성경 책 이름과 숫자를 한 줄로 가까이 찍거나 아래에 직접 입력해 주세요.');
  }else{
    say('progress',(isSample?'예시에서 ':'')+(refs.length>1?'여러 본문을 찾았어요. 하나를 골라 확인해 주세요.':'읽은 장절을 확인하고 ‘그림 찾기’를 눌러 주세요.'));
    if(refs.length===1){el('verse').value=refs[0]}
    else for(const ref of refs){
      const b=document.createElement('button');b.textContent=ref;
      b.onclick=()=>{el('verse').value=ref;el('verse').focus();notice('')};
      el('candidates').append(b);
    }
  }
 }catch{
  say('progress','사진을 읽지 못했어요. 다른 사진을 고르거나 아래에 직접 입력해 주세요.');
 }finally{
  clearTimeout(timer);
  if(worker)worker.terminate();

  lock(false);el('scan').scrollIntoView({block:'nearest'});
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
