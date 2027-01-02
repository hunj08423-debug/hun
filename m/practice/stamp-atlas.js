'use strict';
// Counts are derived from existing visits. The four rose panes remain independent.
const StampAtlas=(()=>{
 const captions={
  ganghwa:["강화성당","한옥 지붕 위의 십자가와 돌계단을 담았어요."],
  yanghwajin:["양화진 선교사묘원","푸른 나무 아래 흰 돌 십자가와 꽃을 놓았어요."],
  jeongdong:["정동제일교회","은행나무 아래 정동길의 네모난 벽돌 종탑이 보여요."],
  stnicholas:["성 니콜라스 대성당","비잔틴 양식의 푸른 돔을 금빛 하늘과 짝지었어요."],
  cheongna:["청라언덕","언덕 위 선교사 주택과 사과나무를 함께 그렸어요."],
  kwon:["권정생동화나라","종지기였던 동화 작가의 종과 책을 한자리에 담았어요."],
  geumsan:["금산교회","두 날개가 직각으로 만나는 예배당을 위에서 내려다봤어요."],
  yangnim:["양림동 선교사 마을","양림동 우일선 선교사 사택의 회색 벽돌과 정원을 담았어요."],
  myeongdong:["명동대성당","돌계단 끝에 솟은 명동의 첨탑에 저녁 불을 밝혔어요."],
  history:["기독교역사문화관","언더우드 가문의 수동 타자기를 주인공으로 삼았어요."],
  anglican:["서울주교좌성당","둥근 아치와 기와가 어우러지는 성당의 곡선을 살렸어요."],
  seosomun:["서소문성지","하늘광장에서 올려다본 네모난 하늘에 비둘기를 띄웠어요."],
  jeoldusan:["절두산 순교성지","한강변 바위 언덕에 자리한 성당과 종탑을 담았어요."],
  soongsil:["숭실대 기독교박물관","우리 옷을 입은 『천로역정』 삽화에서 갓을 골랐어요."],
  bskorea:["성경 전시실","옛 성경의 매듭과 두루마리로 책의 역사를 담았어요."],
  underwood:["언더우드가 기념관","선교사 가족이 머물던 집의 돌벽과 창문을 그렸어요."],
  gongseri:["공세리성당","오래된 나뭇가지 아래로 붉은 벽돌 성당이 보여요."],
  solmoe:["솔뫼성지","솔뫼라는 이름처럼 소나무를 생가 앞에 크게 그렸어요."],
  haemi:["해미국제성지","너른 들판에 둥근 지붕과 종탑이 나란히 서 있어요."],
  jeondong:["전동성당","벽돌 아치 위로 올라간 둥근 지붕 세 개를 담았어요."],
  chimyeong:["치명자산","산 정상의 십자가와 바위 너머 전주가 내려다보여요."],
  dudong:["두동교회","눈 덮인 예배당 옆 나무 종탑에 금빛 종을 달았어요."],
  sorokdo:["소록도 박물관","소록도를 돌본 두 간호사를 가방과 백합 두 송이로 기렸어요."],
  aeyang:["여수 손양원 기념관","손양원 목사의 용서와 사랑을 두 비둘기와 올리브 가지로 그렸어요."],
  gongsaeng:["목포 공생원","윤학자 선생과 아이들의 보금자리를 제비 둥지로 표현했어요."],
  gyesan:["계산성당","두 첨탑 사이로 장미꽃을 닮은 둥근 창이 빛나요."],
  isidore:["새미은총의동산","물결치는 테시폰 지붕과 제주 목장의 말을 담았어요."],
  icheon:["이천 기독교역사박물관","옛 예배당 체험 공간을 나무 강대상과 성경으로 그렸어요."],
  choiyongshin:["최용신기념관","최용신 선생의 농촌 교육과 소설 『상록수』를 엮었어요."],
  jeamri:["제암리 기념관","제암리를 기록한 스코필드의 사진기와 자전거 바퀴예요."],
  namgung:["홍천 한서남궁억기념관","무궁화 세 송이로 남궁억 선생이 가꿨던 꽃밭을 떠올렸어요."],
  pungsuwon:["횡성 풍수원성당","느티나무 그늘이 붉은 벽돌 성당의 종탑을 감싸요."],
  tapdong:["탑동 양관","붉은 벽돌과 한옥 기와가 만나는 모서리를 그렸어요."],
  baeron:["배론성지","황사영의 백서와 토굴을 비단 편지와 등불로 담았어요."],
  ojeong:["오정동 선교사촌","숲속 선교사 사택으로 이어지는 꽃길을 그렸어요."],
  bugang:["부강성당","옛 한옥 성당과 새 성당의 지붕선을 한 장에 겹쳤어요."],
  haman:["함안 손양원 기념관","함안의 손양원 목사 생가를 따뜻한 초가로 그렸어요."],
  munsan:["문산성당","한옥의 긴 처마 너머로 나중에 지은 성당의 첨탑이 보여요."],
  busanmuseum:["기독교선교박물관","세계 여러 곳에 전해진 성경을 지구본과 엮었어요."],
  eonyang:["언양성당","회색 석조 성당의 질감이 눈 속에서도 또렷해요."],
  daegujeil:["옛 제일교회","옛 제일교회의 붉은 종탑 앞에 종을 크게 그렸어요."],
  bangju:["방주교회","물 위에 떠 있는 듯한 예배당이 한 번 더 비쳐요."],
  salvation:["구세군역사박물관","눈 내리는 날 빨간 자선냄비 곁에서 종이 울려요."],
  saemunan:["새문안교회","두 팔을 벌린 듯 휘어진 새문안교회 외벽을 담았어요."],
  songam:["송암박두성기념관","한글 점자를 만든 박두성 선생을 점판과 점필로 기억해요."],
  ganghwamuseum:["강화기독교 역사기념관","강화의 옛 유소년 축구팀을 가죽 축구공으로 그렸어요."],
  onsuri:["온수리성당","온수리 한옥 종루의 기와 아래 매달린 종을 담았어요."],
  naeri:["내리교회","제물포로 들어온 선교사들을 항구의 증기선으로 떠올렸어요."],
  martyrs:["순교자기념관","삼나무 숲길이 열리면 하얀 기념관이 나타나요."],
  pearlbuck:["펄벅기념관","아이들이 펄 벅에게 선물한 산수화 족자를 떠올렸어요."],
  mirinae:["미리내성지","돌계단 위 작은 성당과 미리내라는 이름을 밤하늘에 담았어요."],
  hwajinpo:["고성 화진포의 성","몽돌로 쌓은 성과 소나무 너머로 동해가 보여요."],
  yongsomak:["원주 용소막성당","선종완 신부의 성경 번역을 펼친 책과 펜으로 그렸어요."],
  yugwansun:["유관순 열사 유적","매봉산의 봉화를 밤하늘을 밝히는 횃불로 그렸어요."],
  gongju:["공주기독교박물관","예배당의 세 색유리창에서 빛과 새를 떠올렸어요."],
  nabawi:["나바위성당","여덟 모가 난 창을 통해 기와와 뾰족탑을 함께 봐요."],
  guam:["구암교회","기념관 잔디밭의 태극 빛깔 바람개비를 크게 그렸어요."],
  suncheon:["순천 매산등","선교사들이 쓰던 옛 오르간 옆에 들꽃을 놓았어요."],
  munjunkyung:["문준경 기념관","섬을 오간 문준경 전도사의 고무신과 노두길을 그렸어요."],
  waegwan:["왜관수도원","수도원의 높고 가느다란 벽돌 종탑에 노을이 비쳐요."],
  yongsu:["용수성지","라파엘호의 제주 뱃길을 돛과 등대로 그렸어요."]
 };
 const have=s=>local.stamps.includes(s.id);
 const known=()=>Trail.official();
 const owned=()=>known().filter(have);
 const recent=()=>Trail.historyItems().reverse();
 const regions=()=>S.regions.filter(r=>known().some(s=>s.region===r.id));
 const regionName=r=>r.id==='jeonnam'?'전남·광주':r.name;
 const inRegion=r=>known().filter(s=>s.region===r.id);
 const name=s=>captions[s.target]?.[0]||s.title||s.name;
 const img=s=>'<span class="sa-round">'+Trail.art(s)+'</span>';
 const ornament='<span class="sa-flourish" aria-hidden="true">✦</span>';
 let current='',collection=false,dialog,detail,page=0;
 const limit=9;
 const routes=StampGold.groups.map(([label,rows])=>({label,rows:rows.map(([id,topic,ask])=>({s:Trail.entry('p-'+id),topic,ask})).filter(x=>x.s&&!x.s.archive)})).filter(g=>g.rows.length);
 const courseFor=s=>{
  if(!s)return 0;
  const exact=routes.findIndex(g=>g.rows.some(x=>x.s===s));
  return exact>=0?exact:routes.findIndex(g=>g.rows.some(x=>x.s.region===s.region));
 };
 let guide=true,route=-1;
 const summary=a=>a.won?(a.full?'전국 61곳 특별 증서':'황금 도장과 완주 증서'):'추천 '+a.main.length+'/2　자유 '+a.free.length+'/2';
 function launch(){
  const a=StampGold.state();
  return '<div class="sa-launch"><button type="button" data-collection aria-haspopup="dialog">'+
   '<span class="sa-bookicon">'+(a.won?'<img src="atlas-gold.webp" alt="">':icon('book',24))+'</span><span><b>전국 도장 도감</b><small>'+summary(a)+
   '</small></span>'+icon('down',18)+'</button><button type="button" class="nt-launch" data-trail aria-label="전국 순례 지도" aria-haspopup="dialog">'+icon('map',23)+'지도</button></div>';
 }
 function close(){if(dialog?.open)dialog.close()}
 function sync(id,added){
  if(!dialog?.open)return;
  const target=dialog.querySelector('[data-id="'+id+'"]'),pos=dialog.scrollTop;
  if(detail){detail.close();detail=null}
  if(target||Trail.entry(id)?.type==='place'){
   render();dialog.scrollTop=pos;
   const b=dialog.querySelector('[data-id="'+id+'"]');
   if(b&&added)b.classList.add('sa-just');
   (b||dialog.querySelector('[aria-pressed=true]')).focus({preventScroll:true});
  }
 }
 function open(){
  if(dialog?.open)return;
  if(route<0)route=Math.max(0,courseFor(recent()[0]));
  if(!regions().some(r=>r.id===current))current=recent().find(s=>!s.archive)?.region||regions()[0].id;
  const d=document.createElement('dialog');dialog=d;
  d.className='sa-book';d.setAttribute('aria-labelledby','sa-title');
  document.body.append(d);render();d.showModal();
  window.addEventListener('popstate',close,{once:true});
  d.onclose=()=>{
   window.removeEventListener('popstate',close);d.remove();
   if(d===dialog){dialog=null;detail=null;document.querySelector('[data-collection]')?.focus({preventScroll:true})}
  };
  d.addEventListener('keydown',e=>{
   if(e.target.closest('select'))return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turn(e.key==='ArrowLeft'?-1:1)}
  });
  let start;
  d.addEventListener('touchstart',e=>{start=e.touches.length===1&&!e.target.closest('select')?e.touches[0]:null},{passive:true});
  d.addEventListener('touchcancel',()=>{start=null});
  d.addEventListener('touchend',e=>{
   if(!start)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   start=null;if(Math.abs(dx)>69&&Math.abs(dx)>Math.abs(dy)*1.8)turn(dx<0?1:-1);
  },{passive:true});
 }
 function turn(step){
  if(guide){route=(route+step+routes.length)%routes.length;render(step>0?'[data-next]':'[data-prev]',step);return}
  if(collection){
   const next=page+step;
   if(next<0||next*limit>=recent().length)return;
   page=next;render(next===0?'[data-next]':next+1===Math.ceil(recent().length/limit)?'[data-prev]':step>0?'[data-next]':'[data-prev]',step);return;
  }
  const a=regions(),i=a.findIndex(r=>r.id===current);
  current=a[(i+step+a.length)%a.length].id;
  render(step>0?'[data-next]':'[data-prev]',step)
 }
 function place(s){
  const date=local.stampDates?.[s.id],found=have(s);
  const extra=(s.custom?'우리 동네 ':s.archive?'지난 탐방 ':'')+(found&&date?esc(date.replaceAll('-','. ')):'');
  return '<button type="button" class="sa-place '+(found?'sa-found':'sa-missing')+'" data-id="'+s.id+'" aria-label="'+esc(s.title||s.name)+' · '+(found?'도장과 추억 보기 '+extra:'아직 못 모은 도장 · 그림과 보물찾기')+'" aria-haspopup="dialog"'+(found?' data-stamp="'+s.id+'"':'')+'>'+
   '<span class="sa-print">'+img(s)+(found?'<i>'+icon('check',17)+'</i>':'')+'</span>'+
   '<b>'+esc(name(s))+'</b>'+(extra?'<small>'+extra+'</small>':'')+'</button>';
 }
 function preview(s){
  const d=document.createElement('dialog');detail=d;
  d.className='sa-detail';d.setAttribute('aria-labelledby','sa-location');
  d.innerHTML='<div><button type="button" class="sa-x" aria-label="닫기" autofocus>'+icon('close',24)+'</button>'+
   '<small>'+esc(s.area)+(StampGold.topic(s)?' · 추천 '+StampGold.topic(s):' · 자유 탐방')+'</small>'+img(s)+'<h2 id="sa-location">'+esc(s.title)+'</h2><p>'+esc(captions[s.target]?.[1]||s.about||s.choices[0])+'</p>'+
   '<button class="btn" data-stamp="'+s.id+'">'+icon('compass',22)+'보물찾기 시작</button></div>';
  const info=document.createElement('a');info.href='#place/'+s.target;info.className='sa-info';info.textContent='장소와 방문 안내';
  info.onclick=()=>{d.close();close()};d.firstElementChild.append(info);
  document.body.append(d);d.showModal();
  d.querySelector('.sa-x').onclick=()=>d.close();
  d.onclose=()=>{d.remove();if(detail===d)detail=null};
  d.onclick=e=>{if(e.target===d)d.close()};
 }
 function goal(a){
  if(a.won)return '<button class="sa-award" data-award aria-haspopup="dialog"><img alt="" src="atlas-gold.webp"><span>'+summary(a)+'</span>'+icon('down',19)+'</button>';
  return '<div class="sa-meter" aria-label="완주까지 '+(4-a.four.length)+'곳">'+['추천','자유'].map((t,i)=>{
   const n=(i?a.free:a.main).length;
   return '<span>'+t+' <b>'+n+'</b>/2</span>';
  }).join('')+'</div>';
 }
 function nav(list,index,total=''){
  return '<div class="sa-navigation"><button data-prev aria-label="이전 지역">'+icon('down',25)+'</button>'+
   '<label><span>'+esc(list[index][0])+'</span>'+icon('down',19)+'<select aria-label="지역 선택">'+list.map(([label,tag,places],i)=>'<option value="'+tag+'"'+(i===index?' selected':'')+'>'+esc(label)+(places?'　'+places.filter(have).length+' / '+places.length:'')+'</option>').join('')+
   '</select></label>'+total+'<button data-next aria-label="다음 지역">'+icon('down',25)+'</button></div>';
 }
 function recommendations(a){
  const group=routes[route],message=a.won?'다른 지역의 도장도 계속 모을 수 있어요.':StampGold.hint(a);
  return '<p class="sa-rule" aria-live="polite">'+esc(message)+'</p>'+
   nav(routes.map((r,i)=>[r.label,i]),route)+
   '<div class="sa-grid sa-guide">'+group.rows.map(({s,topic,ask})=>{
    const got=have(s);
    return '<button class="sa-suggest '+(got?'sa-found':'sa-missing')+'" data-id="'+s.id+'" aria-haspopup="dialog"'+(got?' data-stamp="'+s.id+'"':'')+'>'+
     '<span class="sa-print">'+img(s)+(got?'<i>'+icon('check',17)+'</i>':'')+'</span>'+
     '<span class="sa-caption"><small>'+topic+' · '+esc(s.area)+(got?(a.main.includes(s)?' · 추천 완료':a.free.includes(s)?' · 자유 완료':' · 도장 획득'):'')+'</small><b>'+esc(name(s))+'</b><span>'+esc(ask)+'</span></span></button>';
   }).join('')+'</div><button class="sa-more" data-free>'+(a.free.length===2?'지역별 도장 둘러보기':'자유 탐방지 고르기')+icon('down',20)+'</button>';
 }
 function listView(all,a,region){
  const done=owned().length,pages=Math.ceil(recent().length/limit);
  page=Math.max(0,Math.min(page,pages-1));
  const list=collection?recent().slice(page*limit,(page+1)*limit):inRegion(region),n=list.filter(have).length;
  const earnedNav=pages<=1?'<div class="sa-earned-title">'+ornament+'전국 '+all.length+'곳 중 '+done+'곳'+ornament+'</div>':
   '<div class="sa-navigation"><button data-prev aria-label="이전 쪽" '+(!page?'disabled':'')+'>'+icon('down',25)+'</button><b aria-live="polite">전국 '+done+' / '+all.length+'곳　'+(page+1)+' / '+pages+'쪽</b><button data-next aria-label="다음 쪽" '+(page===pages-1?'disabled':'')+'>'+icon('down',25)+'</button></div>';
  const completed=n===list.length&&n>0;
  const label=esc(regionName(region));
  const whole=done===all.length&&done>0;
  const note=whole?'전국 '+done+'곳을 모두 다녀왔어요':collection?'첫 도감 61곳을 모두 모으면 전국 순례 특별 증서를 받아요.':completed?label+' 도장을 모두 모았어요':n?label+' 도장 완성까지 '+(list.length-n)+'곳':'도장을 눌러 보물찾기를 시작해 보세요';
  const areas=a.map(r=>[regionName(r),r.id,inRegion(r)]);
  const header=collection?earnedNav:nav(areas,a.indexOf(region),'<strong aria-live="polite"><span class="sa-sr">'+label+' </span>'+n+' / '+list.length+'</strong>');
  return header+(list.length?'<div class="sa-grid sa-n'+Math.min(list.length,5)+'">'+list.map(place).join('')+'</div>'+
    '<div class="sa-note '+(whole||!collection&&completed?'sa-finish':'')+'">'+ornament+note+ornament+'</div>':
    '<div class="sa-empty">'+icon('stamp',46)+'<p>전국 도감에서 모은 도장이<br>이곳에 날짜와 함께 남아요.</p><button class="btn line" data-empty>지역별로 둘러보기</button></div>')+
    '<button class="sa-more" data-trail>'+icon('map',20)+(collection?'우리 동네와 전체 발자취 보기':'지도에서 우리 동네 장소 추가하기')+icon('down',20)+'</button>';
 }
 function render(focus,step=0){
  const d=dialog,all=known(),done=recent().length,a=regions(),region=a.find(r=>r.id===current),status=StampGold.state();
  d.innerHTML='<div class="sa-cover"><button type="button" class="sa-x" aria-label="도감 닫기" autofocus>'+icon('close',23)+'</button>'+
   '<div class="sa-by">'+icon('book',17)+esc(local.pilgrimClass||'우리 반')+' 순례 수첩</div><h2 id="sa-title">전국 도장 도감</h2>'+goal(status)+'</div>'+
   '<div class="sa-tabs"><button aria-pressed="'+guide+'" data-guide>추천 탐방</button><button aria-pressed="'+(!guide&&!collection)+'" data-region>지역별</button><button aria-pressed="'+collection+'" data-owned>모은 도장 <b>'+done+'</b></button></div>'+
   (guide?recommendations(status):listView(all,a,region));
  d.scrollTop=0;
  const q=s=>d.querySelector(s);
  q('.sa-x').onclick=close;
  if(q('[data-award]'))q('[data-award]').onclick=()=>StampGold.show(status.full);
  q('[data-guide]').onclick=()=>{guide=true;collection=false;render('[data-guide]')};
  q('[data-region]').onclick=()=>{guide=collection=false;render('[data-region]')};
  q('[data-owned]').onclick=()=>{guide=false;collection=true;page=0;render('[data-owned]')};
  if(q('[data-empty]'))q('[data-empty]').onclick=q('[data-region]').onclick;
  if(q('[data-free]'))q('[data-free]').onclick=()=>{current=routes[route].rows[0].s.region;q('[data-region]').click()};
  if(q('[data-prev]')){
   q('[data-prev]').onclick=()=>turn(-1);q('[data-next]').onclick=()=>turn(1);
   if(!collection)q('select').onchange=e=>{if(guide)route=Number(e.target.value);else current=e.target.value;render('select',1)};
  }
  if(focus)q(focus)?.focus({preventScroll:true});
  if(step&&!matchMedia('(prefers-reduced-motion:reduce)').matches)q('.sa-grid')?.animate([{opacity:.3,transform:'translateX('+step*8+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:220,easing:'ease-out'});
  for(const b of d.querySelectorAll('.sa-missing'))b.onclick=()=>preview(Trail.entry(b.dataset.id));
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-collection]'))open()});
 return {launch,open,sync,name};
})();
