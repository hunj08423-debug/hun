'use strict';

// 2026-12-27 지훈 님 요청(12-25 11:24 “나중에 우리가 모아놓은 자료실쪽으로 연결해줘야 할 수도 잇겠어요”,
// 12:01 “마침 우리가 제작을 진행하고 있는 자료실이 이 일에 딱 맞네요”), Claude.
// 장면과 자료를 이은 표는 lesson/room/<책>.json에 있다. 카본이 읽고 이었고 전문가 검토 전이다(tools/lesson_room.py).
// 제목·사진·때는 자료실의 지금 목록에서 가져온다. 자료실에서 고치거나 내리면 여기에도 바로 따라온다.
// 카본이 아직 나누지 않은 새 카드(seen.json에 없는 것)는 그 카드가 옮긴 절의 장면에 놓고, 선생님이 먼저 보실 자료로 접어 둔다
// (지훈 님 12-25 11:24 “나중에 유물이 더 들어오는대로 진행하면 될 것 같은데요”).
// 찍은 사진, 읽은 글자, 찾은 본문은 보내지 않는다. 책 한 권의 표와 자료실 목록을 통째로 받아 이 기기에서 고른다.
const lessonRoom=(()=>{
 const site='https://christculture.net/stories/room/';
 const codes=('gen exo lev num deu jos jdg rut 1sa 2sa 1ki 2ki 1ch 2ch ezr neh est job psa pro ecc sng isa jer lam ezk dan '
  +'hos jol amo oba jon mic nam hab zep hag zec mal mat mrk luk jhn act rom 1co 2co gal eph php col 1th 2th 1ti 2ti tit phm '
  +'heb jas 1pe 2pe 1jn 2jn 3jn jud rev').split(' ');
 const code=name=>codes[books.findIndex(row=>row[0]===name)];
 const kept=new Map();
 function get(url,options){
  if(!kept.has(url)){
   const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12000);
   const pending=fetch(url,{...options,signal:controller.signal})
    .then(r=>{if(!r.ok)throw Error('room');return r.json()})
    .catch(error=>{kept.delete(url);throw error}).finally(()=>clearTimeout(timer));
   kept.set(url,pending);
  }
  return kept.get(url);
 }
 let list;
 async function objects(){
  const rows=await get(site+'data.json',{cache:'no-cache',credentials:'omit',referrerPolicy:'no-referrer'});
  return list??=new Map(rows.map(d=>[d.id,d]));
 }
 // 한 자료는 가장 잘 맞는 장면에 한 번만 놓는다. 같은 물건이 장면마다 되풀이되면 길어지기만 한다.
 function place(scenes,have){
  const best=new Map();
  scenes.forEach((s,n)=>{for(const [id,sure] of s.items){
   if(!have.has(id))continue;
   const b=best.get(id);
   if(!b||sure>b[1])best.set(id,[n,sure]);
  }});
  return scenes.map((s,n)=>({...s,items:s.items.filter(([id])=>best.get(id)?.[0]===n).map(([id,sure,first,say])=>{
   const d=have.get(id),im=/^[\w-]+$/.test(d.im||'')?site+'im/'+d.im+'.webp':'';
   return {id,sure,first,say,title:d.t,when:d.w,im,wide:d.r>2.3,here:s.key in d.ch&&d.ch[s.key][0]<3,href:site+'#'+id};
  }).sort((a,b)=>b.sure-a.sure||!!b.im-!!a.im||b.here-a.here)}));
 }
 // 본문과 겹치는 장면을 찾는다. 그 절에 이은 자료가 없으면 같은 장의 다른 장면을 보여 주고 near로 알린다.
 async function find(passages){
  try{
   const [have,seen,...files]=await Promise.all([objects(),get('lesson/room/seen.json?v=rm2'),
    ...passages.map(([name])=>get('lesson/room/'+code(name)+'.json?v=rm2'))]);
   const known=new Set(seen),fresh=[...have.values()].filter(d=>d.q&&!known.has(d.id));
   const chapters=passages.map(([name,ch],n)=>{
    const scenes=(files[n][ch]||[]).map(([a,b,title,line,items])=>
     ({key:code(name)+'-'+String(ch).padStart(3,'0'),name,ch,a,b,title,line,items:[...items]}));
    for(const d of fresh){
     const at=d.q[0]===code(name)&&/(\d+)[장편]\s*(\d+)/.exec(d.q[1]);
     if(!at||+at[1]!==ch||!scenes.length)continue;
     (scenes.filter(s=>s.a<=+at[2]).pop()||scenes[0]).items.push([d.id,0,1,at[2]+'절 “'+d.q[2]+'”']);
    }
    return scenes;
   });
   const pick=whole=>place(chapters.flatMap((scenes,n)=>scenes.filter(s=>whole||s.a<=passages[n][3]&&s.b>=passages[n][2])),have);
   let scenes=pick(false),near=false;
   if(!scenes.some(s=>s.items.length)){scenes=pick(true);near=true;}
   return {near,scenes:scenes.filter(s=>s.items.length),rest:scenes.filter(s=>!s.items.length),
    more:passages.map(([name,ch])=>({label:refLabel([name,ch,1,999,false]),href:site+'#'+code(name)+'-'+String(ch).padStart(3,'0')}))};
  }catch{return null}
 }
 return {find};
})();
