'use strict';
// Keep the exchange in memory only. Only the explicit opt-in path in FirstCoach
// can pass it to the existing official player. Neither URLs nor notes carry it.
const FirstWord=(()=>{
 let session=null;
 function clear(){
   if(!session)return;
   session.request?.abort();session.events.abort();
   session.items.length=0;session=null;
 }
 function mount(main,options={}){
   const d=scene('pet');
   const s=session??={items:[],events:new AbortController(),api:null,request:null,notice:'',report:null};
   const items=s.items;
   const one=sel=>main.querySelector(sel);
   const photo=options.photo||d.photo;
   const arrow=()=>icon('down',20);
   const history=entries=>entries.length?`<details class="fw-history"><summary>앞선 대화</summary>
     <p><b>서아</b>${esc(d.question)}</p>
     ${entries.map(t=>`<p><b>나</b>${esc(t.text)}</p><p><b>서아</b>${esc(t.line)}</p>`).join('')}
   </details>`:'';
   const top=()=>{main.scrollTop=0;if(!options.embedded)window.scrollTo({top:0,behavior:'instant'})};
   main.innerHTML=`<article class="fw">
     <div class="fw-photo">
       <img src="${esc(photo)}" alt="${esc(d.alt)}" fetchpriority="high">
       <span>AI 그림</span>
       <a href="#today" aria-label="첫 장면 닫기">${icon('close',24)}</a>
     </div>
     <div class="fw-body"></div>
   </article>`;
   const article=one('.fw'),body=one('.fw-body');
   const live=()=>session===s&&article.isConnected;
   if(options.leave)one('.fw-photo a').onclick=e=>{e.preventDefault();clear();options.leave('home')};
   const note=()=>s.notice?`<p class="fw-status" role="status">${esc(s.notice)}</p>`:'';
   const off=msg=>{s.api=null;s.notice=msg};
   function start(){
     article.dataset.page='reflect';
     body.innerHTML=`<p class="fw-setting">${esc(d.where)}</p>
       <div class="fw-question"><b>${esc(d.who)}</b><p>${esc(find('q','pet').opening).replace('. ','.<br>')}</p></div>
       <form class="fw-form">
         <p class="fw-elapsed">3초가 지났어요</p>
         <h1 id="fw-title">좋은 마음이면, <span>그 순간에 좋은 말이 나올까요?</span></h1>
         <label for="my-word">방금 나온 말을 그대로 적어 보세요.</label>
         ${field('방금 한 말을 그대로')}
         <div class="fw-privacy">
           <label hidden class="fw-consent"><input type="checkbox">이번 대화와 돌아보기에 AI 사용</label>
           <p id="fw-note">미리 쓴 대사로 연습해요. 개인정보는 빼 주세요.</p>
         </div>
         <div class="fw-actions">
           <button type="submit" class="btn" disabled>서아에게 말하기</button>
           <button data-quiet type="button">말이 안 나왔어요</button>
         </div>
       </form>`;
     const choice=one('.fw-consent'),opt=choice.querySelector('input');
     FirstCoach.provider().then(api=>{
       if(!api||!live()||!choice.isConnected||s.request)return;
       choice.hidden=false;
       one('#fw-note').textContent='선택하면 장면과 주고받은 말을 외부 AI로 보내요. 실제 사연이나 개인정보는 적지 마세요.';
       opt.onchange=()=>{s.api=opt.checked?api:null};
     });
     bindForm();top();
   }
   function field(placeholder){
     return `<textarea id="my-word" rows="2" maxlength="250" placeholder="${esc(placeholder)}" aria-label="${esc(placeholder)}" autocomplete="off" spellcheck="false" aria-describedby="fw-note fw-warning"></textarea>
       <p id="fw-warning" role="alert" hidden></p>`;
   }
   function busy(message){
     const node=document.createElement('div');
     node.className='fw-busy';
     node.innerHTML=`<span role="status">${message}</span><button type="button">멈추기</button>`;
     node.querySelector('button').onclick=()=>s.request?.abort();
     const form=one('.fw-form');
     if(form)form.append(node);else body.append(node);
     if(node.getBoundingClientRect().bottom>window.innerHeight)node.scrollIntoView({block:'nearest'});
     return node;
   }
   // Make abort immediate even when a provider takes time to cancel.
   async function request(kind,job){
     const ctl=new AbortController();s.request=ctl;
     const status=busy(kind==='reply'?'서아가 대답을 생각하고 있어요.':'나눈 대화를 돌아보고 있어요.');
     const cancelled=new Promise((_,reject)=>ctl.signal.addEventListener('abort',()=>reject(new Error('stopped')),{once:true}));
     let timedOut=false;
     const timer=setTimeout(()=>{timedOut=true;ctl.abort()},kind==='reply'?24000:46000);
     try{return await Promise.race([job(ctl.signal),cancelled])}
     catch{return ctl.signal.aborted&&!timedOut?{cancelled:true}:null}
     finally{clearTimeout(timer);status.remove();if(s.request===ctl)s.request=null}
   }
   function bindForm(){
     const form=one('.fw-form'),input=one('#my-word'),submit=form.querySelector('[type=submit]');
     const warning=one('#fw-warning'),quiet=one('[data-quiet]');
     const update=()=>{submit.disabled=!input.value.trim();warning.hidden=true;input.removeAttribute('aria-invalid')};
     const warn=message=>{warning.hidden=false;warning.textContent=message;input.setAttribute('aria-invalid','true');input.focus()};
     const lock=on=>{
       form.setAttribute('aria-busy',String(on));input.readOnly=on;
       form.querySelectorAll('button,input').forEach(b=>b.disabled=on);
       if(!on)update();
     };
     async function reply(wait){
       if(!live()||s.request||items.length>=3)return;
       const text=wait?'잠시 기다림':input.value.trim();
       if(!text)return;
       if(!wait){
         const issue=FirstCoach.warning(text,s.api);
         if(issue)return warn(issue);
       }
       lock(true);
       const fallback=Roleplay.turn('pet','shaken',items,text,wait?'wait':undefined);
       let answer=fallback;
       if(s.api&&!wait){
         const result=await request('reply',signal=>FirstCoach.child(s.api,items,text,signal));
         if(!live())return;
         if(result?.cancelled){lock(false);return}
         if(result?.blocked){lock(false);warn('아이에게 안전하게 건넬 수 있는 다른 말로 바꿔 보세요.');return}
         if(result)answer={...fallback,...result};
         else off('AI에 연결되지 않아 이 답부터 미리 쓴 대사로 이어가요.');
       }
       input.value='';
       items.push({...answer,text,quiet:wait});
       exchange();
       if(items.length===3&&!answer.stop)await review();
     }
     form.onsubmit=e=>{e.preventDefault();reply(false)};
     if(quiet)quiet.onclick=()=>reply(true);
     input.oninput=update;update();
   }
   function exchange(){
     article.dataset.page='chat';
     const last=items.at(-1),n=items.length,end=FirstCoach.ending(items);
     body.innerHTML=`<div class="fw-progress"><span>서아와 대화</span><span>${end?'대화 마무리':n+' / 3'}</span></div>
       ${history(items.slice(0,-1))}
       <div class="fw-mine">
         <b>${last.quiet?'그때의 나':'내가 건넨 말'}</b>
         <p>${last.quiet?'잠시 말이 나오지 않았어요.':'“'+esc(last.text)+'”'}</p>
       </div>
       <div class="fw-response"><b>서아${last.ai?' · AI':''}</b>
         <h1 tabindex="-1">“${esc(last.line)}”</h1>
       </div>
       <div class="fw-ending"></div>`;
     one('.fw-response h1').focus({preventScroll:true});top();
     if(s.report)showReview();
     else if(end)stopHere(end);
     else if(n<3)compose();
   }
   function stopHere(end){
     article.dataset.page='stop';
     const pressure=end.kind==='pressure';
     one('.fw-ending').innerHTML=`${note()}<section class="fw-stop" aria-label="대화 마무리">
       <div class="fw-stop-guide" role="status">
         <img src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sparrow.webp" width="58" height="58" alt="">
         <div><b>참새 코치</b><p>${esc(end.hint)}</p></div>
       </div>
       <button type="button" class="btn" data-end="quiet">${end.kind==='later'?esc(end.example):'조용히 멈추기'}</button>
       ${pressure?'<button type="button" class="btn line" data-end="apology">내 말만 짧게 사과하기</button>':''}
       <button type="button" class="fw-recap" data-end="review">방금 대화 돌아보기</button>
     </section>`;
     one('.fw-stop').onclick=e=>{
       const action=e.target.closest('[data-end]')?.dataset.end;
       if(!action||!live()||s.report)return;
       s.report=FirstCoach.localReview(items,action);
       s.report.action=action;
       Journey.schedule('pet',pressure?(action==='apology'?2:1):3);
       showReview();
     };
     const heading=one('.fw-response h1');
     const guide=one('.fw-stop-guide');
     if(guide.getBoundingClientRect().bottom>window.innerHeight-60)heading.scrollIntoView({block:'start'});
   }
   function compose(){
     const n=items.length;
     one('.fw-ending').innerHTML=`${note()}<form class="fw-form fw-more">
       <label for="my-word">${n===1?'서아에게 어떤 말을 이어갈까요?':'한마디 더 건네 볼까요?'}</label>
       ${field(n===1?'서아의 말을 듣고 떠오른 한마디':'마지막으로 건넬 말')}
       <div class="fw-actions">
         <button class="btn" type="submit" disabled>서아에게 말하기</button>
         ${n===1?'<button data-quiet type="button">잠시 기다리기</button>':'<button data-review type="button">짧게 돌아보기</button>'}
       </div>
       <div class="fw-mode"><p id="fw-note">${s.api?'이번 대화와 돌아보기에 AI 사용 중':'기기 안에서 미리 쓴 대사로 연습하고 있어요.'}</p>
       ${s.api?'<button type="button" data-off>AI 끄기</button>':''}</div>
     </form>`;
     const stop=one('[data-off]');
     if(stop)stop.onclick=()=>{off('');stop.remove();one('#fw-note').textContent='이제 기기 안에서만 연습해요.'};
     const done=one('[data-review]');
     if(done)done.onclick=review;
     bindForm();
   }
   async function review(){
     if(!live()||s.request||s.report||items.length<2)return;
     one('.fw-ending').replaceChildren();
     let summary;
     if(s.api&&items.some(t=>t.ai)){
       summary=await request('review',signal=>FirstCoach.review(s.api,items,signal));
       if(!live())return;
       if(!summary||summary.cancelled){
         off(summary?.cancelled?'AI 돌아보기를 멈췄어요. 기기 안의 도움말로 대신합니다.':'AI 돌아보기를 불러오지 못해 기기 안의 도움말로 대신합니다.');
         summary=null;
       }
     }
     s.report=summary||FirstCoach.localReview(items);
     Journey.schedule('pet',3);
     showReview();
   }
   function showReview(){
     const summary=s.report;
     article.dataset.page='chat';
     const ended=FirstCoach.ending(items);
     const spoken=summary.action==='apology'||(summary.action==='quiet'&&ended?.kind==='later');
     one('.fw-ending').innerHTML=`${note()}
       <section class="fw-review" aria-labelledby="review-title">
         <h2 id="review-title" tabindex="-1">${spoken?'마지막 한마디':summary.action==='quiet'?'여기서 멈췄어요':'짧게 돌아보기'}${summary.ai?'<small>AI</small>':''}</h2>
         ${spoken?`<p class="fw-example">“${esc(summary.example)}”</p>`:''}
         <p>${esc(summary.body)}</p>
         ${summary.example&&!spoken?`<p class="fw-example"><b>다음엔 이렇게도</b>“${esc(summary.example.replace(/^[“"]|[”"]$/g,''))}”</p>`:''}
       </section>
       ${!options.embedded?Journey.invite('pet'):''}
       <nav class="fw-next" aria-label="서아와 더 연습하기">
         ${ended?'<a class="btn fw-finish" href="#today">오늘은 여기까지</a>':''}
         <button class="fw-choices" type="button"><span>다른 첫마디를 건넨다면?</span>${arrow()}</button>
         <a class="fw-collar" href="#film/pet/read">
           <img src="${esc(options.collar||'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/pet5.webp')}" alt="서아가 손에 쥔 빨간 목줄">
           <div><span><b>서아의 빨간 목줄</b><small>“이거 자꾸 딸깍거려도 돼요?”</small></span>${arrow()}</div>
         </a>
       </nav>`;
     one('.fw-choices').onclick=()=>options.leave?options.leave('story'):practice('pet',false,'day-after-opening');
     if(options.leave&&ended)one('.fw-finish').onclick=e=>{e.preventDefault();clear();options.leave('home')};
     if(options.leave)one('.fw-collar').onclick=e=>{e.preventDefault();options.leave('read')};
     const title=one('#review-title');
     title.focus({preventScroll:true});
     if(title.getBoundingClientRect().bottom>window.innerHeight-90)title.scrollIntoView({block:'center'});
   }
   if(items.length)exchange();else start();
   if(!s.bound){
     s.bound=true;
     window.addEventListener('storage',e=>{
       if(e.key==='qp-ai-off'&&e.newValue==='1'&&s.api){
         off('AI 사용을 중지했어요.');s.request?.abort();
         const opt=one('.fw-consent');if(opt)opt.hidden=true;
         const button=one('[data-off]');if(button)button.click();
       }
     },{signal:s.events.signal});
   }
 }
 window.addEventListener('pagehide',()=>{
   clear();
   document.querySelector('.fw')?.replaceChildren();
 });
 window.addEventListener('pageshow',event=>{
   if(event.persisted&&location.hash==='#first-word')mount(document.getElementById('main'));
 });
 return {mount,clear};
})();
