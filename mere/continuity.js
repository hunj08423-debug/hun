// Only a user-selected, expiring recovery copy lives in sessionStorage.
// Keep trusted catalogue links and media separate from stored answer text.
(() => {
'use strict';
const key='qp-guide-recovery-v1',ttl=30*60*1000;
let timer;
function erase(){
 clearTimeout(timer);
 try{sessionStorage.removeItem(key);return true}catch{return false}
}
function read(){
 try{
  const raw=sessionStorage.getItem(key);
  if(!raw)return null;
  const value=JSON.parse(raw),left=value.until-Date.now();
  if(left>0&&left<=ttl&&Number.isFinite(value.until)&&Array.isArray(value.rows))return value;
 }catch{}
 erase();
 return null;
}
function watch(callback){
 clearTimeout(timer);
 const value=read();
 if(value)timer=setTimeout(()=>watch(callback),Math.max(1,value.until-Date.now()));
 callback(value);
}
function pick(source,keys){
 return Object.fromEntries(keys.filter(k=>Object.hasOwn(source,k)).map(k=>[k,source[k]]));
}
const fields=['q','contextBreak','memory','mode','work','help','safety','say','note','semantic','reranker','intent','browse',
 'decision','parts','refs','carried','notesOnly','talkWork','calls'];
const cardFields=['id','work','why','role','application','interpretation','matched','matchedFrom',
 'relation','whole','readerLabel','adultFirst','catalogue','exceptions','label','shownSource','provenance','bound'];
function pack(turn){
 const copy=pick(turn,fields);
 copy.cards=(turn.cards||[]).map(d=>pick(d,cardFields));
 if(copy.intent?.audience?.ids){
  const {audience}=copy.intent;
  copy.intent={...copy.intent,audience:{...audience,ids:[...audience.ids]}};
 }
 return copy;
}
function unpack(data){
 const docs=new Map(window.GUIDE_CATALOG.docs.map(d=>[d.id,d]));
 const {records}=window.GUIDE_LIBRARY;
 if(data.work&&!records.has(data.work))throw Error('work');
 return data.rows.map(row=>{
  const t=pick(row.turn,fields);
  if(typeof t.q!=='string'||t.work&&!records.has(t.work))throw Error('turn');
  if(t.intent?.audience?.ids)t.intent.audience.ids=new Set(t.intent.audience.ids);
  t.cards=row.turn.cards.map(saved=>{
   const source=docs.get(saved.id);
   if(!source||source.hold||source.work!==saved.work||!records.has(saved.work))throw Error('card');
   const card={...source,...pick(saved,cardFields)};
   if(card.whole&&card.kind!=='책')card.url=source.url.split('&t=')[0];
   if(card.matchedFrom==='자료 소개'){card.noteId='about';card.heading=''}
   return card;
  });
  return {turn:t,label:String(row.label||t.q),fresh:!!row.fresh,hint:row.hint};
 });
}
function snapshot(rows,work,all){
 return {rows:rows.map(({turn,label,fresh,hint})=>({turn:pack(turn),label,fresh,hint})),work,all};
}
function save({rows,work,all,pending,ticket,until}){
 try{
  sessionStorage.setItem(key,JSON.stringify({until,pending,ticket,...snapshot(rows,work,all)}));
  return true;
 }catch{erase();return false}
}
window.GUIDE_RECOVERY={ttl,save,watch,erase,unpack,read,snapshot};
})();
