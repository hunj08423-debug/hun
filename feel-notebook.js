/* 한국어 PC 행사 전용. 선택된 원문 항목으로만 준비 노트를 구성한다. */
'use strict';
window.createFeelNotebook=function({box,space,side,topics,logEl,context,svg,notices,isBusy,setChat}){
  const find=(root,s)=>root.querySelector(s);
  const make=(tag,cls,html='')=>{
    const el=document.createElement(tag); el.className=cls; el.innerHTML=html; return el;
  };
  const bar=make('div','fn-bar',`
    <div role="group" aria-label="보기 방식">
      <button type="button" data-mode="note">${svg('book')}준비 노트</button>
      <button type="button" data-mode="chat">${svg('ask')}대화 보기</button>
    </div>
    <button class="fn-print" type="button" aria-label="준비 노트 인쇄" title="준비 노트 인쇄">
     <svg class="pc-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9V3h12v6m-12 9H3V9h18v9h-3M6 14h12v7H6zM17 11.5h1"/></svg>
    </button>`);
  const paper=make('article','fn-paper');
  const live=make('div','fn-live');live.setAttribute('role','status');
  const q=s=>find(paper,s);
  const print=find(bar,'.fn-print');
  const choice=mode=>find(bar,'[data-mode="'+mode+'"]');
  const books=new Map(),unsaved=new Map();
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let event,c,book,attached=false,currentPhoto='',ids=[];
  function mount(){
    side.prepend(bar,paper,live);
    attached=true;
  }
  function active(){
    return attached&&event&&box.classList.contains('pc-guide')&&!box.classList.contains('fm-event');
  }
  const door=`<svg class="fn-art" aria-hidden="true" viewBox="0 0 312 178" preserveAspectRatio="xMidYMid slice">
     <defs>
      <linearGradient id="fn-sky" x2="0.7" y2="1"><stop stop-color="#f9eed0"/><stop offset="1" stop-color="#dbdfc8"/></linearGradient>
      <linearGradient id="fn-door" x2="0.6" y2="1"><stop stop-color="#397875"/><stop offset="1" stop-color="#12504f"/></linearGradient>
      <linearGradient id="fn-pane" x2="0" y2="1"><stop stop-color="#eeb456"/><stop offset="1" stop-color="#fff4c1"/></linearGradient>
      <radialGradient id="fn-glow"><stop stop-color="#fff5b1" stop-opacity=".96"/><stop offset="1" stop-color="#ffdb79" stop-opacity="0"/></radialGradient>
      <pattern id="fn-brick" width="48" height="22" patternUnits="userSpaceOnUse"><path d="M0 0h48M0 11h48M6 0v11m23 0v11" stroke="#f9e6c6" stroke-width="1.4"/><path d="M8 2h18v7H8zM31 13h15v6H31z" fill="#a66742" opacity=".14"/></pattern>
      <g id="fn-fir"><path d="M0 0v-99" stroke="#635744" stroke-width="4"/><path d="m0-113-22 42 9-3-18 33 12-4-22 37q41-10 82 0L20-45l11 4-18-33 9 3z" fill="currentColor"/><path d="m-21-71 17-33-6 24 15-4 15 13-22-5zM-30-41l12-20 1 10 14-4-7 8 21 2-6 4-23-3zM-40-8l14-23-2 12 15-4 7 2 17-6 20 9 9 10c-15-4-38-6-51-4z" fill="#f7f3db"/></g>
      <g id="fn-spark"><path d="M0-6Q0 0 5 0 0 0 0 6 0 0-5 0 0 0 0-6" fill="#fff6ce"/></g>
      <g id="fn-leaf"><ellipse cx="-4" cy="-17" rx="3" ry="7" fill="#538160" transform="rotate(30 0 -17)"/><ellipse cx="3" cy="-18" rx="2.8" ry="6.7" fill="#95ac6e" transform="rotate(-30 0 -17)"/><circle cx="-2" cy="-15" r="2.1" fill="#d55a38"/></g>
     </defs>
     <rect width="312" height="178" fill="url(#fn-sky)"/>
     <path d="M0 46Q80 85 126 12v166H0" fill="#cfdbca"/>
     <use href="#fn-fir" transform="translate(54 161) scale(.79)" color="#96ae98"/>
     <path d="M103-5h210v176H103z" fill="#dbc19c"/><path d="M103-5h210v176H103z" fill="url(#fn-brick)"/>
     <path d="M104 0h208v18l-208 7z" fill="#ad8156" opacity=".2"/>
     <path d="M124 152V9h117v143" fill="#f8eed5"/><path d="M132 152V15h101v137" fill="#796649"/>
     <path d="M137 151V19h91v132" fill="url(#fn-door)"/>
     <path d="M146 29h73v40h-73z" fill="url(#fn-pane)" stroke="#194645" stroke-width="4"/>
     <path d="M170 29v40m25-40v40m-49-20h73" stroke="#23534d" stroke-width="3.5"/>
     <path d="M147 82h30v55h-30zM188 82h30v55h-30z" fill="#235b5a" stroke="#45827a" stroke-width="2.5"/>
     <circle cx="219" cy="99" r="4" fill="#f3bb57" stroke="#6f512a" stroke-width="1.7"/>
     <path d="M117 6h131v9H117z" fill="#fdf6df"/><path d="M112 7V2q10-6 27-2l93-2q20 0 21 9" fill="#f9f6e8"/>
     <path d="M183 24v33" stroke="#ad472f" stroke-width="3.5"/>
     <g transform="translate(183 74)"><circle r="17" stroke="#103f33" stroke-width="12" fill="none"/>
      <use href="#fn-leaf"/><use href="#fn-leaf" transform="rotate(30)"/><use href="#fn-leaf" transform="rotate(60)"/><use href="#fn-leaf" transform="rotate(90)"/><use href="#fn-leaf" transform="rotate(120)"/><use href="#fn-leaf" transform="rotate(150)"/><use href="#fn-leaf" transform="rotate(180)"/><use href="#fn-leaf" transform="rotate(210)"/><use href="#fn-leaf" transform="rotate(240)"/><use href="#fn-leaf" transform="rotate(270)"/><use href="#fn-leaf" transform="rotate(300)"/><use href="#fn-leaf" transform="rotate(330)"/>
      <path d="m0-19-12-5 1 11 10-5-5 12 6-2 1-10 5 10 5 2-7-13 8 4v-10z" fill="#b94935"/><circle cy="-19" r="3" fill="#ed8b55"/>
     </g>
     <path d="M256 25h62v70h-62z" fill="#f4ead6"/><path d="M262 31h53v58h-53z" fill="url(#fn-pane)"/><path d="M262 60h54m-29-30v60" stroke="#754f3d" stroke-width="4"/>
     <rect x="110" y="151" width="147" height="20" rx="2" fill="#9a896f"/><path d="M105 158h151v5H105z" fill="#d7c2a6"/>
     <path d="M0 156q25-12 65-11 40-1 68 20c21 5 65-4 85-2 36-1 35-20 97-17v32H0" fill="#fdf9eb"/>
     <use href="#fn-fir" transform="translate(95 159) scale(.98)" color="#527768"/>
     <use href="#fn-fir" transform="translate(283 166) scale(1.03)" color="#24534b"/>
     <use href="#fn-fir" transform="translate(248 170) scale(.52)" color="#60816a"/>
     <g transform="translate(107 42)">
      <circle r="28" fill="url(#fn-glow)"/><path d="M-7-6H7L5 8H-5z" fill="#ffdb78" stroke="#5f5034" stroke-width="2"/><path d="M-10-7 0-14 10-7zM-6 9H6L0 14z" fill="#624d32"/><path d="M0-13v-4h13" fill="none" stroke="#624d32" stroke-width="2"/>
     </g>
     <g fill="#fffbed"><circle cx="67" cy="49" r="2.3"/><circle cx="122" cy="110" r="1.8"/><circle cx="80" cy="23" r="1.5"/><circle cx="287" cy="132" r="2.5"/><circle cx="263" cy="108" r="2.1"/><circle cx="301" cy="92" r="1.8"/><circle cx="107" cy="130" r="2.4"/><circle cx="58" cy="124" r="2.1"/></g>
     <use href="#fn-spark" x="92" y="67"/><use href="#fn-spark" x="232" y="42"/><use href="#fn-spark" x="263" y="85"/><use href="#fn-spark" x="301" y="23"/>
    </svg>`;
  const cake=`<svg class="fn-art" viewBox="0 0 300 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="fn-warm" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff7df"/><stop offset="1" stop-color="#fae3ba"/></linearGradient>
      <linearGradient id="fn-loaf" x2="0" y2="1"><stop stop-color="#e9ad5a"/><stop offset="1" stop-color="#a75121"/></linearGradient>
      <pattern id="fn-grain" width="17" height="10" patternUnits="userSpaceOnUse"><circle cx="8" cy="3" r="1.2" fill="#f4c684"/><circle cx="2" cy="7" r=".8" fill="#9d582d"/></pattern>
      <path id="fn-star" d="M0-12 3-4 12-4 5 2 8 11 0 6-8 11-5 2-12-4-3-4Z"/>
      <g id="fn-olive"><path d="M1 84Q18 24 69 1" fill="none" stroke="#537764" stroke-width="2"/>
        <path fill="#558268" d="M6 70Q-14 52 9 26q7 31-3 44M21 43Q10 15 37 5q-1 24-16 38M35 25Q45 3 71 0 63 17 35 25"/>
        <path fill="#86a16d" d="M12 54Q41 33 61 49 31 61 12 54M29 32Q54 16 75 30 57 43 29 32M6 74Q30 58 44 77 31 85 6 74"/>
        <g fill="#c86145"><circle cx="22" cy="42" r="4"/><circle cx="31" cy="45" r="4"/><circle cx="31" cy="36" r="4"/></g>
      </g>
    </defs>
    <path fill="url(#fn-warm)" d="M0 0h300v170H0z"/>
    <circle cx="177" cy="109" r="91" fill="#fff8e9" opacity=".75"/>
    <use href="#fn-olive" transform="translate(212 25) rotate(6)"/><use href="#fn-olive" transform="translate(115 45) scale(-.82 .82)"/>
    <path fill="#e6c694" d="m50 154 138-47 128 33-120 40z" opacity=".6"/>
    <ellipse cx="171" cy="126" rx="100" ry="25" fill="#246858"/>
    <ellipse cx="171" cy="120" rx="103" ry="25" fill="#fffdf0" stroke="#4e8975" stroke-width="3"/>
    <ellipse cx="171" cy="121" rx="90" ry="19" fill="#ebdfba"/>
    <path fill="url(#fn-loaf)" d="M91 83h157v29c0 35-157 35-157 0z"/>
    <path fill="url(#fn-grain)" d="M91 83h157v29c0 35-157 35-157 0z"/>
    <ellipse cx="169.5" cy="83" rx="78.5" ry="34" fill="#d78e3b"/>
    <ellipse cx="169.5" cy="80" rx="74" ry="31" fill="#fff4d5" stroke="#edc179" stroke-width="3" stroke-dasharray="3 3"/>
    <use href="#fn-star" fill="#dc952b" transform="translate(169 81) scale(2.9 1.55)"/>
    <g fill="#d89d38"><use href="#fn-star" x="108" y="26"/><use href="#fn-star" transform="translate(211 19) scale(.55)"/><use href="#fn-star" transform="translate(263 121) scale(.65)"/></g>
    <g fill="#a55628"><ellipse cx="119" cy="82" rx="4" ry="2.5"/><ellipse cx="220" cy="81" rx="4" ry="2.5"/><circle cx="167" cy="34" r="2"/></g>
  </svg>`;
  function motif(m){
    if(m.id==='dawn')return door;
    if(m.id==='vasilopita')return cake;
    // 행사별 공개 사진만 사용한다. 사용자가 추가한 사진은 장식에 쓰지 않는다.
    const image=m.gallery?.[0];
    if(!image)return '';
    return '<div class="fn-art fn-cover" aria-hidden="true"><img alt="" src="'+esc(FD.thumb(image.src))+'" style="object-position:'+esc(image.pos||'center')+'">'+
      (image.credit?.[0]==='ai'?'<small>AI 그림</small>':'')+'</div>';
  }
  function timeHtml(m){
    const parts=m.time.match(/^(.*?\s)(반나절)$/);
    const time=parts?'<span>'+esc(parts[1])+'</span><strong>'+esc(parts[2])+'</strong>':esc(m.time);
    return '<div class="fn-duration">'+time+'</div><svg class="fn-sun" aria-hidden="true" viewBox="0 0 83 32" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M1 24h81M24 24a17 17 0 0 1 34 0"/><path d="M28 23a13 13 0 0 1 26 0" fill="#efc981" stroke="none"/><path d="M41 1v3M26 5l2 3m26 0 2-3m-35 11-4-2m44 2 4-2M16 28h25m6 0h12M33 31h16"/></svg>';
  }
  // 모바일과 동일한 행사·항목 식별자. 질문, 답변, 사진은 저장하지 않는다.
  const storageKey=()=> 'feel-materials:v1:'+event.id;
  function read(){
    const key=storageKey();
    if(unsaved.has(key))return unsaved.get(key);
    try{
      const value=JSON.parse(localStorage.getItem(key));
      return new Set(Array.isArray(value)?value.filter(v=>ids.includes(v)):[]);
    }catch{return new Set()}
  }
  function restore(){
    if(!event)return;
    const saved=read();
    paper.querySelectorAll('.fn-items input').forEach((input,i)=>input.checked=saved.has(ids[i]));
    q('.fn-count').textContent=saved.size+' / '+ids.length;
    q('.fn-count').setAttribute('aria-label',ids.length+'개 중 '+saved.size+'개 준비');
    q('.fn-storage').textContent=unsaved.has(storageKey())?'이 창에서만 체크돼요.':'이 브라우저에 체크가 남아요.';
  }
  function check(input){
    const id=ids[Number(input.dataset.item)],key=storageKey(),saved=read();
    if(input.checked)saved.add(id);else saved.delete(id);
    try{
      if(saved.size)localStorage.setItem(key,JSON.stringify([...saved]));
      else localStorage.removeItem(key);
      unsaved.delete(key);
    }catch{unsaved.set(key,saved)}
    restore();
  }
  function makePaper(){
    const seen=new Map();
    ids=event.need.map(text=>{
      const name=text.trim().normalize('NFC'),n=seen.get(name)||0;
      seen.set(name,n+1);return n?name+'\n'+n:name;
    });
    paper.setAttribute('aria-label',c.name+' 준비 노트');
    paper.innerHTML=`<div class="fn-head">${motif(event)}<div class="fn-title">
      <div class="fn-tag"></div><h3>${esc(c.name)}</h3><p class="fn-sub"></p>
      <div class="fn-meta">${[c.facts.when,c.facts.age].filter(Boolean).map(esc).join(' · ')}</div>
      </div></div>
      <div class="fn-body">
      <div class="fn-care">${notices(c.key,c.facts.care)}</div>
      <div class="fn-empty"><strong>무엇부터 알아볼까요?</strong><p>항목을 누르면 이 노트에 답이 모여요.</p></div>
      <div class="fn-pair">
       <section class="fn-need"><h4>${svg('need')}준비물 <span class="fn-count" aria-live="polite"></span></h4>
        <div class="fn-items">${event.need.map((v,i)=>'<label><input type="checkbox" data-item="'+i+'"><span>'+esc(v)+'</span></label>').join('')}</div>
        <p class="fn-storage"></p>
       </section>
       <section class="fn-time"><h4>${svg('time')}활동 시간</h4>${timeHtml(event)}</section>
      </div>
      <section class="fn-steps"><h4>${svg('steps')}진행 순서</h4><ol>${event.steps.map((s,i)=>'<li><span aria-hidden="true">'+(i+1)+'</span><div>'+esc(s)+'</div></li>').join('')}</ol></section>
      <div class="fn-extras"></div></div>`;
    for(const [key,row] of book.extra)extraSection(key,row);
    restore();paper.scrollTop=0;
  }
  function extraSection(key,[label,text]){
    const el=make('section','fn-extra','<h4>'+svg('book')+esc(label)+'</h4><p>'+esc(text)+'</p>');
    el.dataset.field=key;q('.fn-extras').append(el);
  }
  const token=k=>k==='photo'?currentPhoto:k;
  function refresh(){
    const visible=k=>book.keys.has(token(k));
    const photo=visible('photo')&&c.facts.photo&&!c.own;
    q('.fn-tag').innerHTML=photo?svg('photo')+'사진 설명 · '+esc(c.label.split(' · ').at(-1)):svg('book')+esc(event.origin||'행사 준비 노트');
    q('.fn-sub').textContent=photo?c.facts.photo:event.title;
    q('.fn-head').classList.toggle('fn-described',!!photo);
    q('.fn-meta').hidden=!!photo;
    q('.fn-need').hidden=!visible('need');
    q('.fn-time').hidden=!visible('time');
    q('.fn-pair').hidden=!visible('time')&&!visible('need');
    q('.fn-steps').hidden=!visible('steps');
    const empty=!photo&&!visible('time')&&!visible('need')&&!visible('steps')&&!book.extra.size;
    q('.fn-empty').hidden=!empty;
    print.disabled=empty;
    for(const b of topics.children){
      const yes=visible(b.dataset.topic);
      b.classList.toggle('fn-seen',yes);
      if(yes)b.setAttribute('aria-label',b.textContent+' 다시 보기');else b.removeAttribute('aria-label');
    }
    space.classList.toggle('fn-fresh',empty);
  }
  function sync(subject,reset){
    if(!attached)mount();
    if(reset){books.clear();live.textContent=''}
    const previous=c?.key;c=subject;
    event=c?.kind==='make'?FD.MAKE.find(m=>m.id===c.id):null;
    if(!event){book=null;return}
    currentPhoto='photo:'+c.stamp;
    if(!books.has(c.key))books.set(c.key,{keys:new Set(),extra:new Map()});
    book=books.get(c.key);
    if(reset||previous!==c.key)makePaper();
    refresh();
  }
  function layout(chat){
    const on=!!event;
    space.classList.toggle('fn-on',on);
    space.classList.toggle('fn-open',on&&!chat);
    bar.hidden=!on;paper.hidden=!on||chat;
    if(!on)return;
    choice('chat').hidden=!chat&&!logEl.querySelector('.qa-b.me');
    choice('chat').setAttribute('aria-pressed',String(chat));
    choice('note').setAttribute('aria-pressed',String(!chat));
    print.hidden=chat;
    choice('note').title=chat?'준비 노트로 돌아가기':'노트 맨 위로';
    const read=space.querySelector('.pc-read');
    if(read)read.innerHTML=svg('book')+'행사 원문 열기';
  }
  function highlight(el){
    if(!el||reduced.matches)return;
    el.animate([{backgroundColor:'rgba(236,184,78,.27)'},{backgroundColor:'rgba(236,184,78,0)'}],{duration:940,easing:'ease-out'});
  }
  function reveal(k){
    const target=['need','steps','time','care'].includes(k)?q('.fn-'+k):
      k==='photo'?q('.fn-head'):q('.fn-extra[data-field="'+k+'"]');
    if(!target)return;
    const area=paper.getBoundingClientRect(),r=target.getBoundingClientRect();
    let delta=0;
    if(k==='photo')delta=-paper.scrollTop;
    else if(r.top<area.top+10||r.height>area.height-24)delta=r.top-area.top-12;
    else if(r.bottom>area.bottom-10)delta=r.bottom-area.bottom+12;
    if(delta)paper.scrollBy({top:delta,behavior:reduced.matches?'instant':'smooth'});
    highlight(target);
  }
  // 이 창의 원문 조회에서만 항목명으로 입력한 질문을 해당 단추와 똑같이 처리한다.
  // 보호 안내와 개인정보 검사를 거친 뒤 호출되는 기존 조회 함수를 사용한다.
  const originalAnswer=context.answer;
  context.answer=(subject,question,hint)=>{
    if(!hint && active() && subject?.stamp===c.stamp){
      const wording=question.replace(/\s/g,'');
      const match=wording.match(/^(준비물(?:과|이랑|및|,))?활동시간(?:은|이)?(?:얼마나걸려요|얼마나걸리나요|몇분(?:이에요|인가요)?|알려(?:줘|주세요))?[?？.]*$/);
      if(match){
        const keys=match[1]?['need','time']:['time'];
        return keys.flatMap(k=>originalAnswer(subject,'',k));
      }
    }
    return originalAnswer(subject,question,hint);
  };
  function answer(rows,subject){
    if(!active()||!subject||subject.stamp!==c.stamp||!rows.length)return;
    // 원문과 제목이 모두 일치해야 노트에 옮긴다. 보호 안내, 개인 사진, 조건부 답변은 대화에 둔다.
    const keys=rows.map(([label,text])=>Object.keys(subject.facts).find(k=>{
      if(subject.facts[k]!==text||k==='photo'&&subject.own)return false;
      return context.answer(subject,'',k)?.some(([name,value])=>name===label&&value===text);
    }));
    if(keys.some(k=>!k))return;
    const stamp=c.stamp,owner=book;
    queueMicrotask(()=>{
      if(!active()||book!==owner||stamp!==c.stamp)return;
      keys.forEach((k,i)=>{
        book.keys.add(token(k));
        if(!['photo','need','time','steps','care'].includes(k)&&!book.extra.has(k)){
          book.extra.set(k,rows[i]);extraSection(k,rows[i]);
        }
      });
      refresh();
      if(box.hidden)return;
      setChat(false);
      live.textContent=rows.map(([name,value])=>name+' '+value).join(' ');
      reveal(keys[0]);
    });
  }
  topics.addEventListener('click',e=>{
    const b=e.target.closest('button[data-topic]');
    if(!b||!active()||isBusy()||context.current()?.stamp!==c.stamp)return;
    const k=b.dataset.topic,id=token(k);
    if(!['photo','need','time','steps','care'].includes(k)||!c.facts[k]||(k==='photo'&&c.own))return;
    // 빠른 항목은 대화 기록을 만들지 않는다. 필요한 원문만 같은 노트 안에 표시한다.
    e.stopPropagation();
    const old=book.keys.has(id);
    book.keys.add(id);refresh();setChat(false);reveal(k);
    live.textContent=old?b.textContent+' 항목을 다시 보여 드려요.':b.textContent+' '+c.facts[k];
  });
  bar.addEventListener('click',e=>{
    const b=e.target.closest('button[data-mode]');
    if(!b||isBusy())return;
    const chat=b.dataset.mode==='chat';
    if(!chat&&!paper.hidden){paper.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return}
    setChat(chat);
    if(chat)logEl.scrollTop=logEl.scrollHeight;
  });
  paper.addEventListener('change',e=>{if(e.target.matches('.fn-items input'))check(e.target)});
  window.addEventListener('storage',e=>{if(active()&&(e.key===null||e.key===storageKey()))restore()});
  window.addEventListener('pageshow',()=>{if(active())restore()});
  print.addEventListener('click',()=>{
    if(!active()||paper.hidden||print.disabled)return;
    document.body.classList.add('fn-printing');
    try{window.print()}finally{document.body.classList.remove('fn-printing')}
  });
  return {sync,layout,answer};
};
