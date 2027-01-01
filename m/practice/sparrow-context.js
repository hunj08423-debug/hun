'use strict';
// A read-only snapshot for the coach. Never serialize a page, form, note,
// generated child reply, or raw route. Only "answer" may contain learner text.
// The caller must show it for confirmation, then validate the entire text.
const SparrowContext = (() => {
  const own = (book, id) => book && Object.prototype.hasOwnProperty.call(book,id) ? book[id] : null;
  const lookup = (list,id) => list?.find(item=>item.id===id);
  const question = id => typeof Q === 'undefined' ? null : lookup(Q.scenes,id);
  const dialogue = id => typeof Q === 'undefined' ? null : lookup(Q.dialogues,id);
  const day = id => typeof DAILY_STORIES === 'undefined' ? null : own(DAILY_STORIES,id);
  const join = (...parts) => parts.filter(p=>typeof p==='string'&&p.trim()).join(' ').replace(/\s+/g,' ').trim();
  const clip = (s,n) => s.length<=n ? s : s.slice(0,n-1).replace(/[\uD800-\uDBFF]$/,'')+'…';
  const quote = line => line ? '“'+line+'”' : '';
  const unquote = s => s.startsWith('“')&&s.endsWith('”') ? s.slice(1,-1).trim() : s;
  const defaultGoal='실제 사연을 묻지 않고 이 화면에서 해 볼 일을 쉬운 말로 한 가지씩 안내한다.';
  function context(key,scene,goal,answer=''){
    return {key,scene:clip(join(scene)||'교회학교 봉사자 대화 연습',360),
            goal:clip(join(goal)||defaultGoal,180),answer:answer.trim()};
  }
  const forbidden='[hidden],[inert],[aria-hidden="true"],[class^="sp-"],[class*=" sp-"]';
  function visible(el){
    if(!el || el.closest(forbidden))return false;
    const fold=el.closest('details:not([open])');
    return !fold || !!el.closest('summary');
  }
  const one=(r,s)=>r?.matches?.(s)?r:r?.querySelector(s);
  const all=(r,s)=>Array.from(r?.querySelectorAll(s)||[]).filter(visible);
  const text=el=>visible(el)?el.textContent.trim():'';
  const field=(r,s)=>all(r,s).find(el=>el.tagName==='TEXTAREA')?.value.trim()||'';
  const stage=(s)=>/^[a-z][a-z0-9-]{0,27}$/.test(s||'')?s:'open';
  const index=(s)=>/^\d{1,2}$/.test(s||'')?Number(s):0;
  const current=(items,target)=>items.find(el=>target&&el.contains(target))||items.at(-1);
  function note(root,labels){
    const box=all(root,'.mt-note').find(el=>labels.includes(text(el.querySelector('strong'))));
    return text(box?.querySelector('p'));
  }
  // A later reply may refer to a specific scripted line. Reuse a literal from
  // the published story only on an exact match. Free-form replies are excluded.
  function scriptedPrompt(id,displayed){
    if(!displayed)return '';
    const roles=typeof ROLE_LINES!=='undefined'&&own(ROLE_LINES,id);
    const next=typeof FOLLOW_UP!=='undefined'&&own(FOLLOW_UP,id);
    const options=[...Object.values(roles||{}).flat(),...Object.values(next||{}),...(dialogue(id)?.moods||[]).map(x=>x.kid)];
    return options.find(line=>line===unquote(displayed))||'';
  }
  function first(fw){
    const d=question('pet'), answer=field(fw,'form.fw-form #my-word');
    const last=text(one(fw,'.fw-mine > b'))==='내가 건넨 말'?unquote(text(one(fw,'.fw-mine > p'))):'';
    const round=Number(text(one(fw,'.fw-progress > span:last-child')).match(/^[1-3]/)?.[0]||0);
    const step=one(fw,'.fw-review')?'review':stage(fw.dataset.page);
    if(step==='stop'||(step==='review'&&one(fw,'.fw-finish')))return context('first-word/pet/stop','서아와 나눈 대화 마무리','대화를 다시 열거나 이유를 더 캐묻지 않고 마친다.');
    const prompt=answer&&text(one(fw,'.fw-response > b'))==='서아'?scriptedPrompt('pet',text(one(fw,'.fw-response > h1'))):'';
    return context('first-word/pet/'+step+'/'+round,join('서아가 반려견 콩이를 잃고 처음 물은 말.',quote(d?.opening),round?'이어지는 대화 중 한마디를 연습한다.':'',prompt?'이번에 답할 말 '+quote(prompt):''),
      '서아가 물은 것에 짧게 답하고, 모르는 것은 단정하지 않는다. 콩이 이야기를 할지 말지 아이가 고를 자리를 남긴다. 후속 반응은 추측하지 않는다.',answer||last);
  }
  function steps(article,id,target){
    const active=typeof Steps!=='undefined'&&Steps.context?.();
    const d=active?.key===id?active:typeof Steps!=='undefined'?Steps.find?.(id):typeof STEP_BOOK!=='undefined'&&Object.values(STEP_BOOK).flat().find(v=>v.key===id);
    if(!d)return context('steps','단계별 연습');
    const at=stage(article.dataset.at).replace(/^steps-/,'');
    const key='steps/'+id+'/'+at;
    // Only the current turn can use an answer. Never carry the last line over to
    // the ending, the adults' decision or the next encounter.
    if(at==='meeting'){
      const scene=typeof STEP_STORIES!=='undefined'&&STEP_STORIES[id]?.meeting;
      return context(key,scene?join(d.name,scene.when,scene.speaker,quote(scene.line)):join(d.name,'대화 뒤 교사 모임'),'선생님이 직접 할 수 있는 행동을 고른다.');
    }
    if(at==='result'||at==='decision')return context(key,join(d.name,'선생님의 선택 뒤에 생긴 일'),'실제로 생긴 변화와 아직 남은 일을 구분한다.');
    if(at==='ending'||at==='done')return context(key,join(d.name,'연습을 마무리하는 화면'));
    if(at==='direction')return context(key,join(d.name,d.setup,quote(d.ask)),'처음 한 말과 가까운 방향을 스스로 고른다.',note(article,['내 첫마디']));
    const draft=field(article,'textarea#st-line');
    if(at==='new'||at==='look'){
      return context(key,join(d.transferSetup||'다른 날 새로 만난 질문.',quote(d.transfer)),d.transferCue,draft||note(article,['내 대답']));
    }
    if(!['first','second','third','boundary','review','edit'].includes(at))return context(key,join(d.name,'대화 연습'));
    const lines=[d.ask,d.brief?'':d.push,d.stop];
    let turn=at==='second'?1:at==='third'||at==='boundary'?2:0;
    let answer=draft;
    if(at==='edit'){
      const shown=unquote(text(one(article,'.mt-speaker + h2')));
      turn=/^[0-2]$/.test(article.dataset.turn)?Number(article.dataset.turn):lines.findIndex(line=>line&&line===shown);
      if(turn<0)return context(key,join(d.name,'한마디 고치기'),'지금 화면에 보이는 질문에 답해 본다.',answer);
    }else if(at==='review'){
      const boxes=all(article,'.st-check');
      const box=boxes.length===1?boxes[0]:target?boxes.find(el=>el.contains(target)):boxes.at(-1);
      if(!box)return context(key,join(d.name,'내 말 돌아보기'),'직접 한 말과 행동을 떠올린다.');
      const idx=article.dataset.turn??box.dataset.turn??box.querySelector('[data-criterion]')?.dataset.criterion;
      turn=/^[0-2]$/.test(idx)?Number(idx):d.brief&&boxes.indexOf(box)===1?2:Math.max(0,boxes.indexOf(box));
      answer=note(box,['내 첫마디','내 두 번째 대답','내 마지막 대답']);
    }else if(at==='boundary')answer=note(article,['내가 방금 한 말']);
    const goal=at==='boundary'?'앞서 건넨 말에 거둘 부분이 있는지 스스로 살핀다.':
      at==='review'?text(one(article,'.st-question #st-q'))||d.check?.[turn]:
      at==='edit'?text(one(article,'.mt-coach p'))||d.check?.[turn]:d.check?.[turn];
    const snapshot=context(key+'/'+turn,join(d.name,d.setup,...lines.slice(0,turn+1).filter(Boolean).map(quote)),goal,answer);
    // Keep the authored prompt separate from the user's answer and general help text.
    snapshot.stepCue=goal||'';
    return snapshot;
  }
  function mentor(article,id){
    const d=typeof MENTOR_CASES!=='undefined'&&own(MENTOR_CASES,id);
    if(!d)return context('mentor','실전 대화 연습');
    const at=stage(article.dataset.at),key='mentor/'+id+'/'+at;
    const label=text(one(article,'.mt-speaker'));
    const line=unquote(text(one(article,'.mt-speaker + h2')));
    const base=join(d.name,d.grade,d.place,quote(d.line));
    let answer=field(article,'textarea#mt-line');
    if(at==='inspect'&&label==='내 첫마디'||at==='choices'&&label==='내가 쓴 말'||at==='reflection'&&label==='다시 해 본 대답')answer=line;
    if(at==='pressure'||at==='pressure-check'||at==='decision'){
      if(at==='pressure-check'&&label==='동료에게 한 말')answer=line;
      return context(key,'동료 교사와의 대화','동료에게 할 말과 이후 행동을 연습한다.',answer);
    }
    if(at==='reply'||at==='reply-check'){
      const reply=at==='reply'?line:note(article,[d.name+'의 말']);
      if(at==='reply-check'&&label==='내가 건넨 말')answer=line;
      const hit=Object.values(d.seconds).flat().find(s=>s[1]===reply);
      return context(key,join(base,quote(hit?.[1])),'상대가 마지막으로 한 말에 직접 답한다.',answer);
    }
    if(at==='retry'||at==='compare'){
      return context(key,join(d.name,'앞선 상황과 비슷한 새 질문.',quote(d.transfer)),d.take,answer||note(article,['다른 질문에 쓴 말']));
    }
    if(at==='later'||at==='finish'){
      const chosen=note(article,['내가 고른 행동']);
      const action=d.actions.find(x=>x[0]===chosen);
      return context(key,join(d.name,d.topic,d.later,action?'고른 행동 '+quote(action[0]):''),d.try);
    }
    // Match authored branches by exact equality. No DOM text is copied to scene.
    const picked=note(article,['선생님','처음 고른 대답']);
    if(at==='answer'||at==='reflection'||at==='solo'){
      const reply=at==='answer'?line:note(article,[d.name,d.name+'의 말','상대의 말']);
      const hit=d.first.find(f=>f[1]===reply);
      if((at==='reflection'||at==='solo')&&['내가 건넨 말','내가 쓴 대답','내가 한 말','내 대답','내가 쓴 말'].includes(label))answer=line;
      if(hit)return context(key+'/'+d.first.indexOf(hit),join(base,'상대가 이어 한 말',quote(hit[1])),d.reconsider[hit[3]],answer);
    }
    if(at==='second'){
      const i=d.first.findIndex(x=>x[0]===picked);
      if(one(article,'textarea#mt-line'))return context(key+'/'+i,join(base,'상대가 이어 한 말',quote(d.first[i]?.[1])),d.reconsider[d.first[i]?.[3]],answer);
      return context(key+'/'+i,base,d.take);
    }
    for(const [i,f] of d.first.entries()){
      const second=d.seconds[f[3]].find(x=>x[0]===picked);
      if(at==='rehearse'?line===f[1]:(at==='reflection'||at==='review')&&second){
        return context(key+'/'+i,join(base,'상대가 이어 한 말',quote(f[1])),d.reconsider[f[3]],at==='review'?'':answer);
      }
    }
    return context(key,base,d.take,answer);
  }
  function film(article,id,target){
    const scene=question(id);
    if(!scene)return context('films','영상으로 대화 연습');
    const at=stage(article.dataset.step), key='film/'+id+'/'+at;
    const data=typeof Film!=='undefined'&&Film.context?.(id);
    const book=typeof FILM_BOOK!=='undefined'&&FILM_BOOK;
    const d=data?.story||own(book?.stories,id),branch=day(id)?.branches?.[book?.branches?.[id]];
    const who=dialogue(id)?.who||join(scene.name,scene.grade);
    const base=join(who,d?.start||day(id)?.setting,quote(d?.ask||scene.opening),
      '앞서 선생님이 한 말',quote(d?.adult||branch?.say),'상대의 다음 말',quote(d?.line||branch?.kid));
    if(at==='challenge'||at==='reflection'){
      const [ask,goal]=data?.challenge||[];
      const mine=text(one(article,'.fl-letter > .fl-tag'))==='내가 적은 말'?unquote(text(one(article,'.fl-letter > h2'))):'';
      return context(key,join(base,ask?'다시 묻는 말 '+quote(ask):'다른 말로 다시 묻는 장면이다.'),goal||d?.aim||scene.focus,field(article,'textarea#fl-next')||mine);
    }
    const replies=all(article,'.fl-reply'),reply=current(replies,target);
    const mine=['내가 건넨 말','처음 한 말','다시 건넨 말'].includes(text(one(reply,'.fl-tag')))?unquote(text(one(reply,'.fl-tag + p'))):'';
    // Manual picks remove the highlight. Do not infer the same intent again from that line.
    const snapshot=context(key+'/'+replies.indexOf(reply),base,d?.prompt||d?.tryOne||branch?.cue||scene.focus,field(article,'textarea#fl-own')||mine);
    if(at==='result'&&reply){
      snapshot.manual=text(one(article,'.fl-note h2'))==='직접 고른 뜻으로 보기';
      snapshot.quote=text(one(reply,'mark'));
    }
    return snapshot;
  }
  function practice(root,target){
    const id=root.dataset.scene, q=question(id),d=dialogue(id);
    if(!q)return context('practice','대화 연습');
    const at=stage(root.dataset.step),key='practice/'+id+'/'+at;
    const who=d?.who||join(q.name,q.grade), story=day(id);
    if(at.startsWith('day-')&&story){
      const base=join(who,story.setting,d?.question);
      if(at==='day-start')return context(key,base,q.focus);
      const kid=unquote(text(one(root,'.day-speech h2')));
      const echo=text(one(root,'.day-echo > p,.day-sample > p'));
      for(const [i,b] of story.branches.entries()){
        if(at==='day-follow'&&b.say===echo)return context(key+'/'+i,base,q.focus,b.say);
        const choice=b.second.find(v=>v.say===echo);
        if((at==='day-last'||at==='day-read')&&choice){
          return context(key+'/'+i,join(base,'상대의 다음 말',quote(b.kid)),b.cue,choice.say);
        }
        if(kid===b.kid&&(at==='day-try'||at==='day-compare')){
          const mine=all(root,'.day-echo').find(el=>text(one(el,'b'))==='내가 바꿔 본 말');
          return context(key+'/'+i,join(base,quote(b.kid)),b.cue,field(root,'textarea#day-writing')||text(one(mine,'p')));
        }
      }
      return context(key,base,q.focus);
    }
    const second=q.rounds[1]?.kid;
    const rows=all(root,'.pr-review-row'),row=current(rows,target);
    const isSecond=row?rows.indexOf(row)===1:text(one(root,'#pr-name'))==='두 번째 대화'||unquote(text(one(root,'.pr-content > h2')))===second;
    const written=all(row||root,'.pr-written').find(el=>text(one(el,'b'))==='내가 쓴 말');
    const mine=written?text(written).replace(/^내가 쓴 말\s*/,''):'';
    const selected=row?text(one(row,'strong + p')):text(one(root,'.pr-remind')).replace(/^내가 건넨 말\s*/,'');
    const match=q.rounds[+isSecond]?.opts.find(o=>o.say.replaceAll(q.name,d?.name||q.name)===selected);
    return context(key+'/'+Number(isSecond),join(who,quote(q.opening),isSecond?quote(second):''),q.focus,field(root,'textarea#pr-writing')||mine||(match?selected:''));
  }
  function get(root,parts=[],target=null){
    const [page,id]=Array.isArray(parts)?parts:[];
    const fw=one(root,'article.fw');
    if(fw)return first(fw);
    if(root?.matches?.('dialog.practice'))return practice(root,target);
    if(root?.matches?.('#sheet,#viewer,.fs'))return context(root.id||'opening',
      root.id==='sheet'?'메뉴와 설정':root.id==='viewer'?'그림 크게 보기':'서아의 첫 질문 오프닝');
    // Never read hidden cards, examples, feedback or partner observations into this snapshot.
    const jr=one(root,'#journey');
    if(page==='training'||jr)return context('training/'+stage(jr?.dataset.at),'실전 연습','화면 사용법만 안내한다.',field(jr,'textarea#mt-line'));
    const pair=one(root,'.pair');
    if(pair?.dataset.part?.startsWith('check'))return context('pair/check/'+stage(pair.dataset.part),'두 사람이 하는 연습','질문 카드와 관찰 결과는 읽지 않고 조작법만 안내한다.');
    const mt=one(root,'#mentor'),movie=one(root,'#film');
    if(page==='steps'&&mt?.dataset.at?.startsWith('steps-'))return steps(mt,id,target);
    if(page==='mentor'&&mt)return mentor(mt,id);
    if(page==='film'&&movie)return film(movie,movie.dataset.id||id,target);
    const d=dialogue(id),q=question(id);
    const talk=one(root,'.listening');
    if(page==='talk'&&talk&&d){
      const entries=all(talk,'.talk-entry'),entry=current(entries,target);
      const replies=all(talk,'.talk-you');
      const draft=field(talk,'.talk-compose > textarea');
      const answer=draft||text(entry?one(entry,'.talk-you'):replies.at(-1));
      const n=entry?entries.indexOf(entry)+1:replies.length;
      const mode=entry?'review':one(talk,'.book-page')?'reflect':'talk';
      const prev=entry?one(entry,'.previous'):all(talk,'.talk-child > p')[n-(draft?1:2)];
      const prompt=scriptedPrompt(id,text(prev));
      return context('talk/'+id+'/'+mode+'/'+n,join(d.who,d.where,d.question,prompt?'이번에 답할 말 '+quote(prompt):n?'이후 대화 중 한마디를 연습한다.':''),
        join(q?.focus,'주어지지 않은 대화나 상대의 속마음은 추측하지 않는다.'),answer==='잠시 기다림'?'':answer);
    }
    if(page==='pair'&&pair&&d){
      const part=stage(pair.dataset.part);
      return context('pair/'+id+'/'+part+'/'+index(pair.dataset.slot),join('성인 두 명의 역할 연습.',part.startsWith('trial')?'처음 만나는 질문.':d.question),
        '교사가 먼저 충분히 들어 주는 연습이다. 비공개 카드의 내용이나 다른 참가자의 속마음은 짐작하지 않는다.');
    }
    if(page==='compare'&&d){
      const deck=one(root,'.reaction-deck')?.dataset||{};
      return context('compare/'+id+'/'+stage(deck.mind)+'/'+index(deck.selected),join(d.who,d.question),'같은 질문도 여러 이유에서 나올 수 있다. 표정만 보고 아이의 마음을 판단하지 않는다.');
    }
    const s=typeof S==='undefined'?null:S;
    if(page==='seasons'){
      const info=one(root,'.sv')?.dataset, key=info?.seasonKey;
      const topic=own(s?.seasons,key),turn=index(info?.turn);
      const pair=typeof seasonTalks!=='undefined'&&own(seasonTalks,key)?.lines?.[turn];
      if(topic)return context('seasons/'+key+'/'+turn,join(topic.name,'그림 함께 보기',pair?.[0]),pair?.[1]||topic.line);
    }
    if(page==='art'||page==='course'||page==='event'||page==='place'){
      const item=page==='art'?lookup(s?.art,id)||lookup(s?.works,id):page==='course'?own(s?.courses,id):lookup(page==='event'?s?.activities:s?.places,id);
      if(item)return context(page+'/'+id,join(item.name||item.title,item.q,item.ask),'함께 보고 느낀 점을 말할 수 있도록 열린 질문을 한 가지 제안한다.');
    }
    const pages={today:'오늘의 질문과 대화 연습',steps:'단계별 연습. 예시와 함께, 혼자 답하기, 실전과 수습 순으로 연습한다.',mentor:'하루 한 편 실전 대화 목록',films:'영상으로 대화 연습 목록',browse:'질문과 그림, 활동, 장소 둘러보기',notes:'내 노트',stamps:'우리 반 순례 수첩',seasons:'절기와 그림',compare:'같은 질문, 다른 마음'};
    return own(pages,page)?context(page,own(pages,page)):context('general','그림과 질문 노트');
  }
  return Object.freeze({get});
})();
