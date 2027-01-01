'use strict';
const DialogueContext=(()=>{
  const labels={shaken:'머뭇거림',curious:'호기심',skeptical:'반박',hurt:'슬픔'};
  // Alternative second-turn replies: when a question was brushed aside the
  // student may need to revisit it even after a thoughtful follow-up.
  const repair={
    pet:[1,'confide','…그럼 새 강아지 말고, 콩이 이름으로 기도해 주실 거예요?','서아가 앞서 들은 새 강아지 이야기를 다시 꺼냈어요. 콩이를 대신할 수 없다는 마음부터 알아주세요.'],
    hypo:[0,'firm','아까는 일부라고 하셨잖아요. 그럼 우리 교회에서도 잘못했다고 말할 수 있나요?','현우가 두 대답을 나란히 놓고 묻고 있어요. 처음에 너무 빨리 일부라고 말한 점부터 돌아보세요.'],
    creation:[0,'doubt','아까요… 그런 질문 해도 되는 거 맞아요? 과학 얘기 또 해도 돼요?','설명을 들은 뒤에도 질문해도 괜찮은지 묻고 있어요. 다시 찾아올 수 있도록 자리를 내주세요.'],
    war:[1,'confide','읽어 보고는 싶은데… 아까처럼 물어봐도 돼요?','먼저 물어봐도 되는지 확인하고 있어요. 앞서 대화를 막은 말을 인정해 주세요.'],
    inerrancy:[2,'doubt','진짜 가져와도 돼요? 아까 그 숫자 얘기도요?','다시 가져와도 된다는 말을 확인하고 있네요. 지금 함께 볼 한 곳을 정해 보세요.'],
    loaves:[0,'listen','그러면 친구가 또 놀리면 어떻게 해요? 아까처럼 그냥 믿으라고 해요?','도윤이가 걱정하는 순간을 짧게 연습해 보는 것도 좋아요.'],
    suffer:[2,'confide','기도는 할게요. 근데 그게 뜻이라는 말은 아직 잘 모르겠어요.','앞서 들은 말이 남아 있네요. 지금 이해해야 한다고 재촉하지 마세요.'],
    jesa:[1,'doubt','그렇게 해도 괜찮은 거예요? 큰아빠가 또 화내시면요?','방법이 생겨도 걱정은 남을 수 있어요. 함께 의논해 줄 어른이 있는지 살펴보세요.'],
    tongues:[0,'doubt','그럼 친구한테도 그렇게 말해도 돼요? 아까는 좀 걱정됐어요.','친구와의 관계도 은서에게 중요한 문제예요. 어떤 점이 걱정됐는지 들어 보세요.'],
    catholic:[1,'firm','그럼 아까 엄마가 잘못 믿는 것처럼 말씀하신 건요?','예린이가 두 대답의 차이를 짚고 있어요. 어머니에 관해 앞서 한 말부터 돌아보세요.'],
    interfaith:[2,'doubt','그럼 그 애랑 계속 친하게 지내도 된다는 말씀이세요?','수아가 친구를 대할 때 가장 마음에 걸린 일을 다시 물어보고 있어요.']
  };
  function options(id,mood='shaken',round=0,previous=null){
    const s=find('q',id),d=scene(id),original=s.rounds[round].opts;
    const table=CONTEXT_LINES[id]?.[mood];
    if(!d||!table)return original;
    const results=original.map((o,i)=>{
      const [face,kid,coach]=table[round][i];
      return {...o,face,kid:kid||o.kid,coach:coach||o.coach};
    });
    // The original author's question written specifically for this disposition.
    const matched=d.moods.find(m=>m.id===mood);
    if(!round&&mood!=='shaken'&&matched&&!results.some(o=>o.say===matched.teacher)){
      results.push({say:matched.teacher,kid:matched.kid,coach:matched.coach,type:'open',face:table[2]});
    }
    if(round===1&&previous?.type==='closed'&&repair[id]){
      const [i,face,kid,coach]=repair[id];
      results[i]={...results[i],face,kid,coach};
    }
    return results;
  }
  function chooser(id,selected,forPractice=false){
    const d=scene(id);
    if(!d)return '';
    const m=d.moods.find(x=>x.id===selected);
    return `<div class="mind-box">
      <div class="mind-switch" role="group" aria-label="질문할 때의 마음">
      ${d.moods.map(x=>`<button type="button" aria-pressed="${selected===x.id}" ${forPractice?'data-pr-mind':'data-deck-mind'}="${x.id}">${labels[x.id]}</button>`).join('')}</div>
      <p class="mind-thought"><b>${esc(d.name)}의 속말</b>${esc(m.thought)}</p></div>`;
  }
  return {options,chooser,labels};
})();
