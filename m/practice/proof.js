'use strict';
// A proof has no access to the photo album. Only the date, method and selected mission are kept.
const VisitProof=(()=>{
 const rules={
  ganghwa:{
   subject:'돌계단 위 한옥 대문',
   framing:'허용된 바깥길에서 돌계단과 대문 현판이 함께 보이게 담아 주세요. 예배 중에는 촬영을 쉬어 주세요.',
   question:'성당의 기와지붕 위에서 무엇을 발견했나요?',
   link:'https://www.ganghwa.go.kr/open_content/tour/guide/religion.jsp',guide:'강화군 안내',sample:'ganghwa-2'
  },
  yanghwajin:{
   observeFirst:true,subject:'묘원 곁 예배당의 외벽',
   framing:'촬영에 필요한 사전 신청과 허락을 마쳤을 때만, 허락받은 자리에서 계단 모양의 외벽과 세로 창을 담아 주세요. 묘역과 묘비는 제외해 주세요.',
   question:'예배당 정면에서 창과 지붕은 어떤 모양이었나요?',
   link:'https://www.yanghwajin.net/guide/guide.php',guide:'묘원 촬영 신청 안내',sample:'yanghwajin-3'
  },
  cheongna:{
   subject:'선교사 주택의 벽돌벽과 지붕',
   framing:'촬영이 허용된 바깥 산책길에서 지붕과 벽돌벽을 함께 담아 주세요. 주택 내부와 묘역은 찍지 않아요.',
   question:'선교사 주택에서 눈에 띈 지붕과 벽의 재료는 무엇이었나요?',
   link:'https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=7604746a-4ea2-4cd2-8360-a77629b33473',guide:'한국관광공사 안내',sample:'cheongna-1'
  },
  kwon:{
   subject:'옛 학교 건물 위쪽의 동화 장식',
   framing:'촬영이 허용된 마당에서 건물 위쪽과 간판을 담아 주세요. 인물 조형물과 전시실은 빼 주세요.',
   question:'동화나라 앞에서 어떤 이야기 속 인물을 만났나요?',
   link:'https://access.visitkorea.or.kr/ms/detail.do?cotId=6a847788-d3fd-4fdd-b278-03bf8f4da2c4',guide:'한국관광공사 안내',sample:'kwon-1'
  }
 };
 const methods={staff:'활동 · 담당자 확인',observe:'현장 관찰 · 담당자 확인',device:'기기 비교 · 담당자 확인',cloud:'AI 비교 · 담당자 확인'};
 function label(s){const name=methods[local.stampChecks?.[s.id]];return typeof name==='string'?'<small class="vp-method">'+name+'</small>':''}
 const contract='pilgrim-photo-v1';
 const relay='https://ap-ai.hunji08423.workers.dev/?pilgrim-proof=1';
 const cloudAllowed=()=>{try{return location.origin==='https://note.christculture.net'&&window===top&&location.pathname.startsWith('/m/practice/')&&localStorage.getItem('qp-ai-off')!=='1'}catch{return false}};
 // Some phone browsers attach a color profile even when the canvas contains
 // only pixels. Drop all optional APP records and comments before sending.
 function jpeg(canvas,quality){
  const body=atob(canvas.toDataURL('image/jpeg',quality).split(',')[1]);
  const u=i=>body.charCodeAt(i)*256+body.charCodeAt(i+1);
  if(u(0)!==0xffd8)throw Error('jpeg');
  let i=2,out=body.slice(0,2);
  while(i<body.length-4){
   const marker=u(i),len=u(i+2);
   if(marker===0xffda)return btoa(out+body.slice(i));
   if(len<2||i+2+len>body.length)throw Error('jpeg');
   if((marker<0xffe0||marker>0xffef)&&marker!==0xfffe)out+=body.slice(i,i+len+2);
   i+=len+2;
  }
  throw Error('jpeg')
 }
 async function externalCheck(canvas,site,signal){
  if(!cloudAllowed())throw Error('off');
  const options={signal,credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',cache:'no-store'};
  // A previous relay only handles text. Never POST an image to that version.
  const ready=await fetch(relay,options);
  if(!ready.ok||!ready.headers.get('content-type')?.includes('application/json')||(await ready.json()).contract!==contract)throw Error('not_ready');
  let image=jpeg(canvas,.79);
  if(image.length>240000)image=jpeg(canvas,.60);
  if(image.length>240000||signal.aborted||!cloudAllowed())throw Error('oversize');
  const answer=await fetch(relay,{...options,method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({site,contract,image,local:'uncertain',consent:true,noPeople:true})});
  if(answer.status===429)return 'LIMIT';
  if(!answer.ok)throw Error('network');
  const data=await answer.json();
  if(data.contract!==contract)throw Error('response');
  return data.verdict;
 }
 async function preview(file){
  if(!file||file.size>32*1024*1024||!/^image\/(jpeg|png|webp|avif|heic|heif)$/i.test(file.type))throw Error('file');
  const url=URL.createObjectURL(file);
  try{
   const img=new Image();img.src=url;await img.decode();
   const w=img.naturalWidth,h=img.naturalHeight,r=Math.min(1,768/Math.max(w,h));
   if(Math.min(w,h)*r<110)throw Error('small');
   const c=document.createElement('canvas');
   c.width=Math.round(w*r);c.height=Math.round(h*r);
   const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
   g.drawImage(img,0,0,c.width,c.height);return c;
  }finally{URL.revokeObjectURL(url)}
 }
 function inspect(canvas,site,signal,notify){
  return new Promise(resolve=>{
   const frame=document.createElement('iframe');
   frame.hidden=true;frame.setAttribute('sandbox','allow-scripts');frame.referrerPolicy='no-referrer';frame.title='탐방 사진 검사';frame.src='proof-lens.html';
   let sent=false;
   const timer=setTimeout(()=>end('failed'),55000);
   function end(v){
    clearTimeout(timer);window.removeEventListener('message',message);
    signal.removeEventListener('abort',cancel);frame.remove();resolve(v);
   }
   function cancel(){end('cancel')}
   function message(e){
    if(e.source!==frame.contentWindow||e.origin!=='null'||!e.data)return;
    if(e.data.type==='ready'&&!sent){
     sent=true;notify();
     try{
      const pixels=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height);
      frame.contentWindow.postMessage({type:'inspect',pixels,site},'*',[pixels.data.buffer]);
     }catch{end('failed')}
    }else if(e.data.type==='verdict')end(sent?e.data.answer:'failed');
   }
   window.addEventListener('message',message);signal.addEventListener('abort',cancel,{once:true});
   document.body.append(frame);
  })
 }
 function ask(s){
  if(document.querySelector('.vp-dialog'))return Promise.resolve(null);
  return new Promise(resolve=>{
   const d=document.createElement('dialog'),rule=Object.hasOwn(rules,s.target)&&!s.archive?rules[s.target]:null,isVisit=s.type==='place';
   let mission='';
   const q=t=>d.querySelector(t),sel=(id,fn)=>{q('[data-vp="'+id+'"]').onclick=fn};
   const button=(id,text,primary=false)=>'<button type="button" data-vp="'+id+'" class="'+(primary?'btn':'vp-link')+'">'+text+'</button>';
   const abort=new AbortController(),signal=abort.signal;
   let canvas,revision=0,receipt=null;
   function clear(){if(canvas)canvas.width=0;canvas=null}
   const dismiss=()=>{if(d.open)d.close()};
   const active=id=>d.open&&!signal.aborted&&id===revision;
   function award(method,day=dateKey()){
    if(!d.open||receipt||!day||day>dateKey())return;
    receipt={method,day,...(isVisit?{mission}:{})};dismiss();
   }
   d.className='vp-dialog';d.setAttribute('aria-labelledby','vp-title');
   d.innerHTML='<div class="vp-shell"><header><span>'+(isVisit?'보물찾기':'교회 활동')+'</span><button class="icon-btn" aria-label="닫기" autofocus>'+icon('close',23)+'</button></header><h2 id="vp-title" tabindex="-1">'+esc(s.name)+'</h2><div class="vp-content"></div></div>';
   document.body.append(d);q('header button').onclick=dismiss;
   window.addEventListener('popstate',dismiss,{once:true});window.addEventListener('pagehide',dismiss,{once:true});
   d.onclose=()=>{
    abort.abort();clear();d.remove();
    window.removeEventListener('popstate',dismiss);window.removeEventListener('pagehide',dismiss);
    resolve(receipt);
   };
   function show(html){
    revision++;q('.vp-content').innerHTML=html;
    if(d.open){q('h2').focus({preventScroll:true});d.scrollTop=0}
   }
   function staff(method='observe'){
    clear();
    if(!['device','cloud'].includes(method))method='observe';
    const lead=method==='observe'?'함께 본 것을 이야기한 뒤 인솔 담당자가 확인해 주세요.':'사진이 이곳의 특징과 비슷해요. 실제 방문 여부는 인솔 담당자가 확인해 주세요.';
    const formIntro=isVisit?'<p class="vp-prompt">'+esc(mission||rule?.question)+'</p><p>'+lead+'</p>':'<div class="vp-badge">'+dStamp()+'</div><p>활동을 마친 뒤 교회 담당자가 확인해 주세요. 사진은 필요 없어요.</p>';
    show(formIntro+'<form><label class="vp-day">'+(isVisit?'다녀온 날':'활동한 날')+'<input type="date" required max="'+dateKey()+'" value="'+dateKey()+'"></label>'+
     '<label class="vp-check"><input type="checkbox" required><span>담당자로서 우리 반의 '+(isVisit?'현장 방문과 관찰을':'활동을')+' 확인했어요.</span></label>'+
     '<button class="btn" type="submit" disabled>'+icon('stamp',20)+'도장 찍기</button></form>'+(isVisit?button('back','다른 미션 고르기'):''));
    const form=q('form'),consent=q('input[type=checkbox]'),day=q('input[type=date]');
    form.oninput=()=>q('form button').disabled=!consent.checked||!day.validity.valid;
    form.onsubmit=e=>{e.preventDefault();if(consent.checked&&day.validity.valid)award(isVisit?method:'staff',day.value)};
    if(isVisit)sel('back',home);
   }
   function dStamp(){
    const i=S.stamps.findIndex(x=>x.id===s.id);
    return i<0?icon('stamp',44):'<span class="pp-cut"><img alt="" src="pilgrim-seals.webp" style="left:-'+i%4*100+'%;top:-'+Math.floor(i/4)*100+'%"></span>';
   }
   function home(){
    clear();
    if(!isVisit)return staff();
    mission='';
    const choice=(i,name,ico,hint='')=>'<button class="nt-option" type="button" data-vp="'+name+'"><span>'+icon(ico,23)+'</span><b>'+esc(s.choices[i])+(hint?'<small>'+hint+'</small>':'')+'</b>'+icon('down',18)+'</button>';
    const saved=Trail.planned().includes(s),canAdd=Trail.slots().some(a=>a.slot);
    show('<p>세 가지 중 <b>하나</b>를 해 보고 담당자에게 확인받으세요.</p>'+
     choice(0,'first','compass',rule?'사진 비교 선택 가능':'')+
     choice(1,'second','star')+choice(2,'third','chat')+
     '<p class="nt-tip">전시물이 없거나 촬영이 어려우면 사진 없이 다른 미션을 해도 돼요.</p>'+
     (saved||canAdd?button('plan',saved?'우리 반 탐방지에서 빼기':'우리 반 탐방지로 정하기'):''));
    if(saved||canAdd)sel('plan',()=>{const plan=Trail.plan(s);if(plan){receipt={plan};dismiss()}});
    sel('first',()=>{mission=s.choices[0];rule?photoIntro():staff()});
    sel('second',()=>{mission=s.choices[1];staff()});
    sel('third',()=>{mission=s.choices[2];staff()});
   }
   function photoIntro(){
    const photo=button('photo',rule.observeFirst?'사전 허락을 받은 경우만 사진 확인':'사진으로 확인하기',!rule.observeFirst);
    const observe=button('observe','사진 없이 담당자 확인',!!rule.observeFirst);
    show('<div class="vp-example"><img alt="'+rule.subject+'" src="https://christculture.net/_read/n/img/'+rule.sample+'.jpg"><small>참고 사진 · 한국관광공사 (TourAPI)</small></div>'+
     '<h3>'+rule.subject+'</h3><p>'+(rule.observeFirst?'묘원은 사진 촬영 신청 절차가 있어요. 사진 없이 함께 본 것을 이야기해도 돼요.':'사진을 찍기 전에 현장의 촬영 안내를 확인해 주세요.')+'</p>'+
     '<a href="'+rule.link+'" target="_blank" rel="noopener noreferrer">'+rule.guide+' ↗</a>'+
     (rule.observeFirst?observe+photo:photo+observe)+button('back','다른 미션 고르기'));
    sel('back',home);
    if(q('img'))q('img').onerror=()=>{if(q('.vp-example'))q('.vp-example').hidden=true};
    sel('photo',choose);sel('observe',staff);
   }
   function choose(){
    clear();
    show('<h3>'+rule.subject+'</h3><p>'+rule.framing+'</p>'+
     '<p class="vp-prompt">사람이나 차량 번호가 나오지 않게 찍어 주세요. 아이들 사진은 도장을 받은 뒤 추억으로만 남겨 주세요.</p>'+
     '<label class="vp-check"><input type="checkbox"><span>'+(rule.observeFirst?'사전에 촬영 허락을 받았어요.':'이곳에서 사진을 찍어도 된다고 확인했어요.')+'</span></label>'+
     '<input type="file" accept="image/*" capture="environment" aria-label="카메라" hidden><input type="file" accept="image/*" aria-label="현장 사진 선택" hidden>'+
     button('camera','현장 사진 찍기',true)+button('album','직접 찍은 사진 고르기')+button('observe','사진 없이 담당자 확인'));
    const check=q('input[type=checkbox]'),camera=q('[capture]'),album=q('input[type=file]:not([capture])');
    const toggle=()=>{q('[data-vp=camera]').disabled=q('[data-vp=album]').disabled=!check.checked;camera.disabled=album.disabled=!check.checked};
    check.onchange=toggle;toggle();
    sel('camera',()=>camera.click());sel('album',()=>album.click());sel('observe',staff);
    camera.onchange=album.onchange=async e=>{
     const file=e.target.files[0];e.target.value='';if(!file||!check.checked)return;
     show('<p role="status">사진을 준비하고 있어요.</p>');
     const seq=revision;
     try{
      const c=await preview(file);
      if(!active(seq)){c.width=0;return}
      canvas=c;
      show('<div class="vp-preview" data-private></div><p>이 사진 한 장을 휴대폰에서 먼저 확인해요. 사진은 수첩에 남지 않아요.</p><p class="vp-small">처음에는 검사 도구를 내려받아요. 데이터 요금이 들 수 있어요.</p>'+button('inspect','이 기기에서 확인',true)+button('retry','다른 사진 고르기'));
      q('.vp-preview').append(canvas);sel('inspect',inspectOne);sel('retry',choose);
     }catch{if(active(seq))retry('사진을 읽지 못했어요. 다른 JPG 또는 PNG 사진으로 다시 해 주세요.')}
    };
   }
   function retry(text){
    clear();
    show('<p role="status" class="vp-prompt">'+text+'</p><p>'+rule.framing+'</p>'+button('retry','사진 다시 고르기',true)+button('observe','사진 없이 담당자 확인'));
    sel('retry',choose);sel('observe',staff);
   }
   const blocked='사람으로 보이는 부분이 있어요. 누구도 나오지 않는 건물 사진을 골라 주세요.';
   async function inspectOne(){
    show('<p role="status" class="vp-wait">기기에서 검사할 준비를 하고 있어요.</p>');
    const seq=revision;
    const verdict=await inspect(canvas,s.target,signal,()=>{if(active(seq))q('.vp-wait').textContent='사진과 장소의 특징을 비교하고 있어요.'});
    if(!active(seq))return;
    if(verdict==='match')return staff('device');
    if(verdict==='person')return retry(blocked);
    if(verdict==='example')return retry('참고 사진과 거의 같아요. 현장에서 직접 찍은 사진을 골라 주세요.');
    if(verdict==='miss')return retry('이 장소의 특징을 찾지 못했어요. 다른 사진을 골라 주세요.');
    if(verdict!=='uncertain')return retry('이 기기에서 검사를 마치지 못했어요. 사진은 전송되지 않았어요.');
    if(!cloudAllowed())return retry('기기에서 사진을 판별하기 어려워요. 지금은 추가 AI 확인을 사용할 수 없어요.');
    show('<h3>이 장소인지 확실하지 않아요</h3><div class="vp-preview" data-private></div>'+
     '<p>동의하면 위 사진의 축소본과 장소 이름만 사이트 중계 서버를 거쳐 Claude에 한 번 보내요. 파일 이름과 위치 정보는 뺍니다. 전송한 자료는 <a href="https://privacy.anthropic.com/" target="_blank" rel="noopener noreferrer">Anthropic 정책</a>에 따라 처리됩니다.</p>'+
     '<label class="vp-check"><input type="checkbox"><span>사람과 개인정보가 없고 외부 전송이 허용된 사진입니다. 이 한 장의 AI 판독에 동의합니다.</span></label>'+
     button('send','이 한 장만 보내서 확인',true)+button('observe','보내지 않고 담당자 확인')+button('retry','다른 사진 고르기'));
    q('.vp-preview').append(canvas);
    const control=q('input'),send=q('[data-vp=send]');send.disabled=true;control.onchange=()=>send.disabled=!control.checked;
    sel('observe',staff);sel('retry',choose);
    send.onclick=async()=>{
     if(!control.checked||send.disabled||!d.open||!send.isConnected)return;
     send.disabled=true;
     show('<p class="vp-wait" role="status">AI가 장소의 특징을 한 번 더 확인하고 있어요.</p>');
     const step=revision,controller=new AbortController(),stop=()=>controller.abort();
     signal.addEventListener('abort',stop,{once:true});
     const timer=setTimeout(stop,30000);
     try{
      const answer=await externalCheck(canvas,s.target,controller.signal);
      if(!active(step))return;
      if(answer==='MATCH')staff('cloud');
      else retry(answer==='LIMIT'?'추가 AI 확인 한도에 닿았어요. 사진 없이 담당자에게 확인받을 수 있어요.':answer==='PERSON'?blocked:'이 사진으로는 장소를 확인하기 어려워요.');
     }catch{if(active(step))retry('추가 확인을 마치지 못했어요. 사진을 자동으로 다시 보내지 않아요.')}
     finally{clearTimeout(timer);signal.removeEventListener('abort',stop)}
    };
   }
   home();d.showModal();
  });
 }
 return {ask,label};
})();
