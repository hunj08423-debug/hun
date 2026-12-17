(() => {
'use strict';
const $=id=>document.getElementById(id);
const chat=window.GUIDE_CHAT, form=$('compose'), draft=$('draft'),log=$('log');
let history=[],current=null,guard=null;
function el(type,cls,txt){
 const e=document.createElement(type);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;
}
function bottom(){window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'})}
function fail(msg){$('error').textContent=msg;$('error').hidden=!msg}
if(!chat?.ready||!window.ASK_THREAD||!window.LAB_FIND||typeof maskPII!=='function'||typeof riskOf!=='function'){
 fail('시험 페이지의 일부를 불러오지 못했습니다. 새로고침해 주세요.');return;
}
function limit(){
 const date=new Date(),d=[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-'),now=Date.now(),key='qp-ask-guard';
 let g=guard;try{g=JSON.parse(localStorage.getItem(key))||guard}catch{}
 if(Number(g?.u)>now)return '이용 간격을 두고 있어요. '+Math.ceil((g.u-now)/1000)+'초 후 다시 보내 주세요.';
 if(g?.d!==d)g={d,t:[],n:0,s:0,u:0,w:''};
 if(g.n>=60)return '오늘 이 브라우저의 이용 한도에 도달했습니다.';
 g.t=(Array.isArray(g.t)?g.t:[]).filter(x=>x<=now&&now-x<600000);
 const wait=g.t.length>=20||g.t.filter(x=>now-x<60000).length>=6;
 if(wait){g.s=(Number(g.s)||0)+1;g.u=now+[30,120,600][Math.min(g.s-1,2)]*1000;g.t=[]}
 else{g.n=(Number(g.n)||0)+1;g.t.push(now)}
 guard=g;try{localStorage.setItem(key,JSON.stringify(g))}catch{}
 return wait?'잠시 쉬었다가 '+Math.ceil((g.u-now)/1000)+'초 뒤 다시 보내 주세요.':'';
}
function sync(){
 const busy=!!current;
 $('length').textContent=draft.value.length;
 $('busy').hidden=$('stop').hidden=!busy;
 $('send').hidden=busy;$('send').disabled=busy||!draft.value.trim();
 draft.readOnly=busy;
 $('disabled').hidden=!chat.off();$('disable').hidden=chat.off();
}
function edit(txt){if(current)return;draft.value=txt;sync();draft.focus();draft.setSelectionRange(txt.length,txt.length)}
function card(d){
 const box=el('article','card'),book=d.kind==='책';
 box.append(el('div','small',[d.kind,d.author].filter(Boolean).join(' · ')),el('h2','',d.workName));
 if(d.label)box.append(el('p','label',d.label));
 box.append(el('p','',d.why));
 const url=new URL(d.url);
 if(url.protocol==='https:'){
  const a=el('a','',book?'책 정보 열기 ↗':d.whole?'영상 처음부터 보기 ↗':d.at.split('~')[0]+'부터 보기 ↗');
  a.href=url.href;a.rel='noreferrer noopener';a.target='_blank';box.append(a)
 }
 const note=d.whole&&!book?'선택한 대목의 시작 시각을 확정하지 않았어요.':d.shownSource;
 box.append(el('div','small',note));return box;
}
function render(turn){
 const box=el('div','answer'),i=turn.intent;
 box.append(el('div','head',turn.calls?'길잡이 · 하이쿠':'길잡이 · 안전 안내'),el('div','bubble',turn.say));
 for(const c of turn.cards)box.append(card(c));
 const detail=el('details');
 detail.append(el('summary','',turn.decision+' · 어떻게 이해했나요?'));
 function line(label,content){if(!content)return;const p=el('p');p.append(el('b','',label),document.createTextNode(content));detail.append(p)}
 if(i&&!turn.safety){
  line('대화',i.follow?'앞선 이야기와 연결했어요.':'새로운 이야기로 들었어요.');
  line('상황',i.fact);
  line('찾는 도움',[chat.whoNames[i.who],chat.names[i.goal],({book:'책만',video:'영상만'})[i.medium]].filter(Boolean).join(' · '));
  line('사용자 표현',i.evidence?'“'+i.evidence+'”':'');
  if(i.need!==turn.basis)line('요청',i.need)
 }
 line('안내 근거',turn.basis);
 if(turn.count!=null)line('검색',turn.count?'후보 '+turn.count+'곳을 비교했어요.'+(turn.semantic?' 기기에 저장된 의미 검색도 사용했어요.':''):'조건에 맞는 후보를 확인하지 못했어요.');
 if(!turn.calls)line('전송','이번 입력은 이 기기에서만 확인했어요.');
 if(!turn.safety){
  const revise=el('button','','제 뜻을 다시 설명할게요');revise.type='button';revise.onclick=()=>edit('제가 원한 건 ');detail.append(revise);
 }
 box.append(detail);log.append(box);return box;
}
function abort(restore){
 const active=current;if(!active)return;
 current=null;active.ctrl.abort();active.bubble.remove();if(restore)draft.value=active.q;
 sync();
}
$('reset').onclick=()=>{
 abort(false);history=[];log.replaceChildren();$('intro').hidden=false;$('notice').open=false;fail('');edit('');window.scrollTo(0,0);
};
$('stop').onclick=()=>{abort(true);draft.focus()};
function setOff(off){
 if(off)abort(true);
 try{localStorage.setItem('qp-ai-off',off?'1':'0')}catch{fail('이 브라우저에서 AI 설정을 저장하지 못했습니다.');return}
 $('notice').open=false;sync();fail('');if(!off)chat.warm();
}
$('enable').onclick=()=>setOff(false);$('disable').onclick=()=>setOff(true);
window.addEventListener('storage',e=>{if(e.key==='qp-ai-off'||e.key===null){if(chat.off())abort(true);sync()}});
for(const btn of document.querySelectorAll('.examples button'))btn.onclick=()=>edit(btn.querySelector('span').textContent);
draft.addEventListener('input',sync);
draft.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(!matchMedia('(pointer:coarse)').matches||e.ctrlKey||e.metaKey)){
  e.preventDefault();if(!current)form.requestSubmit()
 }
});
form.onsubmit=async e=>{
 e.preventDefault();if(current)return;
 const q=chat.safe(draft.value).slice(0,420);
 if(!/[a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/i.test(q)){fail('질문을 글로 적어 주세요.');return}
 const prev=window.ASK_THREAD.fresh(q)?[]:history;
 const early=chat.localProtection(q,prev);
 if(!early){
  if(chat.off()){sync();fail('AI 사용을 켜면 전송할 수 있어요.');return}
  const msg=limit();if(msg){fail(msg);return}
 }
 const bubble=el('div','bubble mine',q),ctrl=new AbortController();
 current={ctrl,q,bubble};fail('');$('intro').hidden=true;$('notice').open=false;log.append(bubble);
 draft.value='';sync();$('busy').textContent='잠시만요';bottom();
 try{
  const a=early?{...early,calls:0}:await chat.respond(q,prev,ctrl.signal,t=>{$('busy').textContent=t});
  if(current?.ctrl!==ctrl||ctrl.signal.aborted)return;
  const turn={q,...a};const response=render(turn);
  history=[...(turn.intent?.follow===false&&!turn.safety?[]:prev),turn].slice(-4);
  current=null;sync();response.scrollIntoView({block:'nearest'});if(!matchMedia('(pointer:coarse)').matches)draft.focus({preventScroll:true});
 }catch(err){
  if(current?.ctrl!==ctrl)return;
  abort(true);fail(err instanceof TypeError||err instanceof ReferenceError?'자료를 불러오는 중 오류가 났습니다. 새로고침 후 다시 시도해 주세요.':err.message||'답변을 받지 못했어요. 다시 보내 주세요.');bottom();
 }
};
const docs=window.GUIDE_CATALOG.docs;
$('scope').textContent='시험 범위는 '+docs.length+'개 항목입니다. 독자와 쓰임, 주의할 맥락까지 따로 분석한 대목은 '+docs.filter(x=>x.profile).length+'개입니다. 개인적인 위로나 회복을 위한 추천은 이 범위에서만 고릅니다. 영상의 시각은 자막을 기준으로 하며 실제 발화와 차이가 날 수 있어요.';
sync();chat.warm();
})();
