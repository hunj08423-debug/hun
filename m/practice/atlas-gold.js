'use strict';
// New places join the living atlas. The optional first edition keeps its original sites.
const StampGold=(()=>{
 const first='ganghwa yanghwajin jeongdong stnicholas cheongna kwon geumsan yangnim myeongdong history anglican seosomun jeoldusan soongsil bskorea underwood gongseri solmoe haemi jeondong chimyeong dudong sorokdo aeyang gongsaeng gyesan isidore icheon choiyongshin jeamri namgung pungsuwon tapdong baeron ojeong bugang haman munsan busanmuseum eonyang daegujeil bangju salvation saemunan songam ganghwamuseum onsuri naeri martyrs pearlbuck mirinae hwajinpo yongsomak yugwansun gongju nabawi guam suncheon munjunkyung waegwan yongsu'.split(' ').map(id=>'p-'+id);
 const groups=[
  ['서울 정동',[
   ['anglican','건축','둥근 아치 위에 기와를 얹은 까닭은 뭘까요?'],
   ['jeongdong','역사','바닥 지도에서 옛 정동길을 찾아보세요.'],
   ['salvation','사람','자선냄비를 처음 걸던 겨울, 누가 한 끼를 먹었을까요?']]],
  ['서울 마포',[
   ['stnicholas','건축','둥근 지붕 아래 펼쳐진 그림을 따라가 보세요.'],
   ['jeoldusan','역사','한강이 내려다보이는 이 언덕의 옛 이름은 뭘까요?'],
   ['yanghwajin','사람','묘비에서 기억하고 싶은 이름을 하나 읽어 보세요.']]],
  ['인천',[
   ['ganghwa','건축','한옥의 어느 부분을 보고 성당인 줄 알았나요?'],
   ['ganghwamuseum','역사','사람들은 왜 마룻바닥 아래에 종을 숨겼을까요?'],
   ['songam','사람','박두성과 제자들이 만든 점자로 내 이름을 써 본다면?']]],
  ['경기',[
   ['icheon','건축','마당의 작은 예배당과 우리 교회는 어디가 다를까요?'],
   ['jeamri','역사','그날의 사진이 없었다면 무엇을 몰랐을까요?'],
   ['choiyongshin','사람','최용신의 교실에서 어른과 아이가 함께 배운 것은 뭘까요?']]],
  ['강원',[
   ['pungsuwon','건축','산골 마을에 신자들이 직접 쌓은 벽돌을 살펴보세요.'],
   ['namgung','역사','무궁화는 왜 뽕나무 사이에 숨어 있었을까요?'],
   ['yongsomak','사람','성경을 우리말로 옮긴 선종완 신부의 책상을 찾아보세요.']]],
  ['대전·세종·충북',[
   ['bugang','건축','한 마당에 있는 두 성당의 지붕을 비교해 보세요.'],
   ['baeron','역사','토굴에서 비단에 쓴 편지는 누구에게 보내려 했을까요?'],
   ['ojeong','사람','낯선 땅에 대학을 세우러 온 사람들의 집을 살펴보세요.']]],
  ['충남',[
   ['gongseri','건축','나무 사이로 성당의 윤곽이 가장 잘 보이는 자리는 어디인가요?'],
   ['yugwansun','역사','아우내 장터에서 유관순과 함께 만세를 부른 이들은 누구였을까요?'],
   ['solmoe','사람','김대건이 어린 시절을 보낸 집에서 무엇이 보이나요?']]],
  ['전북',[
   ['geumsan','건축','예배당이 ㄱ자로 꺾이는 자리에 누가 섰을까요?'],
   ['guam','역사','기숙사에서 태극기를 만들던 학생들은 어떤 마음이었을까요?'],
   ['jeondong','사람','이 자리에 성당을 세워 기억하려던 두 사람은 누구인가요?']]],
  ['광주·전남',[
   ['yangnim','건축','언덕 위 사택의 벽돌과 지붕을 함께 살펴보세요.'],
   ['suncheon','역사','매산학교는 왜 스스로 문을 닫았을까요?'],
   ['aeyang','사람','손양원 목사가 함께 살던 이웃의 이야기를 찾아보세요.']]],
  ['대구',[
   ['gyesan','건축','쌍둥이 탑 사이에 핀 꽃 모양 창을 찾아보세요.'],
   ['daegujeil','역사','사람들이 벽돌 한 장씩 모아 지은 예배당에 무엇이 남았나요?'],
   ['cheongna','사람','선교사들의 집 세 채를 보며 이들의 하루를 상상해 보세요.']]],
  ['경북',[
   ['waegwan','건축','수도원의 높은 종탑은 멀리서 보면 어떤 모습일까요?'],
   ['kwon','사람','종을 치던 권정생은 어떻게 강아지똥을 주인공으로 삼았을까요?']]],
  ['부산·울산·경남',[
   ['eonyang','건축','성당의 돌벽에서 창문의 모양을 따라가 보세요.'],
   ['busanmuseum','역사','옛 한글 성경에서 지금과 다른 글자를 찾아보세요.'],
   ['haman','사람','손양원 목사의 어린 시절을 초가집에서 떠올려 보세요.']]],
  ['제주',[
   ['bangju','건축','물에 비친 지붕은 어떤 배처럼 보이나요?'],
   ['yongsu','역사','폭풍을 만난 작은 배는 어떻게 제주에 닿았을까요?'],
   ['isidore','사람','아일랜드에서 온 신부는 왜 목장을 일궜을까요?']]]
 ];
 const picks=new Map(groups.flatMap(([,rows])=>rows.map(([id,topic,question])=>['p-'+id,{topic,question}])));
 const topic=s=>picks.get(s.id)?.topic;
 function state(){
  // The earliest pair of distinct themes reserves two slots. All other visits
  // remain eligible as electives, including extra recommendations and local places.
  const visits=Trail.historyItems(),main=[],free=[],themes=new Set();
  for(const s of visits){
   const t=topic(s);
   if(!s.custom&&t&&!themes.has(t)&&main.length<2){themes.add(t);main.push(s)}
   else if(free.length<2)free.push(s);
  }
  const four=[...main,...free],nation=first.map(id=>Trail.entry(id)).filter(s=>s&&!s.custom&&local.stamps.includes(s.id));
  return {visits,main,free,four,nation,won:four.length===4,full:nation.length===first.length};
 }
 function hint(a){
  if(a.won)return '추천 두 곳과 자유 두 곳을 모두 다녀왔어요.';
  if(a.main.length===2)return '자유 탐방 '+(2-a.free.length)+'곳이 남았어요. 추천 장소를 더 가도 돼요.';
  if(a.main.length===1)return '다음 추천은 '+['건축','역사','사람'].filter(t=>t!==topic(a.main[0])).join('·')+' 중에서 골라 보세요.';
  if(a.free.length===2)return '자유 탐방을 마쳤어요. 추천 주제 두 가지에서 한 곳씩 골라 보세요.';
  return '추천 두 주제에서 한 곳씩, 자유롭게 두 곳.\n완주하면 황금 도장과 증서를 받아요.';
 }
 const src='atlas-gold.webp';
 const load=async url=>{const img=new Image();img.src=url;await img.decode();return img};
 // The exported picture and the on-screen certificate are one and the same canvas.
 const ink='#103d33',gold='#a87927',light='#f6d795';
 function coin(c,img,x,y,r){
  c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.clip();
  c.drawImage(img,x-r,y-r,2*r,2*r);c.restore();
 }
 function paper(cv,medal,land,items,national){
  const c=cv.getContext('2d'),W=1500,H=2120,M=W/2;
  cv.width=W;cv.height=H;
  function label(text,x,y,size,color=ink,max=1230,body=false){
   c.font=body?'560 '+size+'px "Note Sans KR",sans-serif':'700 '+size+'px MaruBuri,serif';
   c.textAlign='center';c.fillStyle=color;c.fillText(text,x,y,max);
  }
  function star(x,y,r,tint){
   c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-r);
   for(let k=0;k<4;k++){c.quadraticCurveTo(.13*r,-.13*r,r,0);c.rotate(Math.PI/2)}
   c.fillStyle=tint;c.fill();c.restore();
  }
  function rule(y,start,end,color=gold){
   c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.moveTo(start,y);c.lineTo(end,y);c.stroke();
   for(const x of [start,end])star(x,y,10,color);
  }
  c.fillStyle=ink;c.fillRect(0,0,W,H);
  const art=()=>{c.save();c.beginPath();c.rect(42,42,W-84,H-84);c.clip()};
  art();
  const paper=c.createRadialGradient(750,870,100,750,920,1400);
  paper.addColorStop(0,'#fffef5');paper.addColorStop(.7,'#fff6df');paper.addColorStop(1,'#e6c18e');
  c.fillStyle=paper;c.fillRect(0,0,W,H);
  if(!national&&land){
   c.drawImage(land,42,1514,W-84,567);
   const sky=c.createLinearGradient(0,1514,0,1728);
   sky.addColorStop(0,'#fff5df');sky.addColorStop(1,'#fff5df00');c.fillStyle=sky;c.fillRect(42,1514,W-84,214);
  }
  if(national){
   const green=c.createLinearGradient(0,1020,0,H);
   green.addColorStop(0,'#154f42');green.addColorStop(1,'#062322');
   c.fillStyle=green;c.fillRect(42,1020,W-84,H-1020);
  }
  c.restore();
  for(const [gap,w,color] of [[21,4,light],[43,8,'#d5a756'],[66,2,gold],[79,2,'#b58948']]){
   c.strokeStyle=color;c.lineWidth=w;c.strokeRect(gap,gap,W-2*gap,H-2*gap);
  }
  for(const x of [0,W])for(const y of [0,H]){
   c.save();c.translate(x,y);c.scale(x?-1:1,y?-1:1);
   const edge=y?light:gold;
   c.strokeStyle=edge;c.lineWidth=4;c.beginPath();c.moveTo(66,246);c.lineTo(66,164);c.arc(66,66,98,Math.PI/2,0,true);c.lineTo(246,66);c.stroke();
   star(104,104,34,edge);star(79,230,13,edge);star(230,79,13,edge);
   c.restore();
  }
  rule(163,238,480);rule(163,1020,1262);
  label('그림과 질문 노트',M,182,51,'#78511e');
  const cy=431;
  c.save();c.translate(M,cy);
  for(let i=0;i<96;i++){
   c.rotate(Math.PI/48);c.fillStyle=i%4===0?'#bc873c':'#d4ac67';c.fillRect(-1.5,198,3,i%4===0?46:18);
  }
  c.restore();
  for(const sign of [-1,1])for(const [x,y,r] of [[322,6,28],[397,6,10],[493,6,7],[284,-90,10],[285,92,13]])star(M+x*sign,cy+y,r,gold);
  c.save();c.shadowColor='#542e1555';c.shadowBlur=26;c.shadowOffsetY=13;
  c.beginPath();c.arc(M,cy,184,0,2*Math.PI);c.fillStyle=gold;c.fill();c.restore();
  coin(c,medal,M,cy,185);
  label(national?'전국 순례 특별 증서':'순례 완주 증서',M,798,126);
  rule(859,201,705);rule(859,795,1299);star(M,859,24,gold);
  if(national){
   label('첫 도감에 담긴 전국 61곳을 모두 다녀왔습니다.',M,1123,51,'#ffebc4',1220,true);
   let index=0;
   for(let row=0;row<6;row++){
    const n=row===0?11:10;
    for(let i=0;i<n;i++)Trail.draw(c,items[index++],M+(i-(n-1)/2)*119,1244+row*124,111);
   }
  }else{
   const pair=items.slice(0,2).map(topic);
   label(pair[0]+(pair[0]==='역사'?'와 ':'과 ')+pair[1]+'에 담긴 이야기를 찾아',M,1100,57,ink,1200,true);
   label('네 곳의 순례를 마쳤습니다.',M,1184,57,ink,1200,true);
   for(let i=0;i<4;i++){
    const x=273+i*318;
    c.beginPath();c.arc(x,1378,123,0,Math.PI*2);c.strokeStyle=gold;c.lineWidth=4;c.stroke();
    Trail.draw(c,items[i],x,1378,235);
    const chars=Array.from(StampAtlas.name(items[i]));
    if(chars.length<=8)label(chars.join(''),x,1560,43,ink,296,true);
    else{
     const mid=Math.min(9,Math.ceil(chars.length/2));
     label(chars.slice(0,mid).join(''),x,1554,39,ink,296,true);
     label(chars.slice(mid,mid+9).join('')+(chars.length>mid+9?'…':''),x,1600,39,ink,296,true);
    }
   }
  }
  const days=items.map(s=>local.stampDates?.[s.id]),dated=days.every(t=>/^\d{4}-\d\d-\d\d$/.test(t));
  const day=dated?days.sort().at(-1):dateKey();
  const [y,m,d]=day.split('-');
  label((dated?'완주일  ':'발급일  ')+y+'년 '+Number(m)+'월 '+Number(d)+'일',national?M:453,national?1991:1763,47,national?light:'#62461e',national?1100:680,true);
  return recipient=>{
   c.fillStyle=paper;c.fillRect(117,890,W-234,126);
   label(recipient,M,980,87,ink,1160);
  };
 }
 function show(national=false){
  const a=state();
  if(!(national?a.full:a.won)||document.querySelector('.sg-dialog[open]'))return;
  const d=document.createElement('dialog');d.className='sg-dialog';
  d.setAttribute('aria-label','황금 도장과 완주 증서');
  d.innerHTML='<div class="sg-head"><h2>'+ (a.full?'<button data-four>네 곳 완주</button><button data-all>전국 61곳</button>':'네 곳 완주')+'</h2><button class="sg-close" aria-label="증서 닫기" autofocus>'+icon('close',23)+'</button></div>'+
   '<div class="sg-sheet"><canvas width="1500" height="2120" role="img"></canvas><i aria-hidden="true"></i></div>'+
   '<div class="sg-form"><label>받는 이름<input type="text" autocomplete="off" maxlength="14" placeholder="우리 반" data-private></label>'+
   '<div><button data-coin disabled>'+icon('save',19)+'황금 도장 저장</button><button data-cert disabled>'+icon('save',19)+'증서 저장</button></div>'+
   '<p role="status"></p></div>';
  const q=t=>d.querySelector(t),cv=q('canvas'),field=q('input'),status=q('p'),seal=q('[data-coin]'),cert=q('[data-cert]');
  const name=()=>field.value.trim()||'우리 반';
  field.value=local.atlasName??local.pilgrimClass??'';
  const close=()=>d.close();
  q('.sg-close').onclick=close;d.onclick=e=>{if(e.target===d)close()};
  window.addEventListener('popstate',close,{once:true});
  d.onclose=()=>{window.removeEventListener('popstate',close);d.remove();cv.width=0};
  document.body.append(d);d.showModal();
  let revision=0;
  const medal=load(src),land=load('pilgrim-cover.webp').catch(()=>null);
  async function display(all){
   const items=all?a.nation:a.four,version=++revision;
   const title=all?'전국 순례 특별 증서':'순례 완주 증서';
   for(const b of d.querySelectorAll('.sg-head h2 button'))b.setAttribute('aria-pressed',b.hasAttribute('data-all')===all);
   cert.disabled=seal.disabled=true;d.classList.remove('sg-on');
   status.textContent='도장을 모아 증서를 만들고 있어요.';
   try{
    const [img,cover]=await Promise.all([medal,land,Trail.prepare(items),document.fonts.ready]);
    if(revision!==version||!d.open)return;
    const write=paper(cv,img,cover,items,all);
    field.oninput=()=>{write(name());cv.setAttribute('aria-label',name()+' '+title+' · '+(all?'전국 61곳':items.map(StampAtlas.name).join(', ')))};
    field.onchange=()=>{local.atlasName=field.value.trim();if(!persist())status.textContent='이름을 이 기기에 저장하지 못했어요.'};
    field.oninput();status.textContent='';d.classList.add('sg-on');
    cert.disabled=seal.disabled=false;
    async function save(coinOnly){
     const b=coinOnly?seal:cert;
     b.disabled=true;
     try{
      let out=cv;
      if(coinOnly){
       out=document.createElement('canvas');out.width=out.height=1024;
       coin(out.getContext('2d'),img,512,512,512);
      }
      const file=name()+' '+(coinOnly?'황금 도장':title)+'.png';
      const blob=await PilgrimBook.encode(out,'image/png');
      if(d.open&&version===revision)PilgrimBook.download(blob,file);
     }catch{status.textContent='그림을 저장하지 못했어요. 다시 시도해 주세요.'}
     finally{if(revision===version)b.disabled=false}
    }
    seal.onclick=()=>save(true);cert.onclick=()=>save(false);
   }catch{if(d.open&&revision===version)status.textContent='증서를 불러오지 못했어요. 연결을 확인하고 다시 열어 주세요.'}
  }
  if(a.full){q('[data-four]').onclick=()=>display(false);q('[data-all]').onclick=()=>display(true)}
  display(national);
 }
 return {groups,topic,state,hint,show};
})();

