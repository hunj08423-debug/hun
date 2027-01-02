'use strict';
const tabs=[['today','chat','질문과 대화'],['seasons','art','절기와 그림'],['browse','compass','둘러보기'],['notes','note','내 노트']];
function topbar(active){
 const nav=tabs.map(([id,ic,label])=>`<a href="#${id}" ${id===active?'aria-current="page"':''}>${icon(ic,24)}${label}</a>`).join('');
 $('#dock').innerHTML=nav;
 $('#top').innerHTML=`<div class="top-wrap"><a class="brand" href="#today"><img src="mark.svg" width="34" height="33" alt="">그림과 질문 노트</a>
 <nav aria-label="주요 메뉴">${nav}</nav><div class="tools">
 <button class="icon-btn" data-search aria-label="검색">${icon('search',23)}</button>
 <button class="icon-btn" data-sheet="menu" aria-label="메뉴">${icon('menu',24)}</button></div></div>`;
}
function home(){
 const id=todayQ();
 return `<div class="hero home"><img fetchpriority="high" class="mural" src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sunday.webp" alt="교회가 보이는 언덕에 나란히 앉아 이야기하는 선생님과 아이">
 ${DayStory.cover(id)}</div>
 <div class="container">${Journey.home()}
 ${Mentor.daily()}
 ${Film.shelf()}
 <section class="training-paths">
  <div class="heading"><h2>더 연습해 볼까요?</h2><button class="story-all" data-sheet="stories">다른 이야기</button></div>
  ${linkList([['chat','둘이 연습하기','#pair/'+id,'휴대폰 한 대 · 4분'],['pen','내 말로 대화하기','#talk/'+id,'혼자 · 직접 입력']])}</section>
 <section>${hx('그림이 여는 질문','전체 보기','#browse/art')}${strip(artList)}</section>
 <section>${hx('상황별 대화 연습','전체 보기','#browse/q')}<div class="row-grid">${Q.dialogues.filter(x=>x.id!==id).slice(0,4).map(x=>row('q',find('q',x.id))).join('')}</div></section>
 <section class="sunday-prep">${hx('다음 주일 준비하기')}${linkList([
 ['pen','다음 주에 건넬 말',orig+'next-week.html?start=1','약 5분'],
 ['book','공과책 사진이나 장절로 찾기',orig+'lesson.html?from=home','공과 자료'],
 ['compass','상황별 자료 길잡이','#guide','책 · 영상 · 강의']
 ])}</section>${footer()}</div>`
}
function rangeText(d){return d?.start?md(d.start)+(d.start!==d.end?' – '+md(d.end):''):''}
function period(id){return S.calendar.find(r=>r.key===id&&r.end>=dateKey())||{key:id}}
function seasonal(which){
 const now=seasonNow(), key=Object.hasOwn(S.seasons,which)?which:now.key;
 const p=period(key),s=S.seasons[key],a=find('art',s.art),image=a.cover||a.img;
 const course=key==='ordinary'?(p.after==='주현절 후'?'afterEpiphany':'afterPentecost'):key==='pentecost'?'afterPentecost':key;
 const extra=key==='ordinary'?(course==='afterEpiphany'?'afterPentecost':'afterEpiphany'):'';
 const date=rangeText(p);
 const {focus,detail,lines}=seasonTalks[key];
 const alt=key==='easter'?'이젠하임 제단화의 부활 장면. 두 팔을 편 예수님 뒤로 여러 색의 빛이 둥글게 번져요.':a.alt||a.title;
 const saved=globalThis.history?.state?.seasonTalk;
 const initial=saved?.key===key&&lines[saved.index]?saved.index:0;
 const turns=lines.map(([question,guide],i)=>`<div class="sv-turn" ${i===initial?'':'hidden'}>
   <div class="sv-kicker"><span>${icon('clock',18)}3분 그림 대화</span><span>${['발견하기','가까이 보기','마음 나누기'][i]}　${i+1} / 3</span></div>
   <h2 tabindex="-1">“${esc(question)}”</h2>
   <p>${esc(guide)}</p>
 </div>`).join('');
 const fold=(label,ic,body)=>`<details class="sv-fold" name="season-extras"><summary>${icon(ic,21)}<span>${esc(label)}</span>${icon('down',20)}</summary><div>${body}</div></details>`;
 const activities=[s.hand,s.together].map((id,i)=>{
   const e=find('event',id);
   return row('event',e,(i?'온 교회가 함께':'우리 반에서')+' · '+shortTime(e));
 }).join('');
 const relatedArt=[course,extra].filter(Boolean).map((k,i)=>{
   const total=S.works.filter(x=>x.season===k).length;
   const title=S.courses[k].title.replace(/(?: \d+주)? 코스$/,'');
   return `<a class="sv-reading sv-course" href="#course/${k}">${icon('art',21)}<span>${esc(title)} 그림 ${total}점과 질문 보기${i?'':'<small>'+esc(s.line)+'</small>'}</span>${icon('down',19)}</a>`;
 }).join('');
 return `<article class="sv" data-season-key="${key}" data-turn="${initial}">
    <header class="sv-top">
      <div><h1><i style="background:${s.bar}"></i>${esc(s.name)}</h1>${date?`<p>${date}</p>`:''}</div>
      <button data-sheet="season">절기 바꾸기 ${icon('down',19)}</button>
    </header>
    <div class="sv-pair">
      <figure>
        <button type="button" class="sv-picture" style="--sv-crop:${focus};--sv-point:${detail}" data-zoom="${esc(image)}" aria-label="${esc(a.title)} 크게 보기">
          <img src="${esc(image)}" alt="${esc(alt)}" fetchpriority="high">
          <span>${icon('expand',20)}</span>
        </button>
        <figcaption>
          <a href="#art/${a.id}">${esc(a.artist)} · 〈${esc(a.title)}〉${key==='easter'?' 부활 장면':''}</a>
          ${saveButton('art',a.id)}
        </figcaption>
      </figure>
      <section class="sv-talk" aria-label="그림을 보며 한 문장씩">
        ${turns}
        <div class="sv-controls">
          <button data-season-move="-1" aria-disabled="${initial===0}">${icon('down',19)}이전</button>
          <button data-season-move="1">${seasonNextLabel(initial)}</button>
        </div>
      </section>
    </div>
    <div class="sv-extras">
      <a class="sv-reading" href="#art/${a.id}">${icon('book',21)}<span>${esc(a.q)}<small>그림 해설과 성경 이야기</small></span>${icon('down',19)}</a>
      ${relatedArt}
      ${fold(s.name+'에 해 볼 활동','calendar',activities+'<a class="sv-all" href="#browse/event">모든 활동 보기'+icon('down',18)+'</a>')}
      ${fold('이용 안내와 원래 자료','note',`<button data-sheet="info">이용 안내와 출처</button>${linkList([
       ['book','징검다리 · 새해를 맞는 일곱 풍경',orig+'jinggeomdari/2027-01/','2027년 1월호'],
       ['camera','공과책 사진이나 장절로 찾기',orig+'lesson.html'],
       ['compass','원래 사이트',orig+'feel.html']
      ])}`)}
    </div>
 </article>`
}

// Each turn is advanced by the teacher. Enlarging a detail never takes the
// original picture away. Only the selected turn is kept on this history entry.
const seasonTalks={
 christmas:{focus:'50% 51%',detail:'47% 56%',lines:[
  ['이 방에서 제일 환한 곳을 손가락으로 짚어 볼래?', '함께 그림을 봐 주세요. 아이가 짚은 곳에서 잠깐 시선을 멈춰요.'],
  ['손으로 빛을 가린 사람은 왜 그랬을까?', '한 가지 답을 기다려 보세요. 다른 생각이 나오면 “어디를 보고 그렇게 생각했어?” 하고 물어보세요.'],
  ['이 방에 들어간다면 아기 곁에서 뭘 해 주고 싶어?', '말없이 동작으로 보여 줘도 좋아요. 아이가 고른 동작을 함께 해 보세요.']
 ]},
 advent:{focus:'55% 48%',detail:'66% 48%',lines:[
  ['천사와 마리아가 똑같이 하고 있는 동작이 보이니?', '먼저 눈에 들어오는 사람 한 명의 자세를 따라 해 보세요.'],
  ['두 사람이 팔을 저렇게 모으면 어떤 기분일까?', '아이와 한 사람씩 맡아 보세요. 말이 어려우면 표정으로만 보여 줘도 돼요.'],
  ['네가 마리아라면 천사에게 뭐라고 묻고 싶어?', '아이의 질문을 그대로 한 번 들려주세요. 놀라서 잠시 말문이 막혀도 괜찮아요.']
 ]},
 lent:{focus:'44% 49%',detail:'30% 57%',lines:[
  ['오랜만에 집에 돌아온 사람은 누구 같아?', '아이의 시선을 따라가 보세요. 바로 인물의 이름을 알려 주지 않아도 돼요.'],
  ['아들 등에 놓인 두 손이 어떻게 달라 보여?', '손가락이 벌어진 모양을 자세히 보세요. 자기 무릎에 손을 올려 따라 해 봐도 좋아요.'],
  ['오랜만에 온 친구에게 어떤 인사를 건네고 싶어?', '말이 떠오르지 않으면 옆자리를 내어 주는 몸짓을 해 보세요.']
 ]},
 easter:{focus:'50% 22%',detail:'48% 42%',lines:[
  ['예수님 뒤에 어떤 색들이 숨어 있니?', '각자 눈에 먼저 들어온 색을 하나씩 짚어 보세요.'],
  ['빛 한가운데서 가장자리까지 가면 색이 어떻게 달라져?', '손가락으로 둥근 빛을 천천히 따라가 보세요. 아이가 붙인 색 이름을 들어 주세요.'],
  ['네가 부활절 아침을 그린다면 첫 색은 뭘로 할래?', '밝은 색도 어두운 색도 괜찮아요. 그 색을 고른 이유가 궁금하다고 말해 보세요.']
 ]},
 pentecost:{focus:'50% 19%',detail:'50% 46%',lines:[
  ['사람들 머리 위에 뭐가 보이니?', '한 사람을 고르고 그 사람이 어디를 보는지 함께 따라가 보세요.'],
  ['가장 놀란 것처럼 보이는 사람은 누구야?', '그 사람의 손과 눈을 봐 주세요. 똑같은 표정이 서로 다르게 보여도 좋아요.'],
  ['네가 저 자리에 있었다면 처음에 어떤 말을 했을까?', '말이 잘 떠오르지 않으면 한숨이나 감탄사도 좋아요. 혼자 조용히 보고 싶은지도 물어보세요.']
 ]},
 ordinary:{focus:'50% 41%',detail:'70% 33%',lines:[
  ['두 사람이 하던 일을 멈춘 걸 어떻게 알 수 있을까?', '그림 속 물건을 하나 골라 조금 전까지 어떻게 쓰고 있었을지 짐작해 보세요.'],
  ['저 멀리 보이는 종탑에서 어떤 소리가 들릴 것 같아?', '아이와 눈을 감고 잠시 기다려 보세요. 지금 우리 곁에서 들리는 소리도 하나씩 찾아봐요.'],
  ['오늘 하루를 한 장면에서 잠깐 멈춘다면 언제가 좋을까?', '먼저 선생님의 하루에서 한 장면을 꺼내 보세요. 아이가 조용히 생각만 하고 싶다면 기다려 주세요.']
 ]}
};
function seasonNextLabel(i){
 return i===2?icon('refresh',19)+'처음부터':(i===0?'가까이 보기':'마음 나누기')+icon('down',19)
}
document.addEventListener('click',event=>{
 const button=event.target.closest?.('[data-season-move]');
 if(!button||button.getAttribute('aria-disabled')==='true')return;
 const root=button.closest('.sv'),turns=root.querySelectorAll('.sv-turn');
 const next=(Number(root.dataset.turn)+Number(button.dataset.seasonMove)+turns.length)%turns.length;
 root.dataset.turn=String(next);
 turns.forEach((node,i)=>node.hidden=i!==next);
 root.querySelector('[data-season-move="-1"]').setAttribute('aria-disabled',String(next===0));
 root.querySelector('[data-season-move="1"]').innerHTML=seasonNextLabel(next);
 try{history.replaceState({...history.state,seasonTalk:{key:root.dataset.seasonKey,index:next}},'')}catch{}
 turns[next].querySelector('h2').focus({preventScroll:true});
 const panel=root.querySelector('.sv-pair'),box=panel.getBoundingClientRect();
 const limit=(document.querySelector('#dock')?.getBoundingClientRect().height||0)+12;
 if(box.top<0||box.bottom>innerHeight-limit){
   const dy=box.height<innerHeight-limit?box.top:box.bottom-innerHeight+limit;
   window.scrollBy({top:dy,behavior:'instant'});
 }
});
function seasonChoices(active){
 return Object.entries(S.seasons).sort(([a],[b])=>String(period(a).start).localeCompare(String(period(b).start))).map(([key,s])=>`<a href="#seasons/${key}" class="season-option ${key===active?'on':''}"><i style="background:${s.bar}"></i><span>${s.name}<small>${rangeText(period(key))}</small></span>${key===active?icon('check',18):''}</a>`).join('')
}


const names={all:'전체',q:'질문',art:'그림',event:'활동',place:'장소',walk:'추천 코스'};
const searchState={text:'',filters:{}};
function getGroups(t){
 if(t==='art')return ['절기 대표작',...Object.values(S.courses).map(s=>s.title)];
 if(t==='q')return [...new Set(Q.scenes.map(s=>s.group))];
 if(t==='event')return [...new Set(S.activities.flatMap(s=>s.tags))];
 return [];
}
// Same four groups and reading order as the PC shelf. Keep the original scene
// classifications for more specific searches without changing the practice data.
const questionTopics=[
 ["슬픔과 기도",["pet","prayer","hell","depress"]],
 ["성경을 읽다가",["creation","loaves","war","suffer","inerrancy","cult"]],
 ["가족과 친구",["jesa","catholic","identity","interfaith"]],
 ["교회 생활과 믿음",["women","tongues","hypo","parent","fade","canaan"]]
];
function questionPicker(selected){
 const option=value=>`<option value="${esc(value)}" ${selected===value?'selected':''}>${esc(value||'모든 분류')}</option>`;
 return `<div class="q-picker">
  <span>주제별 질문</span>
  <div><select id="q-topic" aria-label="세부 분류">${option('')}
    <optgroup label="세부 분류">${getGroups('q').map(option).join('')}</optgroup>
  </select>${icon('down',18)}</div>
 </div>`;
}
document.addEventListener('change',e=>{
 if(e.target.id!=='q-topic')return;
 searchState.filters.q=e.target.value;
 $('#results').innerHTML=results('q');
});
// Keep the open topic on this browse entry, including the return from practice.
document.addEventListener('click',e=>{
 const button=e.target.closest('.q-toggle');
 if(!button)return;
 const opened=$('#results .q-toggle[aria-expanded="true"]');
 const setOpen=(el,open)=>{
  el.setAttribute('aria-expanded',String(open));
  document.getElementById(el.getAttribute('aria-controls')).hidden=!open;
 };
 if(opened)setOpen(opened,false);
 const expand=opened!==button;
 if(expand)setOpen(button,true);
 searchState.filters.openTopic=expand?button.dataset.topic:'';
 if(!expand)return;
 // Closing a long topic above can move the new heading out of view.
 const top=button.getBoundingClientRect().top;
 const bottom=$('#dock').getBoundingClientRect().height;
 if(top<$('#top').getBoundingClientRect().bottom||top+button.offsetHeight+160>innerHeight-bottom){
  button.scrollIntoView({block:'start',behavior:'instant'});
 }
});
function questionSections(items,filtered){
 const pending=new Map(items.map(item=>[item.id,item]));
 const section=(title,rows)=>{
  if(!rows.length)return '';
  const content=rows.map(x=>row('q',x)).join('');
  const label=esc(title)+' <em>'+rows.length+'개</em>';
  if(filtered)return `<section class="q-section">${hx(label)}<div class="row-grid">${content}</div></section>`;
  const id=rows[0].id,photo=questionPicture(id,scene(id));
  const cover=photo?imageFor({img:photo.thumb||photo.photo}):icon('chat',23);
  const open=searchState.filters.openTopic===id;
  return `<section class="q-section q-fold">
   <h2><button class="q-toggle" type="button" data-topic="${esc(id)}" aria-expanded="${open}" aria-controls="questions-${esc(id)}">
    <span class="q-cover">${cover}</span>${label}${icon('down',22)}
   </button></h2>
   <div id="questions-${esc(id)}" class="row-grid" ${open?'':'hidden'}>${content}</div>
  </section>`;
 };
 const sections=questionTopics.map(([title,ids])=>{
  const rows=ids.map(id=>pending.get(id)).filter(Boolean);
  rows.forEach(x=>pending.delete(x.id));
  return section(title,rows);
 });
 if(pending.size)sections.push(section('다른 질문',[...pending.values()]));
 return sections.join('');
}
function textOf(t,x) {
 return [x.name,x.topic,x.grade,x.group,t==='q'?questionTopics.find(([,ids])=>ids.includes(x.id))?.[0]:'',x.title,x.opening,x.line,x.addr,x.region,x.area,x.q,x.ask,x.bible,x.when,x.artist,x.kind,x.short,x.tags,x.origin,
 ...(x.seasons||[]).map(k=>S.seasons[k]?.name),t==='art'?S.courses[x.season]?.title||Object.values(S.seasons).find(s=>s.art===x.id)?.name:'',t==='q'?scene(x.id)?.who:''].filter(Boolean).join(' ').toLowerCase();
}
function browse(t='all'){
 if(!Object.hasOwn(names,t))t='all';
 const filter=getGroups(t);
 const active=searchState.filters[t]||'';
 return `<div class="container shelf${t==='place'||t==='walk'?' place-shelf':''}"><h1 class="page-h">둘러보기</h1>
 <label class="inputbox">${icon('search',21)}<input id="query" type="search" autocomplete="off" value="${esc(searchState.text)}" placeholder="${t==='place'?'국내·해외 장소나 지역 검색':t==='walk'?'코스·지역·장소 검색':'질문부터 코스까지 검색'}" aria-label="검색어"></label>
 <div class="selector browse-tabs">${Object.entries(names).map(([k,v])=>`<a href="#browse/${k}" ${t===k?'aria-current="page"':''}>${v}</a>`).join('')}</div>
 ${t==='q'?questionPicker(active):filter.length?`<div class="scroll-x filters">${['',...filter].map(v=>`<button data-filter="${esc(v)}" aria-pressed="${active===v}">${esc(v||'전체')}</button>`).join('')}</div>`:''}
 <div id="results">${results(t)}</div>
 <section>${hx('더 찾아보기')}${linkList([['book','자료 길잡이',orig+'library.html#all','책 · 영상 · 강의'],['camera','공과책 사진이나 장절로 찾기',orig+'lesson.html']])}</section>${footer()}</div>`;
}
function results(t='all'){
 const search=searchState.text.trim().toLowerCase().split(/\s+/).filter(Boolean), sel=t==='place'?'':searchState.filters[t]||'';
 const selectedIds=t==='q'&&sel?questionTopics.find(([title])=>title===sel)?.[1]:null;
 if(t==='place'&&!search.length)return PlaceGuide.list(searchState.filters);
 if(t==='walk')return Walks.collection(search);
 let out=t==='all'&&search.length?Walks.collection(search,true):'';
 for(let [k,items] of Object.entries(groups)){
  if(t!=='all'&&t!==k)continue;
  const list=items.filter(x=>{
   if(sel&&!(k==='art'?(S.courses[x.season]?.title||'절기 대표작')===sel:k==='q'?(selectedIds?selectedIds.includes(x.id):x.group===sel):k==='event'?x.tags.includes(sel):x.region===sel))return false;
   return !search.length||search.every(w=>textOf(k,x).includes(w))
  });
  if(k==='event')list.sort((a,b)=>firstDate(a).localeCompare(firstDate(b)));
  if(!list.length)continue;
  if(t==='q'){out+=questionSections(list,!!(sel||search.length));continue}
  let subset=t==='all'?list.slice(0,4):list;
  out+=`<section>${hx(names[k]+` <em>${list.length}</em>`,list.length!==subset.length?'전체 보기':'','#browse/'+k)}
   <div class="${['q','place'].includes(k)?'row-grid':'gallery-grid'}">${subset.map(x=>['q','place'].includes(k)?row(k,x):card(k,x)).join('')}</div></section>`;
 }
 return out||empty('search','일치하는 항목이 없어요.','다른 검색어나 분류를 선택해 보세요.','전체 보기','#browse/all')
}
function empty(ic,title,copy,button,href){
 return `<div class="empty">${icon(ic,38)}<h2>${title}</h2><p>${copy}</p>${button?`<a class="btn line" href="${href}">${button}</a>`:''}</div>`;
}
function coursePage(k){
 const c=S.courses[k]; if(!c?.title)return '';
 return `<div class="container narrow shelf">${detailHeader('절기별 그림 감상')}<h1 class="page-h">${c.title}</h1><p class="lede">${esc(c.line)}</p>
 ${S.works.filter(x=>x.season===k).map(x=>row('art',x,x.week)).join('')}
 <section>${hx('다른 절기 코스')}${linkList(Object.values(S.courses).filter(v=>v.id!==k).map(v=>['art',v.title,'#course/'+v.id]))}</section>${footer()}</div>`;
}
function artwork(id){
 const a=find('art',id), th=Q.thomas;if(!a)return '';
 const related=a.scene&&find('q',a.scene);
 let displays=[a.img,...(a.cover?[a.cover]:[])];
 const artBlock=`<div class="painting">${displays.map((url,i)=>guidedPanel(a,url,i)).join('')}</div>`;
 return `<div class="reading">${detailHeader(a.week||'그림이 여는 질문')}${artBlock}
 <div class="reading-body"><div class="art-title"><div><h1>${esc(a.title)}</h1><p>${esc([a.artist,a.year,a.where].filter(Boolean).join(' · '))}</p></div>${saveButton('art',id)}</div>
 <p class="scripture">${icon('book',19)}${esc(a.bible)}</p>
 <h2>${id==='thomas'?th.question:a.q}</h2>
 ${id==='thomas'?`<blockquote><b>${th.saidRef}</b>“${th.said}”</blockquote><blockquote><b>${th.replyRef}</b>“${th.reply}”</blockquote>
 <details><summary>다른 사람들은 무엇을 보았을까요?</summary>${th.seen.map(v=>`<p>${esc(v)}</p>`).join('')}</details>`:`<p>${esc(a.line)}</p>`}
 ${a.look?`<h3>그림 앞에서 나눌 이야기</h3><ul>${a.look.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
 ${a.story?`<details open><summary>그림 속 이야기</summary>${a.story.map(x=>`<p>${esc(x)}</p>`).join('')}</details>`:''}
 ${a.ask?`<blockquote><b>아이에게 건넬 질문</b>“${esc(a.ask)}”</blockquote>`:''}
 ${a.care||a.root?`<details><summary>선생님이 읽어 보세요</summary><p>${esc(a.root)}</p><p>${esc(a.care)}</p></details>`:''}
 ${related?`<button class="btn" data-practice="${related.id}">${icon('chat')}이 주제로 대화 연습하기</button>`:''}
 ${a.season?`<a class="btn line" href="#course/${a.season}">${S.courses[a.season].title} 보기</a>`:''}
 <p class="credits">${esc(a.credit||a.artist)} ${id==='thomas'?'성경 본문은 개역한글판입니다.':''} ${external(a.url,'원문 보기')}</p>
 </div></div>`
}
function notes(t){
 const track=local.saved.map(x=>x.split('/')).filter(([k,id])=>find(k,id));
 const completed=local.done.filter(id=>find('q',id));
 const trained=local.training||local.after||local.steps||local.pairCheck;
 const events=local.plans.map(id=>find('event',id)).filter(Boolean).sort((a,b)=>planDate(a).localeCompare(planDate(b)));
 const titles={saved:'책갈피',practice:'연습 기록',plan:'활동 계획표',visits:'탐방 기록'};
 if(!Object.hasOwn(titles,t)){
   const visits=VisitNotes.count(),stamped=local.stamps.length;
   const entry=(ic,title,copy,action,href)=>`<a class="note-entry" href="${href}">
    ${icon(ic,23)}<span><b>${title}</b><small>${copy}</small></span>
    <span class="note-action">${action}${icon('down',18)}</span></a>`;
   return `<div class="container narrow shelf note-index"><h1 class="page-h">내 노트</h1>
   <section><h2>나의 기록</h2>
    ${entry('bookmark',titles.saved,'다시 보고 싶은 그림과 질문을 모아요.',track.length?track.length+'개':'둘러보기',track.length?'#notes/saved':'#browse')}
    ${entry('chat',titles.practice,trained||completed.length?'지난 대화를 다시 연습해요.':'연습을 마친 질문이 여기에 모여요.',trained?'이어 보기':completed.length?completed.length+'개':'오늘의 질문',trained||completed.length?'#notes/practice':'#today')}
   </section>
   <section><h2>우리 반 활동</h2>
    ${entry('calendar',titles.plan,'함께 할 활동을 고르고 날짜를 정해요.',events.length?events.length+'개':'활동 찾기',events.length?'#notes/plan':'#browse/event')}
    ${entry('pin',titles.visits,'다녀온 곳에 한 줄 기록을 남겨요.',visits?visits+'개':'장소 찾기',visits?'#notes/visits':'#browse/place')}
    ${entry('stamp','순례 수첩','활동이나 탐방을 마치면 도장을 찍어요.',stamped?stamped+' / '+S.stamps.length:'도장 찍기','#stamps')}
   </section>
   <p class="note-copy">기록은 이 기기의 브라우저에만 남아요. 연습할 때 직접 쓴 답변은 저장하지 않아요.</p></div>`;
 }
 let body;
 if(t==='saved'){
   body=track.map(([k,id])=>row(k,find(k,id))).join('')||empty('bookmark','다시 보고 싶은 장면을 모아 보세요.','책갈피를 누르면 이 기기에 저장돼요.','둘러보기','#browse');
 }else if(t==='practice'){
   const done=completed.map(id=>row('q',find('q',id))).join('');
   body=(trained?Journey.hub():'')+done||empty('chat','아직 마친 연습이 없어요.','두 번의 대화를 마치면 질문이 여기에 남아요.','오늘의 질문','#today');
 }else if(t==='visits'){
   body=VisitNotes.list();
 }else{
   const plan=events.map(x=>`<div class="planned">${row('event',x,x.name)}<div><label>활동일 <input type="date" data-event-date="${x.id}" value="${esc(planDate(x))}"></label><button data-plan="${x.id}">빼기</button></div></div>`).join('');
   body=plan?`<p class="note-copy">활동일을 누르면 우리 반 일정에 맞게 바꿀 수 있어요.</p>${plan}<a class="btn line" href="#browse/event">${icon('plus',18)}활동 더 담기</a>`:empty('calendar','우리 반 한 해를 계획해 보세요.','활동을 골라 계획표에 담고 날짜를 정할 수 있어요.','활동 고르기','#browse/event');
 }
 return `<div class="container narrow shelf note-detail">
  <a class="note-home" href="#notes">${icon('down',18)}내 노트</a>
  <h1 class="page-h">${titles[t]}</h1>${body}
  ${t==='visits'?'':'<p class="note-copy">저장한 항목과 연습을 마친 질문은 이 브라우저에만 남아요. 직접 적은 답변은 연습을 닫을 때 사라져요.</p>'}
  ${t==='practice'&&(trained||local.done.length)?'<button class="plain" data-sheet="clear">지난 연습 지우기</button>':''}</div>`
}
function stamps(){
 return `<div class="container narrow shelf">${detailHeader('내 노트')}<h1 class="page-h">우리 반 순례 수첩</h1>
 <p class="lede">활동을 마쳤거나 다녀온 곳을 눌러 도장을 찍어 보세요. 한 번 더 누르면 취소돼요.</p>
 <p id="tally">${local.stamps.length} / ${S.stamps.length}</p>
 <div class="stamps">${S.stamps.map((s,i)=>`<div><button data-stamp="${s.id}" aria-pressed="${local.stamps.includes(s.id)}" aria-label="${s.name} 도장">${icon(['leaf','sun','star','book','heart','stamp','sun','star','chat','heart','leaf','calendar','pin','pin','pin','pin'][i],34)}</button><a href="#${s.type==='make'?'event':'place'}/${s.target}">${s.name}</a></div>`).join('')}</div>
 <button class="btn line" data-print>수첩 인쇄하기</button></div>`;
}
