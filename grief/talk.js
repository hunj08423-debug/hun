(() => {
'use strict';
const $=id=>document.getElementById(id), g=window.GUIDE_CHAT, data=window.GRIEF_READING;
const log=$('thread'),draft=$('draft'),dialog=$('lib'),pages=$('pages');
const sides=['before','after'],names={before:'기존 메모',after:'심층 메모'},notes={before:data?.earlier,after:data?.newer};
let mode='pair',active=null,guard=null,history={before:[],after:[]},diverged=false,partial;
function error(s=''){$('error').hidden=!s;$('error').textContent=s}
if(!data||!g?.ready||!window.MERE_READER||!window.ASK_THREAD||typeof maskPII!=='function'||typeof riskOf!=='function'){
 error('자료나 AI 연결 설정을 불러오지 못했어요. 페이지를 새로고침해 주세요.');return
}
const readers=Object.fromEntries(sides.map(k=>[k,window.MERE_READER.reader(data[k],{includeIfSmall:notes[k].map(n=>n.id)})]));
function el(tag,cls='',s=''){const t=document.createElement(tag);if(cls)t.className=cls;t.textContent=s;return t}
function btn(s,fn,cls=''){const b=el('button',cls,s);b.type='button';b.onclick=fn;return b}
function link(label,url){
 const a=el('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a
}
function open(title){
 $('heading').textContent=title;if(!dialog.open)dialog.showModal();dialog.scrollTop=0
}
function p(s,cls=''){return el('p',cls,s)}
function heading(d){return [d.at,d.title].filter(Boolean).join(' · ')}
function title(k){return names[k]+' · '+notes[k].length+'곳'}
function show(k,ids=[],focus=''){
 pages.replaceChildren(p(k==='before'?'운영 중인 C에서 이 책을 다루던 세 대목과 같은 기록이에요.':'영문 네 장에서 고른 대목의 요약이에요. 질문은 길잡이가 붙였어요. 한국어 쪽수는 홍성사 개정무선판에서 공개한 발췌에만 해당해요.','small'));
 const reader=readers[k],items=ids.length?ids.map(id=>reader.byId.get(id)):notes[k];
 let target;
 for(const d of items){
  const item=el('details');
  item.append(el('summary','',heading(d)));
  if(d.loc)item.append(p('영문에서 찾을 곳 · '+d.loc,'small'));
  if(d.page)item.append(p('홍성사 '+d.page+'쪽 발췌 · '+d.excerpt,'small'));
  item.append(p(d.summary||d.body));
  if(d.reading){
   const [txt]=d.reading.split(' 함께 볼 질문 · ');
   item.append(p('길잡이의 해석과 주의점 · '+txt,'small'))
  }
  if(d.related?.length){
   const refs=el('div','refs');refs.append(el('span','muted','이어서 볼 대목'));
   for(const id of d.related)refs.append(btn(heading(reader.byId.get(id)),()=>show(k,[id],id)));
   item.append(refs)
  }
  for(const a of d.links||[])item.append(link(...a));
  if(items.length===1||focus===d.id){target=item;item.open=true}
  pages.append(item)
 }
 if(ids.length)pages.append(btn(title(k)+' 모두 보기',()=>show(k)));
 open(names[k]+(ids.length?' · 답변에 쓰인 근거':' · 전체 대목'));
 if(target)dialog.scrollTop=Math.max(0,target.offsetTop-75);
}
function browse(){
 pages.replaceChildren(p('어떤 대목을 읽고 답하는지 살펴보세요. 질문은 독서 안내용으로 붙였어요.'));
 for(const k of sides){
  const box=el('div','refs');pages.append(el('h3','',title(k)),box);
  for(const n of notes[k])box.append(btn(heading(n),()=>show(k,[n.id],n.id)));
 }
 open('헤아려 본 슬픔 · 근거 메모')
}
function criteria(){
 const r=data.base;
 pages.replaceChildren(p('『헤아려 본 슬픔』은 '+r.std+'을 통과했어요. '+r.date+' 판정이며 기준표 1판 초안에 따른 기록이에요.'),p(r.lead,'small'));
 pages.append(p(r.warning,'warn'));
 for(const [no,label,status,s] of r.rows){
  const d=el('details');d.append(el('summary','',no+' '+label+' · '+window.GUIDE_LIBRARY.status[status]),p(s));
  if(no==='③')for(const [h,b] of r.checks.slice(1))d.append(el('strong','',h),p(b,'small'));
  pages.append(d)
 }
 pages.append(link('선정 근거와 원래 판정표',r.reviewURL),el('h3','','대목을 확인한 범위'),
  p('강유나 옮김, 홍성사 개정무선판(2019)과 영문 A Grief Observed 전자 전사본을 참고했어요. 심층 메모는 영문 네 장의 일부와 출판사 공개 발췌 다섯 곳을 대조했어요. 한국어판 전문과 부속 글까지 대조하지는 못했어요.'),
  p('책의 선정 판정과 AI가 답변에서 내놓은 해석은 따로 살펴봐 주세요.','small'),
  link('홍성사 판본과 발췌',r.url),link('영문 본문',notes.after[0].links[0][1]));
 open('선정 근거와 판본')
}
function how(){
 pages.replaceChildren(
  el('h3','','한 번 물어보고 두 답변 읽기'),
  p('두 쪽 모두 같은 하이쿠와 자료 길잡이 C를 사용해요. 책 소개와 정식 차례, 선정 기록, 답변 지침은 같아요. 이 책은 대목이 짧아 기존 쪽에는 세 곳을 모두, 심층 쪽에는 열 곳을 모두 보내요. 숫자를 누르면 그중 답변의 근거로 선택한 메모가 열려요.'),
  el('h3','','이어서 대화하기'),
  p('양쪽이 각자 자기 답변과 최근 질문을 최대 네 차례까지 기억해요. 한쪽에만 더 물어보면 그쪽에만 새 대화가 쌓여요. 다시 같은 조건에서 비교하려면 새 대화를 눌러 주세요.'),
  el('h3','','어떤 차이를 보면 좋을까요?'),
  p('저자가 처음 쓴 말과 뒤에 다시 생각한 점을 함께 설명하는지, 해석과 책에 나온 내용을 구분하는지 살펴보세요. 같은 질문에도 답은 달라질 수 있어요.'),
  btn('두 메모 살펴보기',browse));
 open('비교 방법')
}
function render(turn,side){
 const k=turn.side,r=readers[k],a=turn.answer;
 side.replaceChildren(el('h3','',names[k]));
 if(a.notesOnly)side.append(p('AI의 설명을 확인하지 못해서 열어 본 메모만 보여드려요.','warn'));
 for(const v of a.parts){
  const line=p(v.t);
  for(const id of v.r){
   const b=btn(String(1+a.refs.indexOf(id)),()=>show(k,a.refs,id),'cite');
   b.title=heading(r.byId.get(id));b.setAttribute('aria-label',names[k]+' 근거 · '+b.title);line.append(b)
  }
  side.append(line)
 }
 if(a.refs.length){
  const group=el('details'),refs=el('div','refs');
  group.append(el('summary','','답변 근거 '+a.refs.length+'곳'));
  a.refs.forEach((id,i)=>refs.append(btn((i+1)+'. '+heading(r.byId.get(id)),()=>show(k,a.refs,id))));
  group.append(refs,p('번호는 하이쿠가 근거로 선택한 메모예요. 해석이 맞는지 원자료와 함께 살펴보세요.','small'));
  side.append(group)
 }else side.append(p('이 답변에는 연결된 대목이 없어요.','small'));
}
function limit(n){
 const date=new Date(),d=[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-'),now=Date.now(),key='qp-ask-guard';
 let m=guard;try{m=JSON.parse(localStorage.getItem(key))||guard}catch{}
 if(Number(m?.u)>now)return '잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤에 다시 시도해 주세요.';
 if(m?.d!==d)m={d,t:[],n:0,s:0,u:0,w:''};
 if(m.n+n>60)return '오늘 이 브라우저의 사이트 이용 한도에 도달했어요.';
 m.t=(Array.isArray(m.t)?m.t:[]).filter(t=>t<=now&&now-t<600000);
 const wait=m.t.length+n>20||m.t.filter(t=>now-t<60000).length+n>6;
 if(wait){m.s=(Number(m.s)||0)+1;m.u=now+[30,120,600][Math.min(m.s-1,2)]*1000;m.t=[]}
 else{m.n=(Number(m.n)||0)+n;m.t.push(...Array(n).fill(now))}
 guard=m;try{localStorage.setItem(key,JSON.stringify(m))}catch{}
 return wait?'이용이 잦아 잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤 다시 시도해 주세요.':'';
}
function sync(){
 const isPair=mode==='pair';
 $('send').disabled=!!active||!draft.value.trim();
 $('send').textContent=isPair?'두 답변 받기 ↑':'보내기 ↑';
 $('send').hidden=$('count').hidden=!!active;
 $('stop').hidden=$('busy').hidden=!active;
 $('count').textContent=draft.value.length+' / 420';draft.readOnly=!!active;
 $('disabled').hidden=!g.off();$('disable').hidden=g.off();
 for(const b of document.querySelectorAll('[data-mode]')){
  b.disabled=!!active;b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
 }
 $('modehint').textContent=isPair?(diverged?'양쪽의 앞선 대화가 달라요':'각자 앞선 대화를 이어가요'):names[mode]+' 쪽에만 질문해요';
 draft.placeholder=isPair?'두 쪽에 같은 질문을 보내 보세요':names[mode]+'로 이야기해 보세요';
 $('intro').hidden=!!log.children.length;$('booktitle').hidden=!$('intro').hidden;
}
function safety(block,advice){
 const a=el('article','answer single');a.append(el('h3','','먼저 함께 확인해요'),p(advice.say));block.replaceChildren(a);
 for(const k of sides)history[k]=[{q:'',mode:'C',safety:advice.safety,say:'',calls:0,cards:[],refs:[]}];
}
function cancel(restore=true){
 const job=active;if(!job)return;
 active=null;job.ctrl.abort();
 if(job.retry){job.item.block.replaceChildren(...job.saved)}
 else{job.item.box.remove();if(restore)draft.value=job.item.q}
 sync()
}
function newItem(q,keys){
 const box=el('section','turn'),block=el('div',keys.length===2?'pair':'single');
 const qbox=p(q,'question');box.append(qbox,block);
 return {box,block,q,keys,done:{},prev:Object.fromEntries(keys.map(k=>[k,window.ASK_THREAD.fresh(q)?[]:history[k].slice()]))};
}
async function run(item,retry=false){
 if(active)return;
 const {keys,box,q,block,prev,done}=item,missing=keys.filter(k=>!done[k]);
 const early=keys.map(k=>g.localProtection(q,prev[k])).find(Boolean);
 if(!early){
  if(g.off()){sync();error('사이트 AI를 켜면 보낼 수 있어요.');return}
  const msg=limit(missing.length);if(msg){error(msg);return}
 }
 if(!retry){partial?.remove();partial=null;draft.value='';log.append(box)}
 const job={item,ctrl:new AbortController(),retry,saved:[...block.children]};
 active=job;error();$('privacy').open=false;$('busy').textContent='질문을 함께 읽고 있어요';sync();
 const panels={};block.replaceChildren();
 for(const k of keys){
  const a=el('article','answer '+k);panels[k]=a;block.append(a);
  if(done[k])render(done[k],a);
  else a.append(el('h3','',names[k]),p('메모를 살피고 있어요.','small'))
 }
 box.scrollIntoView({block:'start'});
 if(early){safety(block,early);active=null;sync();return}
 const safetyHistory=sides.map(k=>history[k].at(-1)).find(t=>t?.safety);
 if(safetyHistory&&!window.ASK_THREAD.fresh(q))for(const k of missing)prev[k]=[safetyHistory];
 const fetchOne=async k=>{
  const progress=s=>{if(active===job)panels[k].lastChild.textContent=s};
  try{
   const a=await readers[k].discuss(q,prev[k],job.ctrl.signal,progress);
   if(active!==job)return;
   if(a.safety){
    safety(block,a);job.ctrl.abort();active=null;sync();return
   }
   const t={side:k,answer:a};
   render(t,panels[k]);done[k]=t;
   if(keys.length===2)$('busy').textContent='다른 쪽도 읽고 있어요'
  }catch(e){
   if(active!==job)return;
   const msg=e instanceof TypeError||e instanceof ReferenceError?'답변을 표시하지 못했어요.':e.message;
   panels[k].replaceChildren(el('h3','',names[k]),p(msg||'답변을 받지 못했어요.','warn'))
  }
 };
 await Promise.all(missing.map(fetchOne));
 if(active!==job)return;
 const failed=keys.filter(k=>!done[k]);
 if(failed.length){
  partial=btn('못 받은 답변 다시 요청',()=>run(item,true));
  panels[failed[0]].append(partial)
 }
 for(const k of keys){
  if(!done[k])continue;
  history[k]=[...prev[k],{...done[k].answer,q,work:data[k],mode:'C'}].slice(-4)
 }
 if(keys.length===1||failed.length)diverged=true;
 active=null;sync();
 if(!matchMedia('(pointer:coarse)').matches)draft.focus({preventScroll:true})
}
$('chat').onsubmit=e=>{
 e.preventDefault();if(active)return;
 const q=g.safe(draft.value).slice(0,420);
 if(!/[a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/i.test(q)){error('질문을 글로 적어 주세요.');return}
 run(newItem(q,mode==='pair'?sides:[mode]))
};
function edit(s){if(active)return;draft.value=s;sync();draft.focus();draft.setSelectionRange(s.length,s.length)}
function reset(){
 cancel(false);partial=null;history={before:[],after:[]};diverged=false;log.replaceChildren();error();draft.value='';$('privacy').open=false;
 sync();window.scrollTo(0,0)
}
$('reset').onclick=reset;$('stop').onclick=()=>cancel();
$('how').onclick=how;$('why').onclick=criteria;$('shelf').onclick=browse;$('close').onclick=()=>dialog.close();
for(const b of document.querySelectorAll('[data-notes]'))b.onclick=()=>show(b.dataset.notes);
for(const b of document.querySelectorAll('[data-mode]'))b.onclick=()=>{if(active)return;mode=b.dataset.mode;error();sync()};
for(const b of document.querySelectorAll('#prompts button'))b.onclick=()=>edit(b.textContent);
function toggle(off){
 if(off)cancel();
 try{localStorage.setItem('qp-ai-off',off?'1':'0')}catch{error('AI 사용 설정을 저장할 수 없어요.');return}
 error();$('privacy').open=false;sync()
}
$('enable').onclick=()=>toggle(false);$('disable').onclick=()=>toggle(true);
window.addEventListener('storage',e=>{if(e.key==='qp-ai-off'||e.key===null){if(g.off())cancel();sync()}});
draft.addEventListener('input',sync);
draft.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(!matchMedia('(pointer:coarse)').matches||e.ctrlKey||e.metaKey)){e.preventDefault();if(!active)$('chat').requestSubmit()}});
sync()
})();
