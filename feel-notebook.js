/* 한국어 PC 행사 전용. 기본 항목은 한 번에 표시하고 추가로 물어본 원문만 덧붙인다. */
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
  const page=make('div','fn-page');
  paper.append(page);
  const live=make('div','fn-live');live.setAttribute('role','status');
  const q=s=>find(paper,s);
  const print=find(bar,'.fn-print');
  const choice=mode=>find(bar,'[data-mode="'+mode+'"]');
  const books=new Map(),unsaved=new Map();
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  let event,c,book,attached=false,ids=[];
  // 바로가기 자체의 높이는 제외해 버튼이 나타나거나 사라질 때 기준이 흔들리지 않게 한다.
  const outerHeight=el=>{
    const style=getComputedStyle(el);
    return el.offsetHeight+parseFloat(style.marginTop)+parseFloat(style.marginBottom);
  };
  const observer=new ResizeObserver(measure);
  let composer;
  function measure(){
    if(!active()||paper.hidden||!side.clientHeight)return;
    if(!composer){
      composer=side.querySelector('.pc-compose');
      if(!composer)return;
      observer.observe(composer);
    }
    const room=side.clientHeight-outerHeight(bar)-outerHeight(composer);
    space.classList.toggle('fn-fits',page.offsetHeight+paper.offsetHeight-paper.clientHeight<=room);
  }
  function mount(){
    side.prepend(bar,paper,live);
    bar.insertAdjacentHTML('beforeend',symbols);
    attached=true;
    for(const el of [side,bar,page])observer.observe(el);
  }
  function active(){
    return attached&&event&&box.classList.contains('pc-guide')&&!box.classList.contains('fm-event');
  }
  const icon=name=>'<svg class="fn-icon" aria-hidden="true"><use href="#fnp-'+name+'"/></svg>';
  function materialIcon(text){
    if(/바구니/.test(text))return icon('basket');
    if(/별 스티커/.test(text))return icon('star');
    if(/악보|노래/.test(text))return icon('score');
    if(/등불|랜턴|LED|손전등/.test(text))return icon('flame');
    if(/사진|그림/.test(text))return icon('print');
    if(/쪽지|카드|편지|종이봉투|^봉투/.test(text))return icon('mail');
    if(/솔방울|나뭇잎|나뭇가지|새싹|화분/.test(text))return icon('leaf');
    if(/오렌지/.test(text))return icon('orange');
    if(/테이프|스티커|리본/.test(text))return icon('roll');
    if(/종이|연필|달력|한지|도화지|지도|펜|책|성경/.test(text))return icon('paper');
    if(/빵(?!칼)|반죽/.test(text))return icon('bread');
    if(/과일/.test(text))return icon('apple');
    if(/차와|식혜|주스|보리차/.test(text))return icon('cup');
    return '';
  }
  const symbols=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="fnp-music" viewBox="0 0 76 52">
 <g fill="#C8953A"><path d="M24 33V13l21-4v20c0 7-11 8-11 3 0-3 4-5 9-5V15l-17 4v13c0 7-12 8-12 3q1-5 10-5z" transform="rotate(-10 31 27)"/>
 <path d="M57 6q.3 8 7 8-6.7 1-7 8-.3-7-7-8 6.5 0 7-8m-47 8q0 5 5 5-5 .3-5 5-.2-4.7-5-5 4.8 0 5-5m42 17q0 6 6 6-6 .4-6 6-.3-5.6-6-6 5.7 0 6-6"/><circle cx="65" cy="28" r="1.7"/></g>
</symbol>
<symbol id="fnp-score" viewBox="0 0 46 36">
 <g transform="rotate(-10 22 18)" stroke-linecap="round" stroke-linejoin="round">
 <path d="M8 5q8-3 15 1 7-3 15 0v24q-8-3-15 0-6-3-15 0Z" stroke="#876241" stroke-width="1.3" fill="#F5DFB5"/>
 <path d="M9 4q7-3 14 1 7-3 14 0v22q-7-3-14 0-6-3-14 0Z" stroke="#876241" fill="#FEF2DB"/>
 <path d="M23 5v22M12 9l8 .5M12 12h8M12 15h8M12 21h8M12 24h8M26 9h8M26 12h8M26 15h8M26 21h8M26 24h8" stroke="#BE9E75" stroke-width=".9"/>
 <path d="M16 17v-6l4-1v6m11 1v-6l3 1" stroke="#26655A" stroke-width="1.6" fill="none"/>
 <g fill="#26655A"><ellipse cx="15" cy="17" rx="2.1" ry="1.6"/><ellipse cx="19" cy="16" rx="2.1" ry="1.6"/><ellipse cx="30" cy="17" rx="2.4" ry="1.7"/></g>
 </g>
</symbol>
<symbol id="fnp-flame" viewBox="0 0 46 36">
 <g transform="translate(4 -2)" stroke="#835121" stroke-linejoin="round" stroke-width="1.4"><path fill="none" d="M16 11q-4-10 3-9 6 0 3 9"/>
 <path fill="#B6742B" d="M10 14 16 8h6l6 6zM13 29h12l3 4H10z"/>
 <path fill="#FFD473" d="M11.5 14h15l-2 15h-11z"/><path fill="#FFF6BC" stroke="none" d="M19 16q7 11 0 12-6-1 0-12"/>
 <path fill="none" d="M15 14l1 15m7-15-1 15M15 8h8"/></g>
 <path fill="#D5A240" d="M7 11q0 5 4 6-4 0-4 5-1-5-5-5 4-1 5-6M38 2q0 5 5 6-5 1-5 6-1-5-5-6 4-1 5-6"/>
</symbol>
<symbol id="fnp-mail" viewBox="0 0 46 36">
 <g transform="rotate(10 23 18)" stroke-width="1.25" stroke-linejoin="round">
 <path d="M6 12 22 2l17 10v20H6z" stroke="#874737" fill="#C86C52"/>
 <path d="M10 6h25v22H10z" stroke="#A88557" fill="#FFF1CC"/>
 <path d="M20 16q2-8 10-8-2 7-10 8m0 0q-6-1-6-6 6 2 6 6" fill="#46755A"/>
 <path d="M6 12 22 23l17-11v20H6zM6 32l14-11m19 11L25 21" fill="#DD866E" stroke="#9F4B3D"/>
 <circle cx="22" cy="21" r="3.2" fill="#F3C56A" stroke="#90542A"/>
 </g>
</symbol>
<symbol id="fnp-paper" viewBox="0 0 46 36">
 <g stroke-width="1.3" stroke-linejoin="round">
  <path d="M8 8 30 4l5 23-22 4z" fill="#94b9a1" stroke="#43725e"/>
  <path d="M14 4l22 4-4 24-22-4z" fill="#ffeeca" stroke="#997048"/>
  <path d="M18 11l12 2m-13 3 11 2m-12 3 7 1" fill="none" stroke="#b78f5f"/>
  <path d="M24 26l2-6L38 7l4 4-12 13z" fill="#e3a14c" stroke="#906136"/>
  <path d="M24 26l2-6 4 4z" fill="#fdf3d6" stroke="#906136"/>
 </g>
</symbol>
<symbol id="fnp-print" viewBox="0 0 46 36">
 <g transform="rotate(-8 23 18)" stroke-linejoin="round">
  <rect x="5" y="5" width="35" height="26" rx="1" stroke="#947954" fill="#fff7dd"/>
  <rect x="8" y="8" width="29" height="18" rx="1" fill="#b7d7d2"/>
  <circle cx="28" cy="13" r="3" fill="#fff1a7"/>
  <path d="M8 23l10-10 8 8 5-5 6 5v5H8" fill="#60917b"/>
  <path d="M8 26v-4l6-4 9 6 11-5 3 4v3" fill="#356252"/>
 </g>
</symbol>
<symbol id="fnp-leaf" viewBox="0 0 46 36">
 <path d="M22 28C9 27 6 19 7 8c9 1 18 7 15 20" fill="#82a374" stroke="#4d7956" stroke-width="1.4"/>
 <path d="M21 24Q21 5 39 3q2 18-18 21Z" fill="#4d9277" stroke="#346950" stroke-width="1.4"/>
 <path d="M22 33q-1-10 12-23M21 27l-9-12" fill="none" stroke="#355d43" stroke-width="1.7"/>
 <path d="M23 28Q29 19 41 24q-8 11-18 4Z" fill="#88a464" stroke="#557a51"/>
</symbol>
<symbol id="fnp-bread" viewBox="0 0 46 36">
 <g stroke-width="1.45" stroke-linecap="round">
  <path d="M5 24C-1 8 33-3 40 14c8 15-30 25-35 10Z" stroke="#855126" fill="#d99040"/>
  <path d="M6 20C6 10 31 1 38 14c-2 7-28 16-32 6Z" fill="#f3bf70"/>
  <path d="M11 13q7 0 7 7m0-11q6 1 7 7m0-10q6 1 7 7" stroke="#a46127" fill="none"/>
 </g>
</symbol>
<symbol id="fnp-apple" viewBox="0 0 46 36">
 <path d="M22 11C4 2 6 32 19 32q4-2 8 0C39 30 41 3 22 11Z" fill="#da7356" stroke="#a44c31" stroke-width="1.3"/>
 <path d="M22 13q0-8-5-10" fill="none" stroke="#865329" stroke-width="2"/>
 <path d="M23 9Q24 1 35 2 32 9 23 9Z" fill="#4d8864"/>
 <path d="M13 19q0-5 4-5" stroke-width="2" stroke-linecap="round" fill="none" stroke="#ffd493"/>
</symbol>
<symbol id="fnp-orange" viewBox="0 0 46 36">
 <circle cx="23" cy="20" r="13" fill="#f3a63b" stroke="#b46523" stroke-width="1.4"/>
 <path d="M23 10Q24 0 36 3 32 11 23 10Z" fill="#4b8655"/>
 <path d="M14 18q0-3 4-5" stroke-width="2" stroke-linecap="round" stroke="#ffe7a5"/>
</symbol>
<symbol id="fnp-roll" viewBox="0 0 46 36">
 <path d="M3 24q9-4 21-2l16-1-6 10-15-3q-7-2-16 1Z" fill="#efb975" stroke="#9e6233" stroke-width="1.2"/>
 <g stroke="#99572f" stroke-width="1.2">
  <circle cx="27" cy="16" r="13" fill="#df8a49"/><circle cx="22" cy="16" r="13" fill="#f3bf79"/>
  <circle cx="22" cy="16" r="7.5" fill="#fff1d7"/>
  <path d="M27 11a7 7 0 0 0 0 10q6-5 0-10" fill="#b1753d"/>
 </g>
</symbol>
<symbol id="fnp-cup" viewBox="0 0 46 36">
 <path d="M29 14C47 6 43 26 29 25" fill="none" stroke="#996543" stroke-width="3"/>
 <path d="M8 12h24q0 18-12 18T8 12Z" fill="#9fc8bd" stroke="#457767" stroke-width="1.4"/>
 <ellipse cx="20" cy="12" rx="12" ry="3" fill="#955c31" stroke="#4d7861"/>
 <path d="M8 31h24" stroke="#6a7756" stroke-width="2" stroke-linecap="round"/>
 <path d="M17 8q-3-4 0-7m7 7q-3-4 0-7" fill="none" stroke="#b39568" stroke-width="1.5"/>
</symbol>
  <symbol id="fnp-star" viewBox="0 0 46 36">
    <path d="M7 7Q7 4 10 4H34Q37 4 37 7V24L29 32H10Q7 32 7 29Z" fill="#fff0cf" stroke="#ac7643" stroke-width="1.2"/>
    <path d="M37 24h-6q-2 0-2 2v6Z" fill="#edc081" stroke="#ac7643"/>
    <path d="m21 8 3.2 6 7 1-5.1 5 1 6-6.1-3-6.1 3 1-6-5.1-5 7-1z" fill="#eeb739" stroke="#bc7518" stroke-linejoin="round"/>
  </symbol>
  <symbol id="fnp-basket" viewBox="0 0 46 36">
    <g stroke="#935931" stroke-width="1.3" stroke-linejoin="round">
    <path d="M10 18C11 -1 34 -2 35 18" fill="none" stroke-width="2.6"/>
    <path d="M8 19Q10 7 18 14Q26 5 32 18" fill="#f0bb70"/>
    <path d="M5 17H40L35 30Q23 34 10 30Z" fill="#eabb79"/>
    <path d="M7 21H38M9 27H36M14 18l2 13m6-13v14m9-14-2 13" fill="none"/>
    <path d="M4 16H41V19H4Z" fill="#f5dbac"/>
    <path d="m15 17 10 10 10-10" fill="#b64d3c"/></g>
  </symbol>
  </defs></svg>`;
  function timeHtml(m){
    const parts=m.time.match(/^(.*?\s)(반나절)$/);
    const time=parts?'<span>'+esc(parts[1])+'</span><strong>'+esc(parts[2])+'</strong>':esc(m.time);
    return '<div class="fn-duration">'+time+'</div>';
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
    const temporary=unsaved.has(storageKey());
    q('.fn-storage').classList.toggle('fn-unsaved',temporary);
    q('.fn-storage').textContent=temporary?'이 창에서만 체크돼요.':'이 브라우저에 체크가 남아요.';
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
    const longTime=event.time.length>14;
    page.innerHTML=`<div class="fn-head">
      <div class="fn-tag">${esc(event.origin||'행사')}</div>
      <h3>${esc(c.name)}${event.id==='dawn'?icon('music'):''}</h3>
      <p class="fn-sub">${esc(event.title)}</p>
      <p class="fn-photo"></p>
      </div>
      <div class="fn-body">
      <div class="fn-care">${notices(c.key,c.facts.care)}</div>
      <div class="fn-pair${longTime?' fn-split':''}">
       <h4 class="fn-need">준비물 <span class="fn-count" aria-live="polite"></span></h4>
       <section class="fn-time"><h4>${svg('time')}활동 시간</h4>${timeHtml(event)}</section>
       <div class="fn-items">${event.need.map((v,i)=>'<label><input type="checkbox" data-item="'+i+'"><span>'+esc(v)+'</span>'+materialIcon(v)+'</label>').join('')}</div>
       <p class="fn-storage"></p>
      </div>
      <section class="fn-steps"><h4>진행 순서</h4><ol>${event.steps.map((s,i)=>'<li><span aria-hidden="true">'+(i+1)+'</span><div>'+esc(s)+'</div></li>').join('')}</ol></section>
      <div class="fn-extras"></div></div>`;
    for(const [key,row] of book.extra)extraSection(key,row);
    restore();paper.scrollTop=0;
  }
  function extraSection(key,[label,text]){
    const el=make('section','fn-extra','<h4>'+svg('book')+esc(label)+'</h4><p>'+esc(text)+'</p>');
    el.dataset.field=key;q('.fn-extras').append(el);
  }
  function sync(subject,reset){
    if(!attached)mount();
    if(reset){books.clear();live.textContent=''}
    const previous=c?.key;c=subject;
    event=c?.kind==='make'?FD.MAKE.find(m=>m.id===c.id):null;
    if(!event){book=null;return}
    if(!books.has(c.key))books.set(c.key,{extra:new Map()});
    book=books.get(c.key);
    if(reset||previous!==c.key)makePaper();
    // 일반 창은 갤러리 아래에, 사진 영역이 없는 작은 창과 인쇄본은 노트에 표시한다.
    q('.fn-photo').textContent=c.own?'':c.facts.photo||'';
    for(const b of topics.children){
      if(c.facts[b.dataset.topic])b.setAttribute('aria-label',b.textContent+' 바로가기');
    }
  }
  function layout(chat){
    const on=!!event;
    space.classList.toggle('fn-on',on);
    space.classList.toggle('fn-open',on&&!chat);
    bar.hidden=!on;paper.hidden=!on||chat;
    if(!on){space.classList.remove('fn-fits');return}
    if(!chat)requestAnimationFrame(measure);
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
    if(k==='photo'){
      const caption=space.querySelector('.pc-caption');
      if(caption?.clientHeight){
        caption.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
        caption.scrollTop=0;
        highlight(caption);
        return;
      }
    }
    const target=k==='need'?q('.fn-pair'):k==='photo'?q('.fn-photo'):
      ['steps','time','care'].includes(k)?q('.fn-'+k):q('.fn-extra[data-field="'+k+'"]');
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
        if(!['photo','need','time','steps','care'].includes(k)&&!book.extra.has(k)){
          book.extra.set(k,rows[i]);extraSection(k,rows[i]);
        }
      });
      if(box.hidden)return;
      setChat(false);
      live.textContent=rows.map(([name,value])=>name+' '+value).join(' ');
      reveal(keys[0]);
    });
  }
  topics.addEventListener('click',e=>{
    const b=e.target.closest('button[data-topic]');
    if(!b||!active()||isBusy()||context.current()?.stamp!==c.stamp)return;
    const k=b.dataset.topic;
    if(!['photo','need','time','steps','care'].includes(k)||!c.facts[k]||(k==='photo'&&c.own))return;
    // 노트 바로가기는 대화 기록에 질문을 추가하지 않는다.
    e.stopPropagation();
    setChat(false);reveal(k);
    live.textContent=b.textContent+' '+c.facts[k];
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
