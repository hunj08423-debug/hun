// Optional display summaries from the reading service. Never load editorial files here.
// Validate the complete overlay before changing a record. A mismatched edition leaves
// the original catalogue, notes, IDs, saved turns and vector positions intact.
(()=>{
'use strict';
const pack=window.GUIDE_EDITION;
delete window.GUIDE_EDITION;
if(!pack)return;
const {records}=window.GUIDE_LIBRARY,{docs,base}=window.GUIDE_CATALOG;
const check=ok=>{if(!ok)throw Error('edition')};
const fingerprint=s=>{
 let v=2166136261;
 for(let i=0;i<s.length;i++)v=Math.imul(v^s.charCodeAt(i),16777619);
 return (v>>>0).toString(36);
};
const text=t=>typeof t==='string'&&t.length>0&&t.length<1000;
const media=d=>d.kind==='영상'||d.kind==='강의';
const staged=[],used=new Set(),seen=new Set(),known=new Set(base);
const docIds=new Set(docs.map(d=>d.id));
const notice='별도 문헌의 설명이에요. 이 자료의 저자나 강사가 직접 한 말로 옮기지 마세요.';
try{
 check(pack.version===1&&Array.isArray(pack.works));
 const links=pack.urls.map(t=>{
  const url=new URL(t);
  check(url.protocol==='https:'&&!url.username&&!url.password);
  return url;
 });
 const href=k=>{check(Number.isInteger(k)&&links[k]);return links[k].href};
 for(const item of pack.works){
  const {id,work,name,scope,site,rows,outline}=item;
  check(known.has(id)&&id!=='bp-basic-read'&&!seen.has(id)&&text(name)&&text(scope)&&rows.length);
  seen.add(id);
  let rec=records.get(work);
  if(site){
   check(!rec&&id===work&&/^(웹|글|유튜브 채널)/.test(site.kind)&&text(site.summary)&&text(site.author));
   const url=href(site.url),reviewURL='library.html?res='+encodeURIComponent(id);
   const destinations=[[site.main||'자료 열기',url],...(site.also||[]).map(([name,k])=>[name,href(k)])];
   rec={work,id,site:true,kind:site.kind,name,title:name,author:site.author,url,reviewURL,
    forWhom:site.reader,aliases:site.aliases,warning:site.warning,view:site.view,scope,destinations,
    state:'기준 통과',level:'자료별',std:'자료실 선정 기록',rows:[],checks:[],limits:[scope],docs:[],
    notes:[{id:'about',title:'어떤 자료인가요?',body:[site.summary,site.view,scope].join(' · '),links:destinations},
     {id:'review',title:'선정 범위와 대상',body:[site.reader,site.warning,scope].filter(Boolean).join(' · '),links:[['자료실에서 확인',reviewURL]]}]};
  }
  check(rec&&rec.state==='기준 통과'&&rec.id===id&&rec.name===name);
  const byNote=new Map(rec.notes.map(n=>[n.id,n]));
  const first=rec.docs[0];
  const additions=[],notes=[],updates=[];
  for(const [key,type,label,at,refs,match,heading,summary,gap] of rows){
   check(/^(?:lit|p)\d+_\d+$/.test(key)&&!used.has(key)&&text(label)&&refs.length);
   check(['literature','compare','passage'].includes(type));
   used.add(key);
   const lit=type==='literature',side=type!=='passage';
   const sources=refs.map(([code,k])=>{
    const url=href(k);
    return [code+' · '+links[k].hostname.replace(/^www\./,''),url];
   });
   const codes=refs.filter(([k])=>/^[A-Z]$/.test(k)).map(([k,i])=>{
    const u=links[i];
    const category=u.pathname.includes('/image/')?'사진':u.pathname.includes('/help')?'도움말':
     u.pathname.includes('/manuscript/')?'사본 목록':u.pathname.includes('/guides/')?'해설':
     u.hostname.endsWith('.cloudfront.net')?'제작사 문서':u.hostname.replace(/^www\./,'');
    return k+'='+category;
   });
   const source=[lit?'별도 대조 문헌':side?'배경 비교':'',label,at&&at!==label?at:'',codes.length?'출처 약호 '+codes.join(', '):''].filter(Boolean).join(' · ');
   if(match){
    const d=rec.docs.find(x=>x.id===key),note=byNote.get(key);
    check(d&&d.work===work&&!d.hold&&d.noteId===key&&note&&note.context===d.context&&fingerprint(d.context.body)===match);
    updates.push({d,note,source,sources,side});
    continue;
   }
   check(!docIds.has(key)&&!byNote.has(key)&&text(heading)&&text(summary)&&text(gap));
   const context={body:summary,source,voice:label,location:false,reader:rec.forWhom,
    use:'',editorial:'',limit:gap,risk:lit?notice:rec.warning||''};
   const title=lit?'대조 문헌 · '+label+(at?' · '+at:''):heading;
   notes.push({id:key,title,context,body:summary,links:sources,comparison:side});
   // Background and independent publications are available inside this work only.
   // They cannot nominate another work or a playback position.
   if(side)continue;
   additions.push({id:key,noteId:key,edition:true,site:!!site,work,workKey:id,workName:name,kind:rec.kind,
    url:rec.url,author:rec.author,title,heading,at:'',tags:site?site.aliases.join(' '):'',context,
    guide:summary,limit:gap,source,role:label,summary:site?site.summary:first.summary,
    fit:site?site.reader:first.fit,bound:site?site.warning:first.bound,avoidFor:first?.avoidFor});
  }
  check(!site||additions.length);
  staged.push({rec,site,scope,outline,notes,updates,additions});
 }
}catch{
 console.warn('보완 자료의 판본이나 연결 정보를 확인할 수 없어 기존 목록만 사용합니다.');
 return;
}
for(const {rec,site,scope,outline,notes,updates,additions} of staged){
 if(site)records.set(rec.work,rec);
 rec.scope=scope;
 if(outline){
  rec.outline=true;
  for(const d of rec.docs)d.context.location=false;
 }
 for(const {d,note,source,sources,side} of updates){
  d.context.source=source;
  if(media(d))d.context.voice=source.split(' · ')[0];
  if(side){note.comparison=true;d.context.location=false;d.comparison=true}
  note.links=sources.concat(note.links.filter(([,url])=>!sources.some(pair=>pair[1]===url)));
 }
 rec.notes.push(...notes);
 rec.docs.push(...additions);
 docs.push(...additions);
}
window.GUIDE_EVIDENCE={works:staged.length,notes:used.size};
})();
