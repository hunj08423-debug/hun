// Only submissions consume the browser counter. Shared limits count model calls independently.
window.createGuideAllowance=function(parts){
 'use strict';
 const {$,el,button,draft,choose,openDialog,shelf,panel,visiblePanel,read,off}=parts;
 const chat=$('chat'),footer=chat.closest('footer'),endpoint=window.QP_SITE?.aiEndpoint;
 const top=panel?parent.document.getElementById('askAllowance'):$('standaloneAllowance');
 const amount=button('',details,'dayCount'),number=el('span');
 amount.setAttribute('aria-haspopup','dialog');
 amount.append(number,el('span','dayInfo','i'));
 amount.lastChild.setAttribute('aria-hidden','true');
 $('send').before(amount);
 const notice=el('div','dayNotice'),copy=button('질문 복사',copyDraft,'dayCopy');
 const words=el('div'),heading=el('strong'),sub=el('p'),owl=el('img'),find=button('제목 검색',choose,'dayFind');
 owl.src='mere/day-owl.svg';owl.alt='';owl.width=48;owl.height=44;
 words.setAttribute('role','status');
 words.setAttribute('aria-atomic','true');
 words.append(heading,sub);notice.append(owl,words,find);chat.before(notice);
 $('send').after(copy);
 copy.hidden=notice.hidden=amount.hidden=true;
 const info=el('p');
 $('info').querySelector('summary').after(info);
 const explanation='이 브라우저에서는 하루에 질문을 '+read().max+'번까지 보낼 수 있어요. 밤 12시에 다시 채워져요. 한 질문에 AI를 여러 번 불러도 질문은 한 번만 줄어요.';
 const sharedHelp='같은 인터넷을 쓰는 분들이나 사이트 전체가 함께 쓰는 한도가 먼저 찰 수도 있어요. 제목 검색은 질문 횟수를 쓰지 않아요.';
 info.textContent=explanation+' '+sharedHelp;
 let active=false,shared=null,checked=0,pending=null,wasOff=off(),timer,afterTurn=false;
 function details(){
   const {left}=read();
   shelf.replaceChildren(el('strong','','이 브라우저에서 오늘 '+left+'회 남음'),el('p','',explanation),el('p','',sharedHelp));
   openDialog('오늘 남은 질문');
 }
 function blocked(){
   return !off()&&(!read().left||shared?.until>Date.now());
 }
 function copyDraft(){
   if(!draft.value.trim())return;
   draft.focus({preventScroll:true});draft.select();
   let done=false;
   try{done=document.execCommand('copy')}catch{}
   sub.textContent=done?'질문을 복사했어요. 다시 쓸 곳에 붙여 넣어 주세요.':'질문을 선택했어요. 선택한 글을 길게 누르거나 Ctrl+C로 복사하세요.';
 }
 function text(node,value){if(node.textContent!==value)node.textContent=value}
 function paint(){
   const {max,left}=read(),disabled=off(),hasDraft=!!draft.value.trim();
   const stopped=blocked(),last=left===1,low=left<=5||shared?.low;
   const warn=!disabled&&(active?!left:stopped||last);
   const label=shared?.low&&!stopped?'공용 한도 임박':'오늘 '+left+'회 남음';
   amount.hidden=disabled||active||warn;
   text(number,label);
   amount.setAttribute('aria-label','이 브라우저에서 오늘 질문 '+left+'회 남음. '+(shared?.low?'공용 한도 임박. ':'')+'한도 자세히 보기');
   amount.classList.toggle('dayLow',!!low);
   if(top){
     top.hidden=disabled||warn;
     text(top,label);
     top.classList.toggle('dayLow',!!low);
   }
   const locked=stopped&&!active;
   footer.classList.toggle('dayLocked',locked);
   footer.classList.toggle('dayEmpty',locked&&!hasDraft);
   copy.hidden=!locked||!hasDraft;
   notice.hidden=!warn;find.hidden=!locked||hasDraft;
   if(!warn)return;
   let title,body;
   if(active){
     title='마지막 질문에 답하고 있어요';
     body='한도가 다 차도 이 답변은 끝까지 이어져요.';
   }else if(!stopped){
     title='오늘 마지막 질문이에요';
     body='이 질문도 끝까지 답해 드려요.';
   }else{
     if(shared?.until>Date.now()){
       if(shared.reason==='total'){
         title='사이트 전체의 AI 한도가 다 찼어요';
         body='한국 시간 밤 12시에 다시 채워져요.';
       }else{
         title='지금 쓰는 인터넷의 AI 한도가 다 찼어요';
         body=new Date(shared.until).toLocaleString('ko-KR',{month:'long',day:'numeric',hour:'numeric',minute:'2-digit'})+'부터 다시 이용할 수 있어요.';
       }
     }else{
       title='오늘 질문 '+max+'회를 다 썼어요';
       body='밤 12시에 다시 채워져요.';
     }
     if(hasDraft)body+=' 창을 닫기 전에 질문을 복사해 두세요.';
   }
   text(heading,title);text(sub,body);
 }
 // A status request contains no draft or history. Never issue it on every keystroke.
 function visible(){return !document.hidden&&visiblePanel()&&!off()}
 function schedule(){
   clearTimeout(timer);
   const now=Date.now(),midnight=new Date(now);midnight.setHours(24,0,0,0);
   const expiry=shared?.until>now?shared.until:Infinity;
   const next=visible()&&!active&&endpoint&&!blocked()&&draft.value.trim()?Math.max(1000,45000-(now-checked)):Infinity;
   timer=setTimeout(()=>{paint();refresh();},Math.min(midnight-now+100,expiry-now+100,next));
 }
 async function refresh(force=false){
   if(!visible()||active||!endpoint){schedule();return}
   if(pending){if(force)afterTurn=true;return}
   if(!force&&Date.now()-checked<12000&&!(shared?.until&&shared.until<=Date.now())){schedule();return}
   checked=Date.now();
   const request=pending=new AbortController(),timeout=setTimeout(()=>request.abort(),4500);
   try{
     const response=await fetch(endpoint+'?guideStatus',{method:'POST',cache:'no-store',redirect:'error',
       credentials:'omit',signal:request.signal,referrerPolicy:'no-referrer'});
     if(!response.ok||active)return;
     const data=await response.json();
     if(data.reason===null)shared={low:data.low===true};
     else if(['day','total'].includes(data.reason)&&data.retry_after>0&&data.retry_after<=86400)
       shared={reason:data.reason,until:Date.now()+data.retry_after*1000};
   }catch{
     // A failed check isn't a rejection. The relay still enforces the actual allowance.
     if(!(shared?.until>Date.now()))shared=null;
   }finally{
     clearTimeout(timeout);pending=null;
     if(afterTurn){afterTurn=false;refresh(true)}
     else{paint();schedule()}
   }
 }
 function update(busy){
   const refreshNow=active&&!busy||wasOff&&!off();
   active=busy;wasOff=off();
   if(active||wasOff)pending?.abort();
   paint();schedule();
   if(refreshNow)refresh(true);
 }
 function resume(){paint();refresh()}
 window.addEventListener('storage',e=>{if(e.key==='qp-ask-guard'||e.key===null)resume()});
 window.addEventListener('pageshow',resume);
 window.addEventListener('online',()=>refresh(true));
 document.addEventListener('visibilitychange',resume);
 draft.addEventListener('focus',resume);
 if(panel)new IntersectionObserver(resume).observe(window.frameElement);
 resume();
 return {update,blocked};
};
