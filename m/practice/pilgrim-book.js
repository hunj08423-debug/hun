'use strict';
// Keep personal photographs separate from the shared site data and localStorage.
const PilgrimBook=(()=>{
 let dbPromise;
 function db(){
  if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
   const r=indexedDB.open('cc.pilgrim.memories',1);
   r.onupgradeneeded=()=>r.result.createObjectStore('pages');
   r.onerror=()=>reject(r.error);
   r.onblocked=()=>reject(new Error('blocked'));
   r.onsuccess=()=>{const d=r.result;d.onversionchange=()=>{d.close();dbPromise=null};resolve(d)};
  }).catch(e=>{dbPromise=null;throw e});
  return dbPromise;
 }
 async function access(write,fn){
  const d=await db();
  return new Promise((resolve,reject)=>{
   const t=d.transaction('pages',write?'readwrite':'readonly');
   t.onabort=()=>reject(t.error);t.onerror=()=>reject(t.error);
   const request=fn(t.objectStore('pages'));
   t.oncomplete=()=>resolve(request.result);
  });
 }
 const fetchPage=id=>access(false,store=>store.get(id));
 const keys=()=>access(false,store=>store.getAllKeys());
 const encode=(canvas,type='image/jpeg',quality=.9)=>new Promise((resolve,reject)=>{
  canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('encode')),type,quality)
 });
 function download(file,name){
  const url=URL.createObjectURL(file),a=document.createElement('a');
  a.href=url;a.download=name.replace(/[\\/:*?"<>|]/g,'-');
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }
 async function photoImage(file){
  const img=new Image(),url=URL.createObjectURL(file);
  try{img.src=url;await img.decode();return img}finally{URL.revokeObjectURL(url)}
 }
 async function prepare(file){
  if(file.size>32*1024*1024)throw Error('32MB보다 작은 사진을 골라 주세요.');
  if(!/^image\/(png|jpeg|webp|heic|heif|avif)$/i.test(file.type))throw Error('JPG, PNG 등 휴대폰에서 열 수 있는 사진을 골라 주세요.');
  const img=await photoImage(file),ratio=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.round(img.naturalWidth*ratio));c.height=Math.max(1,Math.round(img.naturalHeight*ratio));
  const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
  x.drawImage(img,0,0,c.width,c.height);
  // Only pixels are kept. The selected file name and EXIF are never stored.
  const jpeg=await encode(c);c.width=0;return jpeg;
 }
 function fillPictures(parent,photos,editable,remove){
  parent.querySelectorAll('img').forEach(img=>URL.revokeObjectURL(img.src));
  parent.replaceChildren();
  photos.forEach((photo,i)=>{
   const frame=document.createElement('div'),pic=new Image();
   pic.alt='우리 반 사진 '+(i+1);pic.src=URL.createObjectURL(photo);frame.append(pic);
   if(editable){
    const b=document.createElement('button');b.type='button';b.ariaLabel='사진 '+(i+1)+' 빼기';
    b.innerHTML=icon('close',18);b.onclick=()=>remove(i);frame.append(b);
   }
   parent.append(frame)
  });
  parent.dataset.count=String(photos.length);
 }
 function edit(s,old,commit){
  const d=document.createElement('dialog');d.className='pp-editor';d.setAttribute('aria-label',s.name+' 추억 남기기');
  d.innerHTML=`<form class="pp-form">
   <header><button type="button" class="pe-close">취소</button><b>추억 남기기</b><button class="pe-save" type="submit">저장</button></header>
   <h2>${esc(s.name)}</h2>
   <div class="pp-photos" data-private></div>
   <button type="button" class="pe-choose">${icon('camera',21)} <span>사진 추가</span></button>
   <input hidden type="file" accept="image/*" multiple aria-label="사진 고르기">
   <label>${s.type==='place'?'다녀온 날':'활동한 날'}<input type="date" max="${dateKey()}" value="${esc(old?.day??local.stampDates?.[s.id]??'')}"></label>
   <label>기억하고 싶은 한마디<textarea data-private maxlength="90" rows="3" placeholder="오늘 무엇이 가장 기억에 남았나요?"></textarea></label>
   <p>사진과 글은 이 브라우저에만 남아요. 함께 쓰는 기기에서는 다른 사람도 볼 수 있어요. 아이들 사진은 허락을 받은 것만 골라 주세요.</p>
   <p role="status"></p>${old?'<button class="pe-delete" type="button">사진과 글 지우기</button>':''}
  </form>`;
  const q=t=>d.querySelector(t),file=q('[type=file]'),choose=q('.pe-choose'),pictures=q('.pp-photos'),field=q('textarea'),day=q('[type=date]'),status=q('[role=status]');
  let photos=[...(old?.photos||[])],busy=false;
  field.value=old?.text||'';
  function show(){
   fillPictures(pictures,photos,true,i=>{if(!busy){photos.splice(i,1);show()}});
   choose.hidden=photos.length===3;
   choose.querySelector('span').textContent='사진 추가 ('+photos.length+'/3)';
  }
  function lock(value){
   busy=value;
   d.querySelectorAll('button,textarea,input').forEach(x=>x.disabled=value);
  }
  choose.onclick=()=>file.click();
  file.onchange=async()=>{
   const files=[...file.files];file.value='';
   if(!files.length)return;
   if(files.length+photos.length>3){status.textContent='한 도장에 사진을 세 장까지 남길 수 있어요.';return}
   lock(true);status.textContent='사진을 준비하고 있어요.';
   try{
    const prepared=[];
    for(const f of files)prepared.push(await prepare(f));
    if(!d.open)return;
    photos.push(...prepared);show();status.textContent='';
   }catch(e){status.textContent=e.message.includes('주세요')?e.message:'사진을 읽을 수 없어요. JPG나 PNG로 다시 골라 주세요.'}
   finally{lock(false)}
  };
  async function write(value){
   if(busy)return;lock(true);
   try{
    await access(true,o=>value?o.put(value,s.id):o.delete(s.id));
    d.close();commit(value);
   }catch{status.textContent='저장하지 못했어요. 기기의 저장 공간과 브라우저 설정을 확인해 주세요.'}
   finally{lock(false)}
  }
  q('form').onsubmit=e=>{
   e.preventDefault();
   if(!day.value&&!photos.length&&!field.value.trim()){status.textContent='사진이나 한마디, 날짜 중 하나를 남겨 주세요.';return}
   write({photos,text:field.value.trim(),day:day.value});
  };
  if(old)q('.pe-delete').onclick=()=>{if(confirm('이 도장의 사진과 글, 직접 적은 날짜를 지울까요? 도장은 남아요.'))write(null)};
  const close=()=>d.close();q('.pe-close').onclick=close;
  d.oncancel=e=>{if(busy)e.preventDefault()};
  window.addEventListener('popstate',close,{once:true});
  d.onclose=()=>{window.removeEventListener('popstate',close);fillPictures(pictures,[]);d.remove()};
  document.body.append(d);show();d.showModal();
 }
 function bind(dlg,s,changed){
  const q=t=>dlg.querySelector(t),box=q('.pp-recall'),button=q('.pp-add'),pictures=q('.pp-photos'),text=q('.pp-note'),date=q('.pp-when span');
  const originalDate=date.textContent;
  function paint(record){
   if(!dlg.open)return;
   fillPictures(pictures,record?.photos||[]);
   text.textContent=record?.text||'';
   date.textContent=record?.day?record.day.replaceAll('-','. '):originalDate;
   box.hidden=!record;
   dlg.classList.toggle('pp-filled',!!record?.photos.length);
   button.disabled=false;
   button.innerHTML=icon(record?'pen':'camera',20)+(record?'추억 수정':'사진과 한 줄 남기기');
   button.onclick=()=>edit(s,record,next=>{paint(next);changed(s,!!next);dlg.scrollTop=0});
  }
  dlg.addEventListener('close',()=>fillPictures(pictures,[]),{once:true});
  fetchPage(s.id).then(paint).catch(()=>{button.textContent='이 브라우저에서 사진 저장을 사용할 수 없어요.'});
 }
 function lines(ctx,text,width){
  const out=[];let row='';
  for(const c of text.replace(/\s+/g,' ')){
   if(ctx.measureText(row+c).width>width){out.push(row);row=''}
   row+=c;
  }
  if(row)out.push(row);
  return out;
 }
 async function illustrate(ctx,photos,top,bottom){
  if(!photos?.length)return;
  const w=1040,h=bottom-top;
  const boxes=photos.length===1?[[80,top,w,h]]:photos.length===2?[[80,top,512,h],[608,top,512,h]]:[[80,top,w,h*.57],[80,top+h*.57+14,513,h*.43-14],[607,top+h*.57+14,513,h*.43-14]];
  for(let i=0;i<photos.length;i++){
   const img=await photoImage(photos[i]),[x,y,bw,bh]=boxes[i],f=Math.min(bw/img.width,bh/img.height);
   const iw=img.width*f,ih=img.height*f;
   ctx.fillStyle='#f1e9d4';ctx.fillRect(x,y,bw,bh);
   ctx.drawImage(img,x+(bw-iw)/2,y+(bh-ih)/2,iw,ih);
  }
 }
 // Build printable pages one at a time to bound the memory used by phone cameras.
 async function pdf(renderers,notify){
  const chunks=[],offsets=[0],encoder=new TextEncoder();let length=0;
  function add(x){const b=typeof x==='string'?encoder.encode(x):x;chunks.push(b);length+=b.size??b.byteLength}
  function start(id){offsets[id]=length;add(id+' 0 obj\n')}
  const end=()=>add('\nendobj\n');
  add('%PDF-1.4\n%âãÏÓ\n');
  start(1);add('<< /Type /Catalog /Pages 2 0 R >>');end();
  start(2);add('<< /Type /Pages /Count '+renderers.length+' /Kids ['+renderers.map((_,i)=>(3+3*i)+' 0 R').join(' ')+'] >>');end();
  for(const [i,draw] of renderers.entries()){
   notify('추억책 만드는 중 · '+(i+1)+' / '+renderers.length);
   const canvas=await draw(),{width:w,height:h}=canvas,img=await encode(canvas,'image/jpeg',.92);
   canvas.width=0;
   const k=Math.min(595/w,842/h),pw=w*k,ph=h*k,id=3+3*i;
   const ops='q\n'+[pw,0,0,ph,(595-pw)/2,(842-ph)/2].map(v=>v.toFixed(3)).join(' ')+' cm\n/Photo Do\nQ\n';
   start(id);add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Photo '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');end();
   start(id+1);add('<< /Type /XObject /Subtype /Image /Width '+w+' /Height '+h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.size+' >>\nstream\n');add(img);add('\nendstream');end();
   start(id+2);add('<< /Length '+ops.length+' >>\nstream\n'+ops+'endstream');end();
  }
  const xref=length;add('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
  for(const off of offsets.slice(1))add(String(off).padStart(10,'0')+' 00000 n \n');
  add('trailer\n<< /Root 1 0 R /Size '+offsets.length+' >>\nstartxref\n'+xref+'\n%%EOF\n');
  return new Blob(chunks,{type:'application/pdf'});
 }
 return {bind,fetchPage,keys,encode,download,pdf,illustrate,lines};
})();
