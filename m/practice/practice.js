/* A practice session owns its dialog and timer. Written drafts stay in this closure. */
(() => {
  'use strict';
  let active = false;
  window.practice = function (id, immediate = false, firstMode = '', initialMind='shaken') {
    const s = Q.scenes.find(x => x.id === id);
    if (active || !s) return;
    active = true;
    const d = Q.dialogues.find(x => x.id === id);
    let mind=d?.moods.some(m=>m.id===initialMind)?initialMind:'shaken';
    const name = d?.name || s.name;
    const who = d?.who || [s.name, s.grade].join(' · ');
    // The illustrated creation scene has a different speaker from the text-only edition.
    const txt = value => esc(String(value ?? '').replaceAll(s.name, name));
    const root = document.createElement('dialog');
    root.className = 'practice';
    root.dataset.scene = id;
    root.setAttribute('aria-labelledby','pr-name');
    const oldFocus = document.activeElement;
    const abort = new AbortController();
    const opts = {signal: abort.signal};
    let round = 0, timer, feedbackTimer, step, done = false, pushed = false, exiting = false;
    const drafts = [], picks = [];
    const find = q => root.querySelector(q);
    const btn = (action, label, cls = 'btn', symbol) =>
      `<button type="button" class="${cls}" data-pr="${action}">${symbol ? icon(symbol,18) : ''}${label}</button>`;
    const head = (symbol,title) => `<h3 class="pr-cap">${icon(symbol,18)}${title}</h3>`;
    const guard = [s.review,s.protect].filter(Boolean);
    const care = guard.length ? `<aside class="pr-care">${head('heart','보호가 먼저입니다')}${guard.map(v=>`<p>${txt(v)}</p>`).join('')}</aside>` : '';
    const mentorId=Mentor.related(id);
    const mentorButton=()=>mentorId?`<button class="pr-mentor" data-pr="mentor">${icon('chat',19)}<span>${id==='tongues'?'은서가 “이젠 안 믿어요”라고 한다면?':'실전 대화 · 다른 장면'}</span>${icon('down',18)}</button>`:'';
    const possibilities=()=>DialogueContext.options(id,mind,round,picks[0]);
    const episode=(firstMode==='day'||firstMode==='day-after-opening')&&DayStory.supported(id)
      ? DayStory.session({d,root,paint,btn,head,writing,drafts,opts,timed,mentorButton}) : null;
    const query = () => episode ? d.question.slice(1,-1) : round ? s.rounds[round].kid : s.opening;
    const picture = questionPicture(id,d);
    const photo = picture?.photo ? `<figure class="pr-photo${picture.thumb?' pr-scene':''}"><img src="${esc(picture.photo)}" alt="${esc(picture.alt)}"><figcaption>AI 그림</figcaption></figure>` : '';
    const quote = () => `<div class="pr-person">${esc(who)}</div><h2 tabindex="-1">“${txt(query())}”</h2>`;

    root.innerHTML = `<div class="pr-frame">
      <header class="pr-head">
        <button type="button" class="icon-btn" aria-label="대화 연습 닫기" data-pr="close">${icon('close')}</button>
        <strong id="pr-name">대화 연습</strong>
        ${window.saveButton('q',id)}
        <div class="pr-progress" aria-hidden="true"><i></i></div>
      </header>
      <div class="pr-page"></div>
    </div>`;
    const page = find('.pr-page');
    document.body.append(root);
    document.documentElement.classList.add('pr-lock');
    root.showModal();
    try {
      if (history.state?.practiceId !== id) {
        // A tab may have been scrolled since the previous route was visited.
        // Restore the row under the dialog instead of jumping to an older offset.
        history.replaceState({...history.state,y:window.scrollY},'');
        history.pushState({...history.state,practiceId:id,firstMode,initialMind:mind},'');
      }
      pushed = true;
    } catch { /* A file preview may disallow history entries. */ }

    function stop() {
      clearTimeout(feedbackTimer);
      root.classList.remove('instant-reply');
      if (timer) cancelAnimationFrame(timer.frame);
      root.classList.remove('pr-paused');
      delete root.dataset.phase;
      timer = null;
    }
    function end(viaBack = false) {
      if (exiting) return;
      exiting = true;
      if (step==='welcome' || step==='opening') introNote();
      stop();
      drafts.length = picks.length = 0;
      if (root.open) root.close();
      // The modal closes immediately. Let supporting browsers paint the short
      // top-layer fade before detaching the closed, noninteractive element.
      const exit=root.getAnimations?.().find(a=>a.transitionProperty==='opacity');
      if(exit)exit.finished.then(()=>root.remove(),()=>root.remove());
      else root.remove();
      document.documentElement.classList.remove('pr-lock');
      if(firstMode==='day-after-opening'&&!document.querySelector('#dock a'))render();
      if (oldFocus?.isConnected) oldFocus.focus({preventScroll:true});
      const clean = () => { if (!abort.signal.aborted) { active = false; abort.abort(); } };
      if (!viaBack && pushed && history.state?.practiceId === id) {
        history.back();
        setTimeout(clean, 400);
      } else clean();
      if(episode)setTimeout(changeDay,0);
    }
    window.addEventListener('popstate', event => {
      event.stopImmediatePropagation();
      if (exiting) { active = false; abort.abort(); }
      else end(true);
    },{...opts,capture:true});
    root.addEventListener('cancel', event => {event.preventDefault(); end();},opts);
    root.addEventListener('close', () => end(),opts);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && timer && !timer.paused) pause();
    },opts);
    root.addEventListener('error', e => {
      if (e.target.matches('.pr-photo img')) e.target.closest('figure').hidden = true;
    },{...opts,capture:true});

    function paint(mode, title, html) {
      stop();
      step = mode;
      root.classList.remove('after-intro');
      const intro=mode==='welcome'||mode==='opening';
      if(intro){root.removeAttribute('aria-labelledby');root.setAttribute('aria-label',title)}
      else{root.removeAttribute('aria-label');root.setAttribute('aria-labelledby','pr-name')}
      root.dataset.step = mode;
      find('#pr-name').textContent = title;
      find('.pr-progress i').style.width = (mode === 'review' ? 100 : 10 + round*45 + (mode === 'reply' ? 30 : 0)) + '%';
      page.innerHTML = html;
      page.scrollTop = 0;
      if(mode==='opening')find('.first-skip').focus({preventScroll:true});
      else find('h2')?.focus({preventScroll:true});
    }

    // One clock per page. Pause affects both the captions and the response ring.
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ring = `<span class="pr-orbit" aria-hidden="true">
      <svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27"/><circle class="pr-arc" cx="30" cy="30" r="27" pathLength="100"/></svg>
      <span class="pr-number">3</span></span>`;
    const pauseBtn = () => btn('pause','잠시 멈춤','btn line','pause');
    const allBtn = () => btn('all','한 번에 보기','btn','book');
    const introNote = () => {
      if (local.opening !== 'always') local.opening = 'seen';
      persist();
    };
    function firstHeader() {
      return `<header class="first-header"><div class="brand"><img src="mark.svg" alt="">그림과 질문 노트</div>
      ${btn('close','건너뛰기','first-skip')}</header>`;
    }
    function welcome() {
      paint('welcome','서아의 첫 질문',`
      ${firstHeader()}
      <div class="first-welcome">
        <div class="first-cover"><img src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sunday.webp" alt="언덕에 앉아 아이의 말에 귀를 기울이는 선생님"></div>
        <section>
          <div class="first-label">${icon('book',19)} 첫 장면 <i></i> 약 15초</div>
          <h2 tabindex="-1">서아가 선생님께<br>묻고 싶은 게 있대요.</h2>
          <p>아이의 말이 끝나면 3초 동안<br>떠오르는 첫마디를 건네 보세요.</p>
          ${btn('start-first','첫 장면 시작','btn','play')}
          <a class="first-source" target="_blank" rel="noopener noreferrer" href="https://note.christculture.net/index.html#first-scene">${icon('speaker',18)} 공식 사이트에서 목소리로 듣기</a>
          ${firstMode==='again'||local.opening==='always'?`<label class="first-pref"><input type="checkbox" data-keep-intro ${local.opening==='always'?'checked':''}>들어올 때마다 첫 장면 보기</label>`:''}
        </section>
      </div>`);
    }
    function runFirst() {
      introNote();
      if (picture?.photo) {
        const nextPhoto = new Image();
        nextPhoto.src = picture.photo;
      }
      const [a,b] = sentences(query());
      paint('opening','서아의 첫 질문',`
        ${firstHeader()}
        <div class="first-stage">
          <div class="first-message" aria-hidden="true">
            <p class="pr-line">아이가 지금 말을 걸어요.</p>
            <p class="pr-line">3초 안에, 어떤 말이 나올까요?</p>
          </div>
          <div class="first-child" aria-hidden="true">
            <div class="pr-line first-label">${esc(who)}</div>
            <h2 tabindex="-1"><span class="pr-line">${txt(a)}</span><span class="pr-line">${txt(b)}</span></h2>
          </div>
          <div class="first-turn"><div class="first-now">지금, 소리 내어 대답해 보세요.</div>${ring}</div>
        </div>
        <div class="first-controls"><div class="pr-actions">${pauseBtn()}${allBtn()}</div></div>
        <div class="pr-sr" role="status" aria-live="polite" aria-atomic="true"></div>`);
      const message = find('.first-message'), child = find('.first-child');
      const [intro1,intro2,tag,one,two] = page.querySelectorAll('.pr-line');
      const live = find('.pr-sr');
      const on = node => { node.classList.add('said'); live.textContent = node.textContent; };
      // The blank beat between the invitation and the child is deliberate.
      const plan = [
        [150,()=>on(intro1)], [2050,()=>on(intro2)],
        [4630,()=>message.classList.add('fade')], [5480,()=>{message.hidden=true;child.classList.add('now');on(tag)}],
        [6370,()=>on(one)], [9070,()=>{one.classList.add('soft');on(two)}]
      ];
      if (reduced()) { showAll(); return; }
      timeline(plan,11570);
    }
    function sentences(text) {
      const chunks = String(text).match(/[^.?!…]+[.?!…]*[”"]?/g)||[text];
      const out=[];
      for (const c of chunks.map(x=>x.trim()).filter(Boolean)) {
        if(out.length && letters(out.at(-1))<=2 && !/[?？]$/.test(out.at(-1))) out[out.length-1]+=' '+c;
        else out.push(c);
      }
      return out;
    }
    function letters(t){return t.replace(/[\s.,?!…"'“”‘’()~·]/g,'').length}
    function timed(repeat=false){
      if (guard.length) return choose();
      const bits=sentences(query());
      if (/^선생님,\s/.test(bits[0]) && letters(bits[0])>17) {
        bits.splice(0,1,'선생님,',bits[0].slice(4).trim());
      }
      const spans=bits.map((b,i)=>`<span class="pr-line">${!i?'“':''}${txt(b)}${i===bits.length-1?'”':''}</span>`).join(' ');
      paint('timed','3초 대화 연습',`
        <div class="pr-story">
          ${round===0?photo:''}
          <section class="pr-content">
            <div class="pr-person">${esc(who)}</div>
            <h2 tabindex="-1" aria-label="${txt(query())}"><span aria-hidden="true">${spans}</span></h2>
          </section>
        </div>
        <div class="pr-console">
          <div class="pr-current">
            <span class="pr-listen" aria-hidden="true">${icon('chat',23)}</span>${ring}
            <div role="status" aria-atomic="true">
              <strong>${round?'다음 질문을 읽어 보세요':'질문을 읽어 보세요'}</strong>
              <p>마지막 문장이 끝나면 3초를 셀게요.</p>
            </div>
          </div>
          <div class="pr-rail" aria-hidden="true"><i></i></div>
          <div class="pr-actions">${pauseBtn()}${allBtn()}</div>
        </div>`);
      if(repeat){
        find('.pr-story').classList.add('repeating');
        page.querySelectorAll('.pr-line').forEach(el=>el.classList.add('said','instant'));
        timeline([],0);
        return;
      }
      if(reduced()){showAll();return}
      let at=220;
      const plan=[...page.querySelectorAll('.pr-line')].map((line,i)=>{
        const event=[at,()=>{
          line.classList.add('said');
          const bottom=line.getBoundingClientRect().bottom;
          const story=find('.pr-story');
          const spill=bottom-story.getBoundingClientRect().bottom;
          if(spill>0)story.scrollBy({top:spill+24,behavior:'smooth'});
        }];
        at+=Math.min(4400,Math.max(1300,630+111*letters(bits[i])));
        return event;
      });
      timeline(plan,at);
    }
    function timeline(plan,duration){
      stop();
      timer={plan,duration,start:performance.now(),elapsed:0,paused:false,pos:0,remaining:0,
        arc:find('.pr-arc'),rail:find('.pr-rail i'),num:find('.pr-number'),frame:null};
      if(document.hidden)pause();else tick();
    }
    function status(title,copy){
      if(step==='opening'){
        find('.first-now').textContent=title;
        find('.pr-sr').textContent=title;
      } else {
        find('.pr-current strong').textContent=title;
        find('.pr-current p').textContent=copy;
      }
    }
    function controls(primary,secondary){
      const actions=find('.pr-actions');
      const hadFocus=actions.contains(document.activeElement);
      actions.innerHTML=primary+secondary;
      if(hadFocus)actions.querySelector('button')?.focus({preventScroll:true});
    }
    function showAll(){
      stop();
      root.dataset.phase='manual';
      if(step==='opening'){
        find('.first-message').hidden=true;
        find('.first-child').classList.add('now');
        find('.pr-sr').textContent=query();
      }
      page.querySelectorAll('.pr-line').forEach(el=>{el.classList.add('said','instant');el.classList.remove('soft')});
      if(step==='timed')status('천천히 읽어 보세요','준비되면 3초를 시작하세요.');
      controls(btn('skip','대답 고르기','btn line'),btn('count','3초 시작하기','btn','clock'));
    }
    function startCount(){
      root.dataset.phase='speaking';
      status('지금, 소리 내어 대답해 보세요.','짧은 한마디도 괜찮아요.');
      controls(pauseBtn(),btn('skip','대답 고르기'));
    }
    function tick(){
      const t=timer;
      if(!t||t.paused||exiting)return;
      const elapsed=t.elapsed+performance.now()-t.start;
      while(t.pos<t.plan.length&&elapsed>=t.plan[t.pos][0])t.plan[t.pos++][1]();
      if(elapsed<t.duration){
        if(t.rail)t.rail.style.transform='scaleX('+(elapsed/t.duration)+')';
      }else{
        if(!t.remaining){
          t.countAt=elapsed;
          startCount();
        }
        const left=3000-(elapsed-t.countAt);
        if(left<=0){reflect();return}
        const remaining=Math.ceil(left/1000);
        if(t.remaining!==remaining){
          t.remaining=remaining;t.num.textContent=remaining;
        }
        t.arc.style.strokeDashoffset=String((1-left/3000)*100);
      }
      t.frame=requestAnimationFrame(tick);
    }
    function pause(){
      if(!timer)return;
      const t=timer;
      t.paused=!t.paused;
      root.classList.toggle('pr-paused',t.paused);
      if(t.paused){
        cancelAnimationFrame(t.frame);
        t.elapsed+=performance.now()-t.start;
        // Finish only the line already on screen. Resume never repeats a caption.
        page.querySelectorAll('.pr-line.said').forEach(el=>el.classList.add('instant'));
      }
      else {t.start=performance.now();t.frame=requestAnimationFrame(tick)}
      find('[data-pr="pause"]').innerHTML=t.paused?icon('play',17)+'이어서 보기':icon('pause',17)+'잠시 멈춤';
      if(t.paused)status('잠시 멈췄어요','편할 때 이어서 보세요.');
      else if(t.remaining)status('지금, 소리 내어 대답해 보세요.','짧은 한마디도 괜찮아요.');
      else if(step==='timed')status('질문을 읽어 보세요','마지막 문장이 끝나면 3초를 셀게요.');
    }
    function writing(){
      return `<label for="pr-writing">내가 건넬 말</label>
        <textarea id="pr-writing" rows="2" maxlength="500" autocomplete="off" spellcheck="false" aria-describedby="pr-private" placeholder="방금 떠오른 첫마디를 적어 보세요.">${esc(drafts[round]||'')}</textarea>
        <p id="pr-private">개인 정보는 빼 주세요. 닫으면 글이 사라져요.</p>`;
    }
    function reflect(){
      if(episode)return episode.start();
      const introduction=step==='opening';
      paint('reflect','나의 첫마디',`${round===0?photo:''}
        <section class="pr-content">
          ${quote()}
          <div class="pr-reflect">
            <h3>어떤 말이 먼저 떠올랐나요?</h3>
            <div class="pr-draft">${writing()}</div>
            <div class="pr-actions">
             ${btn('repeat','다시 3초','btn line','refresh')}
             ${btn('compare',drafts[round]?.trim()?'대답 비교하기':'예시 먼저 보기')}
            </div>
            ${round===0?mentorButton():""}
          </div>
        </section>`);
      if(introduction)root.classList.add('after-intro');
    }

    function choose(comparing=false) {
      if(episode)return episode.start();
      const first = round === 0;
      paint('choice', first ? '첫 번째 대화' : '두 번째 대화',`
        ${first ? photo : ''}
        <section class="pr-content">
          ${!first&&d?`<p class="earlier-line">앞서 ${esc(name)}의 말　${Reactions.spoken(picks[0].kid.replaceAll(s.name,name))}</p>`:''}
          ${quote()}
          ${first ? care : ''}
          <div class="pr-tools">
            ${!guard.length ? btn('timed','3초 연습','pr-link','clock') : ''}
            ${btn('write','내 말로 써 보기','pr-link','pen')}
          </div>
          <div class="pr-draft" ${drafts[round] ? '' : 'hidden'}>
            ${writing()}
          </div>
          <h3 class="pr-ask">${drafts[round] ? '내 말과 가까운 대답을 골라 보세요.' : '어떻게 대답하시겠어요?'}</h3>
          <div class="pr-options">${possibilities().map((o,i) =>
            btn('pick-'+i,txt(o.say),'pr-option')).join('')}</div>
          ${first?mentorButton():''}
        </section>`);
      if(comparing && drafts[round]?.trim()){
        const label=find('.pr-ask');
        const box=label.getBoundingClientRect();
        if(box.bottom>page.getBoundingClientRect().bottom-74)page.scrollTop=box.top-page.getBoundingClientRect().top-132;
      }
    }
    function revealNote(){
      const feedback=find('.pr-feedback');
      if(!feedback||!feedback.hidden)return;
      const moveFocus=document.activeElement===find('[data-pr="unveil"]');
      clearTimeout(feedbackTimer);
      find('.pr-quiet').hidden=true;
      feedback.hidden=false;
      if(moveFocus)find('.pr-note')?.focus({preventScroll:true});
    }
    function reply(index,returning=false){
      const o=possibilities()[index];
      picks[round]=o;
      paint('reply',round?'두 번째 대화':'첫 번째 대화',`
        <section class="pr-content">
          <div class="pr-remind"><b>내가 건넨 말</b>${txt(o.say)}</div>
          <div class="pr-answer">
            <div class="reply-label">
              <div class="pr-person">${esc(name)}의 반응</div>
            </div>
            <h2 tabindex="-1">${Reactions.spoken(o.kid.replaceAll(s.name,name))}</h2>
          </div>
          <p class="pr-listen-first">방금 들은 말에서 한 가지를 골라, 내 말로 되짚어 보세요.</p>
          <div class="pr-quiet">
            <span aria-hidden="true"><i></i><i></i><i></i></span>
            ${btn('unveil','해설 바로 보기','pr-link','book')}
          </div>
          <div class="pr-feedback">
            <section class="pr-note" tabindex="-1">
              ${head('chat','이 말은 어떻게 들렸을까요?')}<p>${txt(o.coach)}</p>
            </section>
            ${drafts[round]?.trim()?`<details class="pr-fold">
              <summary>내가 쓴 말과 비교하기</summary>
              <p class="pr-written"><b>내가 쓴 말</b>　${esc(drafts[round])}</p>
            </details>`:''}
          </div>
          <div class="pr-actions">
            ${btn('again','다시 말하기','btn line','refresh')}
            ${btn('next',round?'돌아보기':'다음 대화')}
          </div>
        </section>`);
      find('.pr-feedback').hidden=true;
      if(returning||reduced()){
        root.classList.add('instant-reply');
        revealNote();
      }else{
        // Let the student answer before showing the commentary. The teacher can
        // always reveal the note sooner or go back and try another response.
        const beat = Math.min(3400,1750+letters(o.kid)*36+(o.type==='closed'?440:0));
        feedbackTimer=setTimeout(revealNote,beat);
      }
    }

    function review() {
      const resources = d ? [d.resource] : s.res.map(key => Q.resources[key]).filter(Boolean);
      const entry = r => `<p>${r.url?.startsWith('https://') ? `<a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>` : esc(r.title)}
        <small>${esc(r.kind)} · ${esc(r.by)}</small></p>`;
      paint('review','대화 돌아보기',`
        <section class="pr-content">
          <div class="pr-check">${icon('check',19)} 두 번의 대화를 마쳤어요</div>
          <h2 tabindex="-1">“${txt(s.key)}”</h2>
          ${care}
          <div class="pr-note">${head('heart','함께 살펴볼 점')}${d?`<p>이번 장면에서 가정한 마음입니다. “${esc(d.moods.find(m=>m.id===mind).thought)}”</p>`:''}<p>${txt(s.need)}</p>
            ${d?`<p>${txt(d.moods.find(m=>m.id===mind).guide)}</p>`:''}</div>
          <div class="pr-ref">
            ${head('book','함께 읽을 말씀')}
            ${d ? `<p>${txt(d.core)}<small>${txt(d.refs)}</small></p>` :
              s.core.map(([line,ref]) => `<p>${txt(line)}<small>${txt(ref)}</small></p>`).join('')}
          </div>
          <div class="pr-ref">
            ${head('chat','다음에 만날 때')}
            ${d ? `<p>${txt(d.why)}</p>` : s.next.map(n => `<p>${txt(n)}</p>`).join('')}
          </div>
          <details class="pr-fold">
            <summary>내가 고른 대답 돌아보기</summary>
            ${picks.map((p,i)=>`<div class="pr-review-row"><strong>${i ? '두 번째' : '첫 번째'} 대화</strong><p>${txt(p.say)}</p><p><b>${esc(name)}</b>　${txt(p.kid)}</p>${drafts[i]?.trim() ? `<p class="pr-written"><b>내가 쓴 말</b>　${esc(drafts[i])}</p>` : ''}</div>`).join('')}
          </details>
          ${resources.length ? `<details class="pr-fold"><summary>함께 볼 자료</summary>${resources.map(entry).join('')}</details>` : ''}
          ${mentorButton()}
          <div class="pr-actions">${btn('retry','다시 연습','btn line','refresh')}${btn('close','마치기')}</div>
        </section>`);
      if (!done) { done = true; window.markDone(id); }
    }
    root.addEventListener('input', e => {
      if(e.target.matches('[data-keep-intro]')){
        local.opening=e.target.checked?'always':'seen';persist();return;
      }
      if(episode&&e.target.id==='day-writing'){drafts[1]=e.target.value;return}
      if (e.target.id === 'pr-writing') {
        drafts[round] = e.target.value;
        if(episode)return;
        if (step==='reflect') {
          find('[data-pr="compare"]').textContent=e.target.value.trim()?'대답 비교하기':'예시 먼저 보기';
          return;
        }
        find('.pr-ask').textContent = e.target.value.trim() ? '내 말과 가까운 대답을 골라 보세요.' : '어떻게 대답하시겠어요?';
      }
    },opts);
    root.addEventListener('click', e => {
      const action = e.target.closest('[data-pr]')?.dataset.pr;
      if (!action) return;
      if(action==='mentor'&&mentorId){
        end(true);
        const path='#mentor/'+mentorId;
        try{history.replaceState({inner:true,source:'today'},'',path);render();scrollTo(0,0)}
        catch{location.hash=path}
        return
      }
      if(action==='film-answer'&&episode&&Film.has(id)){
        end(true);
        try{history.replaceState({inner:true,source:'today'},'','#film/'+id+'/answer');render();scrollTo(0,0)}
        catch{location.hash='#film/'+id+'/answer'}
        return
      }
      if (action === 'close') return end();
      if(episode&&step.startsWith('day-'))return episode.act(action);
      if(action==='unveil')return revealNote();
      if(action==='start-first')return runFirst();
      if(action==='all')return showAll();
      if(action==='count')return timeline([],0);
      if(action==='compare')return choose(true);
      if (action === 'repeat') return timed(true);
      if (action === 'timed') return timed();
      if (action === 'pause') return pause();
      if (action === 'again' || action === 'skip') return choose();
      if (action === 'write') {
        find('.pr-draft').hidden = false;
        find('#pr-writing').focus();
        return;
      }
      if (action.startsWith('pick-') && step === 'choice') return reply(Number(action.slice(5)));
      if (action === 'next') {
        if (round === 1) return review();
        round++; return choose();
      }
      if (action === 'retry') {
        round = drafts.length = picks.length = 0;
        begin();
      }
    },opts);
    function begin() { if (immediate && !guard.length) timed(); else choose(); }
    if(firstMode==='day-after-opening' && episode)episode.start();
    else if(firstMode && !episode && id==='pet')welcome();else begin();
  };
})();
