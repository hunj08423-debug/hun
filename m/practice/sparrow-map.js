'use strict';
// A stop points at the live control so the coach can follow reflow, zoom and scrolling.
// No form contents, private role cards or walking journals are copied into these tips.
const SparrowMap=(()=>{
 function visible(el){
   if(!el||el.closest('[hidden],[inert],[aria-hidden="true"],[aria-disabled="true"],:disabled,.fs-gone,dialog:not([open])'))return false;
   const folded=el.closest('details:not([open])');
   if(folded&&el.closest('summary')?.parentElement!==folded)return false;
   if(!el.getClientRects().length)return false;
   const {width,height}=el.getBoundingClientRect();
   if(width<2||height<2)return false;
   const style=getComputedStyle(el);
   return style.visibility==='visible'&&style.display!=='none';
 }
 function get(root,routeParts=[]){
   if(!root?.querySelectorAll||root.querySelector('.fw-stop'))return [];
   const [page,id]=Array.isArray(routeParts)?routeParts:[];
   const find=s=>root.matches?.(s)?root:root.querySelector(s);
   const first=s=>Array.from(root.querySelectorAll(s)).find(visible);
   const stops=[];
   function add(selector,title,text,hint){
     if(stops.length===4)return;
     const el=typeof selector==='string'?first(selector):selector;
     if(!visible(el)||stops.some(x=>x.el===el))return;
     stops.push(hint?{el,title,text,hint}:{el,title,text});
   }
   const arrow=(act,title,text,hint)=>add('[data-step-act="'+act+'"]',title,text,hint);
   const move=(act,title,text,hint)=>add('[data-move="'+act+'"]',title,text,hint);
   const fl=(act,title,text,hint)=>add('[data-fl="'+act+'"]',title,text,hint);
   const pr=(act,title,text,hint)=>add('[data-pr="'+act+'"]',title,text,hint);
   const error=first('#fw-warning,.mt-error,.fl-warn,.talk-error');
   if(error?.textContent.trim()&&!find('.fl-watch'))add(error,'먼저 확인해요','이 안내를 읽고 문장을 고쳐 보세요. 실제 이름과 연락처는 빼 주세요.');

   // The official opener may also live outside #main, before the app is loaded.
   if(find('.fs')){
     if(!first('.fs-s1:not(.fs-gone) .fs-b:not(:disabled)'))return [];
     const voiced=!!find('.fs-rights');
     add('.fs-b.k',voiced?'소리로 들으려면':'첫 질문 보기',voiced?'여기를 누르면 서아의 목소리가 들려요. 질문이 끝나면 첫마디를 떠올려 보세요.':'여기를 누르면 서아의 질문이 글로 나와요. 세는 동안 답이 떠오르지 않아도 괜찮아요.');
     add('.fs-b:not(.k)','조용히 읽으려면','소리 없이 글로 같은 질문을 볼 수 있어요.');
     add('.fs-each','다음 방문에도 보기','여기에 표시하면 들어올 때마다 이 장면으로 시작해요.');
     add('.fs-skip','첫 장면 건너뛰기','다른 연습부터 하고 싶을 때 눌러 주세요.');
   }else if(find('.fw')){
     if(find('.fw-busy')){
       add('.fw-busy button','기다리기 어려우면','요청을 멈추고 화면에 나온 안내를 따라가세요.');
     }else if(find('.fw-review')){
       add('.fw-finish','오늘은 여기까지','여기서 마치고 오늘의 질문으로 돌아가도 괜찮아요.');
       add('.fw-review p','내 말 돌아보기','내가 쓴 말과 이 설명을 나란히 떠올려 보세요. 내 뜻과 다르게 들릴 수 있는 부분이 있나요?');
       add('.fw-example','내 말로 바꾸기','이 문장 중 마음에 드는 한 구절만 골라 평소 말투로 바꿔 보세요.');
       add('.fw-choices','처음부터 다시 해 보려면','서아의 첫 질문으로 돌아가 대답을 골라 보세요. 고른 말에 따라 다음 대화가 달라져요.');
       add('.fw-collar','이야기를 더 이어 가려면','빨간 목줄 이야기를 읽고 서아의 다음 질문에 직접 답할 수 있어요.');
     }else{
       const start=!!find('.fw-question');
       add('#my-word',start?'첫마디 적기':'서아에게 답하기',start?'서아의 질문을 듣고 처음 떠오른 말을 한 문장만 적어 보세요. 적고 나서 ‘서아에게 말하기’를 누르면 돼요.':'서아가 방금 한 말 중 한 부분을 골라 짧게 답해 보세요. 쓰고 나서 ‘서아에게 말하기’를 누르세요.',start?'처음부터 죽음에 대해 다 설명할 필요는 없어요. 서아가 콩이에 대해 한 말을 먼저 받아 주세요.':'새로운 질문을 더하기 전에 서아가 물은 말에 먼저 대답해 보세요.');
       add('[data-quiet]',start?'말이 막혔다면':'잠깐 기다려 보기',start?'여기를 눌러도 대화가 이어져요. 서아의 다음 말을 읽어 보세요.':'새로운 말을 덧붙이지 않고 기다렸을 때 서아가 어떻게 말을 잇는지 살펴보세요.');
       add('[data-review]','여기까지 돌아보기','두 번 나눈 말로도 돌아볼 수 있어요. 한 번 더 답하면 돌아보기가 저절로 열려요.');
       add('.fw-consent','AI 사용은 선택이에요','표시하면 이 연습의 장면과 대화가 외부 AI에 전송돼요. 실제 사연은 빼고, 원하지 않으면 빈칸으로 두세요.');
       add('.fw-history summary','앞선 대화 읽기','눌러서 그전에 주고받은 말을 다시 볼 수 있어요.');
       add('[data-off]','AI를 끄려면','이후에는 기기 안에서 미리 쓴 대사로 이어 가요.');
     }
   }else if(find('.practice,.pr-frame')){
     practice();
   }else if(find('#sheet,.simple-menu,.story-index,.season-select')){
     menu();
   }else if(find('#viewer,.zoom-tools')){
     add('[data-scale="1"]','더 크게 보기','보고 싶은 곳에 두 손가락을 대고 벌려 보세요. 더하기를 눌러도 커져요. 커진 그림은 한 손가락으로 움직여 보세요.');
     add('[data-scale="-1"]','크기 줄이기','두 손가락을 오므리면 작아져요. 빼기를 누르면 한 단계씩 줄어들어요.');
     add('[data-dismiss]','그림 닫기','닫으면 보던 화면으로 돌아가요.');
   }else if(find('#journey')||page==='training'){
     journey();
   }else if(find('.st-list')||find('nav.st-stories')){
     stepList();
   }else if(find('.fl-watch')){
     const playing=!!find('.fl-toggle.running');
     add('.fl-controls .icon-btn',playing?'잠깐 멈추기':'영상 재생하기',playing?'한 번 누르면 멈추고 한 번 더 누르면 이어져요. 마지막에 어떤 말이 나오는지 살펴보세요.':'여기를 눌러 자막을 읽어 보세요. 영상이 끝나면 답할 차례예요.');
     add('[data-move="text"],[data-fl="read"]','글로 천천히 읽기','영상이 안 나오거나 글이 더 편하면 여기를 누르세요. 같은 장면을 읽고 대답할 수 있어요.');
     fl('resume','연습 이어 가기','다시 보기를 마치고 쓰던 화면으로 돌아가요.');
     add('.fl-sound','현장음 켜고 끄기','현장음이 없어도 자막으로 대화를 따라갈 수 있어요.');
   }else if(find('.st-session')){
     steps();
   }else if(find('#mentor')){
     mentor();
   }else if(find('#film')){
     film();
   }else if(find('.pair')){
     pair();
   }else if(find('.listening')){
     talk();
   }else if(find('.reaction-deck')){
     add('[data-deck-mind][aria-pressed="false"]','다른 마음을 골라 보세요','같은 질문도 여러 이유로 할 수 있어요. 마음을 바꿔 보고 어떤 말이 달라졌는지 읽어 보세요.');
     add('[data-variant][aria-pressed="false"]','대답 바꿔 보기','다른 번호를 눌러 같은 아이가 어떻게 말을 잇는지 비교해 보세요. 실제 반응은 다를 수 있어요.');
     add('.react-coach summary','해설 펼치기','내가 들었던 말과 해설이 어떻게 다른지 살펴보세요.');
     add('.direct-practice','직접 해 보기','같은 질문에 내 말로 답할 수 있어요.');
   }else if(root.matches?.('.sunday-prep')){
     // Match the destination, so a reordered list still gets the right example.
     function prepare(path,title,text,more){
       const el=first('.link-list a[href*="/'+path+'.html"]');
       if(el)stops.push({el,title,text,more});
     }
     prepare('next-week','못다 한 말이 있나요?',
       '아이의 질문을 이름 없이 적어 보세요. 다음 주일에 다시 말을 꺼낼 첫마디를 함께 준비해요.',
       '“지난주에 네가 콩이 이야기를 해 줬잖아. 오늘도 그 얘기 조금 더 해 볼까?” 아이가 고개를 저으면 다음에 이야기해도 괜찮다고 해 주세요.');
     prepare('lesson','공과에 쓸 그림 찾기',
       '공과책에서 성경 장절만 찍거나 직접 입력해 보세요. 본문에 어울리는 그림과 이야기를 찾아드려요.',
       '‘요한복음 1:1~14’를 입력하고 ‘자료 찾기’를 눌러 보세요. 그림 한 점을 고른 뒤 “어디가 제일 먼저 눈에 들어오니?” 하고 물어보세요.');
     prepare('library','어떤 자료가 좋을까?',
       '‘내 상황에서 찾기’를 눌러 비슷한 고민을 골라 보세요. 도움이 될 책과 영상, 강의를 소개해요.',
       '믿지 않는 가족과 대화할 일이 있다면 그 상황을 골라 보세요. 자료를 추천한 이유를 읽고, 우리 가족에게 맞는 한 편부터 시작해 보세요.');
   }else if(find('.hero.home')){
     add('.story-cover [data-day-open]','오늘은 여기서 시작해요','여기를 누르면 아이의 질문이 나와요. 잠깐 생각한 뒤 평소에 할 것 같은 대답을 골라 보세요.');
     add('.jr-entry','실전을 반복하려면','같은 원칙을 다른 상황에서 다시 연습할 수 있어요.');
     add('.step-due,.step-join','천천히 배우고 싶다면','예시와 함께 시작해서 나중에는 혼자 답해 봐요. 끝낸 단계는 다음 날 새 질문으로 복습할 수 있어요.');
     add('.mt-launch','실전 대화 한 편','영상 속 아이가 말을 마치면 첫마디를 적거나 골라 보세요. 아이가 되물을 때와 다음에 만날 때까지 연습해요.');
     add('.fl-card[aria-hidden="false"]','다른 영상 찾아보기','사진을 옆으로 밀어 한 편을 골라 보세요. 영상을 보고 내 문장 한 구절을 짚어 볼 수 있어요.');
   }else if(find('.mt-library')){
     add('.mt-launch','오늘의 실전 한 편','사진이나 제목을 누르면 실전 연습이 열려요. 첫마디부터 그다음 만남까지 함께 연습해 봐요.');
     add('.step-due,.step-join','예시부터 배우기','혼자 답하기 어렵다면 한 단계씩 해 보세요.');
     if(find('.mt-groups'))add('.mt-groups a','주제로 고르기','이런 주제를 누르면 그 안에서 여러 상황을 골라 볼 수 있어요.');
     else add('.mt-scenes a','상황 고르기','해 보고 싶은 대화를 누르세요. 글로 읽거나 영상으로 본 다음 대답할 수 있어요.');
     add('.mt-root','다른 주제 찾기','여기를 누르면 실전 대화 주제 목록으로 돌아가요.');
   }else if(find('.fl-library')){
     add('.fl-card[aria-hidden="false"]','영상 열기','사진이나 제목을 누르면 영상 연습이 열려요. 사진을 옆으로 밀면 다른 장면도 볼 수 있어요.');
     add('.fl-topics','주제 먼저 고르기','비슷한 질문을 모아서 볼 수 있어요.');
     add('.fl-groups [open] [data-chapter]','대화 고르기','아이의 질문을 읽고 연습하고 싶은 장면을 눌러 보세요.');
     add('.fl-groups details:not([open]) summary','주제 펼치기','제목을 누르면 그 주제로 연습할 수 있는 질문이 나와요.');
     add('.fl-browse-one','한 편씩 보기','그림을 옆으로 넘기며 연습할 영상을 고를 수 있어요.');
   }else{
     resources();
   }
   // Avoid aiming at an unrelated button when the page is still changing.
   if(!stops.length)add('.empty .btn','목록으로 돌아가기','눌러서 다른 항목을 찾아보세요.');
   return stops;

   function journey(){
     const stage=find('#journey')?.dataset.at;
     if(first('#journey #mt-line')){
       add('#journey #mt-line',stage==='second'?'두 번째 말 건네기':'내 말로 한마디','방금 들은 말에 평소 말투로 답해 보세요. 실제 이름이나 연락처는 적지 마세요.');
       add('[data-j="advance"]','다 썼다면',stage==='second'?'여기를 누르면 두 번의 대답을 함께 돌아볼 수 있어요.':'짧아도 괜찮아요. 한 번 읽어 보고 누르면 이어지는 말이 나와요.');
       add('[data-j="spoken"]','직접 말해 봤다면','입력하지 않고 입으로 연습한 분은 이쪽을 누르세요. 목소리는 녹음하지 않아요.');
       add('[data-j="pause"]','말없이 기다렸다면','더 말하지 않고 기다린 것도 대답이 될 수 있어요. 기다리기로 했다면 여기를 누르세요.');
     }else if(stage==='index'){
       add(first('.jr-hero .jr-start')||first('.jr-hero'),'여기서 시작해요','이번에 해 볼 연습을 확인해 주세요. 한 번에 한 장면이면 충분해요.');
       add('.jr-curriculum summary','2주 일정 살펴보기','여기를 펼쳐서 미리 연습해 봐도 원래 진도는 그대로예요.');
       add('.jr-pair','함께 할 분이 있다면','휴대폰 한 대로 연습 전과 두 주 뒤의 대화를 비교해 볼 수 있어요.');
       add('.jr-list a','한 사람의 이야기 따라가기','여기서는 첫 장면부터 일주일 뒤의 만남까지 연습할 수 있어요.');
     }else if(stage==='review'){
       add('.jr-review .jr-coach','한 가지씩 살펴봐요','내가 한 말과 아래 안내를 함께 읽어 보세요. 직접 말한 분은 방금 했던 말을 떠올려 보세요.');
       add('.jr-review details summary','다른 말과 비교하기','내가 먼저 생각한 다음 펼쳐 보세요. 여러 대답 중 한 가지예요.');
       add('.jr-edit','한마디를 고치려면','바꿔 보고 싶은 말 아래의 버튼을 눌러 다시 답해 보세요.');
       add('.jr-rating','오늘은 어떠셨어요?','점수를 매기지 않아요. 각 선택지 아래의 다음 일정을 보고 오늘 느낀 만큼만 골라 주세요.');
       add('[data-j="complete"]','연습을 마치려면','두 대답을 다 살펴봤다면 이 연습을 마쳐도 괜찮아요.');
     }else{
       add('.jr-done a[href="#training"]','연습 목록으로','여기를 누르면 다른 장면이나 다음 일정을 볼 수 있어요.');
       add('.jr-done a[href="#today"]','오늘은 여기까지','더 연습하지 않고 첫 화면으로 돌아가려면 여기를 누르세요.');
       add('.jr-options','내가 했을 법한 말','지금 내 생각이나 행동과 가장 가까운 것을 하나 골라 주세요.');
       add('.jr-pad .jr-entry','첫 장면으로','처음 만나는 장면을 먼저 연습해 보세요.');
     }
     add('#journey header a,#journey header button','연습에서 나오려면','화면 위쪽에서 연습을 닫거나 이전 화면으로 돌아갈 수 있어요.');
   }

   function stepList(){
     add('nav.st-stories a','아이의 이야기 고르기','그림을 하나 누르면 그 아이와 대화를 시작해요. 옆으로 넘기거나 ‘모두 보기’를 누르면 다른 아이도 만날 수 있어요.');
     add('.jr-entry','실전 반복 연습','이곳을 누르면 다른 상황에서 같은 원칙을 다시 연습할 수 있어요.');
     add('.st-list > .step-due','새 질문으로 복습하기','지난번에 해 본 대화와 비슷한 새 질문이에요. 예시를 다시 읽기 전에 첫마디부터 떠올려 보세요.');
     const open=Array.from(root.querySelectorAll('.st-topic[open]')).filter(visible);
     const current=typeof local==='object'&&local?.currentStep;
     const entries=Array.from(root.querySelectorAll('.st-entry')).filter(visible);
     const preferred=current&&entries.find(a=>a.getAttribute('href')==='#steps/'+current);
     const group=preferred?.closest('.st-topic')||open.find(t=>t.getBoundingClientRect().bottom>80)||open[0];
     if(group){
       const levels=Array.from(group.querySelectorAll('.st-entry'));
       const show=[
         ['1단계부터 해 볼까요?','이 칸을 눌러 예시를 먼저 읽어 보세요. 같은 뜻을 평소 쓰는 말로 바꿔 보면서 시작해요.'],
         ['2단계는 혼자 답해요','아이의 질문에 먼저 답해 보세요. 막히면 그 화면에서 힌트를 열 수 있어요.'],
         ['3단계는 한 번 더 생각해요','아이의 반응에 맞춰 내 말을 고치거나 대화를 마무리하는 연습이에요.']
       ];
       if(preferred&&levels.indexOf(preferred)>0)add(preferred,'여기서 이어 갈까요?',show[levels.indexOf(preferred)]?.[1]||'이 단계를 눌러 연습을 이어 가세요.');
       levels.forEach((el,i)=>{if(show[i])add(el,...show[i])});
     }
     add('.st-topic:not([open]) > summary','주제 바꾸기','그림 옆의 주제 이름을 누르면 그 아래에 세 단계가 펼쳐져요. 한 번에 한 장면씩 해 보세요.');
   }

   function steps(){
     const stage=find('.st-session').dataset.at?.replace(/^steps-/,'');
     const active=typeof Steps!=='undefined'&&Steps.context?.();
     const data=active?.key===id?active:typeof Steps!=='undefined'?Steps.find?.(id):null;
     const name=data?.name||'아이',story=name+'의 뒷이야기';
     const coach=typeof STEP_STORIES!=='undefined'&&STEP_STORIES[id]?.coach;
     const meeting=typeof STEP_STORIES!=='undefined'&&STEP_STORIES[id]?.meeting;
     const written=id==='choice-3';
     const quiet=first('[data-step-act="quiet"]');
     const actOnly=quiet&&(written||id==='loss-3'&&/듣기/.test(quiet.textContent));
     const actText=data?.stay?data.stay.lead:written?'답장 대신 행동으로 부탁을 들어주기로 했다면 여기를 누르세요.':actOnly?name+' 곁에서 함께 듣기로 했다면 여기를 누르세요. 말없이 기다리는 것도 대답이 될 수 있어요.':'말 대신 행동으로 대화를 마치려면 이쪽을 누르세요.';
     const title=first('[for="st-line"]')?.textContent;
     const progress=first('[data-step-act="submit"]')?.textContent;
     const n=id?.slice(-1);
     const focus=first('.mt-coach p')?.textContent;
     if(stage==='direction'){
       add('.mt-choices','내 첫마디 돌아보기','방금 내가 한 말에 가장 가까운 쪽을 골라 보세요. 같은 말에도 여러 반응이 나올 수 있어요.');
       arrow('path-other','다른 말로 답했다면','여기를 누르면 여러 반응 중 하나가 나와요. 이번에 받은 말에 맞춰 다시 답해 보세요.');
     }else if(stage==='ending'){
       add('.fl-letter h2',story,'대화에서 직접 들은 내용과 여기서 처음 알게 된 내용을 구별해 보세요.');
       if(first('.st-wait summary'))add('.st-wait summary',coach?.extraTitle||'기다리는 동안에도 할 수 있는 말',coach?.waiting||'한마디를 먼저 떠올린 다음에 예시를 열어 보세요.');
       if(first('.st-references summary')&&STEP_STORIES[id]?.guidance)add('.st-references summary','도움을 청하려면','아이와 함께 할 수 있는 일과 도움을 청할 곳을 살펴보세요.');
       arrow('meeting',meeting?.title||(id==='trust-3'?'교사 모임에서 답하기':'부장 선생님의 말 듣기'),'아이와 나눈 대화를 떠올리며 그다음에 할 행동을 골라 봐요.');
       arrow('complete','여기서 마치기','이번 연습을 마치고 다음에 해 볼 일을 확인해요.');
       arrow('another','다른 전개 만나기','같은 첫마디 뒤에 다른 반응이 나오면 어떻게 할지 연습해요.');
     }else if(stage==='meeting'){
       const hint=coach?.meeting||(id==='table-3'?'식판을 들기 전에, 다은이가 앉을 수 있는 곳을 어떻게 알 수 있을까요?':id==='forgive-3'?'주보에 실어도 되는지와 친구들 사이에서 벌어진 일, 각각 누구에게 어떻게 확인할까요?':id==='noise-3'?'다른 어른이 다시 앞자리로 부르면 누가 그 부탁을 거절해야 할까요?':id==='trust-3'?'다른 선생님들에게 꼭 전할 내용과 아이가 맡긴 이야기를 구분해 보세요.':'처음 그 자리에 있던 사람들이 다음에는 어떤 설명을 듣게 될지 떠올려 보세요.');
       add(first('.mt-choices')||first('button[data-step-act^="meeting-"]'),'선생님의 다음 행동','이 자리에서 실제로 할 법한 행동을 한 가지 고르세요. 고른 뒤 어떤 일이 이어지는지 볼 수 있어요.',hint);
     }else if(stage==='result'||stage==='decision'){
       add(first('.st-aftermath')||first('.mt-coach'),'내 선택 뒤에 생긴 일','방금 한 선택으로 달라진 점이 있나요? 선생님이 한 번 더 챙길 일도 생각해 보세요.');
       arrow('complete','이번 연습 마치기','여기를 누르면 지금까지 한 연습을 마무리해요.');
       if(first('.st-rehearse summary'))add('.st-rehearse summary','한마디를 더 연습해요','먼저 내 말로 해 보고 예시를 열어 보세요. 일주일 뒤 이야기는 위에서 고른 대처에 따라 이어져요.');
       arrow('meeting',meeting?'다른 대처 살펴보기':'교사 모임 다시 해 보기','다른 선택을 해 보고 다음 만남에 어떤 차이가 생기는지 살펴보세요.');
       arrow('another','다른 전개 만나기','같은 첫마디에 다른 반응이 오면 어떻게 할지 연습해요.');
     }else if(stage==='boundary'){
       if(quiet)add(quiet,quiet.textContent.trim(),actText);
       arrow('close',data?.stay?.say||'짧게 한마디 하려면',data?.stay?data.stay.cue:written?'마지막 문자를 다시 읽고, 답장이 필요한지부터 살펴보세요.':'여기를 누르면 짧게 대화를 마치는 연습을 해요.');
       arrow('repair','거두고 싶은 말이 있다면','앞서 한 말 중 짚고 넘어갈 부분이 있나요? 다음 칸에서 그 부분만 짧게 바로잡을 수 있어요.');
     }else if(stage==='review'){
       const turn=Number(find('.st-session').dataset.turn);
       const title=['첫마디 돌아보기','두 번째 대답 돌아보기','마지막 말과 행동 돌아보기'][turn]||'내 대답 돌아보기';
       const cue=first('.st-question #st-q')?.textContent.trim()||data?.check?.[turn]||'아이의 말을 다시 읽고 내가 한 말이나 행동을 떠올려 보세요.';
       const criterion=first('.st-check [data-mark="unsure"]')||first('.st-check [data-criterion]');
       const previous=turn>0?' 위쪽 화살표로 앞선 대답도 볼 수 있어요.':'';
       const firstCue=coach?.first||{
         'table-3':'다은이는 벌써 두 번 물어봤어요. 이번엔 누가 짝을 찾는지 내 말에서 짚어 보세요.',
         'forgive-3':'하린이가 처음 물은 건 “걔한테는 뭐라고 하셨어요?”예요. 지금까지 내가 한 일을 말한 부분이 있나요?',
         'noise-3':'소리에서 벗어나려면 태윤이가 지금 어디로 가면 될까요? 어른이 먼저 할 수 있는 일을 짚어 보세요.',
         'evidence-3':'왜 믿느냐고 물었어요. 어떤 말이 내게 믿을 만했는지 한 가지만 짚어 보세요.',
         'care-3':'내가 믿는 내용과 내가 알 수 있는 일을 나눠서 말한 부분을 찾아보세요.',
         'trust-3':'무슨 일에 대해 미안한지 현우가 내 말에서 알 수 있을까요?',
         'loss-3':'서아가 맨 처음 물은 말에 내가 어떻게 답했는지 한 구절만 짚어 보세요.',
         'choice-3':'이 문자대로라면 도윤이가 혼자서도 기타를 찾아갈 수 있을까요?',
         'science-3':'내가 직접 확인한 게 무엇이었는지 짚은 부분을 찾아보세요.'
       }[id];
       const help=turn===0&&firstCue?firstCue:cue;
       add(first('.st-marks')||criterion?.parentElement||criterion||first('.st-check'),title,help,'‘잘 모르겠어요’를 누르면 두 예시가 펼쳐져요. 선택은 건너뛰어도 돼요.'+previous);
       add(first('.st-compare summary')||first('.st-example summary'),'두 예시로 이해하기','두 가지를 천천히 읽어 보세요. 아이의 입장에서 어떤 차이가 있을까요? 아래에 짧은 설명도 있어요.');
       arrow('revise','이 대답만 바꿔 보려면','방금 살펴본 말이나 행동을 조금 다르게 연습해 보세요.');
       arrow('review-next','다음 말 살펴보기','여기를 누르면 이어서 한 말이나 행동을 돌아봐요.');
       arrow('ending',story,'여기를 누르면 '+story+'를 읽을 수 있어요.');
       arrow('complete','이대로 마쳐도 돼요','여기를 누르면 이번 단계를 마쳐요.');
     }else if(stage==='done'){
       add('.mt-pad h2','오늘 배운 한 가지','다음에 만났을 때 해 볼 행동을 한 가지 떠올려 보세요. 여기서 오늘 연습을 마쳐도 좋아요.');
       add('a[href^="#training"]','며칠 뒤 다시 연습하기','새로운 상황에서 같은 원칙을 써 보고 싶을 때 눌러 주세요.');
       add('.step-due','복습할 준비가 됐어요','다른 질문을 들었을 때도 같은 방법을 쓸 수 있을지 해 보세요.');
       arrow('another','다른 전개 만나기','같은 첫마디에 다른 반응이 나오면 어떻게 할지 연습해요.');
       add('.mt-pad a.btn','다음 연습 열기','더 해 보고 싶을 때 누르세요. 남아 있는 단계로 넘어가요.');
       add('.mt-pad a[href="#today"]','오늘은 여기까지','연습을 닫고 오늘의 질문으로 돌아가요.');
     }else if(stage==='look'){
       add('.mt-coach','한 가지 확인해요','내가 한 말 중 이 안내와 이어지는 부분이 있었는지 생각해 보세요.',data?.transferCue);
       if(first('.st-compare summary'))add('.st-compare summary','두 대답 비교하기',coach?.review||'두 선생님이 도와주려고 해요. 아이가 다시 설명하거나 부탁해야 할 일이 남았는지 살펴보세요.');
       arrow('redo','같은 질문에 다시 답하기','한마디를 바꿔 보고 싶으면 여기를 누르세요.');
       arrow('reviewed','복습을 마치려면','여기를 눌러 이번 복습을 마무리하세요.');
     }else{
       const repairing=stage==='third'&&!!first('.mt-pad>.mt-stage');
       if(actOnly)add(quiet,quiet.textContent.trim(),actText);
       const lead={
         first:n==='1'?'예시에 나온 말 중 한 구절을 내 말투로 바꿔 적어 보세요.':written?name+'의 문자를 다시 읽고 평소처럼 답장을 적어 보세요.':'첫마디를 한 문장만 적어 보세요. '+name+'의 말 중 어디에 먼저 답하고 싶으세요?',
         second:written?'방금 온 문자에서 달라진 부분에 답해 보세요.':'처음과 달라진 말이 있나요? 이번에 들은 말에 짧게 답해 보세요.',
         third:data?.stay?data.stay.lead:repairing?'무슨 말을 거두고 싶은지 짚어 주세요. 짧은 한마디면 충분해요.':written?'추가 답장이 필요 없는 문장으로 마쳐 보세요.':'마지막으로 들은 말을 떠올리며 대화를 마칠 한마디를 적어 보세요.',
         edit:'다시 말하고 싶은 부분만 바꿔 보세요. 고친 말을 확인하면 방금 보던 대답으로 돌아가요.',
         new:'새로운 질문이에요. 전에 했던 말을 찾아보지 않고 이번 상황에 맞게 한마디 적어 보세요.'
       };
       const hints={first:data?.hint,second:data?.check?.[1],third:data?.check?.[2],new:data?.transferCue,edit:focus};
       if(first('.st-message'))add('.st-message',coach?.messageTitle||'메시지 옆의 숫자 1',coach?.message||'메시지를 누가 보냈고 어떤 답이 왔는지 살펴보세요.');
       if(first('.st-footnote summary'))add('.st-footnote summary','같이 읽어 볼까요?','여기를 누르면 민재가 밑줄 친 내용과 ‘사본’의 뜻을 볼 수 있어요. 천천히 읽고 내 말로 답해 보세요.');
       if(stage==='first'&&n==='1')add('.mt-coach p:last-child','예시를 먼저 읽어요','선생님이 건넬 수 있는 말 한 가지예요. 내 입에 맞는 표현 하나만 찾아보세요.',data?.hint);
       add('#st-line',actOnly?'다른 방법을 생각했다면':stage==='edit'?'한마디 고치기':'이 칸에 적어 보세요',actOnly?'직접 하고 싶은 말이나 행동을 짧게 적어 보세요.':lead[stage]||title||'떠오르는 말을 짧게 적어 보세요.',hints[stage]);
       if(stage==='first'&&n==='2')add('.mt-pad details summary','막히면 여기서 힌트를 봐요','한 번 눌러서 어떤 말을 먼저 받아 주면 좋을지 살펴보세요.',data?.hint);
       if(quiet)add(quiet,quiet.textContent.trim(),actText);
       arrow('submit',progress||'다음으로','다 적었다면 눌러 주세요. 입력한 말은 이 연습을 닫으면 사라져요.');
       arrow('oral','글 쓰기가 불편하다면',written?'입력 없이 연습했다면 여기를 누르세요.':'입으로 연습했다면 여기를 누르세요. 목소리를 녹음하지 않아요.');
     }
   }


   function mentor(){
     const stage=find('#mentor').dataset.at;
     const m=typeof MENTOR_CASES==='undefined'?null:MENTOR_CASES[id];
     const tip=typeof MENTOR_PAUSES==='undefined'?null:MENTOR_PAUSES[id]?.[1];
     const next=()=>id==='origins'
       ?move('later','옆 선생님의 말 듣기','이번에는 수아 앞에서 다른 선생님과 이야기를 나눠요.')
       :move('later',id==='trust'||id==='exit'?'교사 모임으로':'다음 만남으로','앞서 한 말을 떠올리고 그 뒤에 어떻게 행동할지 골라 봐요.');
     if(stage==='first'){
       move('write','먼저 내 말로 답해 볼까요?','여기를 누르면 첫마디를 적을 수 있어요. 상대가 어떤 말부터 듣고 싶은지 생각해 보세요.',tip);
       move('choices','글로 쓰기 어렵다면','몇 가지 예시가 나와요. 내가 할 것 같은 말 하나를 골라 연습할 수 있어요.');
       add('.mt-pad details summary','상황 확인하기','영상 앞부분이 기억나지 않으면 여기를 펼쳐 읽어 보세요.');
     }else if(stage==='pressure'){
       add('#mt-line','동료에게 건넬 말','지금 같은 자리에 있는 어른에게 직접 말하듯 적어 보세요. 아이에게 한 약속이 있다면 함께 떠올려 보세요.');
       add('[data-move="pressure-submit"],[data-move="handle"]','적은 말 확인하기','한마디를 적었으면 여기를 눌러 돌아보세요.');
       add('[data-move="pressure-aloud"],[data-move="say"]','말로 연습했다면','직접 말한 뒤 적지 않고도 이어갈 수 있어요.');
     }else if(stage==='reply'){
       add('#mt-line','현우에게 한마디 더','현우가 마지막으로 한 말을 짚고, 바로 그 말에 답해 보세요.');
       move('reply-submit','내 말 돌아보기','적은 한마디와 함께 확인할 점을 볼 수 있어요.');
       move('reply-aloud','말로 연습했다면','입으로 답했다면 적지 않고 눌러도 괜찮아요.');
     }else if(stage==='reply-check'||stage==='pressure-check'){
       add('.mt-coach','한 가지씩 살펴요','방금 건넨 말이 이 질문에 답하는지 생각해 보세요.');
       add('.mt-pad details summary','한마디 예시 보기','내가 한 말과 비교해 보고 싶을 때 여기를 펼쳐 보세요.');
       move('meeting','저녁 모임으로','다른 선생님들과 있을 때 어떻게 할지 연습해요.');
       next();
       move(stage==='reply-check'?'reply':'repeat-pressure','다시 답해 보려면','방금 연습한 순간으로 돌아가 한마디를 바꿔 볼 수 있어요.');
     }else if(stage==='decision'){
       add('.mt-choices','어떻게 하시겠어요?','동료와 이야기한 다음 실제로 할 행동을 한 가지 골라 보세요.');
     }else if(stage==='answer'){
       add('#mt-line','두 번째 대답 적기','상대가 방금 한 말을 다시 읽고, 예시를 보기 전에 내 말로 짧게 답해 보세요.');
       move('revise','내 말 돌아보기','적은 말과 함께 확인할 점을 살펴봐요.');
       move('aloud','말로 연습했다면','직접 말해 본 뒤 누르면 적지 않고도 돌아볼 수 있어요.');
     }else if(stage==='write'||stage==='rehearse'||stage==='retry'){
       const tips={
         write:'지금 바로 건넬 말을 한두 문장만 적으세요. 실제 이름과 사연은 빼 주세요.',
         rehearse:'두 번째 대답을 하기 직전이에요. 방금 들은 말에 다르게 답해 보세요.',
         retry:'같은 사람이 이번에는 다른 말을 꺼냈어요. 새로 들은 내용에 한마디 건네 보세요.'
       };
       add('#mt-line',stage==='write'?'내 첫마디 적기':'다시 답해 보기',tips[stage],stage==='write'?tip:stage==='retry'?m?.take:null);
       move('inspect','내 말 짚어 보기','적고 나서 여기를 누르면 이 기기에서 표현을 짚어 봐요. 이어지는 대화는 다음에 고르는 예시를 따라가요.');
       move('choices','예시로 시작하기','글을 쓰기 어렵다면 선생님이 건넬 만한 말을 골라 보세요.');
       add('[data-move="revise"],[data-move="compare"]','쓰고 나서 돌아보기','적은 한마디와 함께 확인할 점을 볼 수 있어요.');
       add('[data-move="aloud"],[data-move="spoken"]','말로 해 봤다면','직접 말해 본 뒤 누르면 적지 않고도 돌아볼 수 있어요.');
     }else if(stage==='inspect'){
       add('.mt-note','이 대목을 읽어 보세요','내가 쓴 말과 안내를 비교해 보세요. 일부 표현만 짚어서 내 뜻을 잘못 읽을 수도 있어요.',tip);
       move('match','이어 갈 대답 고르기','여기를 눌러 내 뜻에 제일 가까운 예시를 고르면 대화가 이어져요.');
       move('write','다시 쓰려면','아까 적은 말로 돌아가 원하는 부분을 고쳐 보세요.');
     }else if(stage==='choices'){
       add('.mt-choices','첫마디 고르기','평소에 건넬 법한 문장을 하나 누르세요. 고른 말에 따라 아이의 다음 말이 달라져요.',tip);
       add('.mt-pause summary','잠깐 마음 살피기','바로 대답하기 전에 내가 지금 서둘러 해결하려는 게 뭔지 생각해 보세요.');
       move('write','내 뜻에 맞는 말이 없다면','직접 한마디를 적는 화면에서 내 말로 바꿀 수 있어요.');
     }else if(stage==='second'){
       add('#mt-line','두 번째 대답 적기',id==='stop'?'여기서 어떻게 마칠지 말이나 행동으로 적어 보세요.':'첫마디에 이어 들은 말이에요. 예시를 펼치기 전에 내 말로 짧게 답해 보세요.');
       move('solo','내 대답 돌아보기','적은 말과 함께 스스로 확인할 점을 볼 수 있어요.');
       move('solo-aloud','직접 해 봤다면','입력하지 않고 연습했다면 이쪽을 누르세요.');
       add('.mt-turn:not([open]) summary','다음 대답 펼치기','어떻게 답할지 먼저 떠올리고 여기를 누르세요. 두 번째 대답을 골라 볼 수 있어요.');
       add('.mt-turn[open] .mt-choices','다음 대답 고르기','방금 들은 이야기에 맞춰 대답을 하나 눌러 보세요.');
       move('own-again','내 대답으로 돌아가기','직접 한 대답을 다시 살펴볼 수 있어요.');
       move('first-again','첫마디부터 바꾸기','대화가 엇갈렸다면 첫마디를 다시 골라 볼 수 있어요.');
     }else if(stage==='solo'){
       add('.mt-coach','내 말 돌아보기','내가 한 말과 이 질문을 함께 읽어 보세요. 채점하지 않아요.');
       next();
       move('rewrite-own','다시 답해 보려면','아까 연습한 순간으로 돌아가 한마디를 바꿔 보세요.');
       move('see-options','다른 대답과 비교하기','예시를 직접 골라 그 말에 이어지는 가상 대화를 볼 수 있어요.');
     }else if(stage==='review'||stage==='reflection'){
       add('.mt-coach','딱 한 군데만 살펴요','내 대답에서 상대가 다르게 들을 수 있는 표현을 하나 찾아보세요.');
       move('reply','현우에게 한마디 더','현우가 아직 궁금해하는 부분에 직접 답해 볼 수 있어요.');
       move('rehearse','다시 말해 보려면','상대가 되물은 순간으로 돌아가 한 문장을 바꿔 볼 수 있어요.');
       next();
       move('second-again','다른 대답으로 바꾸기','두 번째로 건넨 말만 바꿔 보고 이어지는 말을 비교해 보세요.');
     }else if(stage==='later'){
       add('.mt-choices','다음 행동 고르기','위 상황을 읽고 실제로 할 수 있는 행동을 하나 눌러 보세요. 상대에게 한 약속이 있었다면 함께 떠올려 보세요.');
     }else if(stage==='finish'){
       add('a[href^="#training"]','실전 반복 연습','비슷한 일이 다시 생기면 어떻게 할지 연습해요.');
       add('.mt-safety','먼저 확인해 주세요','이 상황에서 어른이 함께 살펴야 할 점을 먼저 읽어 주세요.');
       add('.mt-coach','다음에 해 볼 일','이 중 실제로 해 볼 행동 하나를 기억해 두세요. 오늘 연습은 여기까지 해도 괜찮아요.',m?.try);
       move('retry','새 한마디에 도전하기','비슷한 상황에서 다른 말이 나오면 어떻게 답할지 연습해 볼 수 있어요.');
       add('.mt-pad details summary','처음부터 돌아보기','눌러서 처음에 고른 대답과 이어진 말을 함께 읽어 보세요.');
     }else if(stage==='compare'){
       add('.mt-pad h2','이번엔 무엇이 달라졌나요?','처음 했던 말과 이번 말을 떠올리고 달라진 점 하나를 짚어 보세요.',m?.take);
       add('.mt-pad details summary','또 다른 예시','다른 사람이라면 어떻게 답할지 한 가지 예를 볼 수 있어요.');
       move('retry','다시 답하고 싶을 때','조금 다르게 해 보고 싶은 부분만 고쳐 보세요.');
       add('.mt-pad a[href="#today"]','오늘 연습 마치기','오늘의 질문으로 돌아가요.');
     }
   }

   function film(){
     const f=find('#film'),stage=f.dataset.step,key=f.dataset.id||id;
     const tips={pet:'서아가 마지막에 물은 건 목줄 소리를 계속 내도 되는지예요. 그 부탁에 먼저 답해 볼까요?',hypo:'현우가 “제가 해야 돼요?” 하고 다시 물은 부분에 답해 보세요.'};
     const tip=tips[key]||(typeof FILM_BOOK!=='undefined'&&FILM_BOOK.stories?.[key]?.tryOne);
     if(stage==='read'){
       add('.fl-read > div:last-child p:not(.fl-tag)','마지막 말에 귀 기울여요','서로 주고받은 대화예요. 처음 질문에서 마지막 말로 오면서 달라진 부분을 찾아보세요.',tip);
       fl('resume','이제 내 차례예요','여기를 누르면 마지막 말에 내가 직접 답할 수 있어요.');
     }else if(stage==='write'){
       const editing=!!find('[data-fl="retrieve"]');
       add('#fl-own',editing?'한마디 다듬기':'여기에 한마디만',editing?'처음 한 말에서 표현 하나만 골라 바꿔 보세요.':'위에 나온 마지막 말에 평소 쓰는 말투로 짧게 답해 보세요.',editing?first('.fl-tip')?.textContent:tip);
       fl('coach',editing?'두 문장 비교하기':'내 문장 짚어 보기','다 적고 나서 눌러 주세요. 기기에서 문장의 한 부분을 짚어 안내해요.');
       fl('sample','글쓰기가 어렵다면','입력 칸을 비워 두고 누르면 미리 준비한 문장으로 먼저 해 볼 수 있어요.');
       fl('retrieve','처음 답한 말 다시 쓰기','이 칸에 처음 쓴 문장을 불러와 일부만 바꿀 수 있어요.');
     }else if(stage==='result'){
       const replies=Array.from(root.querySelectorAll('.fl-reply p:not(.fl-tag)')).filter(visible);
       add(replies.at(-1),'이 말이 어떻게 들릴까요?','내가 했던 말과 그 아래 설명을 비교해 보세요. 내가 전하려던 뜻과 같은가요?');
       if(replies.length>1)add(replies[0],'처음 했던 말과 비교하기','어느 부분을 바꿨는지 짚어 보세요. 듣는 사람에게 어떤 차이가 있을까요?');
       fl('correct','내 뜻과 다르다면','여기를 누르면 내가 어떤 뜻으로 답했는지 직접 골라 바꿀 수 있어요.');
       fl('revise','한 구절 바꾸기','마음에 남는 부분 하나만 내 말투로 다시 적어 보세요.');
       fl('finish','뒷이야기를 읽으려면','질문을 꺼내기 전에 어떤 일이 있었을지 짧은 이야기를 읽어 보세요.');
     }else if(stage==='correct'){
       add('.fl-choose','내가 전하려던 뜻 찾기','내 의도에 가장 가까운 문장을 골라 주세요. 고른 뜻에 맞춰 다시 살펴봐요.');
       fl('result','그대로 돌아가기','바꾸지 않고 앞선 코칭을 다시 봐요.');
     }else if(stage==='demo'){
       fl('show','한마디 먼저 떠올리세요','잠시 생각한 다음 눌러 보세요. 같은 상황에 건넬 수 있는 예시가 나와요.');
       fl('revise','내 말투로 바꿔 보기','제안에서 마음에 드는 부분을 골라 평소 말투로 바꿔 보세요.');
       fl('result','내 문장 다시 보기','조금 전에 쓴 말과 안내를 다시 확인해 보세요.');
     }else if(stage==='challenge'){
       add('#fl-next','한마디 더 건네기','새로 들은 말에 답해 보세요. 내 말투로 한마디만 적어도 괜찮아요.');
       fl('look','적은 다음 돌아보기','방금 쓴 말과 함께 확인할 점이 나와요.');
       fl('oral','말로 해 보셨다면','소리 내어 연습했다면 글로 적지 않고 이어 가도 돼요.');
     }else if(stage==='reflection'){
       add('.fl-take','하나만 짚어 보세요','내가 한 말에서 여기 나온 점을 어떻게 표현했는지 떠올려 보세요.');
       add('.fl-about summary','예시 열기','어떻게 바꿔 말할지 고민될 때 한 가지 예를 보세요.');
       fl('push','한마디만 고치기','같은 질문에 조금 다르게 답해 볼 수 있어요.');
     }else if(stage==='end'){
       add('.fl-protect','먼저 읽어 주세요','이 상황에서 특별히 조심할 점을 확인해요.');
       add('.fl-take','하나만 기억해요','다음에 비슷한 질문을 들으면 해 보고 싶은 일을 한 가지 떠올려 보세요.');
       fl('push','다음 말에 답하기','한 번 더 연습하고 싶을 때 누르세요. 같은 대화에서 질문이 하나 더 이어져요.');
       add('a[href^="#training"]','서아와 다시 연습하기','이 장면에서 연습한 내용을 한 번 더 써 보세요.');
       add('.fl-expert','참고 영상 보기','이 주제를 더 살펴보고 싶을 때 눌러 주세요. 다른 사이트가 새 창으로 열려요.');
     }
   }


   function practice(){
     const frame=find('.practice')||root,stage=frame.dataset.step;
     const ask=()=>add('.pr-options','한 가지 골라 보세요','실제로 할 것 같은 말 하나를 누르세요. 고른 대답에 따라 이야기가 이어져요.');
     switch(stage){
       case 'welcome':
         pr('start-first','첫 장면 시작하기','서아의 말이 끝나면 첫마디를 떠올려 보세요. 바로 답하지 못해도 괜찮아요.');
         break;
       case 'timed':case 'opening':
         pr('pause',frame.classList.contains('pr-paused')?'이어서 보세요':'잠깐 멈출 수 있어요','이 버튼으로 멈추거나 이어서 볼 수 있어요. 서두르지 않아도 괜찮아요.');
         pr('all','시간을 더 쓰려면','질문을 한 번에 읽고 준비가 되면 직접 3초를 시작할 수 있어요.');
         pr('count','준비됐다면','여기를 누르면 3초를 세요. 그동안 첫마디를 떠올려 보세요.');
         pr('skip','바로 대답을 고르려면','시간을 재지 않고 예시를 읽어 볼 수 있어요.');
         break;
       case 'reflect':
         add('#pr-writing','나온 그대로 적어 보세요','아이에게 한 첫마디를 잠깐 메모하세요. 떠오르지 않으면 비워 둬도 돼요.');
         pr('compare','예시를 보려면','여기를 누르고 내 말과 가까운 대답을 골라 보세요.');
         pr('repeat','다시 시작하려면','같은 질문을 듣고 첫마디를 다시 연습해요.');
         break;
       case 'day-start':case 'choice':
         add('.pr-care','먼저 확인해요','이 상황에서 조심할 점이 있어요. 대답을 고르기 전에 먼저 읽어 주세요.');
         add('#pr-writing','먼저 메모해 보세요','한마디를 적은 뒤 예시에서 가장 비슷한 대답을 골라 주세요. 이어지는 대화는 고른 예시를 따라가요.');
         ask();
         if(!first('#pr-writing'))add('[data-pr="write"],[data-pr="scratch"]','직접 적고 싶다면','이 버튼을 누르면 메모할 칸이 열려요. 적은 뒤에는 예시도 하나 골라 주세요.');
         pr('timed','시간을 재고 해 보려면','아이의 말이 끝나면 3초 동안 내 첫마디를 생각해 보세요.');
         break;
       case 'day-follow':
         add('.day-speech h2','이제 새로 들린 말','아이의 다음 말 중 귀에 남은 표현을 하나 골라 보세요. 지금은 그 말에 어떻게 답할까요?');
         ask();
         pr('film-answer','직접 답해 보려면','한마디를 직접 쓰고 표현을 짚어 보는 연습으로 옮겨 가요.');
         pr('restart','처음으로 돌아가려면','첫 번째 대답부터 다르게 골라 볼 수 있어요.');
         break;
       case 'day-last':
         pr('letter','뒷이야기 열기','아이가 왜 처음에 그 질문을 했을지 한 가지 이야기를 읽어 봐요. 실제 마음은 사람마다 달라요.');
         pr('redo-second','두 번째 말 바꾸기','바로 전에 골랐던 말을 바꿀 수 있어요.');
         break;
       case 'day-read':
         pr('rehearse','이번엔 내 말로','아이가 다시 물어본 순간으로 돌아가 한마디를 직접 건네 보세요.');
         pr('alternate','다른 대답과 비교하기','이 말을 골랐다면 아이의 다음 말이 어땠을지 비교해 보세요. 한 번 더 누르면 처음 대답으로 돌아가요.');
         add('.day-try','기억할 한 가지','다음에 누군가 말을 걸면 해 보고 싶은 일을 하나만 떠올리세요.');
         break;
       case 'day-try':
         add('#day-writing','내 말로 바꿔 보세요','이번에는 어떤 말을 건네고 싶나요? 글로 적어도 좋고 직접 말만 해도 돼요.');
         pr('check-own','연습을 마쳤다면','고른 말과 직접 해 본 말에서 달라진 점을 함께 짚어 봐요.');
         break;
       case 'day-compare':
         add('.day-try','한 가지만 비교해요','처음 고른 대답과 이번 대답을 떠올려 보세요. 새로 담은 말이 있나요?');
         pr('rehearse','다시 연습하기','한마디를 조금 더 고쳐 볼 수 있어요.');
         pr('return','이야기로 돌아가기','뒷이야기와 이번 주에 해 볼 일을 다시 읽어 보세요.');
         break;
       case 'reply':
         add('.pr-answer h2','무슨 말이 남았나요?','내가 한 말 뒤에 이어진 반응이에요. 실제로도 이럴지 짐작하기 전에 방금 들은 말을 되짚어 보세요.');
         pr('unveil','해설을 바로 보려면','잠깐 기다리거나 여기를 누르면 해설이 나와요.');
         add('.pr-feedback .pr-note','어떻게 들렸을까요?','내 의도와 다르게 들릴 수 있는 부분을 하나만 찾아보세요.');
         pr('again','다른 대답 고르기','방금 질문으로 돌아가 다른 말을 골라 볼 수 있어요.');
         pr('next','계속하려면','다음 대화로 가거나 주고받은 말을 돌아봐요.');
         break;
       case 'review':
         add('.pr-note','한 가지 가능성이에요','이 장면에서 가정한 마음을 읽어 보세요. 실제로는 당사자에게 물어봐야 알 수 있어요.');
         add('.pr-fold[open] .pr-review-row','내 첫 대답','이 말을 듣고 상대는 어떻게 말을 이어 갔나요?');
       add('.pr-fold[open] .pr-review-row + .pr-review-row','두 번째 대답','처음 한 말과 무엇이 달라졌나요?');
       add('.pr-fold:not([open]) summary','다시 읽어 보기','펼치면 대화나 함께 볼 자료를 다시 읽을 수 있어요.');
         pr('retry','한 번 더 연습해요','같은 상황을 다시 만나면 어떤 말을 먼저 할지 연습해 봐요.');
         add('.pr-actions [data-pr="close"]','연습 마치기','여기를 누르면 연습하던 창이 닫혀요.');
         break;
     }
   }

   function pair(){
     const stage=find('.pair').dataset.part;
     if(stage==='check'){
       add('[data-pair-action="check-start"]','질문할 분에게 건네세요','성인 두 분이 함께해요. 질문할 분만 카드를 열어 주세요. 두 번째 대화도 같은 역할로 해 보세요.');
       add('[data-pair-action="check-try"]','다른 카드로 미리 연습하기','여기서 연습해도 처음 남긴 기록이나 다음 비교 날짜는 바뀌지 않아요.');
     }else if(stage==='check-card'){
       add('[data-pair-action="check-talk"]','질문한 분만 읽어 주세요','상황과 첫 질문만 소리 내어 읽고 카드를 가려 주세요. 다음 말은 대답을 들은 뒤에 해 주세요.');
     }else if(stage==='check-talk'){
       add('[data-pair-action="check-note"]','대화를 먼저 나누세요','휴대폰을 내려놓고 두 분이 대화를 마쳐 주세요. 그 뒤에 질문한 분만 여기로 돌아오세요.');
       add('[data-pair-action="check-card"]','카드를 다시 보려면','상대가 화면을 보지 않을 때 질문한 분만 눌러 주세요.');
     }else if(stage==='check-note'){
       add('.pair-mark','실제로 들은 말 떠올리기','질문한 분이 두 항목에 하나씩 표시해 주세요. 확신이 없을 때는 ‘잘 모르겠어요’를 골라도 돼요.');
       add('[data-pair-action="check-save"]','표시를 마치면','두 항목을 다 골랐으면 버튼 문구를 확인하고 누르세요. 미리 연습한 내용은 기록에 남지 않아요.');
     }else if(stage==='check-result'||stage==='check-preview'){
       add('.pair-diff','두 분이 함께 읽어 보세요',stage==='check-result'?'점수를 매기지 않고 두 번의 대화에서 달라진 한마디를 함께 찾아보세요.':'조금 전에 들은 말을 한마디만 들려주세요. 미리 연습은 저장되지 않아요.');
       add('[data-pair-action="check-new"]','새 비교를 시작하려면','새로 대화하고 기록을 저장하면 지난 비교 기록이 바뀌어요.');
       add('[data-pair-action="check"]','비교 화면으로 돌아가기','첫 기록과 다음 비교 날짜는 그대로 남아요.');
     }else if(stage==='ready'){
       add('a[href$="/check"]','2주 전후 비교하기','오늘 한 번, 2주 뒤 새 장면으로 한 번 더 해 보세요. 같은 두 분이 같은 역할을 맡아요.');
       add('#pair-choice','함께 장면 고르기','성인 두 분이 질문할 사람과 대답할 사람을 먼저 정하세요. 여기서 장면을 바꿀 수 있어요.');
       add('[data-pair-action="reveal"]','질문할 분께 건네세요','대답하는 분이 화면을 보지 않을 때 눌러 주세요. 카드의 속마음은 질문하는 분만 읽어요.');
     }else if(stage==='private'||stage==='trial-card'){
       add('.pair-opening,.pair-repeat','이 문장만 읽어 주세요','속마음과 배경은 혼자만 읽고 질문만 상대에게 말해 주세요.');
       add('.pair-buttons .btn','카드 가리기','질문한 다음 이 버튼을 누르고 대답을 들어 보세요. 두 분만의 대화를 잠시 나눠요.');
     }else if(stage==='talk'||stage==='again'||stage==='trial-talk'){
       add('.pair-buttons .btn','대화가 끝나면 눌러요',stage==='again'?'같은 질문에 첫마디만 다르게 해 보고, 끝나면 이 버튼으로 돌아봐요.':'휴대폰을 잠시 내려두고 서로 두세 마디 나눠 보세요. 대화를 마친 다음 눌러 주세요.');
     }else if(stage==='cover'){
       add('[data-pair-action="private"]','같은 카드 다시 보기','질문하는 분이 혼자 볼 준비가 됐을 때만 누르세요.');
       add('[data-pair-action="talk"]','그대로 이어 가려면','카드를 계속 가린 채로 대화할 수 있어요.');
     }else if(stage==='trial'){
       add('[data-pair-action="trial-card"]','처음 듣는 질문으로 점검해요','두 분 중 질문할 분만 화면을 보고 여기를 누르세요. 다른 분은 듣고 평소대로 답해 주세요.');
     }else{
       const tips={
         reflect:['한마디 골라 보기','질문한 분이 방금 들은 말을 하나 그대로 들려주세요. 대답한 분은 다시 말하고 싶은 한 구절을 골라 보세요.'],
         repair:['같은 질문에 다시 답하기','두 번째로 이야기할 준비가 됐다면 여기를 누르세요. 첫마디를 하나만 바꿔 보세요.'],
         finish:['역할 바꾸기','두 번째 대화가 어떻게 달라졌는지 나누세요. 또 해 보고 싶을 때 역할을 바꿔 눌러 주세요.'],
         'trial-end':['이번에는 역할을 바꿔 봐요','기억나는 표현을 서로 나눈 다음 눌러 주세요. 바뀐 역할로 다른 질문을 연습해요.']
       };
       if(tips[stage])add('.pair-buttons .btn',...tips[stage]);
     }
   }

   function talk(){
     if(find('.talk-wait')){
       add('.talk-wait','잠시만 기다려요','답이 오면 마지막 말을 먼저 읽어 보세요.');
     }else if(find('.talk-entry')){
       add('.talk-guide','이 대목을 봐요','각 대답 아래에 짧은 설명이 있어요. 내가 전하려던 뜻과 실제로 한 말을 비교해 보세요.');
       add('.talk-entry .redo','다시 말할 곳 고르기','고치고 싶은 대답 아래 버튼을 누르세요. 그 뒤에 나눈 대화는 지워져요.');
       add('[data-say="different"]','다른 마음으로 연습하기','같은 아이가 다른 이유로 이 질문을 던졌다면 어떤 말이 오갈지 연습해 봐요.');
     }else if(find('.book-page')){
       add('.book-page textarea','내가 기억한 말','상대가 실제로 한 말 중 떠오르는 표현을 적어 보세요. 비워 두고 넘어가도 괜찮아요.');
       add('.book-page summary','가물가물하다면','펼치면 마지막에 나눈 말을 다시 볼 수 있어요.');
       add('[data-say="review"]','대화 돌아보기','여기를 누르면 주고받은 말과 각 대답에 대한 안내가 나와요.');
     }else if(find('.talk-rest')){
       add('.talk-foot [data-say="reflect"]','이제 잠깐 돌아봐요','어떤 말이 가장 기억에 남았는지 생각하면서 눌러 주세요.');
     }else{
       add('.talk-compose textarea','여기에 답해 주세요','방금 들은 말 중 하나에 짧게 답한 뒤 ‘보내기’를 누르세요. 실제 아이의 사연은 빼 주세요.');
       add('[data-say="hint"]','말문이 막혔다면','여기를 눌러 짧은 도움말을 읽어 보세요.');
       add('.talk-fix','내 뜻과 다르게 들렸다면','마지막에 내가 하려던 말을 직접 골라 바꿔 볼 수 있어요.');
       add('.talk-opt','AI를 쓰고 싶을 때만','이 칸을 선택하면 이번 연습의 장면과 대화가 외부 AI에 전송돼요.');
       add('[data-say="reflect"]','지금까지 돌아보기','여기서 대화를 마치고 내가 어떤 말을 들었는지 짚어 볼 수 있어요.');
       add('.scene-picker','장면 바꾸기','이름 옆을 눌러 다른 질문을 골라 보세요.');
     }
   }


   function menu(){
     if(find('.story-index')){
       add('.story-index [data-day-open]','이야기 고르기','궁금한 질문을 하나 누르세요. 그 장면으로 대화 연습을 시작해요.');
       add('.story-pages [data-turn="1"]','더 찾아보기','다음 쪽에 있는 이야기도 볼 수 있어요.');
       add('.story-pages [data-turn="-1"]','앞쪽으로','앞에서 본 이야기를 다시 찾을 수 있어요.');
     }else if(find('.season-select')){
       add('.season-option:not(.on)','절기 고르기','우리 교회에서 지금 지키는 절기를 누르세요. 함께 볼 그림과 질문이 바뀌어요.');
     }else if(find('.info')){
       add('.info h3','궁금한 부분부터 읽으세요','아래로 내리면 각 연습 방식과 어떤 기록이 남는지 확인할 수 있어요.');
       add('[data-dismiss]','읽기를 마쳤다면','안내를 닫고 보던 화면으로 돌아가요.');
     }else if(find('[data-clear],[data-wipe-steps]')){
       add('.actions [data-dismiss]','지울지 망설여진다면','취소를 누르면 기록이 그대로 남아요. 지울 기록은 위 설명에서 확인해 주세요.');
     }else{
       add('[data-sheet="questions"]','오늘의 질문 열기','오늘의 대화로 시작하거나 서아의 첫 질문을 다시 볼 수 있어요.');
       add('.size-pick','글자가 작게 보이면','‘크게’ 또는 ‘더 크게’를 누르세요. 원래 크기로 돌아가려면 ‘기본’을 누르세요.');
       add('[data-sheet="training"]','천천히 연습하려면','여기를 누른 다음 ‘단계별 연습’을 골라 보세요. 예시가 있는 첫 단계부터 시작할 수 있어요.');
       add('[data-sheet="resources"]','활동을 준비한다면','함께 볼 그림이나 찾아갈 곳을 여기서 골라 보세요.');
       add('.simple-menu [data-day-open]','오늘의 질문에 답하기','오늘 만날 아이의 질문으로 대화를 시작해요.');
       add('[data-first]','서아의 질문 다시 보기','여기를 누르면 흰색 첫 장면부터 시작해요.');
       add('[data-sheet="stories"]','다른 이야기 고르기','오늘의 질문 외에 다른 상황을 고를 수 있어요.');
       add('.simple-menu a[href="#steps"]','처음이라면 여기부터','예시를 읽고 평소 말투로 바꾸는 단계부터 시작해요.');
       add('.simple-menu a[href="#mentor"]','갈등 상황을 연습하려면','짧은 영상을 보거나 글로 읽고 첫 대답과 다음 행동을 연습해요.');
       add('.simple-menu a[href="#talk/pet"]','혼자 직접 써 보려면','상대의 다음 말을 보고 내 말로 대화를 이어 갈 수 있어요.');
       add('.simple-menu a[href="#pair/pet"]','동료와 함께라면','한 사람은 질문하고 다른 사람은 답하는 연습이에요.');
       add('.simple-menu a[href="#browse/art"]','그림과 질문 찾기','함께 볼 그림을 눌러 보세요. 대화를 시작할 질문이 나와요.');
       add('.simple-menu a[href="#notes/plan"]','계획표 열기','행사에서 계획표에 담은 활동과 날짜를 확인할 수 있어요.');
       add('.simple-menu a[href="#browse/place"]','함께 갈 곳 고르기','장소를 살펴보고 다녀온 뒤 한 줄 기록을 남길 수 있어요.');
       add('[data-sheet-back]','이전 메뉴로','앞에서 보던 메뉴로 돌아가요.');
     }
   }

   function resources(){
     if(find('.v-editor')){
       add('.v-editor input','다녀온 날','날짜를 누르면 달력에서 방문한 날을 고를 수 있어요.');
       add('.v-editor textarea','기억에 남은 장면 한 줄','무엇을 보았는지 적어 보세요. 아이의 이름이나 연락처는 빼 주세요.');
       add('.v-editor [type="submit"]','기록을 남기려면','여기를 눌러야 이 브라우저에 저장돼요. 함께 쓰는 기기라면 다른 사람도 볼 수 있어요.');
     }else if(find('.v-confirm')){
       add('.v-confirm [data-walk="cancel"]','기록을 남겨 두려면','취소를 누르면 다녀온 기록이 지워지지 않아요.');
     }else if(find('.sv')){
       const n=Number(find('.sv').dataset.turn);
       add('.sv-turn:not([hidden]) h2','이 질문부터 나눠요','함께 그림을 보면서 여기 적힌 질문을 건네 보세요. 같은 부분을 보고도 서로 다르게 느낄 수 있어요.');
       add('[data-season-move="1"]',n===2?'다시 살펴보기':'다음 질문 보기',n===2?'세 질문을 모두 봤어요. 여기를 누르면 첫 질문부터 다시 볼 수 있어요.':'대화를 나눈 뒤 누르세요. 같은 그림을 보며 다른 질문으로 이어 가요.');
       add('[data-sheet="season"]','절기를 바꾸려면','우리 교회에서 지키는 절기에 맞춰 그림과 질문을 바꿀 수 있어요.');
       add('.sv-extras .sv-fold summary','활동 찾아보기','여기를 눌러 이번 절기에 해 볼 만한 활동을 살펴보세요.');
     }else if(find('.reading')){
       add('.look-change','가까이 살펴보기','그림 속에 눈여겨볼 곳을 살펴보세요. 버튼을 한 번 더 누르면 전체 모습과 비교할 수 있어요.');
       add('.reading-body h2','이 질문으로 시작해요','먼저 한 분이 그림에서 본 것을 얘기해 주세요. 듣고 나서 서로 궁금한 점을 나눠 보세요.');
       add('.reading-body [data-practice]','대화로 이어 가기','그림과 이어지는 주제로 아이가 질문했을 때 어떻게 답할지 연습해요.');
       add('.art-title [data-save]','나중에 다시 보려면','책갈피를 눌러 내 노트에 모아 두세요. 다시 누르면 저장이 취소돼요.');
     }else if(find('.mg')){
       add('.mg-stage','사진으로 고르기','화살표를 누르거나 사진을 옆으로 밀어 보세요. 사진을 누르면 그 상황에 맞는 자료가 열려요.');
       add('.mg-menu','다른 상황 찾기','사진을 하나 고르면 오늘 해 볼 일과 관련 자료가 나와요.');
       add('.mg-item summary','자료 살펴보기','제목을 눌러 누구와 어떻게 볼 자료인지 확인하세요.');
       add('.mg-helper','직접 묻고 싶을 때','자료 도우미로 이동해 질문을 직접 적을 수 있어요.');
     }else if(find('#query')){
       add('#query','무엇을 찾고 계세요?','여기에 궁금한 단어를 적어 보세요. 입력하는 동안 아래 목록이 바뀌어요.');
       add('.selector','종류별로 보기','한 곳을 찾을 때는 ‘장소’를, 여러 곳을 이어 가려면 ‘추천 코스’를 눌러 보세요.');
       add('.walk-list a','어디부터 가면 될까요?','코스를 누르면 들를 순서와 길찾기, 아이들과 나눌 질문이 나와요.');
       add('[data-new-walk]','우리 반 코스 만들기','가고 싶은 곳을 두 곳 이상 골라 저장하세요. 이 브라우저에만 남아요.');
       add('#results .empty .btn','결과가 없을 때','전체 보기를 누르고 더 짧은 단어로 다시 찾아보세요.');
       add('#results [data-practice]','이 질문에 답해 보려면','질문을 누르면 어떤 말부터 건넬지 연습할 수 있어요.');
       add('#results [data-save]','책갈피로 모아 두기','나중에 다시 보고 싶은 항목 옆 책갈피를 눌러 보세요. 내 노트에 남아요.');
     }else if(find('.note-index')){
       add('.note-index section:first-of-type','모아 둔 자료와 연습','그림이나 질문 옆의 책갈피를 누르면 여기에 모여요. 지난 연습에서는 마친 대화를 다시 해 볼 수 있어요.');
       add('.note-entry[href="#notes/plan"],.note-entry[href="#browse/event"]','활동 날짜 정하기','활동을 골라 ‘계획표에 담기’를 누르세요. 담아 둔 활동이 있으면 여기에서 날짜를 바꿀 수 있어요.');
       add('.note-entry[href="#notes/visits"],.note-entry[href="#browse/place"]','다녀온 곳의 기억 남기기','장소를 찾아 ‘한 줄 기록하기’를 누르세요. 남긴 기록은 여기서 다시 읽거나 고칠 수 있어요.');
       add('.note-entry[href="#stamps"]','우리 반 도장 모으기','마친 활동이나 다녀온 곳에 도장을 찍어 장미창을 밝혀 보세요. 사진과 한 줄도 남길 수 있어요.');
     }else if(find('.note-detail')){
       add('.v-empty a','탐방 기록을 남기려면','장소를 고른 다음 그곳에서 ‘한 줄 기록하기’를 눌러 보세요.');
       add('.v-memory [data-walk="edit"]','기록 고치기','날짜나 한 줄 기록을 고친 다음 수정 저장을 눌러 주세요.');
       add('input[data-event-date]','활동일 정하기','날짜를 눌러 우리 반이 활동할 날을 정하세요.');
       add('.empty a.btn','목록 채우기','여기를 누르면 시작할 수 있어요. 돌아오려면 아래 메뉴에서 ‘내 노트’를 고르세요.');
       add('.row-main','저장한 항목 다시 열기','이름이나 그림을 누르면 해당 내용으로 돌아갈 수 있어요.');
       add('.note-home','다른 기록 찾기','내 노트로 돌아가 책갈피와 지난 연습, 우리 반 활동을 볼 수 있어요.');
     }else if(find('.v-field')){
       add('.v-moment h2','함께 찾아볼 한 가지','현장에서 이 질문을 하나 건네 보세요. 각자 찾은 것을 서로 보여 주어도 좋아요.');
       add('.v-moment [data-walk="new"]','다녀온 뒤 한 줄 남기기','여기를 눌러 다녀온 날과 기억에 남은 모습을 적으세요. 저장한 기록은 이 브라우저의 내 노트에서 볼 수 있어요.');
       add('.v-fold summary','방문 전에 확인하기','펼치면 위치와 방문 안내를 볼 수 있어요. 출발 전에는 이용 시간을 다시 확인해 주세요.');
       add('.v-stamp [data-stamp]','순례 수첩에 도장 찍기','탐방은 세 가지 미션 중 하나를 골라요. 활동을 마쳤다면 담당자가 확인해 주세요.');
     }else if(find('.visit')){
       add('[data-plan]','우리 반 계획에 담기','계획에 담은 활동은 내 노트의 계획표에서 날짜를 정할 수 있어요. 다시 누르면 빠져요.');
       add('.v-checks .v-row','준비한 것에 표시하기','준비한 것만 네모에 표시하세요. 이 표시는 페이지를 닫으면 사라져요.');
       add('.v-steps li','진행 순서 살펴보기','첫 순서부터 차례대로 읽어 보세요. 우리 반에서 필요한 부분만 골라도 좋아요.');
       add('.v-section [data-practice]','먼저 대화 연습하기','아이들이 활동 중에 물어볼 법한 질문에 답해 볼 수 있어요.');
     }else if(page==='stamps'||find('.passport')){
       add('.pw-pane.picked,.pw-pane.lit','그림을 골라 보세요','바깥은 활동 열두 가지, 안쪽은 직접 고른 네 곳이에요. 빛나는 도장을 누르면 추억을 남길 수 있어요.');
       add('.pw-task [data-stamp]','도장 찍기','마친 활동이나 다녀온 곳에 도장을 찍으세요. 네 개마다 별 하나가 켜져요.');
       add('.nt-launch','우리 반 탐방지 고르기','지역을 고르고 미션 하나를 해 보세요. 우리 동네 장소도 추가할 수 있고, 네 곳 뒤에도 도장이 쌓여요.');
       add('[data-pw-switch]','목록과 장미창','목록에서는 이름으로 찾을 수 있고, 장미창에서는 모은 도장이 한눈에 보여요.');
       add('[data-album-save]','수첩 저장하기','사진과 글이 담긴 추억책이나 도장만 담은 그림을 내려받으세요. 기기를 바꾸기 전에 저장해 두면 좋아요.');
       add('[data-print]','수첩 인쇄하기','종이에 남기고 싶을 때 인쇄 화면을 열어 보세요.');
     }else if(page==='course'){
       add('.row-main','그림 한 점 고르기','그림 이름을 누르고 질문 하나로 대화를 시작해 보세요.');
       add('[data-save]','다시 볼 그림 모아 두기','책갈피를 누르면 내 노트에서 이 그림을 다시 볼 수 있어요.');
       add('.link-list a','다른 절기의 그림','다른 절기에 볼 그림도 여기서 살펴보세요.');
     }
   }
 }
 return Object.freeze({get});
})();
