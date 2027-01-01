// Load the existing public catalogue only when this guide is used. Its globals
// stay separate from the practice app. No question or profile is sent here.
'use strict';
importScripts('https://christculture.net/_read/n/data/catalog.js?v=1','../../qp-content.js?v=rd1-20261221.1610');
function readSituation(s){
 const protect=(s.protect||[]).map(k=>RISK.find(r=>r.k===k).text);
 const resources=s.res.filter(id=>RES[id]&&!META[id]?.fail).map(id=>{
  const {kind,title,by,note,url}=RES[id],audience=agesOf(id);
  const group=/기관|연구소|학회|상담|신고|교육/.test(kind)?'help':
    audience.has('kid')||audience.has('teen')?'with':'first';
  return {id,kind,title,by,note,url,group,ages:META[id]?.f,care:META[id]?.c};
 });
 const order=protect.length?['help','with','first']:['with','first','help'];
 resources.sort((a,b)=>order.indexOf(a.group)-order.indexOf(b.group));
 return {id:s.id,name:s.name,first:s.first,advice:s.advice,protect,resources};
}
self.postMessage(SITS.map(readSituation));
