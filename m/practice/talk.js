'use strict';
const Talk=(()=>{
 let session;
 const view=id=>scene(id)?'<article class="listening"></article>':'';
 const unmount=()=>{session?.abort();session=null};
 function mount(id){
  const el=document.querySelector('.listening'), d=scene(id);
  if(!el||!d)return;
  const one=q=>el.querySelector(q), ctl=session=new AbortController(),opts={signal:ctl.signal};
  const btn=(act,label,cls='')=>`<button type="button" class="${cls}" data-say="${act}">${label}</button>`;
  const random=skip=>{const a=d.moods.filter(x=>x!==skip);return a[Math.floor(Math.random()*a.length)]};
  const control=() => `<label class="scene-picker"><span>${esc(d.name)} · ${esc(d.topic)}</span>${icon('down',16)}<select aria-label="대화 장면 바꾸기" data-dialogue>${Q.dialogues.map(x=>`<option value="${x.id}" ${x===d?'selected':''}>${esc(x.name)} · ${esc(x.topic)}</option>`).join('')}</select></label>`;
  let mood=random(), h=[], busy=false, online=false, failure=false, revision=null, recall='';
  function bar(title,extra){
   return `<header class="talk-bar"><a class="icon-btn" href="#today" aria-label="대화 닫고 홈으로">${icon('close')}</a><h1>${title}</h1>${extra}</header>`;
  }
  const pair=`<a href="#pair/${id}" class="go-pair">${icon('chat',18)} 둘이 연습하기</a>`;
  const opening=()=>`<section class="talk-question">
   ${h.length||busy?`<b>${esc(d.who)}</b>`:`<p class="talk-meta">${esc(d.where)}</p><b>${esc(d.who)}</b>`}
   <h2>${esc(d.question)}</h2></section>`;
  const you=t=>`<div class="talk-you">${esc(t)}</div>`;
  const student=(t,active=false)=>`<div class="talk-child${active?' new-line':''}"><b>${esc(d.name)}</b><p>${Reactions.spoken(t)}</p></div>`;
  const mode=()=>`<p class="talk-limit">${online?'사이트 AI 연결 모드':failure?'AI 응답을 받지 못해 기기 안의 예시로 전환했어요.':'기기 안에서 미리 쓴 대사를 고릅니다. 뜻을 잘못 이해할 수 있어요.'}</p>`;
  const intro=()=>`<div class="talk-goal"><h3>${icon('leaf',18)} 오늘 연습할 한 가지</h3><p>질문 속에서 귀에 남은 말을 하나 골라 그 말부터 받아 주세요. 첫마디는 평소 쓰는 말로 해 보세요.</p></div>
    <div class="talk-notice">${mode()}<p>가상의 대화입니다. 실제 아이의 사연이나 개인정보는 적지 마세요. 닫으면 대화가 지워집니다.</p></div>
    ${TalkAI.available()?`<label class="talk-opt"><input type="checkbox" data-ai ${online?'checked':''}>이 연습에만 공식 사이트 AI 사용<br>장면과 입력한 말, 앞선 대화를 외부 AI 서비스에 보냅니다. 개인정보는 입력하지 마세요.</label>`:''}`;
  function scrollEnd(){const area=one('.talk-scroll');if(area)area.scrollTop=area.scrollHeight}
  function size(){
   if(!el.isConnected)return;
   const vv=window.visualViewport;
   if(vv&&vv.scale===1){
     el.style.height=vv.height+'px';el.style.top=vv.offsetTop+'px';
     if(one('textarea:focus'))scrollEnd();
   }
  }
  window.visualViewport?.addEventListener('resize',size,opts);
  window.visualViewport?.addEventListener('scroll',size,opts);
  const historyBlock=()=>h.map((v,i)=>you(v.text)+student(v.line,i===h.length-1&&!busy)).join('');
  function draw(pending='',draft=''){
   const last=h.at(-1),finished=h.length>=6||last?.stop;
   const fix=last&&!last.ai&&last.kind!=='wait'&&!busy?`<label class="talk-fix">${last.kind==='avoid'?'뜻을 잘 모르겠어요 · ':''}의도 수정 ${icon('down',15)}
     <select aria-label="마지막 말의 의도 수정">${Object.entries(Roleplay.labels).filter(([k])=>k!=='wait').map(([k,v])=>`<option value="${k}" ${k===last.kind?'selected':''}>${esc(v)}</option>`).join('')}</select></label>`:'';
   el.innerHTML=`${bar(h.length||busy?esc(d.name)+'의 질문':control(),busy?'':h.length?btn('reflect','돌아보기'):'<a href="#pair/'+id+'">둘이 하기</a>')}
    <div class="talk-scroll" tabindex="0">
     ${opening()}${h.length||busy?'':intro()}
     <div aria-live="polite">${historyBlock()}${busy?you(pending)+'<p role="status" class="talk-wait">잠시 기다리는 중…</p>':''}</div>
     ${!busy&&last?`<div class="talk-options">${btn('undo',icon('refresh',15)+'다시 말하기')}${fix}</div>
      ${failure||online?mode():''}`:''}
     ${last&&finished?`<p class="talk-rest">${last.stop?'여기서 대화를 마치고, 상대가 남긴 말을 들어 볼까요?':'여섯 번의 대화를 나눴어요. 한 대목만 골라 다시 말해 보세요.'}</p>`:''}
    </div>
    <div class="talk-foot">${busy?'<p class="talk-limit">잠깐 숨을 고르세요.</p>':finished?btn('reflect','대화 돌아보기','btn full'):
    `<div class="talk-tools">${btn('wait',icon('pause',16)+'잠시 기다리기')}${btn('hint',icon('book',16)+'말문이 막힐 때')}</div>
     <p class="talk-tip" hidden></p><p class="talk-error" role="alert" hidden></p>
     <div class="talk-compose"><textarea rows="2" maxlength="250" autocomplete="off" autocorrect="off" spellcheck="false" aria-label="나의 대답" placeholder="${last?'들었던 말을 떠올리며…':'내 말로 첫마디를 적어 보세요'}">${esc(draft)}</textarea>${btn('send','보내기','btn')}</div>`}
     ${h.length||busy?'':'<small>가상 대화 · 최대 여섯 번 · 개인정보 입력 금지</small>'}
    </div>`;
   if(h.length||busy)scrollEnd();
   if(draft){const area=one('textarea');area?.focus();area?.setSelectionRange(draft.length,draft.length)}
  }
  async function send(text,kind){
   if(busy||h.length>=6||ctl.signal.aborted)return;
   const warning=!text?'한마디를 적거나 잠시 기다려 보세요.':TalkCheck(text);
   if(warning){
     const p=one('.talk-error');if(p){p.textContent=warning;p.hidden=false}return;
   }
   const oldDraft=kind==='wait'?one('textarea')?.value:'';
   busy=true;draw(text);
   let entry=Roleplay.turn(id,mood.id,h,text,kind);
   if(online&&!kind){
    try{
      const fromAI=await TalkAI.reply(d,mood,h,text,ctl.signal);
      entry={...entry,...fromAI,ai:true,stop:entry.kind==='finish'||/그만.{0,6}(싶|래요)|여기까지만/.test(fromAI.line)};
    }catch{online=false;failure=true}
   }else{
    await new Promise(resolve=>setTimeout(resolve,matchMedia('(prefers-reduced-motion: reduce)').matches?15:kind==='wait'?1700:620));
   }
   if(ctl.signal.aborted)return;
   if(revision?.at===h.length){entry.before=revision.text;revision=null}
   h.push(entry);busy=false;draw('',oldDraft);
  }
  function reflect(){
    const last=h.at(-1);
    el.innerHTML=`${bar('들었던 말 떠올리기',btn('back','대화로'))}
     <div class="talk-scroll book-page"><span class="talk-meta">해설을 보기 전에</span>
      <h2>${esc(d.name)}의 말 중에<br>어떤 말이 남았나요?</h2>
      <p>직접 들은 말과 내가 짐작한 마음을 나눠 생각해 보세요.</p>
      <label>기억나는 말 한마디 · 선택<textarea maxlength="180" rows="2" autocomplete="off" placeholder="떠오르는 그대로 적어 보세요">${esc(recall)}</textarea></label>
      <details><summary>마지막 대화 다시 읽기</summary>${you(last.text)}${student(last.line)}</details>
      <p class="talk-limit">여기 적은 메모는 나만 볼 수 있어요. 연습을 닫으면 지워집니다.</p>
     </div><div class="talk-foot">${btn('review','내가 건넨 말 다시 보기','btn full')}</div>`;
  }
  function review(){
    el.innerHTML=`${bar('대화 돌아보기',btn('back','대화로'))}
     <div class="talk-scroll book-page">
      <span class="talk-meta">${esc(d.name)} · 이번에 설정한 상황</span>
      <h2>“${esc(mood.thought)}”</h2>
      <p>같은 질문을 꺼내는 여러 이유 중 하나예요. 실제로 어떤 마음인지는 당사자에게 물어보세요.</p>
      ${recall?`<div class="talk-memory"><b>내가 기억한 말</b><p>${esc(recall)}</p></div>`:''}
      <h3>한마디만 바꿔 볼까요?</h3><p>다시 말할 지점을 고르면 그 뒤의 대화는 지워집니다. 고친 뒤 돌아와서 두 문장을 비교해 보세요.</p>
      ${h.map((x,i)=>`<section class="talk-entry">
        <b>${['첫','두','세','네','다섯','여섯'][i]} 번째 · ${x.ai?'AI 대화':'연습 예시'}</b>
        <p class="previous">${i?Reactions.spoken(h[i-1].line):esc(d.question)}</p>
        ${x.before?`<p class="old-version">처음 한 말　${esc(x.before)}</p>`:''}
        ${you(x.text)}${student(x.line)}
        <div class="talk-guide"><p>${esc(x.note)}</p>
         ${x.alternative&&x.alternative!==x.text?`<details><summary>다른 표현 한 가지</summary><p>“${esc(x.alternative)}”</p></details>`:''}
        </div>${btn('at-'+i,icon('pen',16)+'여기서 다시 말하기','redo')}
       </section>`).join('')}
      <p class="talk-limit">대사는 하나의 가능성이며 실제 반응을 예측하지 않습니다.</p>
      <div class="talk-next"><h3>다음에는 휴대폰을 내려놓고</h3><p>동료가 새 질문을 하나 건네면, 지금 바꾼 말을 참고해서 답해 보세요. 어느 말에서 더 이야기하고 싶었는지 서로 물어보세요.</p>${pair}</div>
      <div class="talk-options">${btn('reset','같은 상황으로 다시')}${btn('different','다른 마음으로 다시')}</div>
      <a class="btn line full" href="#today">연습 마치기</a>
     </div>`;
  }
  function undo(i){
   const item=h[i];if(!item)return;
   revision={at:i,text:item.before||item.text};h=h.slice(0,i);recall='';
   draw('',item.kind==='wait'?'':item.text);
  }
  el.addEventListener('click',e=>{
    const k=e.target.closest('button')?.dataset.say;
    if(!k||busy)return;
    if(k==='wait')return send('잠시 기다림','wait');
    if(k==='send')return send(one('textarea').value.trim());
    if(k==='undo')return undo(h.length-1);
    if(k==='hint'){
     const p=one('.talk-tip');p.hidden=!p.hidden;
     p.textContent=h.at(-1)?.unresolved?'앞서 내가 성급하게 한 말을 구체적으로 짚어 보세요.':h.length?'상대가 방금 한 말에 내가 보탠 짐작이 있나요? 맞는지 조심스럽게 확인해 보세요.':'질문의 마지막 부분을 그대로 한 번 더 읽고, 무엇이 궁금했는지 물어보세요.';
    }
    if(k==='reflect')return reflect();
    if(k==='review'){recall=one('textarea').value.trim();return review()}
    if(k==='back')return draw();
    if(k.startsWith('at-'))return undo(+k.slice(3));
    if(k==='reset'||k==='different'){
     if(k==='different')mood=random(mood);
     h=[];revision=null;recall='';failure=false;online=false;draw();
    }
  },opts);
  el.addEventListener('change',e=>{
   const x=e.target;
   if(x.matches('[data-dialogue]')&&scene(x.value))return go('#talk/'+x.value);
   if(x.matches('[data-ai]')){online=x.checked;one('.talk-limit').outerHTML=mode();return}
   if(x.closest('.talk-fix')&&Object.hasOwn(Roleplay.labels,x.value)&&h.length&&!busy){
     const item=h.pop();const entry=Roleplay.turn(id,mood.id,h,item.text,x.value);entry.before=item.before;
     h.push(entry);draw();
   }
  },opts);
  size();draw();
 }
 return {view,mount,unmount};
})();
