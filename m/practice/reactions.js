'use strict';
// Reactions are selected by the author's dialogue branch, never by trying to
// infer emotion from a face or from a teacher's private writing.
const Reactions=(()=>{
  const imagePath=(id,type)=>`https://christculture-note-media.skippingtruffle.chatgpt.site/assets/reactions/${id}-${type}.webp`;
  const caption=(d,type)=>{
    const observations={
      listen:'선생님 쪽으로 눈을 들고 말을 이어가려는 모습',
      doubt:'미간을 살짝 좁히고 고개를 기울인 모습',
      withdraw:'시선을 내리고 입을 다문 모습',
      confide:'눈을 내리깐 채 조심스럽게 말하는 모습',
      firm:'선생님을 똑바로 보며 힘주어 말하는 모습',
      ease:'눈가가 부드러워지고 살짝 미소 짓는 모습'
    };
    if(d.id==='pet'&&type==='withdraw')return '눈물이 맺힌 채 빨간 목줄을 내려다보는 서아';
    if(d.id==='hypo'&&type==='withdraw')return '탁자 쪽으로 시선을 떨어뜨린 현우';
    return d.name+' · '+observations[type];
  };
  const portrait=(d,o)=>`<img class="expression" alt="${esc(caption(d,o.face))}" src="${imagePath(d.id,o.face)}">`;
  const photo=(d,o)=>`<figure class="reaction-shot" data-portrait="${d.id}">${portrait(d,o)}
    <figcaption><strong>${esc(d.who)}</strong><small>AI 그림</small></figcaption></figure>`;
  // Directions from the original script are not spoken aloud.
  function spoken(copy){
    const match=copy.match(/^(.*?)\s*\((.+)\)$/s);
    if(!match)return '“'+esc(copy)+'”';
    const words=match[1].trim();
    return (words && words!=='…'?'“'+esc(words)+'”':'')+`<span class="stage-line">${esc(match[2])}</span>`;
  }
  function responseText(d,s,o){
    const fix=x=>x.replaceAll(s.name,d.name);
    return `<div class="spoken-pair">
      <div class="teacher-line">
        <h3>선생님의 대답</h3><p>${esc(fix(o.say))}</p>
      </div>
      <div class="child-line"><h3>${esc(d.name)}의 반응</h3><p>${spoken(fix(o.kid))}</p></div></div>`;
  }
  const extra=()=>`<button data-extra-art>${icon('art',17)}선택 자료 · AI 장면 그림 펼치기</button>`;
  function deck(id,r=0,selected=0,inside=false,mind='shaken',previous=null){
    const d=scene(id),s=find('q',id);
    if(!s||!d)return '';
    const list=DialogueContext.options(id,mind,r,previous);
    const o=list[selected];
    const prompt=r?s.rounds[r].kid:d.caption;
    return `<div class="reaction-deck" data-deck="${id}" data-round="${r}" data-mind="${mind}" data-previous="${previous?.type||''}" data-selected="${selected}">
      <div class="deck-caption">
        ${inside?`<h3>${esc(d.name)} · ${DialogueContext.labels[mind]}</h3>`:
        `<label class="scene-picker"><span>${esc(d.name)} · ${esc(d.topic)}</span>${icon('down',18)}
        <select aria-label="아이와 질문 선택" data-pick-scene>${Q.dialogues.map(x=>`<option value="${x.id}" ${x.id===d.id?'selected':''}>${esc(x.name)} · ${esc(x.topic)}</option>`).join('')}</select></label>`}
        <h2 tabindex="-1">${r?'“'+esc(prompt)+'”':esc(prompt)}</h2>
      </div>
      ${inside?'':DialogueContext.chooser(id,mind)}
      <div class="reaction-stage">
        <div class="react-tabs" role="group" aria-label="선생님의 대답 바꾸기">
        ${list.map((opt,i)=>`<button type="button" data-variant="${i}" aria-pressed="${selected===i}">
          <span>대답 ${i+1}</span></button>`).join('')}
        </div>
      </div>
      <div class="reaction-copy">
        <div class="react-display" aria-live="polite" aria-atomic="true">${responseText(d,s,o)}</div>
        <details class="react-coach"><summary>해설 보기</summary><p>${esc(o.coach.replaceAll(s.name,d.name))}</p></details>
        <div class="picture-extra">${extra()}</div>
        ${inside?'':`<a class="btn direct-practice" href="#talk/${id}">내 말로 대화하기</a><button class="btn line direct-practice" data-practice="${id}" data-seed="${mind}" data-timed>${icon('play',16)}이 마음으로 연습하기</button>`}
        <p class="react-foot">같은 대답을 두고 처음 마음을 바꿔 보세요. 그림과 대사는 한 가지 예이며, 실제 반응은 다를 수 있어요.</p>
      </div>
    </div>`;
  }
  function explore(id){
    const d=scene(id);if(!d)return '';
    return `<article class="compare-page">
      <header class="compare-bar">
        <button class="icon-btn" data-exit-compare aria-label="해설 자료 닫기">${icon('close')}</button>
        <h1>같은 질문, 다른 마음</h1>${saveButton('q',id)}
      </header>
      ${deck(id)}</article>`;
  }
  function switchTo(button){
    const box=button.closest('.reaction-deck'),id=box.dataset.deck;
    const s=find('q',id),d=scene(id),round=Number(box.dataset.round),index=Number(button.dataset.variant);
    const o=DialogueContext.options(id,box.dataset.mind,round,{type:box.dataset.previous})[index];
    if(!o||button.getAttribute('aria-pressed')==='true')return;
    box.dataset.selected=index;
    for(const b of box.querySelectorAll('[data-variant]'))b.setAttribute('aria-pressed',String(b===button));
    const art=box.querySelector('.picture-extra');if(art)art.innerHTML=extra();
    box.querySelector('.react-display').innerHTML=responseText(d,s,o);
    const notes=box.querySelector('.react-coach');
    notes.querySelector('p').textContent=o.coach.replaceAll(s.name,d.name);
    notes.open=false;
    const outer=box.closest('.pr-page');
    if(outer)outer.scrollTop=0;
    else if(scrollY>0)window.scrollTo(0,0);
  }
  document.addEventListener('click',e=>{
    const art=e.target.closest('[data-extra-art]');
    if(art){
      const box=art.closest('[data-deck]'),a=box.dataset;
      const o=DialogueContext.options(a.deck,a.mind,Number(a.round),{type:a.previous})[Number(a.selected)];
      const panel=art.closest('.picture-extra');
      if(panel.querySelector('figure'))panel.innerHTML=extra();
      else panel.innerHTML=`<button data-extra-art>그림 접기</button><p>이 대사에 붙인 가상의 삽화입니다. 표정만으로 마음을 판단할 수는 없어요.</p>${photo(scene(a.deck),o)}`;
      panel.querySelector('button')?.focus({preventScroll:true});
      return;
    }
    const button=e.target.closest('[data-variant]');
    if(button)switchTo(button);
    const mood=e.target.closest('[data-deck-mind]');
    if(mood&&mood.getAttribute('aria-pressed')!=='true'){
      const box=mood.closest('[data-deck]'),id=box.dataset.deck,mind=mood.dataset.deckMind;
      // Keep the exact teacher sentence selected for comparison. Only the
      // optional fourth line is specific to one disposition.
      const selected=Number(box.dataset.selected);
      const same=selected<find('q',id).rounds[0].opts.length?selected:0;
      box.outerHTML=deck(id,0,same,false,mind);
      document.querySelector('.compare-page [data-deck-mind][aria-pressed=true]')?.focus({preventScroll:true});
      if(scrollY>0)window.scrollTo(0,0);
    }
    if(e.target.closest('[data-exit-compare]')){
      if(history.state?.inner)history.back();
      else go('#today');
    }
  });
  document.addEventListener('change',e=>{
    if(!e.target.matches('[data-pick-scene]')||!scene(e.target.value))return;
    history.replaceState(history.state,'','#compare/'+e.target.value);
    render();window.scrollTo(0,0);document.querySelector('[data-pick-scene]')?.focus({preventScroll:true});
  });
  document.addEventListener('error',e=>{
    if(e.target.matches?.('img.expression')){
      const figure=e.target.closest('figure');
      if(figure)figure.hidden=true;
    }
  },true);
  return {deck,explore,photo,spoken};
})();
