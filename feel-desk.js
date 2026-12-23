/* 절기와 그림 PC. 기존 도우미의 선택 자료, 대화 기록, 전송과 보호 처리를 공유한다. */
'use strict';
window.createFeelDesk = function({box,context,topics,inp,go,logEl,lim,soon,seasonItems,cards,EX,MX,close,isBusy}){
  const $q=s=>document.querySelector(s);
  const {MAKE, ART, SEASONS, PLACES, nextDate, dayLabel, posOf}=FD;
  const originalNote=box.querySelector('.qa-note').textContent;
  const glyphs = {
    soon:'M6 3v4m12-4v4M3 10h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2M8 14h2m4 0h2m-8 3h2',
    go:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
    candle:'M8.5 21V11h7v10M5 21h14M12 8c4 0 3-4 0-7-2 3-4 7 0 7Z',
    season:'M12 2c.8 6 3 9 9 10-6 1-8 4-9 10-1-6-3-9-9-10 6-1 8-4 9-10Zm7 0v5m-2.5-2.5h5',
    photo:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM4 17l5-5 4 4 3-3 5 5M16 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
    ask:'M6 18l-3 3v-8a9 9 0 1 1 3 5Zm2-7h.1m3.9 0h.1m3.9 0h.1',
    time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
    group:'M14 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M12 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM16 4a4 4 0 0 1 0 7m1 3q5 1 5 6',
    need:'M3 8h18l-1 13H4L3 8ZM8 10V7a4 4 0 1 1 8 0v3',
    steps:'M9 6h12M9 12h12M9 18h12M3 5l1 1 2-2m-3 7 1 1 2-2m-3 7 1 1 2-2',
    care:'M12 2l8 3v6q0 6-8 11-8-5-8-11V5l8-3Zm-4 9 3 3 5-6',
    next:'M9 5l7 7-7 7',prev:'M15 5l-7 7 7 7',
    back:'M20 12H4m7-7-7 7 7 7',send:'M4 12h16M13 5l7 7-7 7',
    look:'M16 10a6.5 6.5 0 1 1-13 0 6.5 6.5 0 1 1 13 0Zm-2 5 7 6',
    book:'M12 6q-5-3-10-1v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
    map:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3ZM9 3v15m6-12v15'
  };
  const svg = name=>'<svg class="pc-i" aria-hidden="true" viewBox="0 0 24 24"><path d="'+(glyphs[name]||glyphs.book)+'"/></svg>';
  const block = (name,html='',tag='div')=>{
    const node=document.createElement(tag);node.className=name;node.innerHTML=html;return node;
  };
  const form=$q('#qaF'), row=$q('#qaSubject'), detach=row.querySelector('button');
  const nav=box.querySelector('.qa-chips'), note=box.querySelector('.qa-note');
  const space=block('pc-space'), front=block('pc-front'), desk=block('pc-desk');
  const gallery=block('pc-gallery','','aside'), side=block('pc-side'), introCard=block('pc-intro');
  const author=block('pc-compose'), toolbar=block('pc-nav');
  const historyButton=block('pc-resume',svg('ask')+'이전 대화 보기','button');
  historyButton.type='button';
  let chat=false, lastKey='', frameKey='', lastStamp='', firstShow=true, media=[], position=0;
  let historyKey='', activeTrack=null;
  const notebook=window.createFeelNotebook?.({box,space,side,topics,logEl,context,svg,notices,isBusy,
    setChat(value){chat=value;layout()}});
  const seasonName=SEASONS[CUR.key].name;
  const chooseArt=()=>ART.find(a=>a.id===SEASONS[CUR.key].art) || ART.find(a=>a.id===CUR.art);
  // 원자료의 care에는 안전 수칙과 해설이 섞여 있다. 확인한 해설 문장만 분리하고
  // 새로 추가되거나 분류되지 않은 문장은 항상 주의 쪽에 먼저 표시한다.
  const references={
    'art:angelico':/^(마리아를 높이는|'하나님이 사람에게)/,
    'art:elgreco':/^(교회마다 성령의|'처음 교회가)/,
    'art:thomas':/^(성경에는 도마가|화가가 상상한)/,
    'make:worldbread':/^(이 식탁은 성찬|성찬에 누가)/,
    'make:lovefeast':/^성찬과 헷갈리지/,
    'make:emmaus':/^이 빵은 성찬/,
    'make:lammas':/^성찬이 아니라/,
    'make:posadas':/^(여기서 만든 대사는|현지 노랫말과)/,
    'make:szopka':/^아이들이 그린 그림은/,
    'make:timkat':/^(타보트와 축복|사진을 보며 의미)/,
    'go:geumsan':/^(ㄱ자 모양은|그 시절 이야기)/,
    'go:dudong':/^(ㄱ자 모양은|그 시절 이야기)/,
    'go:history':/^(개신교 역사가|천주교 이야기는)/,
    'go:ganghwa':/^(성공회 성당 안에는|아이들이 물으면 교회마다)/,
    'go:saemunan':/^'첫 교회'라는 말은/,
    'go:naeri':/^'첫 교회'라는 말은/,
    'go:nabawi':/^김대건 신부가 배에서/,
    'go:baeron':/^(편지에는 박해를|토굴과 초가집은)/,
    'go:pearlbuck':/^선교에 대한 펄 벅의/,
    'go:haman':/^여순사건은 지금도/
  };
  function notices(key,text,style='pc-warning') {
    if(!text)return '';
    const safety=[],notes=[];
    for(const sentence of text.trim().split(/(?<=[.!?])\s+/)) {
      (references[key]?.test(sentence)?notes:safety).push(sentence);
    }
    const line=(items,type,icon,label)=>items.length
      ? '<span class="'+style+' '+type+'"><span class="pc-notice-label">'+svg(icon)+label+'</span> '+esc(items.join(' '))+'</span>' : '';
    return line(safety,'pc-safety','care',key.startsWith('go:')?'방문 전 확인':'안전 안내')
      +line(notes,'pc-reference','book','해설 참고');
  }
  // 공용 추천 카드의 한 문장 미리보기에서 뒤에 있는 안전 수칙도 빠지지 않게 한다.
  /* 2026-12-23 지훈님 요청(22:44 '디자인 개선할만한 부분들 있을까요?' · 22:57 '네 배포부탁드려요'): 답변 카드.
     카드를 누르면 준비 노트나 그림 이야기가 열리는데 그런 표시가 없었다. 무엇이 열리는지 단추로 알리고, 날짜 · 시간 · 나이는 첫 화면 카드처럼 나눠 적는다.
     글과 사진은 ask-more.js가 만든 것을 그대로 쓴다(휴대폰과 자료 길잡이의 카드는 바꾸지 않는다). */
  const OPENS={m:'준비 노트 보기',a:'그림 이야기 보기',s:'그림 이야기 보기',c:'코스 보기',p:'자세히 보기',w:'하루 길 보기'};
  function dressCards(root) {
    for(const it of root.querySelectorAll('.am-it:not(.pc-dressed)')){
      const card=it.querySelector('.am-card'), id=it.dataset.am||'', label=OPENS[id[0]];
      if(!card||!label)continue;
      it.classList.add('pc-dressed');
      if(/^[asc]-/.test(id))it.classList.add('pc-art');
      const name=card.querySelector('b'), sub=card.querySelector('small');
      const m=id[0]==='m'&&MAKE.find(x=>'m-'+x.id===id), at=m?sub.textContent.indexOf(m.time):-1;
      if(at>0){
        const ai='AI 그림 · ', all=sub.textContent;
        let date=all.slice(0,at).replace(/ · $/,'');
        if(all.startsWith(ai)){
          date=date.slice(ai.length);
          card.querySelector('.am-th').insertAdjacentHTML('beforeend','<span class="pc-ai">AI 그림</span>');
        }
        const [age,...rest]=all.slice(at+m.time.length).split(' · ').filter(Boolean);
        name.insertAdjacentHTML('beforebegin','<span class="pc-date">'+esc(date)+'</span>');
        sub.innerHTML='<span>'+svg('time')+esc(m.time)+'</span>'+(age?'<span>'+svg('group')+esc(age)+'</span>':'')+rest.map(v=>'<span>'+esc(v)+'</span>').join('');
      }
      // 절기 코스의 장면 그림은 새 탭에서 열어 하던 대화를 남긴다. '조심할 점'은 코스 쪽에서 쓰는 이름 그대로다.
      const link=!card.dataset.open, care=link&&card.querySelector('.c');
      if(care){
        care.classList.add('pc-notices');
        care.innerHTML='<span class="pc-care"><span class="pc-notice-label">'+svg('care')+'조심할 점</span> '+esc(care.textContent)+'</span>';
      }
      if(link){card.target='_blank';card.rel='noopener';}
      let acts=it.querySelector('.am-acts');
      if(!acts){acts=block('am-acts');it.append(acts);}
      const text=label+(link?' <span aria-hidden="true">↗</span>':svg('next')), aria=' aria-label="'+esc(name.textContent+' '+label)+'"';
      acts.insertAdjacentHTML('afterbegin',link
        ? '<a class="pc-go" target="_blank" rel="noopener" href="'+esc(card.getAttribute('href'))+'"'+aria+'>'+text+'</a>'
        : '<button type="button" class="pc-go" data-open="'+esc(card.dataset.open)+'"'+aria+'>'+text+'</button>');
    }
  }
  function labelCards(root) {
    for(const el of root.querySelectorAll('.am-card[data-open] .c:not(.pc-notices)')){
      const key=el.closest('.am-card').dataset.open;
      const [kind,id]=key.split(':');
      const care=({art:ART,make:MAKE,go:PLACES})[kind]?.find(x=>x.id===id)?.care;
      if(!care)continue;
      el.classList.add('pc-notices');
      el.innerHTML=notices(key,care,'pc-care');
    }
  }
  function feature(it) {
    const d=MAKE.find(m=>it.open==='make:'+m.id);
    if(!d) return cards([it]);
    const when=nextDate(d,TODAY);
    const picture=d.gallery?.[0], date=when?dayLabel(when):d.when;
    const alt=picture?.credit?.[0]==='ai'?'AI 그림':'';
    return `<article class="pc-event">
      <button type="button" data-open="${esc(it.open)}" class="pc-event-open">
        <span class="pc-cover">${it.img?'<img src="'+esc(it.img)+'" alt="" style="object-position:'+esc(it.pos||'50% 50%')+'">':svg('candle')}${alt?'<small>'+alt+'</small>':''}</span>
        <span class="pc-details"><span class="pc-date">${esc(date)}</span>
          <strong>${esc(it.name)}</strong><span class="pc-meta">${svg('time')}${esc(d.time)}${svg('group')}${esc(FD.ageT(d))}</span>
          ${notices(it.open,d.care,'pc-care')}
        </span>
        <span class="pc-arrow">${svg('next')}</span>
      </button>
      <div class="pc-event-foot"><button type="button" data-desk-need="${esc(d.id)}">${svg('need')}준비물 보기</button>
      ${it.card?'<a href="'+esc(it.card)+'" target="_blank" rel="noopener noreferrer">카드 먼저 보기 ↗</a>':''}</div>
    </article>`;
  }
  function home() {
    const art=chooseArt(), events=soon(9).filter(Boolean).slice(0,2);
    const picture=art?`<button type="button" data-open="art:${esc(art.id)}" class="pc-paint">
      <img src="${esc(art.img)}" alt="${esc(art.alt)}" style="object-position:${esc(art.pos||'50% 50%')}">
      <span><small>이번 절기의 그림</small><b>${esc(art.title)}</b> · ${esc(art.artist)}</span>${svg('send')}
    </button>`:'';
    front.innerHTML=`
      <div class="pc-hero"><div class="pc-invite">
        <div class="pc-kicker">${svg('candle')}${esc(seasonName)}</div>
        <h3>무엇을 함께할까요?</h3>
        <p>아이들과 함께할 행사와 그림, 가 볼 곳을 찾아보세요.</p>
        <div class="pc-slot"></div></div>${picture}
      </div>
      <div class="pc-section"><h4>${events.length?'다가오는 행사':'이번 절기'}<span></span></h4>
        <div class="pc-events">${(events.length?events:seasonItems().slice(0,2)).map(feature).join('')}</div>
      </div>
      <div class="pc-section"><h4>이렇게 물어보세요<span></span></h4>
        <div class="pc-samples">${EX.map(([b,q],i)=>'<button type="button" data-ask="'+esc(q)+'">'+svg(['map','candle','go'][i])+esc(b)+svg('next')+'</button>').join('')}</div>
      </div>`;
  }
  // 질문의 원문 항목을 그대로 사용한다. 숨길 수 있는 부분은 이야기와 추가 관찰 질문뿐이다.
  function factsHtml(rows,subject,q) {
    notebook?.answer(rows,subject);
    const art=subject?.kind==='art';
    const source=art && rows.some(([label])=>['담긴 뜻','이야기'].includes(label))
      ? '<div class="pc-origin">'+svg('book')+'작품 노트에서 찾은 내용</div>' : '';
    const fold=(label,body)=>'<details class="pc-more"><summary>'+esc(label)+'</summary>'+esc(body)+'</details>';
    const parts=rows.map(([key,text],i)=>{
      if(key==='조심할 점' && subject?.facts.care===text)return notices(subject.key,text);
      const label=art && key==='사진 설명'?'그림 설명':key;
      let short=text,more='';
      if(label==='이야기' && i>0) return fold('이야기 읽기',text);
      if(label==='이야기' && subject) {
        const data=(art?ART:subject.kind==='make'?MAKE:[]).find(d=>d.id===subject.id);
        const story=data?.story;
        if(story?.length>1 && story.join(' ')===text){
          short=story[0];more=fold('이야기 더 읽기',story.slice(1).join(' '));
        }
      }
      if(art && label==='그림 속에서 찾아보기' && text.includes('\n')){
        const [first,...rest]=text.split('\n');short=first;more=fold('다른 단서 보기',rest.join('\n'));
      }
      const title=label && (rows.length>1 || label!==q);
      return '<div class="qa-fact">'+(title?'<b>'+esc(label)+'</b>':'')+esc(short)+more+'</div>';
    });
    return '<div class="qa-say">'+source+parts.join('')+'</div>';
  }

  // 전체 그림을 보고, 필요할 때 원본 크기로 세부를 살핀다. 개인 사진은 사용하지 않는다.
  function viewPicture(){
    const current=context.current(), picture=media[position];
    if(!current || current.own || !picture?.src)return;
    const dialog=block('pc-viewer',
      '<div><strong>'+esc(current.name)+'</strong><button type="button" aria-pressed="false">확대</button>'+
      '<button type="button" autofocus>닫기</button></div><div class="pc-canvas"><img alt=""></div>','dialog');
    const img=dialog.querySelector('img'),pane=img.parentElement;
    const [scale,done]=dialog.querySelectorAll('button');
    img.alt=picture.cap || current.name;img.src=picture.src;
    const toggle=(x=.5,y=.5)=>{
      const zoomed=dialog.classList.toggle('magnified');
      scale.setAttribute('aria-pressed',String(zoomed));
      scale.textContent=zoomed?'전체 보기':'확대';
      if(zoomed){
        pane.scrollLeft=pane.scrollWidth*x-pane.clientWidth/2;
        pane.scrollTop=pane.scrollHeight*y-pane.clientHeight/2;
      }
    };
    img.addEventListener('click',e=>toggle(e.offsetX/img.clientWidth,e.offsetY/img.clientHeight));
    scale.addEventListener('click',()=>toggle());
    done.addEventListener('click',()=>dialog.close());
    dialog.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation();});
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    dialog.setAttribute('aria-label',current.name+' 크게 보기');
    box.append(dialog);dialog.showModal();
  }
  function showGallery(c) {
    const sh=$q('#sheet');
    const scene=!sh.open && [...document.querySelectorAll('#page .scene')].find(el=>(el.dataset.open||el.querySelector('[data-open]')?.dataset.open)===c.key);
    const track=sh.open ? (sh.dataset.subject===c.key && $q('#shBody .reel .track')) : scene?.querySelector('.reel .track');
    if(activeTrack!==track)frameKey='';
    activeTrack=track;
    const frames=track?[...track.children]:[];
    const idx=Number(c.stamp.split('|')[1]);
    const frame=frames[idx]?.querySelector('img');
    const hasTrack=frame && !c.own && (frame.getAttribute('src')||frame.dataset.lazy)===c.thumbnail;
    const art=c.kind==='art' && ART.find(a=>a.id===c.id);
    const src=art && c.thumbnail===FD.thumb(art.img)?art.img:c.thumbnail;
    const key=c.key+'|'+(hasTrack?frames.length:src||'private');
    if(frameKey!==key) {
      frameKey=key;
      media=hasTrack?frames.map(f=>{
        const img=f.querySelector('img'), privatePic=f.classList.contains('own')||/^(data|blob):/.test(img?.getAttribute('src')||'');
        return {src:privatePic?'':(img?.getAttribute('src')||img?.dataset.lazy),fit:f.matches('.fit,.tall')||img?.style.objectFit==='contain',
          ai:!!f.querySelector('.ai-badge'),pos:img?.style.objectPosition||'center',cap:privatePic?'':f.querySelector('figcaption')?.textContent};
      }):[{src,fit:c.kind==='art'||(c.kind==='go'&&PLACES.find(p=>p.id===c.id)?.gallery?.some(p=>posOf(p).includes('contain'))),cap:c.facts.photo}];
      const multi=media.length>1;
      gallery.innerHTML=`<div class="pc-mount"><div class="pc-frame">
          <img class="pc-big" alt=""><span class="pc-private"></span>
          <button class="pc-zoom" type="button" aria-label="${art?'그림':'사진'} 크게 보기" title="크게 보기">${svg('look')}</button>
          <span class="pc-counter" hidden></span>
          ${multi?'<button type="button" class="pc-left" data-skip="-1" aria-label="이전 사진">'+svg('prev')+'</button><button type="button" class="pc-right" data-skip="1" aria-label="다음 사진">'+svg('next')+'</button>':''}
        </div>
        ${multi?'<div class="pc-film" role="group" aria-label="사진 선택">'+media.map((m,i)=>'<button type="button" aria-label="'+(i+1)+'번째 사진" data-slide="'+i+'">'+(m.src?'<img src="'+esc(m.src)+'" alt="" style="object-position:'+esc(m.pos)+';'+(m.fit?'object-fit:contain':'')+'">':svg('photo'))+'</button>').join('')+'</div>':''}
        <div class="pc-under"><p class="pc-caption" aria-live="polite"></p><button type="button" class="pc-read">${svg('book')}${art?'작품 이야기':c.kind==='make'?'준비 노트':'자료'} 열기</button></div></div>`;
    }
    position=hasTrack?idx:0;
    const photo=media[position],img=gallery.querySelector('.pc-big'), badge=gallery.querySelector('.pc-counter');
    img.hidden=!photo.src;
    gallery.querySelector('.pc-zoom').hidden=!photo.src || c.own;
    const read=gallery.querySelector('.pc-read');
    if(sh.open && sh.dataset.subject===c.key)delete read.dataset.open;
    else read.dataset.open=c.key;
    if(photo.src){
      img.src=photo.src;img.alt=photo.cap||c.name;img.style.objectPosition=photo.pos||'center';
      img.style.objectFit=photo.fit||c.kind==='art'?'contain':'cover';
    }else img.removeAttribute('src');
    gallery.querySelector('.pc-private').textContent=photo.src?'':(c.own?'내 사진은 이 기기에만 남아요.':c.name);
    badge.hidden=media.length<2&&!photo.ai;
    badge.textContent=(photo.ai?'AI 그림  ·  ':'')+(position+1)+' / '+media.length;
    const caption=gallery.querySelector('.pc-caption');
    caption.textContent=art ? (art.q?'“'+art.q+'”':'') : (photo.cap||c.facts.photo||'');
    caption.hidden=!caption.textContent;
    gallery.querySelectorAll('[data-slide]').forEach((b,i)=>b.setAttribute('aria-pressed',String(position===i)));
  }
  function stepTo(i) {
    const tr=activeTrack;
    if(!tr || !media.length) return;
    const next=(i+media.length)%media.length;
    tr.scrollTo({left:next*tr.clientWidth,behavior:'instant'});
    syncReel(tr);context.refresh();sync();
    const strip=gallery.querySelector('.pc-film'), t=strip?.querySelector('[aria-pressed=true]');
    if(t)strip.scrollLeft=t.offsetLeft-(strip.clientWidth-t.offsetWidth)/2;
  }
  function describe(c){
    const f=c.facts,d=c.kind==='make'&&MAKE.find(m=>m.id===c.id);
    const tags={art:'그림',make:'교회 행사',go:'가 볼 곳',walk:'하루 길'};
    const details=d?[f.when,f.time,f.age]:[];
    const art=c.kind==='art' && ART.find(a=>a.id===c.id);
    const text=d?d.title:art?[art.artist,art.year].filter(Boolean).join(' · '):c.kind==='walk'?f.route:f.about;
    const tag=d?d.origin:tags[c.kind];
    introCard.innerHTML=`<div class="pc-kicker">${svg(c.kind==='art'?'photo':c.kind==='make'?'candle':'go')}${esc(tag||tags[c.kind])}</div>
      <h3>${esc(c.name)}</h3>
      <p class="pc-deck">${esc(text||'')}${art?.where?'<span class="pc-museum">'+esc(art.where)+'</span>':''}</p>
      ${d?'<div class="pc-facts">'+details.map((v,i)=>v?'<span>'+svg(['soon','time','group'][i])+esc(v)+'</span>':'').join('')+'</div>':''}
      ${notices(c.key,f.care)}`;
  }
  function sync(force=false) {
    if(firstShow)return;
    const c=context.current();
    const stamp=(c?.stamp||'')+'|'+(c?.thumbnail||'');
    if(!force && lastStamp===stamp && lastKey===(c?.key||'') && (!activeTrack||activeTrack.isConnected))return;
    const changed=lastKey!==(c?.key||'');
    if(changed || force) {
      // 선택을 탐색하는 동안에는 대화 기록에 항목을 더하지 않는다.
      lastKey=c?.key||'';
      if(force || !isBusy())chat=false;
      if(c)describe(c);
    }
    lastStamp=stamp;
    if(c)showGallery(c);
    notebook?.sync(c,force);
    for(const b of topics.children){
      if(c?.kind==='art'&&b.dataset.topic==='photo'&&b.textContent!=='그림 설명')b.textContent='그림 설명';
      if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin',svg(b.dataset.topic));
    }
    layout();
  }
  function layout(){
    const c=context.current();
    front.hidden=!!c||chat;desk.hidden=!front.hidden;
    const eventNote=!!notebook&&c?.kind==='make';
    space.classList.toggle('pc-talking',chat||eventNote);
    notebook?.layout(chat);
    space.classList.toggle('pc-bound',!!c);
    gallery.hidden=!c;
    introCard.hidden=!c||(eventNote&&!chat);
    logEl.hidden=!chat;
    const deck=front.hidden?side:front.querySelector('.pc-slot');
    if(author.parentElement!==deck)deck.append(author);
    historyButton.hidden=eventNote||chat||!logEl.childElementCount;
    note.textContent=c?'직접 넣은 사진과 설명은 이 기기에만 남아요. 아이 이름은 적지 마세요.':originalNote+' 아이 이름은 적지 마세요.';
    note.title='학교 · 반 · 전화번호 · 주소 · 교회 이름은 보내기 전에 가려요.';
    if(!chat && front.hidden)side.scrollTop=0;
  }
  function beforeBubble(who) {
    if(firstShow)return;
    if(who!=='me'){
      if(!chat){chat=true;layout();}
      return;
    }
    const current=context.current();
    if(logEl.children.length && historyKey!==(current?.key||'')) {
      const line=block('pc-line');line.textContent=current?current.name+' 자료로 전환했어요.':'전체 자료에서 찾아요.';logEl.append(line);
    }
    historyKey=current?.key||'';
    // 이어 묻기 단추는 마지막 답에만 남긴다. 누른 단추가 바로 아래 물음과 똑같은 글로 겹쳐 보였다 (2026-12-23)
    for(const b of logEl.querySelectorAll('.qa-more [data-ask]'))b.hidden=true;
    chat=true;layout();
    requestAnimationFrame(scrollToQuestion);
  }
  function scrollToQuestion(){
    if(!chat)return;
    const me=[...logEl.querySelectorAll('.qa-b.me')].pop();
    if(me)logEl.scrollTop=Math.max(0,me.offsetTop-10);
  }
  logEl.addEventListener('animationend',e=>{
    if(e.animationName==='qaUp'&&e.target===logEl.lastElementChild)scrollToQuestion();
  });
  function intro(){
    if(firstShow) {
      firstShow=false;
      box.classList.add('pc-guide');
      for(const [i,b] of [...nav.children].entries()){
        b.insertAdjacentHTML('afterbegin',svg(['soon','go','season'][i])); toolbar.append(b);
      }
      detach.innerHTML=svg('back')+'전체 자료로';
      detach.setAttribute('aria-label','전체 자료로');detach.title='전체 자료에서 찾기';
      row.append(block('pc-link-label',svg('book')+'자료 연결 ▾','span'));
      nav.append(toolbar,row);
      box.insertBefore(space,logEl);
      space.append(front,desk);desk.append(gallery,side);
      const choices=block('pc-choices','<h4>어떤 점이 궁금하세요?</h4>');
      choices.append(topics);
      side.append(introCard,logEl,choices);
      author.append(lim,form,note,historyButton);
      historyButton.addEventListener('click',()=>{
        showChat();scrollToQuestion();inp.focus({preventScroll:true});
      });
      go.innerHTML='보내기'+svg('send');
      home();
      labelCards(front);
      const observer=new MutationObserver(()=>sync());
      observer.observe(topics,{attributes:true,attributeFilter:['data-item']});
      observer.observe(row.querySelector('img'),{attributes:true,attributeFilter:['src']});
      observer.observe($q('#shBody'),{childList:true});
      new ResizeObserver(()=>{
        const w=box.clientWidth,h=box.clientHeight;
        box.classList.toggle('pc-low',h<735);box.classList.toggle('pc-tiny',h<556);
        box.classList.toggle('pc-mid',h<920);
        box.classList.toggle('pc-flat',h<815);
        box.classList.toggle('pc-large',h>960 && w>920);
        box.classList.toggle('pc-tall',h>w*.91 && h>925);
        box.classList.toggle('pc-portrait',w<780 && h>968);
      }).observe(box);
    }
    sync(true);space.scrollTop=0;
  }
  function bindControls() {
    gallery.addEventListener('keydown',e=>{
      if(media.length<2 || !['ArrowRight','ArrowLeft'].includes(e.key))return;
      e.stopPropagation();e.preventDefault();stepTo(position+(e.key==='ArrowRight'?1:-1));
      gallery.querySelector('[aria-pressed=true]')?.focus({preventScroll:true});
    });
    box.addEventListener('click',e=>{
      const b=e.target.closest('button'); if(!b)return;
      if(b.classList.contains('pc-zoom')){viewPicture();return;}
      if(b.classList.contains('pc-read')){
        queueMicrotask(()=>{close();$q('#shBody')?.focus({preventScroll:true});});
        return;
      }
      if(b.dataset.skip)stepTo(position+Number(b.dataset.skip));
      if(b.hasAttribute('data-slide'))stepTo(+b.dataset.slide);
      if(b.dataset.deskNeed){
        const g=front.querySelector('[data-open="make:'+b.dataset.deskNeed+'"]');
        if(g){g.click();queueMicrotask(()=>topics.querySelector('[data-topic=need]')?.click());}
      }
      if(b.dataset.open)queueMicrotask(()=>{
        context.reset();sync();space.scrollTop=0;
        inp.focus({preventScroll:true});
      });
      if(b===detach||b.id==='qaNew')space.scrollTop=0;
      if(b.id==='qaMax') {
        const max=box.classList.contains('max');
        b.setAttribute('aria-label',max?'원래 크기로':'창 크게');
        b.innerHTML=max?'<svg viewBox="0 0 16 16"><rect x="2" y="5" width="9" height="9" rx="1"/><path d="M5 5V2h9v9h-3"/></svg>':MX;
      }
    });
    const regs=$q('#qaReg');
    box.addEventListener('click',e=>{
      if(!regs.hidden && !e.target.closest('#qaRegT,#qaReg')){
        regs.hidden=true;$q('#qaRegT').setAttribute('aria-expanded','false');
      }
    });
    box.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&!regs.hidden){
        e.stopPropagation();regs.hidden=true;$q('#qaRegT').setAttribute('aria-expanded','false');$q('#qaRegT').focus();
      }
    });
  }
  // 지금 보는 자료와 상관없는 물음: 그림을 접는다. 여기서 바로 sync해 두면 뒤늦게 오는 변경 알림이 대화를 숨기지 않는다.
  function part(){
    if(firstShow || !context.current())return;
    context.part();sync();
  }
  function showChat(){
    if(firstShow || chat)return;
    chat=true;layout();
  }
  new MutationObserver(changes=>{
    for(const change of changes)for(const node of change.addedNodes){
      if(node.nodeType===1){dressCards(node);labelCards(node);}
    }
  }).observe(logEl,{childList:true,subtree:true});
  bindControls();
  return {intro,beforeBubble,factsHtml,showChat,part};
};
