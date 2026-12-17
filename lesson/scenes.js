'use strict';

// 공과책 사진, 인식한 글자, 검색한 본문을 보내지 않는다. 모든 이용자가 같은 공개 목록을 받는다.
const lessonScenes=(()=>{
 const site='https://christculture.net/bible/';
 const source=site+'data/scenes/index.json';
 let pending,expires=0;
 function getIndex(){
  if(pending&&Date.now()<expires)return pending;
  expires=Date.now()+60000;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),4500);
  pending=fetch(source,{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer',
    signal:controller.signal})
   .then(r=>{if(!r.ok)throw Error('scene index');return r.json()})
   .then(data=>{
    if(!data.chapters||typeof data.chapters!=='object')throw Error('scene chapters');
    const indexed=new Map();
    for(const [key,doc] of Object.entries(data.chapters)){
     if(!/^[1-3]?[A-Z]{2,3}\.\d{1,3}$/.test(key)||!Array.isArray(doc?.scenes))continue;
     if(['private','hidden','withdrawn','deleted'].includes(doc.state))continue;
     const ch=Number(key.split('.')[1]);
     const name=doc.bookName||parse(doc.label||'')?.[0];
     if(!name)continue;
     indexed.set(name+' '+ch,{key,doc});
    }
    return indexed;
   })
   .catch(()=>{expires=0;return null}).finally(()=>clearTimeout(timer));
  return pending;
 }
 async function find([name,ch,start,end]){
  const index=await getIndex();
  if(!index)return null;
  const chapter=index.get(name+' '+ch);
  if(!chapter)return [];
  const {key,doc}=chapter;
  const rows=[];
  doc.scenes.forEach((scene,i)=>{
   // 링크에는 검색 결과 순서가 아니라 원문 페이지가 사용하는 장 안의 순번을 쓴다.
   const vs=scene?.vs;
   const ref=Array.isArray(vs)&&vs.length?[name,ch,vs[0],vs[vs.length-1]]:parse(name+(scene?.ref||''));
   if(!ref||ref[1]!==ch||!scene.title||!Number.isInteger(ref[2])||!Number.isInteger(ref[3]))return;
   if(ref[2]<1||ref[2]>ref[3]||ref[2]>end||ref[3]<start)return;
   rows.push({label:refLabel(ref),title:scene.title,href:site+'scenes/#'+key+'.'+(i+1),draft:doc.state==='draft'});
  });
  return rows;
 }
 getIndex();
 return {find};
})();
