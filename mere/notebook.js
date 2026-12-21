// Explicit snapshots, independent of tab recovery and of the search models.
(() => {
'use strict';
function transaction(method,value){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('qp-guide-notebook',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('chats',{autoIncrement:true,keyPath:'id'});
  req.onerror=req.onblocked=()=>reject(Error('storage'));
  req.onsuccess=()=>{
   const db=req.result;
   try{
    const tx=db.transaction('chats',method==='getAll'?'readonly':'readwrite');
    const store=tx.objectStore('chats');
    const result=value===undefined?store[method]():store[method](value);
    tx.oncomplete=()=>resolve(result.result);
    tx.onabort=()=>reject(tx.error);
   }catch(e){reject(e)}
   finally{db.close()}
  };
 });
}
window.createGuideNotebook=({el,button,dialog,shelf,openDialog,snapshot,replace,busy,occupied})=>{
 const home=el('div','notebook');
 const notice=el('div','book-status');
 notice.setAttribute('role','status');
 const message='이 브라우저에서만 볼 수 있어요. 같은 브라우저를 쓰는 분도 읽을 수 있으니 공용 기기에서는 저장하지 마세요. 사이트 데이터를 지우면 함께 삭제돼요.';
 function view(title,...nodes){
  notice.textContent='';
  home.replaceChildren(notice,...nodes);
  shelf.replaceChildren(home);
  openDialog(title);
 }
 dialog.addEventListener('close',()=>{
  if(!dialog.open&&shelf.contains(home))home.replaceChildren();
 });
 function confirmAction(title,copy,label,run,back){
  const actions=el('div','book-actions');
  const cancel=button('취소',back),yes=button(label,async()=>{
   cancel.disabled=yes.disabled=true;
   try{await run()}catch{
    notice.textContent='브라우저 저장 공간을 확인할 수 없어요. 설정이나 남은 공간을 확인해 주세요.';
    cancel.disabled=yes.disabled=false;
   }
  },'primary');
  actions.append(cancel,yes);
  view(title,el('p','',copy),actions);
  cancel.focus({preventScroll:true});
 }
 function save(){
  const data=snapshot();
  if(!data.rows.length)return;
  confirmAction('이 대화를 저장할까요?', '지금까지 답변이 끝난 질문 '+data.rows.length+'개와 답변을 보관함에 저장해요. 새 대화를 시작해도 남아요. '+message,
   '이 브라우저에 저장',async()=>{
    await transaction('add',{...data,time:Date.now()});
    if(dialog.open&&shelf.contains(home))await list('저장했어요. 다음에는 기다리지 않고 바로 읽을 수 있어요.');
   },()=>dialog.close());
 }
 const titleOf=item=>item.rows[0].turn.q;
 const when=item=>new Date(item.time).toLocaleString('ko-KR',{dateStyle:'medium',timeStyle:'short'});
 function open(item){
  if(busy()){notice.textContent='지금 찾고 있는 자료가 있어요. 답변이 끝나면 열어 주세요.';return}
  function load(){
   if(busy())return;
   try{replace(item);dialog.close()}
   catch{notice.textContent='이 대화에 담긴 자료를 지금은 열 수 없어요. 아래에 저장된 글을 보여 드릴게요.';preview(item)}
  }
  if(!occupied()){load();return}
  confirmAction('저장한 대화로 바꿀까요?', '지금 화면의 대화와 작성 중인 글이 사라져요. 필요하면 취소한 뒤 먼저 저장해 주세요.',
   '대화 바꾸기',load,()=>list());
 }
 function textOf(turn){
  return [turn.say,window.GUIDE_LIBRARY.records.get(turn.work)?.name,...turn.cards.flatMap(c=>[window.GUIDE_LIBRARY.records.get(c.work)?.name,c.label,c.why,c.application])].filter(Boolean).join('\n');
 }
 function preview(item){
  const copy=el('div','saved-copy');
  for(const {turn} of item.rows)copy.append(el('strong','',turn.q),el('p','',textOf(turn)));
  home.replaceChildren(notice,copy,button('보관함으로',()=>list()));
 }
 async function list(status=''){
  const query=el('input'),items=el('div','saved-chats'),foot=el('div','book-actions');
  query.placeholder='질문이나 답변에서 찾기';query.setAttribute('aria-label',query.placeholder);
  query.autocomplete='off';query.maxLength=100;
  view('대화 보관함',el('p','sub',message),query,items,foot);
  notice.textContent='저장한 대화를 불러오고 있어요.';
  let entries;
  try{entries=await transaction('getAll')}catch{notice.textContent='저장한 대화를 불러오지 못했어요. 브라우저의 사이트 데이터 설정을 확인해 주세요.';return}
  if(!home.contains(items))return;
  notice.textContent=status;
  entries.reverse();
  const usable=entries.filter(x=>x?.rows?.[0]?.turn?.q);
  query.hidden=!usable.length;
  function search(){
   const term=query.value.trim().toLowerCase();
   items.replaceChildren();
   for(const item of usable){
    if(term&&!item.rows.some(({turn})=>(turn.q+' '+textOf(turn)).toLowerCase().includes(term)))continue;
    const row=el('div','saved-chat'),show=button('',()=>open(item),'show-saved');
    show.append(el('strong','',titleOf(item)),el('span','',when(item)+' · 질문 '+item.rows.length+'개'),el('b','','대화 열기 →'));
    const remove=button('삭제',()=>confirmAction('저장한 대화를 지울까요?',titleOf(item),'삭제하기',async()=>{
     await transaction('delete',item.id);await list('보관함에서 삭제했어요.');
    },()=>list()),'delete-saved');
    remove.setAttribute('aria-label',titleOf(item)+' 삭제');
    row.append(show,remove);items.append(row);
   }
   if(!items.children.length)items.append(el('p','',term?'일치하는 대화가 없어요.':'아직 저장한 대화가 없어요. 답변 아래에서 ‘이 대화 저장’을 눌러 보세요.'));
  }
  query.oninput=search;search();
  if(entries.length)foot.append(button('모두 삭제',()=>confirmAction('보관함을 비울까요?','이 브라우저에 직접 저장한 대화가 모두 삭제돼요. 지운 뒤에는 되돌릴 수 없어요.','모두 삭제',async()=>{
   await transaction('clear');await list('보관함을 비웠어요.');
  },()=>list()),'delete-saved'));
 }
 return {save,list:()=>list()};
};
})();
