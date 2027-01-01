'use strict';
// The existing mobile relay returns a reply and short feedback in one request.
// Offering a checkbox does not contact the provider. Consent belongs to the open scene.
const FirstCoach=(()=>{
 function provider(){
   return TalkAI.firstWord?.available()?TalkAI.firstWord:null;
 }
 function warning(text,api){
   const common=TalkCheck(text);
   if(common)return common;
   if(!api)return '';
   if(!TalkAI.safeTeacherLine(text)||SparrowPrivacy.find(text))return '개인정보나 실제 사연은 빼고 서아에게 건넬 말만 적어 주세요.';
   return '';
 }
 async function child(api,items,text,signal,consented){
   if(!api||api!==provider()||!consented()||signal.aborted)throw new Error('disabled');
   if(warning(text,api))return {blocked:true};
   const reply=await api.reply(items,text,signal,consented);
   if(api!==provider()||!consented()||signal.aborted)throw new Error('disabled');
   const stop=/다음에도 콩이 얘기|(?:그만|여기까지).{0,9}(?:할래요|할게요)|(?:얘기|말|이야기) 안 하고 싶|엄마한테 갈래요/.test(reply.line);
   return {line:reply.line,note:reply.note,alternative:reply.alternative,stop,ai:true};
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
 function review(items){
   const last=items.at(-1);
   const body=last?.ai&&short(last.note);
   return body?{body,example:short(last.alternative),ai:true}:localReview(items);
 }
 return {provider,warning,child,review,localReview,ending};
})();
