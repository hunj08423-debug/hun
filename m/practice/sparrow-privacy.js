'use strict';
// Offsets only. No training data, names, hashes of names or matched values are kept.
const SparrowPrivacy=(()=>{
 const family='김이박최정강조윤장임한오서신권황안송류유전홍고문양손배백허남심노하곽성차주우구민진나지엄채원천방공현함변염여추도소석선설마길연위표명기반왕금옥육인맹제모탁국어은편용예경봉';
 const names='(?:남궁|황보|제갈|선우|['+family+'])';
 const end='(?=$|[^가-힣]|(?:이고|이구|이야|이에요|예요|입니다|인데|라고|이가|이는|이랑|와|과|랑|한테서|에게서|한테는|께서|한테도|에게는|한텐|네|한테만|한테|에게|하고|이라는|이라고|학생|선생님|목사님|전도사님|집사님|장로님|권사님|가|이|아|야|을|를|은|는|의|씨|님)(?=$|[^가-힣]|에|요|는|도|랑|께|게|라|하|해|지))';
 const notName=/^(뭐였더라|불러|불러줘|불러줄|무엇인가|맞나요|궁금해|궁금해요|뭐야|뭐지|뭐예요|뭐였지|기억나|생각나|아니라|알려|알려줘|알려줄래|쓰면|말하면|친구|학생|선생님|함께|괜찮아|하나님|예수님|성령님|선생님|선교사|신앙심|어린이|신학생|중학생|고등학|이야기|친구들|친구가|그친구|성경책|이렇게|이제는|이대로|이상한|이것도|이거야|이유가|오늘은|엄마가|우리반|정말로|성경이|가명이|사람이|마음이|이름은|이름이|이름도|이름만|우리말|이름을|그대로|이유를|학부모|학생이|처음에|시간이|내가요|기도해|어떻게|아무도|모르겠|아니야|하늘에|하늘로|보고싶|말하기|고마워|고민이|이해해|이해가|고민을|그렇게|의미가|좋겠어|나에게|나한테|너에게|너한테|일단은|하나만|김밥을|걱정이|아이가|나는요|서로가|지금은)$/;
 const ordinary=/^(?:거기|떴다|들린다|가리고|말할|오다가|연주가|없어도|부르면|옆에|옆을|빠진|제보한|가릴게요|빼고|빼지|뺄게|올려|넣지|없이|모르게|바뀌어도|설명과|어차피|이번엔|주신다|지긋한|기준선|연구소|지난주|여지나|구체적|인터뷰|여성은|조건은|들리면|인원수|기다린|말하지|마음을|신앙.|구원.|표시.|여호와|나중에|오랜만|한동안|콩이|마리아|이야기|강아지|장면.|장소.|공경.|허락.|박해.|기도.|성경.|신앙.|권사님|장로님|여호수|여기.|공동체|장례식|기다림|기다리|기다린|이해.|의미.|지금.|소리.|소중.|잠시.|조용히|지나가|먼저.|문제.|가족.|부모.|교사.|우리.|이제.|공연.|이름.|서아[야가의는를]|(?:채원|지훈|도윤|현우|윤재|지호|지후|선우|민호|하람|주원|예린|은서|서연|은재|예은|소연)[은는가이야아를을의도])$/;
 const patterns=[
   ['contact',/[\w.+%-]+\s*@\s*[\w-]+(?:\s*\.\s*[\w-]+)+/giu],
   ['contact',/(?:\+?82[-.\s()]*0?|0|공|영)(?:[-.\s()/]*[0-9공영일이삼사오육칠팔구]){8,11}(?!\d)/gu],
   ['contact',/(?<!\d)(?:\d[. \t-]*){7,12}\d(?!\d)/gu],
   ['contact',/(?:연락처|폰번호|전화번호|카톡(?:\s*아이디|id)?|텔레그램|인스타(?:그램)?|오픈채팅|휴대폰)(?:은|는|이|가)?[\s:=]*(@?[\w.][\w.-]{2,}|[공영일이삼사오육칠팔구\d][공영일이삼사오육칠팔구\d .-]{5,}[공영일이삼사오육칠팔구\d])/giu],
   ['contact',/(?:https?:\/\/|www\.)[^\s<>]+|(?:^|\s)(@[\w.-]{3,})/giu],
   ['title',new RegExp('(?:^|[^가-힣])('+names+'\\s?)(?=선생님|목사님|장로님|권사님|집사님|전도사님)','gu')],
   ['name',/(?:실명|성명|이름)(?:은|이|란에|[:：]|(?=\s))[\s:=]*([가-힣]{2,3}?)(?=야|이고|이구|이라고|라고|이에요|예요|입니다|이야|인데|학생|[은는이가]?\s|[.,!?]|$)/gu],
   ['name',new RegExp('(?:저는|나는|제가|본인|우리\\s*반|학생|제자|친구|교사|이름은|실명은)\\s*('+names+'[가-힣]{2})(?=이라|라고|이에요|예요|입니다|인데|이고|이구|이란|한테|에게|학생|씨|님|선생님|이랑|이가|이는|이도|[이가을를은는의](?:\\s|$))','gu')],
   ['name',new RegExp('(?:^|[^가-힣])('+names+'[가-힣]{2})(?=\\s*(?:학생|선생님|집사님|교사님|간사님|목사님|장로님|전도사님|권사님|이란|이라고|입니다|이에요|예요|인데요|라는|씨(?:\\s|$)))','gu')],
   ['name',new RegExp('(?:^|[^가-힣])((?:김|박|최|홍|윤|곽|염|남궁|황보|제갈)\\s?[가-힣]{2})'+end,'gu')],
   ['name',new RegExp('(?:^|[^가-힣])('+names+'[가경건규기나단다도동라려리린민범보빈상서석선성소수승시신아안연영예우원유윤은인재정제준지진찬채철태하현혜호효희훈][경규기나다람리림린민미빈석선성솔수순슬아안연영예우원유윤은율인재정준지진찬채철태하현혜호화효희훈])'+end,'gu')],
   ['name',/(?:제 이름은|실명은?|이름은|성명은?|my name is)\s*[:=]?\s*([a-z]{2,20}(?:\s+[a-z]{2,20}){1,2})\b/giu]
 ];
 function ranges(raw){
   if(!raw||typeof raw!=='string')return [];
   // Keep a map to UTF-16 offsets in the original textarea, even with fullwidth digits.
   const index=[];let s='',at=0;
   for(const ch of raw){
     const piece=ch.normalize('NFKC').replace(/[\p{Cf}\u0300-\u036f]/gu,'').replace(/[‐‑‒–—−]/g,'-');
     for(let j=0;j<piece.length;j++)index.push(at);
     s+=piece;at+=ch.length;
   }
   index.push(at);
   const found=[];
   for(const [kind,re] of patterns){
     for(const m of s.matchAll(re)){
       const token=m[1]||m[0];
       if(kind==='name'){
         if(/(?:선생|목사|장로|권사|집사)$/.test(token)&&s[m.index+m[0].length]==='님')continue;
         const word=token.replace(/\s/g,'');
         if(notName.test(word)||ordinary.test(word))continue;
         if(/(?:하|은|는|면|랑|도|와|로|죠|기|지|던|다|을|를|만|한|할|과)$/.test(word)&& !/(?:민지|서현|은지|예지|서은|다은|지은|하은|예은|지한|우진|지우|수지|윤지)$/.test(word)&&
             !/^(?:김|박|최|홍|윤|곽|염|남궁|황보|제갈)/.test(word)&&
             !/(?:이름|성명|실명|저는|제가|나는|학생|제자|친구|우리\s*반)/.test(m[0]))continue;
       }
       const end=m.index+m[0].length;
       found.push({kind,start:index[end-token.length],end:index[end]});
     }
   }
   const kept=[];
   for(const item of found.sort((a,b)=>a.start-b.start||b.end-a.end)){
     const last=kept.at(-1);
     if(last&&last.end>item.start)last.end=Math.max(last.end,item.end);
     else kept.push(item);
   }
   return kept;
 }
 const find=text=>ranges(text)[0]||null;
 function mask(text,alias='친구'){
   for(const r of ranges(text).reverse()){
     let after=text.slice(r.end);
     if(r.kind==='name'&&alias==='친구'){
       after=after.replace(/^이에요/,'예요').replace(/^이라고/,'라고').replace(/^이(야|랑|가|는|도)/,'$1').replace(/^이(?=\s|[.?!,]|$)/,'가').replace(/^은/,'는').replace(/^을/,'를').replace(/^아(?=\s|[.?!,]|$)/,'야').replace(/^과(?=\s|$)/,'와');
     }
     text=text.slice(0,r.start)+(r.kind==='title'?'':r.kind==='name'?alias:'○○')+after;
   }
   return text;
 }
 return Object.freeze({find,mask,ranges});
})();
if(typeof module==='object'&&module.exports&&typeof window==='undefined')module.exports=SparrowPrivacy;
