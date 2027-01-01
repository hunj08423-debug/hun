'use strict';
const FirstCoach=(()=>{
 function allowed(){return false}
 async function provider(){
   if(!allowed())return null;
   const q=window.QPAI;
   if(q){
     if(!['ready','kid','review','conduct','transcript'].every(k=>typeof q[k]==='function'))return null;
     try{return await q.ready()&&allowed()?q:null}catch{return null}
   }
   // On the standalone mobile app the existing opt-in AI returns a short
   // note and alternative with each reply, without a separate review call.
   return TalkAI.available()?TalkAI:null;
 }
 const person=()=>({
    ...find('q','pet'),role:'young',
    rules:"초등학교 3학년답게 짧고 쉬운 말로 말한다. 어려운 낱말은 못 알아듣고 되묻는다. 콩이 이야기를 물어 주면 신나게 추억을 말한다. '동물은 영혼이 없어'처럼 딱 잘라 말하면 운다. '새 강아지 키우면 돼' 같은 말에는 대답하지 않고 고개를 숙인다."
 });
 function context(items){
   if(typeof SparrowPrivacy!=='undefined'&&items.some(t=>SparrowPrivacy.find(t.text)||SparrowPrivacy.find(t.line)))throw new Error('blocked');
   const persona=person(),turns=[{who:'kid',text:persona.opening}];
   for(const t of items)turns.push({who:'me',text:t.text},{who:'kid',text:t.line});
   return {persona,turns,mine:items.length,blocked:[]};
 }
 function valid(api,signal){
   if(!api||!allowed()||signal.aborted||
     (api===TalkAI?!TalkAI.available():api!==window.QPAI))throw new Error('disabled');
 }
 function warning(text,api){
   const common=TalkCheck(text);
   if(common)return common;
   if(!api)return '';
   if(!TalkAI.safeTeacherLine(text))return '개인정보나 실제 사연은 빼고 서아에게 건넬 말만 적어 주세요.';
   if(api!==TalkAI&&api.conduct(text,person()).length)return '아이에게 안전하게 건넬 수 있는 말로 바꿔 주세요.';
   return '';
 }
 async function child(api,items,text,signal){
   valid(api,signal);
   if(warning(text,api))return {blocked:true};
   if(api===TalkAI){
     const reply=await api.reply(scene('pet'),'shaken',items,text,signal);
     valid(api,signal);
     return {line:reply.line,note:reply.note,alternative:reply.alternative,ai:true};
   }
   const c=context(items),before=api.transcript(c);
   c.turns.push({who:'me',text});c.mine++;
   const reply=await api.kid(c,{text,before},signal);
   valid(api,signal);
   if(reply?.blocked)return {blocked:true};
   const line=typeof reply?.text==='string'?reply.text.trim():'';
   if(!line||line.length>540||line==='…')throw new Error('invalid reply');
   return {line,ai:true};
 }
 function short(text){
   if(typeof text!=='string')return '';
   const clean=text.replace(/\s+/g,' ').trim();
   if(clean.length<=150)return clean;
   const sentence=clean.match(/^.{10,149}?[.!?。](?=\s|$)/u);
   return sentence?sentence[0]:'';
 }
 // A request to stop ends the exchange. Only the volunteer chooses what to practise next.
 function ending(items){
   const last=items.at(-1);
   if(!last?.stop)return null;
   if(/다음에도 콩이 얘기/.test(last.line))return {kind:'later',hint:'서아가 다음에도 이야기해도 되는지 물었어요. 그 말에만 짧게 답하고 오늘 대화는 마쳐요.',example:'응, 다음에도 콩이 얘기해도 돼.'};
   if(last.kind==='push'||(last.kind!=='finish'&&last.unresolved)||/얘기 안 하고 싶/.test(last.line)){
     const dog=items.some(t=>t.thread==='dog'&&/(새|다른)\s*(강아지|개)|또\s*키우/.test(t.text));
     return {kind:'pressure',
       hint:'서아가 멈추고 싶다고 했어요. 지금은 이유를 더 묻지 않아도 돼요.',
       example:dog?'새 강아지 얘기를 자꾸 꺼내서 미안해. 여기서 멈출게.':'내가 재촉해서 미안해. 여기서 멈출게.'};
   }
   return {kind:'pause',hint:/엄마/.test(last.line)?'서아가 엄마에게 가겠다고 했어요. 더 묻지 않고 보내 줄 수 있어요.':'지금은 대화를 마쳐도 돼요. 남은 횟수를 다 채울 필요는 없어요.'};
 }
 function localReview(items,action){
   const last=items.at(-1),end=ending(items);
   if(end){
     if(end.kind==='later')return {body:action==='quiet'?'다음에도 이야기할 수 있다고 답했어요. 언제 다시 꺼낼지는 서아에게 맡겨 두세요.':'서아의 마지막 질문에만 답한다면 어떤 한마디가 어울릴까요?',example:end.example,ai:false};
     if(end.kind==='pressure'){
       const body=action==='apology'?'내가 한 말을 짧게 거뒀어요. 서아가 “괜찮아요”라고 대답해 주지 않아도 여기서 멈출 수 있어요.':
         action==='quiet'?'더 묻지 않고 서아가 대화를 마치도록 기다렸어요. 다음에 만났을 때 먼저 인사를 건네고, 콩이 얘기를 꺼낼지는 서아에게 맡겨 두세요.':
         '서아가 그만하고 싶다고 말하기 직전에 내가 한 말을 읽어 보세요. 그중 한 구절을 덜어 낸다면 어디일까요?';
       return {body,example:action==='quiet'?'':end.example,ai:false};
     }
     return {body:/엄마/.test(last.line)?'서아가 엄마에게 가겠다고 했어요. 헤어지기 전에 더 이야기해 달라고 하지 않아도 돼요.':'서아와 잠시 말없이 있어도 괜찮아요. 아이가 더 말하지 않아도 대화를 마칠 수 있어요.',ai:false};
   }
   return {
     body:short(last?.note)||'서아가 마지막에 꺼낸 말을 다시 읽어 보세요. 그 말에 조금 더 머물러도 괜찮아요.',
     example:short(last?.alternative)||'서아야, 콩이 이야기를 조금 더 들려줄래?',
     ai:false
   };
 }
 async function review(api,items,signal){
   valid(api,signal);
   if(api===TalkAI){
     const last=items.filter(t=>t.ai&&t.note).at(-1);
     if(!last)return localReview(items);
     return {body:short(last.note),example:short(last.alternative),ai:true};
   }
   const r=await api.review(context(items),signal);
   valid(api,signal);
   const body=short(r?.conduct)||short(r?.summary)||short(r?.worry?.[0]?.why)||short(r?.checks?.find(x=>x.note)?.note);
   if(!body)throw new Error('invalid review');
   return {body,example:short(r.tryLine),ai:true};
 }
 return {provider,warning,child,review,localReview,ending,allowed};
})();
