(() => {
  'use strict';
  // Keep preparation checks only as long as this page stays open.
  const checked = new Set();
  const h = text => esc(String(text ?? ''));
  const link = (url, label) => /^https?:\/\//i.test(url || '')
    ? `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)}</a>` : h(label);
  const paragraphs = lines => (Array.isArray(lines) ? lines : [lines]).filter(Boolean).map(s => `<p>${h(s)}</p>`).join('');
  const section = (title, content) => content ? `<section class="v-section"><h2>${h(title)}</h2>${content}</section>` : '';
  const fold = (title, content) => content ? `<details class="v-fold"><summary>${h(title)}${icon('plus',19)}${icon('minus',19)}</summary><div>${content}</div></details>` : '';
  const listLinks = rows => rows?.length ? '<ul class="v-links">' +
    rows.map(([label, url]) => `<li>${link(url,label)}</li>`).join('') + '</ul>' : '';
  const fact = (mark, title, body) => body ? `<div><dt>${icon(mark,19)}${h(title)}</dt><dd>${h(body)}</dd></div>` : '';
  const note = (title, line) => line ? `<aside class="v-note"><strong>${h(title)}</strong><p>${h(line)}</p></aside>` : '';

  function gallery(item) {
    const photos = (item.gallery || []).filter(p=>p.src);
    if (!photos.length) return '';
    const image = (p, small) => `<img src="${h(p.src)}" alt="${small?'':h(p.cap||item.name)}" style="object-position:${h(p.pos||'50% 50%')};object-fit:${p.contain?'contain':'cover'}">`;
    const many = photos.length > 1;
    const related = item.relatedTitle;
    const figures = photos.map((p,i) => `<button type="button" class="v-image" data-zoom="${h(p.src)}" aria-label="${i+1}번째 사진 크게 보기">${image(p,false)}</button>`).join('');
    const thumbs = many ? photos.map((p,i) => `<button type="button" data-v-pick="${i}" class="v-thumb" aria-label="${i+1}번째 사진" aria-pressed="${i===0}">${image(p,true)}</button>`).join('') : '';
    const captions = photos.map((p,i) => `<div ${i?'hidden':''}>
      ${p.cap ? `<p>${h(p.cap)}</p>` : ''}
      <small>${link(p.source,p.credit || '사진 출처')}${p.license?' · '+link(p.license,'이용 조건'):''}</small>
    </div>`).join('');
    return `<figure class="v-gallery" aria-label="${h(item.name)} 사진">
      ${related?`<p class="v-related">${h(related)}</p>`:''}
      <div class="v-slides">${figures}</div>
      <div class="v-control">${thumbs}<button type="button" class="icon-btn v-expand" data-zoom="${h(photos[0].src)}" aria-label="현재 사진 크게 보기">${icon('expand',19)}</button></div>
      <figcaption class="v-caption" aria-live="polite">${captions}
      ${item.photoNote?`<small>${h(item.photoNote)}</small>`:''}</figcaption>
    </figure>`;
  }
  function showPhoto(slides, index) {
    const box = slides.closest('.v-gallery');
    const current = slides.children[index];
    if (!current || !box || box.dataset.vActive === String(index)) return;
    box.dataset.vActive = index;
    box.querySelectorAll('.v-thumb').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    box.querySelectorAll('figcaption > div').forEach((c,i)=>c.hidden = i!==index);
    box.querySelector('.v-expand').dataset.zoom = current.dataset.zoom;
  }
  document.addEventListener('click', e => {
    const thumb = e.target.closest?.('[data-v-pick]');
    if (!thumb) return;
    const slides = thumb.closest('.v-gallery').querySelector('.v-slides');
    const index = Number(thumb.dataset.vPick);
    slides.scrollLeft = index * slides.clientWidth;
    showPhoto(slides,index);
  });
  document.addEventListener('scroll',e=>{
    const slides = e.target;
    if (slides.classList?.contains('v-slides') && slides.clientWidth)
      showPhoto(slides,Math.round(slides.scrollLeft / slides.clientWidth));
  }, {capture:true,passive:true});

  function taskExtra(t) {
    const [kind, values, title] = t.v || [];
    if (!Array.isArray(values)) return '';
    if (kind === 'say') return `<ul>${values.map(v=>`<li>${h(v)}</li>`).join('')}</ul>`;
    if (kind === 'form') return `<p><b>${h(title)}</b></p><ul>${values.map(v=>`<li>${h(v)}</li>`).join('')}</ul>`;
    if (kind === 'big') return paragraphs(values.map(v=>v.filter(Boolean).join(' · ')));
    return '';
  }
  function checklist(item,event) {
    const groups = event ? [['',item.need.map(t=>({t}))]] : item.todo || [];
    const all = groups.flatMap(([,rows])=>rows);
    if (!all.length) return '';
    const key = i => (event?'event':'place')+'-'+item.id+'-'+i;
    const n = all.filter((_,i)=>checked.has(key(i))).length;
    let next = 0;
    const content = groups.map(([heading,rows])=>
      (heading ? `<h3>${h(heading)}</h3>` : '') +
      rows.map(t=>{
        const id = key(next++);
        const extra = !event ? taskExtra(t) + paragraphs(t.p) : '';
        const input = `<input aria-label="${h(t.t)}" type="checkbox" data-v-check="${h(id)}" ${checked.has(id)?'checked':''}>`;
        if (!extra) return `<label class="v-row">${input}<span>${h(t.t)}</span></label>`;
        return `<div class="v-row"><label class="v-task">${input}</label><details><summary><span>${h(t.t)}<small>${h(t.s)}</small></span>${icon('plus',18)}${icon('minus',18)}</summary><div>${extra}</div></details></div>`;
      }).join('')).join('');
    return `<section class="v-section v-checks">
      <div class="v-heading"><h2>${event?'준비물':'나들이 준비'}</h2><output aria-live="polite">${n} / ${all.length}</output></div>
      <progress value="${n}" max="${all.length}" aria-label="준비한 항목"></progress>${content}
    </section>`;
  }
  document.addEventListener('change', e => {
    const field = e.target, id = field.dataset?.vCheck;
    if (!id) return;
    if (field.checked) checked.add(id); else checked.delete(id);
    const box = field.closest('.v-checks'), progress=box.querySelector('progress');
    progress.value = box.querySelectorAll('input:checked').length;
    box.querySelector('output').textContent = progress.value+' / '+progress.max;
  });

  function eventBody(a) {
    const story = a.story.filter(line => line !== a.line);
    const borrow = a.borrow ? fold('우리 교회식으로 빌려 오기', `<h3>${h(a.borrow[0])}</h3><p><b>가져올 것</b> ${h(a.borrow[1])}</p><p><b>덜어 낼 것</b> ${h(a.borrow[2])}</p>${paragraphs(a.borrow[3])}`) : '';
    return `<dl class="v-facts">
      ${fact('calendar','언제',a.when)}${fact('clock','시간',a.time)}${fact('leaf','대상',a.age)}${fact('book','성경',a.bible)}
    </dl>
    <div class="v-action">${window.planButton(a.id)}</div>
    ${section(a.short || a.title, paragraphs(a.line) + fold('전통의 유래',paragraphs([a.origin,...story])))}
    ${checklist(a,true)}
    ${section('이렇게 진행해요',note('시작하기 전에',a.care)+'<ol class="v-steps">'+a.steps.map(s=>`<li>${h(s)}</li>`).join('')+'</ol>')}
    ${note('아이 손에 남는 것',a.keep)}
    ${section('함께 나눌 이야기',paragraphs(a.root)+paragraphs(a.church)+borrow+fold('가정에 전할 한마디',paragraphs(a.home)))}`;
  }

  // A single thing to notice on site. The longer notes and background remain under the folds.
  const notice = {
    ganghwa:'기와지붕을 따라 눈을 옮겨 보세요. 십자가는 어디에 있나요?',
    yanghwajin:'비석에 새겨진 글 가운데 한 줄을 골라 조용히 읽어 보세요.',
    jeongdong:'정동길에서 십자가 두 개를 찾아보세요. 모양이 어떻게 다른가요?',
    stnicholas:'둥근 지붕 아래 금빛 그림들을 보세요. 어느 그림에 눈길이 오래 머무나요?',
    cheongna:'선교사 집의 벽을 아래부터 살펴보세요. 바닥에 놓인 돌과 벽은 어떻게 다른가요?',
    kwon:'교회 종 모형을 찾아보세요. 권정생 선생이 종을 치던 마을은 어떤 소리로 깨어났을까요?',
    geumsan:'예배당이 ㄱ자로 꺾이는 곳을 보세요. 양쪽 사람들이 모두 볼 수 있는 자리는 어디일까요?',
    yangnim:'옛집 한 채를 골라 보세요. 오래된 흔적이 가장 잘 보이는 곳은 어디인가요?',
    macau:'성당 앞면의 조각을 하나 골라 보세요. 어떤 모습이 남아 있나요?',
    colmar:'제단화 앞에서 두 팔을 살짝 벌려 보세요. 그림의 너비는 내가 팔을 벌린 길이의 몇 배쯤 될까요?',
    potsdam:'그림 속 도마의 손끝에서 이마까지 눈을 옮겨 보세요. 무엇이 보이나요?',
    sagrada:'기둥을 따라 천장까지 올려다보세요. 나뭇가지처럼 갈라지는 곳이 어디인가요?',
    myeongdong:'성당 벽을 가까이에서 보세요. 벽돌 색이 몇 가지나 보이나요?',
    history:'전시실에서 옛 타자기를 찾아보세요. 지금 쓰는 자판과 무엇이 다른가요?',
    anglican:'돌과 벽돌로 쌓은 벽을 따라 올려다보세요. 기와는 어디에서 만나나요?',
    seosomun:'하늘광장에 서서 하늘을 올려다보세요. 지금의 느낌을 한 낱말로 담아 볼까요?',
    jeoldusan:'언덕의 윤곽을 눈으로 천천히 따라가 보세요. 무엇과 닮았나요?',
    soongsil:'옛 책 한 권을 골라 보세요. 지금 책과 가장 다른 점은 무엇인가요?',
    bskorea:'옛 성경에서 요즘과 다르게 적힌 낱말 하나를 찾아보세요.',
    underwood:'집의 돌벽을 살펴보세요. 가장 눈에 띄는 돌은 어떤 모양인가요?',
    gongseri:'마당에서 가장 큰 나무를 찾아보세요. 그 아래에서 보면 성당이 어떻게 보이나요?',
    solmoe:'소나무 숲길에 잠깐 멈춰 서 보세요. 어떤 냄새가 나나요?',
    haemi:'이름을 남기지 못한 사람들을 기억하는 곳이에요. 잠시 멈춰서 주변의 소리를 들어 보세요.',
    jeondong:'성당 정면에 서서 탑마다 둥근 지붕이 몇 개나 보이는지 세어 보세요.',
    chimyeong:'산 위에서 전주 시내를 내려다보세요. 우리가 걸어온 길은 어디쯤일까요?',
    dudong:'예배당에서 건물이 꺾이는 자리를 찾아보세요. 여기서 설교하면 누가 보일까요?',
    sorokdo:'두 간호사가 떠나며 남긴 편지에서 “짐이 되고 싶지 않다”는 말은 어떻게 들리나요?',
    aeyang:'기념관에서 읽은 문장 가운데 한 번 더 읽고 싶어진 한 줄을 골라 보세요.',
    gongsaeng:'밖에서 주변 풍경을 바라보세요. 낯선 곳이 집처럼 느껴지는 건 언제인가요?',
    gyesan:'나란히 선 두 탑 사이에서 꽃처럼 생긴 창을 찾아보세요.',
    isidore:'풀밭 너머로 아치 모양의 건물을 찾아보세요. 지붕과 벽이 어디에서 만나나요?',
    icheon:'마당에 작게 되살린 예배당을 둘러보세요. 어느 쪽에서 보면 그 모양이 가장 잘 보이나요?',
    choiyongshin:'전시실에서 『상록수』를 찾아보세요. 표지에는 어떤 글씨가 보이나요?',
    jeamri:'자전거와 카메라를 함께 볼 수 있는 동상을 찾아보세요. 카메라는 어디를 향하고 있나요?',
    namgung:'한반도 모양 자수를 찾아보세요. 그 안은 어떤 꽃으로 채웠나요?',
    pungsuwon:'성당 안의 기둥을 눈으로 살펴보세요. 벽돌처럼 보이는 부분에 어떤 선이 있나요?',
    tapdong:'공개된 길에서 지붕을 살펴보세요. 다른 집과 지붕 재료가 다른 곳이 보이나요?',
    baeron:'비단 편지 사본을 볼 수 있다면 글씨 한 자를 살펴보세요. 얼마나 작은가요?',
    ojeong:'길 한쪽에 멈춰서 잠시 귀를 기울여 보세요. 새소리가 몇 가지나 들리나요?',
    bugang:'두 성당을 나란히 보세요. 창문 모양은 어떻게 다른가요?',
    haman:'기념관 곁 초가집을 바라보세요. 지붕에서 제일 먼저 눈에 들어오는 것은 무엇인가요?',
    munsan:'기와 성당과 뾰족탑 성당을 나란히 보세요. 두 건물에서 닮은 부분을 찾을 수 있나요?',
    busanmuseum:'전시된 성경에서 처음 보는 글자를 찾아보세요. 어떤 모양인가요?',
    eonyang:'『요리강령』 그림에서 글을 읽지 않아도 알 수 있는 장면을 찾아보세요.',
    daegujeil:'종탑을 아래에서부터 올려다보세요. 층마다 창문 모양이 어떻게 달라지나요?',
    bangju:'잔디밭에서 물에 비친 교회를 바라보세요. 바람이 불면 어떤 모습이 되나요?',
    salvation:'벽돌집 정면에서 돌판을 찾아보세요. 어떤 숫자가 새겨져 있나요?',
    saemunan:'건물 벽과 앞마당에 있는 작은 불빛의 수를 각각 세어 보세요.',
    songam:'점자 설명에서 한 글자를 골라 보세요. 점이 몇 개이고 어디에 놓여 있나요?',
    ganghwamuseum:'강화 아이들의 옛 축구팀 사진을 찾아보세요. 지금의 축구팀과 무엇이 다른가요?',
    onsuri:'종탑 아래까지 내려온 줄을 찾아보세요. 어디까지 이어질까요?',
    naeri:'벽에 나란히 놓인 머릿돌 네 개를 찾아보세요. 돌마다 적힌 해가 어떻게 다른가요?',
    martyrs:'혼자 조용히 들을 수 있는 글 한 편을 골라 보세요. 어떤 구절이 마음에 남나요?',
    pearlbuck:'펄 벅의 생일 선물로 만든 산수화 족자를 찾아보세요. 가까이에서 무엇이 보이나요?',
    mirinae:'무덤 곁에 나란히 새겨진 이름들을 천천히 읽어 보세요.',
    hwajinpo:'첫 크리스마스 실을 찾아보세요. 그림 속에서 남대문을 알아볼 수 있나요?',
    yongsomak:'번역할 때 쓰던 책상을 찾아보세요. 모서리가 몇 개나 있나요?',
    yugwansun:'생가 담장 곁에 서서 교회를 찾아보세요. 집과 교회가 얼마나 가까이 있나요?',
    gongju:'강단 뒤 색유리 창 세 개에서 빛과 나뭇잎과 새를 찾아보세요.',
    nabawi:'성당 옆면에서 여덟 모가 난 창문을 찾아보세요.',
    guam:'교회 앞 기둥을 살펴보세요. 어느 기둥에서 ‘장인택’이라는 이름을 만날 수 있나요?',
    suncheon:'언덕길 담장에 그려진 들꽃을 보세요. 이름을 아는 꽃이 있나요?',
    munjunkyung:'기념관 앞의 길 이름을 읽어 보세요. 누구의 이름이 길 이름이 되었나요?',
    waegwan:'옛 성당의 벽돌을 살펴보세요. 전쟁이 남긴 흔적은 어디에 보이나요?',
    yongsu:'라파엘호의 뱃머리를 보세요. 배의 이름은 어디에 적혀 있나요?'
  };

  const walkKey = 'cc.visit.notes.v1';
  const locationOf = id => S.places.find(p=>p.id===id);
  const validDay = date=>{
    if(typeof date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(date)||date.startsWith('0000'))return false;
    const parsed=new Date(date+'T00:00:00Z');
    return Number.isFinite(+parsed)&&parsed.toISOString().slice(0,10)===date;
  };
  // Do not overwrite the stored journal if a browser read fails or its format is unknown.
  function loadWalks(){
    try{
      const raw=localStorage.getItem(walkKey);
      const rows=raw===null?[]:JSON.parse(raw), ids=new Set();
      if(!Array.isArray(rows))return null;
      for(const r of rows){
        if(!r||typeof r.key!=='string'||!/^[a-z0-9-]{1,48}$/.test(r.key)||ids.has(r.key)||
          !locationOf(r.place)||!validDay(r.date)||typeof r.text!=='string'||!r.text.trim()||r.text.length>300)return null;
        ids.add(r.key);
      }
      return rows;
    }catch{return null}
  }
  const walkStoreError='이 브라우저에서 탐방 기록을 읽을 수 없어요. 사이트 저장 설정을 확인해 주세요.';
  const timeTag=date=>{
    const [y,m,d]=date.split('-');
    return `<time datetime="${date}">${y}년 ${+m}월 ${+d}일</time>`;
  };
  const bookMark = p=>`<span class="v-notemark">${icon(({bell:'speaker',book:'book',garden:'leaf',apple:'leaf'})[p.emb]||'compass',26)}</span>`;
  function memory(r,placeOnly){
    const p=locationOf(r.place);
    return `<article class="v-memory" data-memory="${h(r.key)}">
       ${placeOnly?timeTag(r.date):`<a class="v-loc" href="#place/${h(p.id)}">
        ${bookMark(p)}<span>${timeTag(r.date)}<strong>${h(p.name)}</strong></span>${icon('down',18)}</a>`}
       <p>${h(r.text)}</p>
       <div class="v-choices"><button type="button" data-walk="edit">${icon('pen',17)}수정</button><button type="button" data-walk="remove">삭제</button></div>
       </article>`
  }
  function notebook(place='',page=0){
    const p=locationOf(place),records=loadWalks();
    const rows=(records||[]).filter(r=>!p||r.place===p.id).sort((a,b)=>b.date.localeCompare(a.date));
    const total=rows.length,limit=p?2:4,pages=Math.ceil(total/limit);
    page=Math.max(0,Math.min(page,pages-1));
    const shown=rows.slice(page*limit,(page+1)*limit);
    return `<div class="v-journal" data-place="${h(place)}" data-page="${page}">
      ${p?`<div class="v-quick"><button type="button" class="btn" data-walk="new">${icon('pen',20)}한 줄 기록하기</button>
       <a href="${h(p.addr?'https://map.naver.com/p/search/'+encodeURIComponent(p.addr):'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.area+' '+p.name))}" target="_blank" rel="noopener noreferrer" class="btn line">${icon('map',20)}지도 보기</a></div>`:
       `<p class="v-count">탐방 기록 ${total}개</p>`}
      <p class="v-message" role="status" tabindex="-1">${records===null?walkStoreError:''}</p>
      ${total&&p?`<div class="v-where"><b>이곳에서 남긴 기록 ${total}개</b><a href="#notes/visits">모두 보기</a></div>`:''}
      ${shown.map(r=>memory(r,p)).join('')}
      ${pages>1?`<div class="v-paging"><button type="button" data-walk="prev" ${page===0?'disabled':''}>이전</button><span>${page+1} / ${pages}</span><button type="button" data-walk="next" ${page===pages-1?'disabled':''}>다음</button></div>`:''}
      ${!p&&!total&&records?`<div class="v-empty">${bookMark({})}<h2>첫 탐방을 기록해 보세요</h2><p>다녀온 곳에서 ‘한 줄 기록하기’를 눌러 날짜와 기억에 남는 장면을 남겨 보세요.</p><a class="btn" href="#browse/place">장소 찾기</a></div>`:''}
      ${!p&&total?`<small>이 기기의 브라우저에만 저장돼요. 사이트 데이터를 지우면 기록도 사라져요.</small><a class="v-next-walk" href="#browse/place">${icon('pin',18)}다른 장소 찾기</a>`:''}
    </div>`;
  }
  window.VisitNotes={list:()=>notebook(),count:()=>loadWalks()?.length||0};
  const originalEntry = new WeakMap();
  function editor(p,record){
    return `<form class="v-editor" autocomplete="off" data-for-place="${h(p.id)}">
      <strong>${h(p.name)}</strong>
      <label>다녀온 날<input type="date" required value="${record?.date||dateKey()}" max="${dateKey()}"></label>
      <label>기억에 남는 한 가지<textarea maxlength="300" required rows="3" placeholder="${p.id==='jeongdong'?'어떤 십자가가 가장 기억에 남나요?':'오늘 본 모습이나 떠오른 생각을 적어 보세요.'}">${h(record?.text||'')}</textarea></label>
      <small>아이의 이름과 연락처는 적지 마세요. 이 기기의 브라우저에만 저장돼요.</small>
      <p role="alert"></p>
      <div class="v-choices"><button type="button" data-walk="cancel">취소</button><button type="submit" class="btn">${record?'수정 저장':'기록 저장'}</button></div>
    </form>`;
  }
  function refreshJournal(root,message,page=+root.dataset.page){
    const next=document.createElement('div');
    next.innerHTML=notebook(root.dataset.place,page);
    const journal=next.firstElementChild;
    root.replaceWith(journal);
    const status=journal.querySelector('.v-message');
    if(message)status.textContent=message;
    const focus=message?status:(journal.querySelector('a,button')||status);
    focus.focus({preventScroll:true});
    const target=message?status:journal;
    target.scrollIntoView({block:message?'nearest':'start'});
    document.querySelectorAll('[data-visit-total]').forEach(n=>n.textContent=window.VisitNotes.count());
  }
  function changeEntry(panel,record){
    const root=panel.closest('.v-journal'),status=panel.querySelector('[role=alert]');
    const rows=loadWalks(),old=originalEntry.get(panel);
    if(!rows){status.textContent=walkStoreError;return}
    if(old){
      const at=rows.findIndex(r=>r.key===old.key);
      if(at<0||rows[at].text!==old.text||rows[at].date!==old.date||rows[at].place!==old.place){
        status.textContent='다른 창에서 기록을 바꿨어요. 편집을 취소하고 다시 열어 주세요.';return;
      }
      if(record)rows[at]=record;else rows.splice(at,1);
    }else if(record){
      if(rows.some(r=>r.key===record.key)){status.textContent='한 번 더 저장해 주세요.';return}
      rows.unshift(record);
    }else return;
    try{localStorage.setItem(walkKey,JSON.stringify(rows))}
    catch{status.textContent='저장할 수 없어요. 브라우저의 저장 공간과 설정을 확인해 주세요.';return}
    const place=root.dataset.place, perPage=place?2:4;
    const page=record?Math.floor(rows.filter(r=>!place||r.place===place).sort((a,b)=>b.date.localeCompare(a.date)).indexOf(record)/perPage):+root.dataset.page;
    refreshJournal(root,record?(old?'기록을 고쳤어요.':'내 노트의 탐방 기록에 저장했어요.'):'탐방 기록을 삭제했어요.',page);
  }
  document.addEventListener('submit',e=>{
    const form=e.target;
    if(!form.matches?.('.v-editor'))return;
    e.preventDefault();
    const date=form.querySelector('input').value,text=form.querySelector('textarea').value.trim();
    const error=form.querySelector('[role=alert]');
    if(!validDay(date)||date>dateKey()){error.textContent='다녀온 날짜를 확인해 주세요.';return}
    if(!text||text.length>300){error.textContent='기억에 남은 장면을 300자 안으로 적어 주세요.';return}
    const prev=originalEntry.get(form), place=form.dataset.forPlace;
    if(!locationOf(place))return;
    const key=prev?.key||(Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,11));
    changeEntry(form,{key,place,text,date});
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest?.('[data-walk]');
    if(!b)return;
    const root=b.closest('.v-journal'),action=b.dataset.walk,row=b.closest('.v-memory');
    if(!root)return;
    if(action==='cancel')return refreshJournal(root,'');
    if(action==='confirm')return changeEntry(b.closest('.v-confirm'),null);
    const pending=root.querySelector('.v-editor,.v-confirm');
    if(pending){
      pending.querySelector('textarea,button').focus();
      pending.querySelector('[role=alert]').textContent='먼저 열려 있는 기록을 마치거나 취소해 주세요.';return;
    }
    if(action==='next'||action==='prev')return refreshJournal(root,'',+root.dataset.page+(action==='next'?1:-1));
    const record=row?loadWalks()?.find(r=>r.key===row.dataset.memory):null;
    if(row&&(!record||row.querySelector('p').textContent!==record.text||row.querySelector('time').dateTime!==record.date)){
      refreshJournal(root,'다른 창의 변경 사항을 반영했어요. 기록을 다시 확인해 주세요.');return;
    }
    const p=locationOf(record?.place||root.dataset.place);
    if(!p)return;
    if(action==='remove'){
      row.querySelector('.v-choices').outerHTML=`<div class="v-confirm">
        <strong>이 기록을 삭제할까요?</strong><p role="alert"></p>
        <div class="v-choices"><button type="button" data-walk="cancel">취소</button><button type="button" data-walk="confirm">기록 삭제</button></div></div>`;
      const panel=row.querySelector('.v-confirm');
      originalEntry.set(panel,record);
      panel.querySelector('button').focus();
    }else if(action==='edit'||action==='new'){
      if(row)row.innerHTML=editor(p,record);
      else root.querySelector('.v-quick').outerHTML=editor(p);
      const form=root.querySelector('.v-editor');
      if(record)originalEntry.set(form,record);
      form.querySelector('textarea').focus({preventScroll:true});
      form.scrollIntoView({block:'nearest'});
    }
  });

  function fieldHeader(p){
    const pic=p.gallery?.[0];
    const context=({soongsil:'연세대 소장본',history:'예수성교전서',bskorea:'누가복음전서',colmar:'콜마르 시가지',songam:'점자 안내판 예시',gongsaeng:'유달산 풍경',haman:'AI 그림',sorokdo:'소록도 해안',potsdam:'궁전 전경'})[p.id];
    // The place data carries one licensed photo or none. Keep its credit and description together.
    const photo=pic?`<button type="button" class="v-landscape" data-zoom="${h(pic.src)}" aria-label="${p.ai?'그림':'사진'} 크게 보기">
      <img src="${h(pic.src)}" alt="${h(pic.cap||p.name)}" style="object-position:${h(pic.pos||'center')}">
      <span>${icon('expand',20)}${pic.contain?' 사진 크게 보기':''}</span></button>`:'';
    const fallback=`<div aria-hidden="true" class="v-relief">${bookMark(p)}</div>`;
    return `<div class="v-postcard${pic?.contain?' full-place':''}${pic?'':' v-no-photo'}">
      ${photo||fallback}
      <div class="v-over"><div class="v-territory">${icon('pin',18)}${h(p.area)}${context?' · '+h(context):''}</div>
      <h1>${h(p.name)}</h1></div>
      ${window.saveButton('place',p.id)}
    </div>`;
  }
  function placeBody(p) {
    const info=p.info?link(p.info,'방문 안내'):'';
    const tel=p.tel&&/^[\d-]+$/.test(p.tel)?`<a href="tel:${h(p.tel)}">${h(p.tel)}</a>`:'';
    const links=[tel,info].filter(Boolean);
    const cards=(p.cards||[]).map(c=>`<div class="v-card">${link(c.url,c.title)}${paragraphs(c.q)}</div>`).join('');
    const asof=p.asof?`<small>${h(p.asof)} 기준이에요. 출발 전에 방문 가능 시간을 확인해 주세요.</small>`:'';
    const prompt=notice[p.id]||p.kids;
    const details=`<dl class="v-facts">${fact('pin','위치',p.addr||p.area)}${fact('clock','관람',p.visit)}</dl>
      ${links.length?`<div class="v-contact">${links.join('')}</div>`:''}
      ${paragraphs(p.how)}${asof}${listLinks(p.photoLinks)}`;
    return `<section class="v-moment">
        <div class="v-quest">${icon('compass',22)}함께 살펴보기</div>
        <h2>${h(prompt)}</h2>
        ${notebook(p.id)}
      </section>
      ${p.care?`<div class="v-care">${icon('leaf',20)}<p>${h(p.care)}</p></div>`:''}
      ${fold('위치와 방문 안내',details)}
      ${fold(p.line,paragraphs(p.kind)+paragraphs(p.feel)+note('아이와 함께',p.kids))}
      ${fold('나들이 준비하기',DayWalk.related(p.id)+checklist(p,false))}
      ${fold('돌아오는 길에',`<blockquote>“${h(p.ask)}”</blockquote>`+paragraphs(p.near))}
      ${fold('먼저 만나 볼 그림 카드',cards)}`;
  }
  function placeSources(p,links){
    const photos=(p.gallery||[]).map(ph=>`${paragraphs(ph.cap)}<small>${link(ph.source,ph.credit||'사진 출처')}${ph.license?' · '+link(ph.license,'이용 조건'):''}</small>`).join('');
    return fold(photos?'사진 설명과 자료 출처':'참고 자료와 출처',paragraphs(p.relatedTitle)+photos+paragraphs(p.photoNote)+links)
  }
  window.visitDetail = (kind,id) => {
    const event = kind==='event';
    if (!event && kind!=='place') return '';
    const a = (event?S.activities:S.places).find(x=>x.id===id);
    if (!a) return '';
    const stamp = event ? S.stamps?.find(s=>s.type==='make' && s.target===id) : Trail.entry('p-'+id);
    const label = event ? a.tags.join(' · ') : '';
    const sources = [...(a.src||[]),['그림과 질문 노트 원문',a.url]];
    const practice = a.q && a.scene && Q.scenes.some(scene=>scene.id===a.scene) ?
      (event?section:fold)('아이가 이렇게 묻는다면', `<blockquote>“${h(a.q)}”</blockquote><button type="button" data-practice="${h(a.scene)}" class="btn line">${icon('chat',19)} 대화 연습하기</button>`):'';
    if(!event){
      return window.detailHeader('함께 가 볼 곳') + `<article class="visit v-field">
       ${fieldHeader(a)}
       ${placeBody(a)}
       ${practice}
       ${stamp?`<div class="v-action v-stamp">${window.stampButton(stamp.id)}</div>`:''}
       ${placeSources(a,listLinks(sources))}
       </article>`;
    }
    return window.detailHeader('행사 준비 노트') +
      `<article class="visit">
       <div class="v-title"><div><p>${h(label)}</p><h1>${h(a.name)}</h1></div>${window.saveButton(kind,id)}</div>
       ${gallery(a)}
       ${eventBody(a)}
       ${practice}
       ${stamp?`<div class="v-action v-stamp">${window.stampButton(stamp.id)}</div>`:''}
       ${fold('참고 자료와 출처',listLinks(sources))}
      </article>`;
  };
})();

