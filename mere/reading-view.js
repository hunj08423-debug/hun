/* 2026-12-19 지훈님 요청. 전송과 다시 쓰기를 방해하지 않도록 기본 입력란은 고정한다. */
(()=>{
 const el=id=>document.getElementById(id);
 const plus=el('compactTools');
 function tools(on){
   if(!on)el('meaning').open=false;
   plus.setAttribute('aria-expanded',String(on));
   if(on&&el('chatTools').animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    el('chatTools').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:150,easing:'ease-out'});
   }
 }
 plus.onclick=()=>tools(plus.getAttribute('aria-expanded')!=='true');
 for(const key of ['scope','shelf','clear'])el(key).addEventListener('click',()=>tools(false));
 el('chat').addEventListener('submit',()=>tools(false));
 el('draft').addEventListener('focus',()=>{if(document.body.classList.contains('compact-chat'))tools(false)});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!el('library').open&&plus.getAttribute('aria-expanded')==='true'){
   e.stopImmediatePropagation();tools(false);plus.focus({preventScroll:true});
  }
 },true);
})();

// 같은 답변 요소를 옮겨 담는다. 원래 순서와 이벤트, 열린 상세 정보는 보기 방식과 무관하게 유지한다.
(()=>{
 const log=document.getElementById('thread');
 const scroller=()=>window.mobileDesk?.enabled?log.parentElement:document.scrollingElement;
 const states=new WeakMap();
 let enabled=false,uid=0;
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const tag=(type,cls,text)=>{
   const node=document.createElement(type);node.className=cls;
   if(text!=null)node.textContent=text;
   return node;
 };
 const btn=(cls,name,content)=>{
   const b=tag('button',cls,content);b.type='button';b.setAttribute('aria-label',name);return b;
 };
 const icon=(b,path)=>{
   b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>');
 };
 const svgDown='M6 9l6 6 6-6';
 function foldQuestion(q,state){
   if(!q?.matches('.question'))return;
   const text=q.firstChild;
   if(!text||text.nodeType!==3)return;
   const b=btn('qFold','질문 전체 보기'),label=tag('span','qLine');
   label.append(text);icon(b,svgDown);b.prepend(label);q.append(b);
   const refresh=()=>{
     b.setAttribute('aria-expanded',String(state.full));
     b.setAttribute('aria-label',(state.full?'질문 접기 · ':'질문 전체 보기 · ')+text.textContent);
   };
   refresh();
   b.onclick=()=>{state.full=!state.full;refresh()};
   if(label.scrollWidth<=label.clientWidth&&!state.full&&text.textContent.length<24){q.replaceChildren(text);return}
   return ()=>q.replaceChildren(text);
 }
 function makeDeck(card,state,follow){
   const original=Array.from(card.children);
   const take=selector=>original.find(x=>x.matches(selector));
   const header=take('.cardTop,.book'),guard=take('.caution'),go=card.querySelector('.refs>.go');
   // 한 작품의 여러 대목은 각 장에서도 같은 대목 번호로 연결한다.
   const slots=[[],[],[]],lastTitle=[];
   let title,advice=null;
   for(const n of original){
     if(n===header||n===guard||n.matches('.warn'))continue;
     if(n.matches('.passageTitle')){title=n;advice=null;continue}
     const page=follow
       ? (n.matches('.basis')?1:n.matches('.extra,.sub')?2:0)
       : (n.matches('.application')?0:n.matches('.matched,.sub,.reviewLink')?2:1);
     if(title&&title!==lastTitle[page]&&!n.matches('.reviewLink')){
       slots[page].push(page===1?title:title.cloneNode(true));
       lastTitle[page]=title;
     }
     slots[page].push(n);
     if(n.matches('.application'))advice=n;
     // 2026-12-23 지훈님 요청(20:12 '답변 자체는 … 좀 애매하긴 하네요') — 첫 칸에 권하는 말만 있어서 어느 대목이 무슨 이야기를 하는지 알 수 없었다. 대목 제목과 그 내용을 권하는 말 위에 먼저 보인다.
     if(!follow&&n.matches('.said')){
       const place=n.previousElementSibling,first=slots[0];
       const copy=[...(place?.matches('.location')?[place]:[]),n].map(x=>x.cloneNode(true));
       if(advice)first.splice(first.indexOf(advice),0,...copy);
       else{if(title&&title!==lastTitle[0]){first.push(title.cloneNode(true));lastTitle[0]=title}first.push(...copy)}
     }
   }
   const labels=follow?['답변','관련 대목','출처·근거']:['추천 이유',header?.querySelector('.still')?'볼 대목':'읽을 대목','출처·근거'];
   const pages=slots.map((items,i)=>({items,name:labels[i]})).filter(p=>p.items.length);
   if(pages.length<2)return;
   const key='reading-'+(++uid),name=header?.querySelector('h3')?.textContent||header?.textContent||'답변';
   const group=tag('div','pageGroup'),tabs=tag('div','readingTabs'),strip=tag('div','pageWindow'),nav=tag('div','pageActions');
   group.id=key;tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label',name+' 내용');
   const prev=btn('prevPage','이전 장'),next=btn('nextPage','다음 장'),counter=tag('span','pageCount');
   icon(prev,'m15 5-7 7 7 7');icon(next,'m9 5 7 7-7 7');
   counter.setAttribute('aria-live','polite');counter.setAttribute('aria-atomic','true');
   nav.append(prev,counter,next);
   const actionSlot=!follow&&go?document.createComment('원래 대화 단추 위치'):null;
   if(actionSlot){go.replaceWith(actionSlot);nav.append(go)}
   const toggle=btn('deckFold','답변 접기');
   toggle.setAttribute('aria-controls',key);icon(toggle,svgDown);
   if(!follow)header.append(toggle);
   function showCard(){
     group.hidden=!!state.collapsed;
     if(state.collapsed&&guard)guard.open=false;
     toggle.setAttribute('aria-expanded',String(!state.collapsed));
     toggle.setAttribute('aria-label',name+(state.collapsed?' 답변 펼치기':' 답변 접기'));
   }
   toggle.onclick=()=>{
     state.collapsed=!state.collapsed;
     if(guard){
       if(state.collapsed){state.warningWasOpen=guard.open;guard.open=false}
       else if(state.warningWasOpen)guard.open=true;
     }
     showCard();
   };
   pages.forEach((p,i)=>{
     const tab=btn('pageTab',p.name,p.name),surface=tag('div','readingPage');
     p.tab=tab;p.surface=surface;
     tab.id=key+'-tab-'+i;surface.id=key+'-page-'+i;
     tab.setAttribute('role','tab');tab.setAttribute('aria-controls',surface.id);
     surface.setAttribute('role','tabpanel');surface.setAttribute('aria-labelledby',tab.id);surface.tabIndex=0;
     surface.append(...p.items);tabs.append(tab);strip.append(surface);
     tab.onclick=()=>visit(i);
     tab.onkeydown=e=>{
       const steps={ArrowLeft:(i+pages.length-1)%pages.length,ArrowRight:(i+1)%pages.length,Home:0,End:pages.length-1};
       if(Object.hasOwn(steps,e.key)){e.preventDefault();visit(steps[e.key]);pages[state.index].tab.focus({preventScroll:true})}
     };
   });
   const position=dx=>{
     pages.forEach((p,i)=>p.surface.style.transform='translate3d(calc('+((i-state.index)*100)+'% + '+dx+'px),0,0)');
   };
   function visit(i,first=false){
     const last=pages.length-1;
     state.index=Math.max(0,Math.min(last,i));
     const active=pages[state.index];
     pages.forEach((p,j)=>{
       const selected=p===active;
       p.tab.setAttribute('aria-selected',String(selected));
       p.tab.tabIndex=selected?0:-1;
       p.surface.inert=!selected;
       p.surface.classList.toggle('inFront',selected);
     });
     const num=(state.index+1)+' / '+pages.length;
     counter.textContent=num;counter.setAttribute('aria-label',active.name+' · '+num);
     prev.disabled=!state.index;next.disabled=state.index===last;
     tabs.style.setProperty('--page',state.index);tabs.style.setProperty('--total',pages.length);
     position(0);
     if(!first&&tabs.getBoundingClientRect().top<0)tabs.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
     else if(!first&&card.closest('.turn')===log.querySelector('.turn')&&scroller().scrollTop<65)scroller().scrollTo(0,0);
   }
   prev.onclick=()=>visit(state.index-1);next.onclick=()=>visit(state.index+1);
   group.append(tabs,strip,nav);
   const lead=original.filter(n=>n===header||n.matches('.warn'));
   card.replaceChildren(...lead,group,...(guard?[guard]:[]));
   card.classList.add('deckCard');
   showCard();visit(state.index,true);
   // 가로 동작이 분명해진 뒤에만 포인터를 잡고 세로 스크롤과 확대는 브라우저에 맡긴다.
   let touch=null,suppress=false;
   strip.addEventListener('pointerdown',e=>{
     if(!e.isPrimary||e.button!==0||e.target.closest('button,a,summary,input,textarea'))return;
     touch={id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,panning:false};
     suppress=false;
   });
   strip.addEventListener('pointermove',e=>{
     if(!touch||touch.id!==e.pointerId)return;
     const dx=e.clientX-touch.x,dy=e.clientY-touch.y;
     if(!touch.panning){
       if(Math.abs(dx)+Math.abs(dy)<8)return;
       if(Math.abs(dx)<Math.abs(dy)*1.25){touch=null;return}
       strip.setPointerCapture(e.pointerId);touch.panning=true;strip.classList.add('dragging');
     }
     const edge=(!state.index&&dx>0)||(state.index===pages.length-1&&dx<0);
     const max=strip.clientWidth;
     position(Math.min(max,Math.max(-max,dx))*(edge ? .18 : 1));
   });
   function end(e){
     // 글자에서 본문으로 터치 포인터를 넘길 때 하위 요소가 보낸 해제 이벤트는 무시한다.
     if(e.type==='lostpointercapture'&&e.target!==strip)return;
     if(!touch||e.pointerId!==touch.id)return;
     const start=touch;touch=null;
     if(!start.panning)return;
     strip.classList.remove('dragging');
     const dx=e.clientX-start.x,dist=Math.abs(dx);
     const moved=e.type==='pointerup'&&(dist>Math.min(64,strip.clientWidth*.18)||(dist>25&&dist/(e.timeStamp-start.t)>.42));
     suppress=true;visit(state.index+(moved?Math.sign(-dx):0));
   }
   for(const type of ['pointerup','pointercancel','lostpointercapture'])strip.addEventListener(type,end);
   strip.addEventListener('pointerleave',e=>{if(touch&&!touch.panning)touch=null});
   strip.addEventListener('click',e=>{if(suppress&&e.detail){e.stopPropagation();e.preventDefault()}suppress=false},true);
   return ()=>{
     if(guard&&state.collapsed&&state.warningWasOpen)guard.open=true;
     if(actionSlot)actionSlot.replaceWith(go);
     toggle.remove();card.classList.remove('deckCard');card.replaceChildren(...original);
   };
 }
 function paint(turn){
   const s=states.get(turn);if(!s)return;
   if(!enabled){
      for(const undo of s.undo)undo?.();
      s.undo=[];turn.classList.remove('slideTurn');return;
   }
   if(s.undo.length)return;
   turn.classList.add('slideTurn');
   s.undo.push(foldQuestion(turn.previousElementSibling,s));
   s.nodes.forEach((card,i)=>s.undo.push(makeDeck(card,s.cards[i],s.follow)));
 }
 window.mobileReading={
   add(turn,data){
     if(data.safety||data.help)return;
     const follow=!!data.talkWork;
     const nodes=Array.from(turn.querySelectorAll(follow?'.response':'.collection>.card'));
     if(!nodes.length)return;
     states.set(turn,{follow,nodes,full:false,undo:[],cards:nodes.map(()=>({index:0,collapsed:false}))});
     if(enabled)paint(turn);
   },
   setMode(on){
     if(enabled===!!on)return;enabled=!!on;
     const turns=Array.from(log.querySelectorAll(':scope>.turn'));
     const anchor=turns.find(t=>t.getBoundingClientRect().bottom>0);
     const before=anchor?.getBoundingClientRect().top;
     turns.forEach(paint);
     if(anchor&&before<0)scroller().scrollBy(0,anchor.getBoundingClientRect().top-before);
     else if(turns.length===1&&anchor)scroller().scrollTo(0,0);
   }
 };
})();
