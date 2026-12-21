/* 로컬 전용. tools/ask-check에서 node guide-test.cjs 로 실행. 외부 통신 없음. */
"use strict";
const fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const read=n=>fs.readFileSync(path.resolve(__dirname,"../..",n),"utf8").replace(/\r\n/g,"\n");
function page() {
  const ctx=vm.createContext({URL,document:{baseURI:"https://local.invalid/feel.html",getElementById:()=>true}});
  vm.runInContext("globalThis.window=globalThis;const Clock=Date;globalThis.Date=class extends Clock{constructor(...a){super(...(a.length?a:[2026,11,17,12]));}static now(){return +new Clock(2026,11,17,12);}}",ctx);
  return ctx;
}
function search(check) {
  const c=page(),s=read("library.html");
  const part=(a,b)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(a);return s.slice(i,j);};
  const decl=name=>part("const "+name+" = ","\n");
  vm.runInContext(read("qp-content.js"),c);
  vm.runInContext(read("ask-search-info.js"),c);
  for(const file of ["ask-book-data.js","ask-book-rag.js","ask-cards.js"])vm.runInContext(read(file),c);
  vm.runInContext(read("ask-thread.js"),c);
  const src=["const askLog=[];",decl("thread"),decl("LB_EN"),part("const TR = ","const CHECKED = "),
    ...["IDS","NR_IDS","LIST","Q","T","M","byFirst"].map(decl),part("const SERIES = [","\n];")+"\n];",decl("inSeason"),
    part("const adventWeek = ","const seriesNow = "),decl("seriesNow"),decl("ASK_START"),
    part("const VERDICT = ","const vOf = "),decl("vOf"),"const VO_ON=false, ASK_NOCARD=false;",
    part("const ASK_PIN = ","const ASK_TWO = "),"({LIST,NR_IDS,RES,askRank,askLog,askCat,askPrompt,ASK_PIN,thread})"].join("\n");
  const lib=vm.runInContext("{\n"+src+"\n}",c);
  const rag=c.ASK_BOOK_RAG, books=Object.entries(c.ASK_BOOK_DATA), ids=new Set(lib.LIST);
  check("검색 대목의 등록 자료와 출처",books.length>0 && books.every(([id,b])=>ids.has(id) && lib.RES[id].title===b.title &&
    b.url.startsWith("https://") && b.notes.length>=3 && b.notes.every(n=>n.at&&n.keys&&n.guide&&n.basis&&n.question)));
  const text="선생님이 사해 사본을 비교하려고 합니다. 관련 책이 있나요?";
  const pool={ids}, state={goal:"자료",format:"책"};
  const prompt=lib.askPrompt(text,[],{state,pool});
  const hit=pool.passages.get("book-fischer-ot");
  check("등록 대목만 전송하고 보호 자료와 길이 한도를 지킴",hit?.at.includes("쿰란") && pool.passages.size<=2 &&
    prompt.includes(hit.guide) && !prompt.includes(c.ASK_BOOK_DATA[hit.id].notes[0].question) && prompt.length<=15000 &&
    lib.ASK_PIN.every(id=>prompt.includes(id)) && lib.thread.cited({basis:hit.guide.slice(0,16)},pool.lines[hit.id]));
  check("영상만 남은 목록에 책을 추가하지 않음",!rag.find(text,new Set(["bp-gen"])).length);
  check("핵심 단서가 없으면 대목을 붙이지 않음",!rag.find("교사가 다음 주에 공부할 자료",ids).length);
  check("등록된 근거가 없는 반려동물의 사후 질문은 보류",!rag.find("키우던 강아지도 천국에 가나요?",ids).length);
  const history=q=>rag.find(q,ids).find(h=>h.id==="book-noll-turning")?.at;
  check("같은 책 안에서 동서 교회 분열과 종교개혁을 구별",history("서방 교회와 동방 교회는 왜 갈라졌나요?")?.startsWith("6장") &&
    history("가톨릭과 개신교는 왜 갈라졌나요?")?.startsWith("7장"));
  check("끝맺음이나 일상 표현 하나로 대목을 정하지 않음",!history("교회와 교회는 왜 갈라졌나요?") &&
    !rag.find("동생이 제 말을 들어 주지 않아요.",ids).length);
  // 저장된 대목이 목록 순서나 다른 책의 위치를 가리키지 않는지 확인한다. 추천 정확도 검사가 아니다.
  const refs=new Set();
  check("모든 등록 대목의 식별값이 고유하고 책과 일치",books.every(([id,b])=>b.notes.every(n=>{
    const hit=rag.find(n.question,new Set([id]))[0];
    if(!hit?.ref || refs.has(hit.ref))return false;
    refs.add(hit.ref);
    const source=rag.resolve(id,hit.ref);
    return source?.at===n.at && source.guide===n.guide && source.basis===n.basis && !rag.resolve("other",hit.ref);
  })));
  const danger={ids};
  lib.askCat(text,10000,[],{...state,childSafety:true},danger);
  check("보호 대화에서 책 대목 검색 중지",!danger.passages.size);
  check("짧은 주제어를 다른 낱말의 끝과 시작에서 조립하지 않음",
    ["준비됐어요. 나무를 그려도 될까요?", "행사 영상 제작을 배워요", "야구 전술을 알려주세요"].every(q=>!rag.find(q,ids).length));
  {
    // 등록 정보만 추가한다. 개별 책의 id나 대목 수를 검색 코드에 추가하지 않는다.
    const catalog=page(), data=catalog.ASK_BOOK_DATA={...c.ASK_BOOK_DATA};
    for(let i=0;i<1000;i++){
      const term="색표본"+String(i).padStart(4,"0");
      data["sample"+i]={title:term,limit:"견본",notes:[{keys:"!"+term,at:"부록 "+i,question:term+"을 찾아보자",guide:"기록 "+i,basis:"목차"}]};
    }
    data.sample999.notes[0].at="부록 999 · 식물로 물들이는 천";
    vm.runInContext(read("ask-book-rag.js"),catalog);
    const expanded=catalog.ASK_BOOK_RAG, all=new Set(Object.keys(data));
    const last=expanded.find("염색 도감에서 색표본0999를 볼까요?",all);
    check("가상 자료 천 권 중 새 항목 검색과 원래 자료 보존",last.length===1 && last[0].id==="sample999" &&
      expanded.resolve(last[0].id,last[0].ref)?.at==="부록 999 · 식물로 물들이는 천" && expanded.find(text,all)[0]?.ref===hit.ref);
    check("새 소제목 전체를 찾되 낱말 조각과 문장을 이어 붙이지 않음",
      expanded.find("교사가 식물로 물들이는 천을 살펴보려 해요.",all)[0]?.id==="sample999" &&
      ["식물로 만든 염료","식물로. 물들이는 천","미생식물로 물들이는 천","부록 999"].every(q=>!expanded.find(q,all).some(x=>x.id==="sample999")));
    all.delete("sample999");
    check("새 자료도 독자 조건을 벗어나면 제외",!expanded.find("색표본0999",all).length);
    const resources={a:{kind:"책",note:"벽돌을 굽는 과정"},b:{kind:"책",note:"숲의 색"}};
    const cue={id:"b",guide:"잎과 열매에서 색을 얻는 과정을 비교한다.",at:"2장과 4장"};
    const turn={state:{goal:"자료",format:"책"},pool:{ids:new Set(["a","b"]),sent:new Set(["a","b"]),passages:new Map([["b",cue]])}};
    const q="식물 염색에 관한 책과 읽을 부분을 찾아주세요.";
    const a={status:"match",picks:[{id:"a",basis:resources.a.note,why:cue.guide}],say:cue.guide};
    const api=lib.thread;
    check("첫 후보라도 다른 책에만 요청한 대목이 있으면 한 번 검토",api.reviewReason(q,turn,a)==="book-passage" &&
      !api.reviewReason("책을 한 권 추천해 주세요.",turn,a) && !api.reviewReason(q,{...turn,danger:true},a));
    api.groundBooks(q,turn,a,a.picks,resources);
    check("재검토 실패 시 다른 책을 대신 고르거나 근거를 섞지 않음",!a.picks.length && a.status==="unverified" && !a.say.includes(cue.guide));
    const b={status:"match",picks:[{id:"b",why:resources.a.note}],say:"4장 제목은 식물 염색이에요."};
    api.groundBooks(q,turn,b,b.picks,resources);
    check("여러 장의 안내를 한 장의 제목으로 만들지 않음",b.picks[0].why===cue.guide && !b.say.includes("4장") && !api.reviewReason(q,turn,b));
    const pair={picks:[{id:"b",why:"다른 책"},{id:"a",why:cue.guide}]};
    api.groundBooks(q,turn,pair,pair.picks,resources);
    check("두 책을 골라도 각자 등록한 설명만 사용",pair.picks[0].why===cue.guide && pair.picks[1].why===resources.a.note);
    const intro={picks:[{id:"a",why:"10장"}]};
    api.groundBooks(q,{...turn,pool:{...turn.pool,passages:new Map()}},intro,intro.picks,resources);
    check("소개만 있으면 대목 미확인 표시",intro.say.includes("확인하지 못") && intro.picks[0].why===resources.a.note);
    const none={status:"no_match",picks:[],say:"그 책은 등록되지 않았어요."};
    api.groundBooks(q,turn,none,[],resources);
    check("추천 보류를 미등록으로 단정하지 않음",!none.say.includes("등록") && none.say.includes("살펴본") && !none.picks.length);
  }
  check("짧은 이름에 조사가 붙어도 인식하고 긴 용어의 띄어쓰기도 허용",
    ["요나는", "노아의", "방주를", "구전으로", "교만한", "니케아 공의회"].every(q=>rag.find(q,ids).length));
  check("한 문장 속 검색처 요청과 별도 문장에 등장한 장소를 구분",
    lib.thread.plan("당시 사람들은 어디에서 살았나요? 관련 책을 찾아주세요.",[]).state.format==="책" &&
    lib.thread.plan("원문은 어디에서 검색할 수 있을까요?",[]).state.format==="검색처");
  const best=q=>lib.askRank(q)[0][0];
  check("사별한 배우자의 수기를 교회 이탈과 구분",best("배우자를 떠나보낸 뒤 읽을 애도 일기를 찾습니다")==="book-lewis-grief");
  check("자녀의 교회 이탈은 그대로 검색",best("자녀가 교회를 떠났어요. 가정의 신앙 대화를 다룬 기사")==="art-bridge");
  check("같은 주제의 학술서와 입문서 구분",best("고대 선물 교환 호혜성을 살핀 바울의 은혜 전문 연구")==="book-barclay-gift" && best("은혜가 삶을 바꾸는 힘을 쉽게 쓴 바울 입문서")==="book-barclay-grace");
  const cases=JSON.parse(read("tools/ask-check/live-cases.json")).filter(t=>t.any?.length);
  const rows=cases.map(t=>{
    lib.askLog.length=0;
    for(const q of t.before||[])lib.askLog.push({q,ids:[]});
    const ids=lib.askRank(t.q).map(r=>r[0]);
    const matches=id=>t.any.some(v=>v.endsWith("*")?id.startsWith(v.slice(0,-1)):id===v);
    const rank=ids.findIndex(matches)+1;
    return {key:t.key,group:t.group,q:t.q,hasPast:!!t.before?.length,wild:t.any.some(x=>x.includes("*")),rank,first:lib.RES[ids[0]].title,wanted:rank?lib.RES[ids[rank-1]].title:"없음",expected:t.any};
  });
  const summary=items=>[items.length,...[1,5,20].map(k=>items.filter(t=>t.rank>0&&t.rank<=k).length)];
  return {eligible:lib.LIST.length,excluded:lib.NR_IDS.length,rows,all:summary(rows),topic:summary(rows.filter(t=>t.group==="주제")),personal:summary(rows.filter(t=>t.group==="고민")),exact:summary(rows.filter(t=>!t.wild&&!t.hasPast))};
}
function makeGuide(en=false){
  const c=page();
  for(const name of ["feel-places.js",...(en?["feel-en.js"]:[]),"feel-data.js","feel-art.js","ask-more.js","feel-context.js"])
    vm.runInContext(read(name),c,{filename:name});
  const data=c.FEEL_DATA(en?c.FEEL_EN:null);
  const m=c.ASK_MORE.make(data,en,{inPage:true});
  const a=c.FEEL_CONTEXT.create(m,en,(ko,e)=>en?e:ko);
  const narrow=(q,k="make",regions=[],months=[])=>m.narrow(q,{kinds:[k],regions,months,abroad:false});
  return {m,data,a,narrow};
}

async function run(){
  const {m,a,data,narrow}=makeGuide(), en=makeGuide(true);
  const passed=[],failed=[];
  const check=(name,ok)=>(ok?passed:failed).push(name);
  const go=(q)=>narrow(q,"go",["jeonbuk"]).ids;
  const pick=(q)=>narrow(q,"make",[],[12]).ids;
  const dawn=a.subject("make:dawn"),art=a.subject("art:thomas");
  const reply=(ctx,q)=>JSON.stringify(a.answer(ctx,q));
  const ids=(q)=>narrow(q).ids;
  const byId=id=>m.MAKE.find(x=>"m-"+x.id===id);
  // 현재 행사 목록으로 경계값을 계산한다. 목록에서 빠진 행사 번호를 기대하지 않는다.
  const timedIds=n=>m.MAKE.filter(x=>m.duration(x)>0&&m.duration(x)<=n).map(x=>"m-"+x.id).sort();
  const timeMatches=(q,n)=>JSON.stringify([...ids(q)].sort())===JSON.stringify(timedIds(n));
  check("10분 경계 포함",timedIds(10).length>timedIds(9).length&&timeMatches("9분 이내",9)&&timeMatches("10분 안에 할 수 있는 행사",10));
  check("짧게 부탁하면 제목을 지목해도 제한 적용",!ids("새벽송을 10분 안에 할 수 있나요?").includes("m-dawn"));
  check("60분에는 90분짜리 제외",timeMatches("한 시간 이내",60)&&timeMatches("60분",60)&&!ids("한 시간 이내").includes("m-emmaus"));
  check("90분에는 다시 포함",timeMatches("1시간 반 이내",90)&&ids("1시간 반 이내").includes("m-emmaus"));
  check("20분씩 두 번은 총 40분",!ids("30분").includes("m-alleluia")&&ids("40분").includes("m-alleluia"));
  check("한영 활동 시간 일치",m.MAKE.every(x=>m.duration(x)===en.m.duration(en.m.MAKE.find(y=>x.id===y.id))));
  check("혼자일 때 필요한 어른이 2명인 활동 제외",ids("교사 한 명").length>0 && !ids("교사 한 명").some(i=>["m-dawn","m-starsingers","m-emmaus","m-samuel"].includes(i)));
  check("같은 성탄 행사, 다른 조건",pick("성탄 행사").includes("m-dawn") && !pick("교사 혼자 성탄 행사").includes("m-dawn"));
  check("자료에서 확인되지 않은 혼자 진행은 보장 안 함",reply(a.subject("make:manger"),"혼자 가능한가요?").includes("적혀 있지"));
  check("임의의 응답이 조건 위반 자료를 되살리지 않음",!m.tidy({picks:[{id:"m-dawn"},{id:"fabricated"}]},narrow("교사 한 명")).length);
  check("전북 전체",m.regionList("jeonbuk").all.length===6);
  check("전주 두 곳",go("전주 하루 나들이").sort().join(",")==="p-chimyeong,p-jeondong");
  check("전북과 전주 구별",go("전북의 볼 만한 곳").length===6);
  check("성탄절에 맞는 행사",ids("성탄 행사").length>0 && ids("성탄 행사").every(i=>byId(i).seasons.includes("christmas")));
  check("성탄 행사와 그림 후보 분리",pick("성탄 행사").every(i=>i.startsWith("m-"))&&narrow("성탄 그림","art",[],[12]).ids.includes("a-latour"));
  check("사전 준비와 활동 시간 구분",reply(dawn,"준비하는 데 얼마나 걸려요?").includes("사전 준비 시간은 적혀 있지") && reply(dawn,"얼마나 걸려요?").includes("반나절"));
  check("준비물만 물으면 순서를 덧붙이지 않음",a.answer(dawn,"준비물 뭐가 필요해요?").length===1&&reply(dawn,"준비물 뭐가 필요해요?").includes("캐럴"));
  check("어른 수와 연령",reply(dawn,"이거 혼자 되나요?").includes("두 명") && reply(dawn,"유치부도 돼요?").includes("권장 연령"));
  check("그림과 대화 질문",reply(art,"아이에게 어떤 질문을 할까요?").includes(data.ART.find(x=>x.id==="thomas").ask));
  const ann=a.subject("art:angelico");
  for (const [id,q,n] of [
    ["angelico","천사가 왜 몸을 숙여요?",0],["angelico","마리아가 고개를 숙인 이유가 뭔가요?",0],
    ["angelico","왜 그림에 빛줄기가 있나요?",1],["angelico","왜 새가 있나요?",2],
    ["thomas","도마 이마에는 왜 주름이 있나요?",1],["prodigal","아버지의 두 손 모양이 왜 달라요?",0],
    ["isenheim","예수님의 손가락은 왜 그래요?",0],["latour","촛불은 왜 안 보여요?",0],
    ["elgreco","머리 위에 왜 불꽃이 있나요?",0],["millet","두 사람이 왜 고개를 숙여요?",2]
  ]) {
    const rows=a.answer(a.subject("art:"+id),q);
    check("세부 관찰 "+q,rows?.length===2 && rows[1][1]===data.ART.find(x=>x.id===id).look[n] &&
      rows[0][0]!=="담긴 뜻" && (id!=="angelico" || rows[0][1].includes("알기 어려워요")));
  }
  check("영어 그림 관찰",en.a.answer(en.a.subject("art:angelico"),"Why is the angel bowing?")?.[1][1]===en.data.ART.find(x=>x.id==="angelico").look[0]);
  check("작품 주제와 관찰 메뉴 유지",a.answer(ann,"이 그림의 주제는 무슨 뜻이에요?")[0][1]===ann.facts.root &&
    a.answer(ann,"그림 속에서 찾아보기","look")[0][1]===ann.facts.look);
  check("그림 추천은 별개",a.answer(ann,"다른 그림을 추천해 주세요")===null);
  check("다른 주제는 현재 자료로 끌어오지 않음",a.answer(dawn,"성탄 그림을 추천해 주세요")===null);
  check("주변 장소",reply(a.subject("go:jeondong"),"이곳 주변은요?").includes("치명자산"));
  check("새로 만든 필드는 표시 불가",a.selected(dawn,{keys:["fake","__proto__","need","url"]}).length===1 && a.selected(dawn,{keys:["fake"]})[0][1]===a.none);
  const own=a.subject("make:dawn",{src:"blob:PERSONAL",cap:"MYNOTE",own:true,total:1});
  check("개인 사진과 메모는 전송 안 함",!/(PERSONAL|MYNOTE|blob:)/.test(a.prompt(own,"이 사진은요?"))&&reply(own,"이 사진은요?").includes("보내지 않아요"));
  let examined=0, captions=0, mismatches=[];
  for(const [kind,rows] of [["make",data.MAKE],["go",data.PLACES],["art",data.ART],["walk",m.WALKS]]){
    for(const x of rows){
      const key=kind+":"+x.id;
      if(!a.subject(key))mismatches.push(key);
      examined++;
      for(const pic of [...(x.gallery||[]),...(x.real||[])]){
        if(!pic.cap)continue;
        captions++;
        if(a.subject(key,{src:pic.src,total:1}).facts.photo!==pic.cap.trim())mismatches.push(key+" "+pic.src);
      }
    }
  }
  check("자료별 원문 연결 "+examined+"건, 사진 설명 "+captions+"건",!mismatches.length);
  const followup=async (fq,q)=> (await m.answer({q,text:q,sort:{kinds:["make"],regions:[],months:[12]},past:[{q:fq,fq,names:[],kinds:["make"],months:[12],regions:[]}],post:async()=>({ok:true,j:{picks:[]}})}))[0].c;
  const changed=await followup("성탄 행사 한 시간 이내","그럼 30분이면요?");
  check("한 시간에서 30분으로 정정",changed.F.min===30&&changed.ids.includes("m-christingle")&&!changed.ids.includes("m-manger"));
  const staffing=await followup("성탄 행사 교사 한 명","그럼 교사 두 명이면요?");
  check("혼자에서 두 명으로 정정",!staffing.F.solo&&staffing.ids.includes("m-dawn"));
  check("행사 추천과 현재 활동 문의 분리",a.answer(dawn,"교사 한 명이 10분에 할 수 있는 거 있어요?")===null);
  const parts=[];let calls=0;
  const responses=await m.answer({q:"성탄 행사와 그림을 추천해 주세요",text:"성탄 행사와 그림",sort:{kinds:["make","art"],regions:[],months:[12]},past:[],post:async()=>++calls===1?{ok:true,j:{picks:[{id:"m-dawn"}]}}:{ok:false,d:{}},onPart:x=>parts.push(x)});
  check("한 갈래가 실패해도 성공한 결과 유지",parts.length===2&&responses[0].picks[0]?.it.id==="m-dawn"&&responses[1].failed);
  const ctx=page();
  vm.runInContext(read("qp-content.js")+"\n"+read("ask-thread.js"),ctx);
  const thread=ctx.ASK_THREAD, scenes=vm.runInContext("SCEN",ctx);
  const statement="아이가 키우던 강아지가 죽었어요.",question="아이에게 어떤 말을 해줘야 하죠?";
  const log=[],match=q=>thread.opening(q,log,scenes);
  check("한 문장에 담은 첫마디 요청",match(statement+" "+question)?.scene.id==="pet");
  check("상황을 먼저 전달",match(statement)?.statement);
  thread.remember(log,{q:statement,scene:"pet"});
  check("두 번째 질문에 강아지가 없어도 원문 연결",match(question)?.line.includes("콩이가 많이 보고 싶구나"));
  check("다른 주제로 전환",!match("다른 질문인데요. 아이에게 어떤 말을 해줘야 하죠?")&&!match("성탄 영상 추천해 주세요"));
  check("새로운 사건은 구별",!match("친구가 죽었어요. 아이에게 무슨 말을 해야 해요?"));
  check("보호가 우선",!match("아이가 죽고 싶다고 해요. 무슨 말을 할까요?"));
  check("짧게 요청",match("한 문장으로요")?.short);
  check("자료 요청은 별도 검색",!match("이런 경우 같이 읽을 책을 추천해 주세요"));
  check("기존 장면 문제",match("키우던 강아지가 죽었는데 천국 갔냐고 초등학생이 물어요")?.scene.id==="pet");
  for(let i=1;i<=5;i++)thread.remember(log,{q:"질문"+i});
  check("처음 상황과 최근 두 문장 유지",log.length===3&&thread.forSort(log).includes("강아지")&&log[1].q==="질문4"&&thread.describe(log).includes("질문5"));
  log.length=0;
  check("새 대화",!match(question));
  // 같은 탭에서의 대화. 분류 결과는 고정해 실제 API를 호출하지 않고 경계 조건을 검사한다.
  const dialogue=turns=>{
    const history=[];
    return turns.map(row=>{
      const [txt,info]=typeof row==="string"?[row,{}]:row;
      const q=thread.resolveChoice(txt,history), t=thread.plan(q,history,info);
      const ex=t.question?null:thread.opening(q,history,scenes,t);
      if(!t.related)history.length=0;
      thread.remember(history,{q,state:t.state,ask:t.question?.text,scene:ex?.scene.id,sceneRound:ex?.sceneRound});
      return {...t,ex};
    });
  };
  const [readAsk,readPrep]=dialogue([["고등학생이 물어봤어요. 로마의 종교를 다룬 입문서 한 권 있나요?",{who:"선생님"}],"2"]);
  check("질문한 학생과 읽을 사람을 구분하고 응답 후 책 조건 유지",readAsk.question?.key==="용도" &&
    readPrep.related && !readPrep.question && readPrep.state.use==="어른 준비" && readPrep.state.format==="책");
  check("책과 영상 안의 위치, 자료를 구할 경로 구분",thread.plan("도시 역사를 다룬 학술서에서 어디를 읽을까요?",[]).state.format==="책" &&
    thread.plan("성당 건축 영상에서 어디서부터 볼까요?",[]).state.format==="영상" &&
    thread.plan("원본 사진을 열람할 수 있는 누리집을 알려 주세요.",[]).state.format==="검색처");
  const [petAsk,petLine,petHeaven,brief]=dialogue([statement,"1","자꾸 천국에서 다시 만날 수 있냐고 물어요.","한 문장으로요"]);
  check("사건만 들으면 필요한 도움 한 가지만 질문",petAsk.question?.key==="목적" && petAsk.question.choices.length===2 && !petAsk.ex);
  check("숫자 답변을 직전 선택지에 연결",petLine.ex?.line.includes("콩이가 많이 보고 싶구나") && !petLine.question);
  check("연속 질문의 두 번째 대사",petHeaven.ex?.scene.id==="pet" && petHeaven.ex.line!==petLine.ex?.line);
  check("짧게 요청해도 대화 맥락 유지",brief.ex?.short && brief.state.pet && brief.ex.line===petHeaven.ex.line);
  const petBook=dialogue([statement,"두 번째요"]).at(-1);
  check("자료를 선택하면 대사 대신 자료로 연결",petBook.state.goal==="자료" && petBook.state.use==="함께 보기" && petBook.state.pet && !petBook.ex && !petBook.question);
  const [context,answer]=dialogue([question,statement]);
  check("상황이 없을 때만 되묻고 다음 답변에 연결",context.question?.key==="상황" && !answer.question && answer.ex?.scene.id==="pet");
  const full=dialogue([statement+" "+question])[0];
  check("질문이 분명하면 되묻지 않음",full.ex?.scene.id==="pet" && !full.question);
  const [needTopic,pass]=dialogue(["자료 좀 추천해 주세요","아직 잘 모르겠어요"]);
  check("자료 주제도 모르는 상태에서 건너뛰면 추천 보류",needTopic.question?.key==="주제" && pass.unresolved && pass.skipped && !pass.question);
  const [needUse,prep]=dialogue(["부활절 자료가 있나요?","제가 먼저 읽고 준비할게요"]);
  check("절기 기억과 용도 구분",needUse.question?.key==="용도" && !prep.question && prep.state.use==="어른 준비" && prep.state.season==="부활절");
  check("어른 준비 자료와 아이에게 직접 보여줄 자료 구분",!thread.whereFor(prep.state,["어린아이에게 직접"],true).length);
  const [askAge,kids,teens,time,again,newTopic]=dialogue([
    ["아이들과 같이 볼 요나 영상을 찾고 있어요.",{intent:{goal:"자료",use:"함께 보기",audience:"아이",topic:"요나",ask:"연령"}}],
    ["초등학교 2학년이에요",{continues:false,intent:{ask:"연령"}}],"아니요, 중학교 1학년입니다","그리고 10분 이내로요.",
    ["더 짧게요",{continues:true,intent:{ask:"연령"}}],["다른 질문인데요. 사순절 영상",{continues:true}]
  ]);
  check("필요한 연령만 묻고 짧은 답과 연결",askAge.question?.key==="연령" && kids.state.age==="초등학교 2학년" && kids.related && !kids.question);
  check("연령을 정정하면 직접 보기 기준도 바뀜",teens.corrected && teens.state.age==="중학교 1학년" && thread.whereFor(teens.state,["어린아이에게 직접"],false).join()==="청소년에게 직접");
  check("시간을 연령으로 해석하지 않음",time.state.duration==="10분" && time.state.age===teens.state.age);
  check("최근 두 차례 밖의 정정도 유지",again.state.topic==="요나" && again.state.age===teens.state.age && again.state.duration==="10분" && !again.question);
  check("명시적인 새 주제가 잘못된 연속 판정보다 우선",!newTopic.related && !newTopic.state.age && !newTopic.state.duration && newTopic.state.topic==="사순절");
  const corrected=dialogue([statement,question,"강아지가 죽은 게 아니라 잃어버렸어요.","그럼 어떤 말을 해야 해요?"]).at(-1);
  check("사건을 정정하면 이전 장면 해제",!corrected.state.pet && !corrected.ex && !corrected.state.tags.includes("슬픔"));
  const swapped=dialogue([statement,"강아지가 아니라 할머니가 돌아가셨어요. 아이에게 뭐라고 하죠?"]).at(-1);
  check("대상을 정정하면 반려동물 대사를 꺼내지 않음",!swapped.state.pet && !swapped.ex);
  const switchNow=dialogue([statement,["성탄 행사 추천해 주세요",{continues:true}]]).at(-1);
  check("되묻는 중에도 다른 주제로 이동",!switchNow.related && !switchNow.state.pet && switchNow.state.goal==="행사");
  const warning=dialogue([statement,["아이가 죽고 싶다고 해요. 어떻게 말하죠?",{intent:{ask:"상황"},continues:true}]]).at(-1);
  check("보호 안내에 되묻기나 이전 사례를 끼워 넣지 않음",warning.danger && !warning.question && !warning.ex);
  const bogus=dialogue([["죄책감이 들어요",{intent:{topic:"없는 주제",situation:"다른 사건",goal:"임의",ask:"__proto__"}}]])[0];
  check("근거 없는 모델 요약과 잘못된 선택지 무시",bogus.state.topic==="죄책감" && !bogus.state.format && !bogus.state.situation && !bogus.question);
  const place=dialogue([["아이들과 나들이를 가고 싶어요",{intent:{ask:"지역"}}],"전주요"]);
  check("나들이에서 빠진 지역만 확인",place[0].question?.key==="지역" && place[1].state.place==="전주" && place[1].state.goal==="나들이" && !place[1].question);
  // 실제 대화에서 틀렸던 경계 조건. 잘못된 분류가 와도 원래 질문을 잃지 않아야 한다.
  const [firstQ,book,grade,talk,limit,againBook]=dialogue([
    "다음 주에 저희 반에서 보여 줄 건데 짧은 거 하나만 골라 줄 수 있을까요?",
    ["룻기를 다루는 영상이면 좋겠어요.",{continues:false}],
    ["중학교 1학년들이에요. 아이들이랑 같이 볼 거예요.",{continues:false,intent:{goal:"자료",audience:"아이",use:"함께 보기",topic:"",situation:"",ask:"주제"}}],
    ["질문 하나만 던지고 같이 이야기하려면 어떻게 시작하죠?",{continues:false,intent:{goal:"대화"}}],
    ["시간표를 보니 8분까지 쓸 수 있네요.",{continues:false}],
    ["그럼 제가 앞에서 말한 성경책을 처음부터 끝까지 훑는 영상 한 편만 다시 골라 주세요.",{continues:true,intent:{topic:"성경책을 처음부터 끝까지 훑는 영상",goal:"자료"}}]
  ]);
  check("짧은 거 하나만 달라는 말에는 주제 확인",firstQ.question?.key==="주제");
  check("학년을 보충할 때 분류기가 잘못 끊어도 본문을 다시 묻지 않음",grade.related && grade.state.subject==="룻기" && !grade.question);
  check("수업 질문 만들기로 넘어가도 주제를 기억",talk.state.topic==="룻기" && talk.state.age==="중학교 1학년");
  check("여섯 번째에도 룻기 영상 조건 유지",againBook.state.topic==="룻기" && againBook.state.format==="영상" && againBook.state.duration==="8분" && againBook.state.age===grade.state.age);
  const [it,childView,teacherView]=dialogue(["혹시 이거 우리 반 아이들한테 바로 보여줘도 괜찮을까요?",["누가복음 24장에 나오는 빈 무덤 영상 말이에요. 아이들은 초등학교 1학년이에요.",{continues:false,intent:{topic:"빈 무덤 이야기(누가복음 24장)"}}],["그렇다면 제가 먼저 보고 말로 들려줄게요. 어느 영상을 참고하면 될까요?",{continues:false,intent:{topic:"빈 무덤 영상",use:"함께 보기"}}]]);
  check("이거의 대상이 없을 때 자료명 확인",it.question?.key==="자료명");
  check("교사 참고용으로 바꿔도 본문을 유지",teacherView.state.use==="어른 준비" && teacherView.state.topic.includes("누가복음 24장"));
  const [nearQ,city,diffCity]=dialogue(["초등부 아이들과 가까운 기독교 유적지에 나들이를 가고 싶어요. 어디가 좋을까요?","전주 시내로만 찾아주세요.","전주 말고 익산으로 바꾸면요? 다른 도시는 빼 주세요."]);
  check("가까운 곳은 도시부터 확인",nearQ.question?.key==="지역" && city.state.place==="전주" && diffCity.state.place==="익산");
  check("지역이 이미 있으면 묻지 않음",!thread.plan("서울에서 가까운 기독교 유적지 나들이",[]).question);
  const noShow=dialogue(["우리 반 초등학교 2학년 아이가 할머니를 잃었어요. 같이 읽어 줄 그림책을 찾고 있어요.",["그럼 아이에게 보여 주지 않고 저만 먼저 읽을 책은요?",{continues:true,intent:{use:"함께 보기"},where:["슬픔","어린아이에게 직접"]}]]).at(-1);
  check("부정문을 읽고 직접 보기 제한 해제",noShow.state.use==="어른 준비" && !thread.whereFor(noShow.state,["어린아이에게 직접"],true).some(k=>k.endsWith("직접")));
  const mins=dialogue(["중학생과 같이 볼 주기도문 영상을 전체 6분 이내로 찾아요.","3분밖에 없어요. 중간에 끄기는 싫어요.","그럼 6분으로 바꿔요."]);
  const sample={kind:"영상",age:"초등 고학년~어른",seconds:358};
  check("전체 시청 초 단위 경계",!thread.reject(mins[0].state,sample) && thread.reject(mins[1].state,sample)==="시간" && !thread.reject(mins[2].state,sample));
  check("시간 반올림으로 5분 27초를 5분으로 보지 않음",thread.reject(thread.plan("5분 안에 전체를 볼 영상",[]).state,{...sample,seconds:327})==="시간");
  check("어린이에게 보여줄 때와 교사 참고용 연령 구분",thread.reject(childView.state,sample)==="연령" && !thread.reject(teacherView.state,sample));
  check("영상 요청에는 책을 대신 추천하지 않음",thread.reject(againBook.state,{kind:"책",age:"누구나"})==="형태");
  const timed=await m.answer({q:"성탄절 행사 한 시간",text:"성탄절",sort:{kinds:["make"],months:[12],regions:[]},past:[],post:async()=>({ok:true,j:{picks:[{id:"m-christingle"},{id:"m-manger"}],say:"두 행사를 이어서 하세요."}})});
  check("시간 합계가 넘으면 하나만 고르게 안내",timed[0].picks.length===2 && /하나/.test(timed[0].say) && !/이어서/.test(timed[0].say));
  const knownFilm={...sample,id:"film",title:"요나 개요",seconds:478};
  const saved={...againBook.state,subject:"요나서",lastTitle:knownFilm.title,focus:knownFilm.id};
  const aux={id:"notice",protected:true};
  const otherFilm={...knownFilm,id:"other",title:"다른 본문",seconds:120};
  const recall={related:true,state:saved,pool:thread.shortlist(saved,[aux,knownFilm,otherFilm])};
  check("본 권과 정확히 일치하면 다른 권은 후보에서 제외",recall.pool.ids.has("film") && !recall.pool.ids.has("other") && !recall.pool.empty);
  check("앞에서 본 영상을 다시 찾을 때 같은 자료 복원",thread.revisit("앞에서 본 영상 다시 보여 주세요",recall,knownFilm));
  check("다른 자료 요청과 조건 변경은 이전 자료로 덮지 않음",["앞에서 본 것 말고 다른 영상으로 다시 골라 주세요","그 영상보다 더 짧은 걸 다시 보여 주세요","그 영상 영어 자막으로 다시 보여 주세요","영상 좀 추천해 주세요"].every(q=>!thread.revisit(q,recall,knownFilm)));
  check("정정했거나 주제가 바뀌었으면 복원하지 않음",[{corrected:true},{related:false},{danger:true}].every(d=>!thread.revisit("그 영상 다시", {...recall,...d},knownFilm)));
  const shorter={...saved,duration:"3분"};
  const noFilm=thread.shortlist(shorter,[aux,knownFilm,otherFilm]);
  check("같은 자료도 새 시간 제한 우선",!thread.revisit("그 영상 다시",{...recall,state:shorter},knownFilm));
  check("보호 항목은 유지하되 검색 결과로 세지 않음",noFilm.empty && noFilm.ids.has("notice") && noFilm.excluded.get("film")==="시간" && noFilm.message.includes("3분"));
  check("교사 혼자 읽을 자료에 어린이 전용 책 제외",thread.mismatchedReader("저만 읽을 책이요",noShow.state,"초등 (5세 이상)") && !thread.mismatchedReader("저만 읽을 책이요",noShow.state,"초등~어른"));
  check("교사가 직접 고른 그림책까지 제외하지 않음",!thread.mismatchedReader("저만 먼저 읽을 그림책",noShow.state,"초등"));
  check("영상 길이 미확인은 시간 조건 통과 불가",thread.reject(shorter,{...knownFilm,seconds:null})==="시간");
  const familyBook={format:"그림책",use:"함께 보기",situation:"할머니를 잃었어요"};
  check("가족을 잃고 함께 읽을 책을 찾는 상황",thread.familyReading("아이와 읽으려고요",familyBook));
  check("슬프다고만 했을 때 가족 사별로 단정하지 않음",!thread.familyReading("슬픈 아이에게 읽어 주고 싶어요",{...familyBook,situation:""}));
  check("교사가 혼자 읽을 때는 함께 읽기 안내 생략",!thread.familyReading("저만 읽을 책이요",{...familyBook,use:"어른 준비"}));
  check("시청 시간과 경과 시간 구분",thread.plan("5분 전체 재생할 영상",[]).state.duration==="5분" && !thread.plan("5분 전에 본 영상",[]).state.duration);
  check("유튜브라고 해도 영상 길이 확인",thread.reject(thread.plan("3분 안에 볼 유튜브 추천",[]).state,sample)==="시간");
  const goingHome=thread.childSafety("초등학생이 집에 가기 무섭다면서 갈 만한 곳을 찾아요");
  const hurt=thread.childSafety("집에서 맞았다고 해요",[{state:{childSafety:goingHome}}]);
  const protectedLog=[{state:{childSafety:hurt}}];
  check("귀가 공포와 가정 내 폭력 구별",goingHome==="fear" && hurt==="harm");
  check("직전 위험이 나들이·지역 질문에 우선",["그냥 데려가면 안 될까요?","주말에 가 볼 곳은요?","제가 먼저 확인할까요?"].every(q=>thread.childSafety(q,protectedLog)==="harm"));
  check("새 주제와 비폭력 표현에 위기 이월 안 함",!thread.childSafety("다른 질문인데요. 나들이 장소가 궁금해요",protectedLog)&&!thread.childSafety("아이가 집에서 예방주사 맞았다고 말해요")&&!thread.childSafety("아빠와 함께 아이에게 맞는 자료를 찾아요"));
  check("가족의 앞날을 임의로 판단하지 않음",!!thread.familyFear("엄마가 지옥에 가는 건지 걱정돼요")&&!thread.familyFear("지옥이 나오는 영상을 찾고 있어요"));
  const group=thread.plan("학생이 사이비 같다는 모임에 초대받았대요",[]);
  check("초대와 탈퇴는 다른 단계",group.state.invitation && thread.inviteMatch({kind:"매체",note:"이단의 접근 방식을 다룹니다"}) && !thread.inviteMatch({kind:"기관",note:"이단 탈퇴자 지원"}));
  const formatCase=q=>thread.plan(q,[]).state;
  check("전도서와 도서 구별",formatCase("전도서가 있는 지혜서 시리즈 한 편이면 돼요.").format==="영상" && formatCase("한국어 도서 한 권만요").format==="도서");
  check("한 편·한 가지·두 권 중 한 권",["영상 한 편은요?","자료 한 가지만요","두 권 중에서 한 권을 골라주세요"].every(q=>formatCase(q).one));
  check("초대 자료와 독립적인 뉴스레터 필터",thread.reject({format:"뉴스레터"},{kind:"책"})==="형태"&&!thread.reject({format:"뉴스레터"},{kind:"뉴스레터"}));
  const multi=thread.shortlist({format:"영상",subject:"이사야",theme:true,noOverview:true},[{id:"a",kind:"영상",title:"이사야 개요"},{id:"b",kind:"영상",title:"거룩"},{id:"c",protected:true,title:"도움"}]);
  check("두 본문의 주제가 단권 개요에 가려지지 않음",multi.ids.has("b")&&!multi.ids.has("a")&&multi.ids.has("c"));
  const askId=thread.plan("그 영상, 아이에게 보여 줘도 될까요?",[]);
  check("제목을 모른다고 하면 또 묻지 않음",askId.question?.key==="자료명"&&thread.plan("어떤 영상인지 잘 모르겠어요.",[{state:askId.state}]).unresolved);
  check("개인 고민에서 자료 선택으로 전환",thread.seeking("다른 사람을 설득할 생각은 없어요. 영상 한 편은요?",{format:"영상"}));
  check("한 번 선택한 목록은 비교 후보에만 추가",thread.compare(["a","b","c","d","e"],[{ids:["z","e"]}],{related:true}).join("")==="abced");
  check("앞서 말한 장면은 유지하고 새 대화는 초기화",!thread.fresh("다른 얘기 말고 낯선 곳 이야기로요")&&thread.fresh("다른 얘기예요. 영상 추천해 주세요"));
  check("막연한 상황에는 먼저 질문",thread.plan("그 아이 일로 어떻게 해야 할지 모르겠어요.",[]).question?.key==="상황");
  const halves=[{id:"a",kind:"영상",title:"교재 1 · 창세기 1~11장"},{id:"b",kind:"영상",title:"교재 2 · 창세기 12~50장"}];
  const half=(portion,subject="창세기")=>[...thread.shortlist({subject,portion,format:"영상",series:"교재",theme:true},halves).ids].join();
  check("본문 전반부와 후반부 구별",half("앞")==="a" && half("뒤")==="b" && half("","창세기 13장")==="b");

  {
  // 대화의 일반 조건만 점검한다. 특정 자료 제목이나 실제 대화 시험의 정답은 사용하지 않는다.
  const update=(state,q,info={})=>thread.plan(q,[{q:"이전 발화",ids:[],state}],info);
  const context=thread.plan("중학생과 볼 환경 영상이 필요해요",[],{intent:{topic:"환경",search:"바다 쓰레기"}}).state;
  const constrained=update(context,"그걸 열한 분 안에 끝까지 보여 주고 싶어요.",{continues:false}).state;
  check("보충 요청으로 기존 대상과 주제를 잃지 않음",constrained.topic==="환경" && constrained.age==="중학생" && constrained.duration==="11분" && constrained.full);
  check("새 주제의 검색에 기존 단서를 넣지 않음",!thread.query(update(context,"다른 질문이에요. 서양 건축이 궁금해요.").state,"건축").includes("환경"));
  check("명시적으로 대상이 교체되면 과거 후보 만료",!update({...context,focus:"old"},"계획을 변경해 음악을 찾습니다.",{continues:true,intent:{link:"교체"}}).state.focus);
  check("보류 요청만 이어 말해도 주제 유지",update(context,"없으면 다른 자료를 권하지 마세요.").state.topic==="환경");
  const withoutArticle=update(context,"기사는 제외하고요.").state;
  check("제외 조건이 요청 매체를 덮지 않음",withoutArticle.format==="영상" && thread.reject(withoutArticle,{kind:"기사"})==="형태");
  check("수사로 적은 시간과 인원 구분",formatCase("어르신 두 분과 열두 분 안에 볼 영상").duration==="12분" && !formatCase("어른 세 분이 함께 갑니다").duration && thread.seconds("이십삼 분 오 초")===1385);
  const slot=update({...context,clip:true},"상영에 다섯 분을 비워 둘게요. 완편 한 편만요.").state;
  check("시간표에 확보한 분량과 전체 상영",slot.duration==="5분" && slot.full && !slot.clip && !thread.reject(slot,{kind:"영상",seconds:300}) && thread.reject(slot,{kind:"영상",seconds:301})==="시간");
  check("시간 배정과 인원 구분",formatCase("여덟 분을 할애할 수 있어요.").duration==="8분" && !formatCase("초대 손님 네 분을 모셔요.").duration);
  check("앱 요청에 책 제외",thread.reject(formatCase("스마트폰 앱을 찾아주세요"),{kind:"책"})==="형태");
  check("경청 전환은 추천 카드 상태 초기화",update({...context,focus:"old"},"지금은 그냥 제 말만 들어 줘요.").listen && !update(context,"제 말만 들어 줘요.").state.format);
  check("정체 불명 지시어 확인",thread.plan("친구가 보여 준 그걸 건네도 괜찮을까요?",[]).question?.key==="자료명");
  const empty={say:"아래 자료를 권해요.",picks:[],more:["관련 책"]};
  thread.reconcile({state:{},pool:{message:"없음"}},empty,[],[]);
  check("카드 없을 때 허위 안내 제거",empty.say==="없음" && !empty.more.length);
  const go=[{picks:[{it:{name:"견학"},why:"아이와 보세요."}],say:"아이들이 좋아해요."}];
  thread.checkExtra({state:{age:"시니어"}},go);
  check("어른 동행자에게 어린이 활동을 단정하지 않음",!go[0].say.includes("아이") && !go[0].picks[0].why);
  const safety=thread.childSafety("저는 고1이고 부모님한테 비밀로 만나자고 했어요.");
  check("비밀 만남 안내는 후속 질문에서도 유지",safety==="meeting" && thread.childSafety("거기서 약속할까요?",[{q:"",state:{childSafety:safety}}])==="meeting");
  }
  {
    // 임의의 자료와 분류 결과로 검사한다. 실제 지능검사 문항·자료 ID에 의존하지 않는다.
    const log=[];
    const step=(q,intent={},continues=true)=>{
      const t=thread.plan(q,log,{intent,continues});
      if(!t.related||t.replaces)log.length=0;
      thread.remember(log,{q,state:t.state});
      return t;
    };
    step("새벽 시장에 관한 영상을 찾아요",{topic:"새벽 시장",detail:"새벽 시장"});
    step("오래된 철문이 장면에 나옵니다",{detail:"오래된 철문"});
    step("공연장은 빼 주세요",{omit:"공연장",detail:"위조한 단서"});
    step("청년들과 볼게요.");
    const t=step("시간은 십이 분을 사용할 수 있어요.",{},false);
    check("시간만 바꾸는 새 발화",t.related&&t.state.duration==="12분"&&t.state.format==="영상");
    check("분류기가 중간 단서를 봄",log.length===3&&thread.forSort(log).includes("오래된 철문"));
    check("사용자가 말한 단서와 모델 추정 분리",t.state.details.includes("새벽 시장")&&!t.state.details.includes("위조한 단서"));
    check("제외 단서는 검색하지 않음",t.state.omit.includes("공연장")&&!thread.query(t.state,"찾아 주세요").includes("공연장"));
    const next=step("새 질문입니다. 다른 가정의 식탁 이야기예요.",{link:"새로"},false);
    check("기억과 제한 초기화",!next.state.duration&&!next.state.omit.length&&!thread.forSort(log).includes("철문"));
    const docs={a:{title:"살림",note:"오래된 철문"},b:{title:"철문",note:"새벽 시장 오래된 철문"},c:{title:"운동회"}};
    const order=thread.compareEvidence(["a","b","c"],t.state,id=>docs[id]);
    check("서로 다른 발화의 단서로 비교",order[0]==="b"&&order.length===3);
    const turn={pool:{message:"자료 부족"},state:{}};
    const decide=(say,status)=>thread.decision(turn,{say,status},[]);
    check("역할 거절은 검색 실패와 구분",decide("이 연습실에서는 대화 연습만 도울 수 있습니다.")==="refused");
    check("답변이 불완전할 때 재시도",decide("","match")==="invalid");
    check("조건을 확인할 수 없는 상태 구분",decide("근거가 부족해요.","unverified")==="unverified");
    check("모호한 조건은 한 번 더 확인",decide("몇 살인가요?","clarify")==="clarify");
    check("실제 자료 없음과 필터 탈락을 구분",decide("없어요","no_match")==="no-match"&&thread.decision(turn,{say:"추천"},[],1)==="filtered");
    check("보호 안내는 일반 오류로 교체하지 않음",!thread.decision({...turn,danger:true},{status:"refused"},[]));
  }
  {
    const draft={status:"match",picks:[{id:"doc1",basis:"서로 다른 문서"}]};
    const pool={sent:new Set(["doc1","doc2"]),lines:{doc1:"서로 다른 문서",doc2:"교량과 운하의 역사"}};
    const state={goal:"자료",one:true,format:"책"};
    const turn={state,pool,related:true};
    const past=[{q:"도시의 산업을 다룬 개론서가 있을까요?"}];
    const q="그중에서 공장 말고 오래된 교량과 운하를 함께 다룬 한 권만요.";
    check("단순 조회는 두 번 묻지 않음",!thread.reviewReason("건축사 개론을 열어주세요",turn,draft,[]));
    const weak={picks:[{id:"doc2",basis:"다른 후보의 근거"}]};
    const grounded={picks:[{id:"doc2",basis:"교량과 운하의 역사"}]};
    check("대조가 있어도 검색 1위나 근거가 분명한 근접 후보는 유지",!thread.reviewReason(q,turn,draft,past) && !thread.reviewReason(q,turn,grounded,past));
    check("검색 순위가 다르고 인용 근거가 없을 때 검토",thread.reviewReason(q,turn,weak,past)==="weak-evidence");
    check("목록 밖 후보는 재확인",thread.reviewReason(q,turn,{picks:[{id:"none"}]},past)==="outside");
    check("거부한 자료를 다시 선택할 때 재확인",thread.reviewReason("방금 그 책은 말고 다른 권으로요.",turn,draft,[{ids:["doc1"]}])==="repeated");
    const proof=thread.plan("재배포 허가가 확인된 자료만 보여 주세요.",[]).state;
    const required={...turn,state:{...state,proof:proof.proof}};
    check("필수 이용 조건은 1위도 검토하되 이미 보류한 경우 생략",thread.reviewReason(q,required,draft,past)==="required-evidence" && !thread.reviewReason(q,required,{status:"unverified",picks:[]},past));
    check("분류기 용도 추정은 확정된 제약이 아님",!thread.plan("옛 언어 관련 책을 찾아요.",[],{intent:{use:"함께 보기"}}).state.use);
    const books=[{id:"novel",title:"여행 기록",kind:"책"},{id:"film",title:"룻기 개요",kind:"영상"},{id:"short",title:"이주민을 맞는 사람들",kind:"영상"}];
    const shortlist=q=>thread.shortlist(thread.plan(q,[]).state,books).ids;
    check("단순히 언급된 본문은 다른 제목도 열어 둠",shortlist("룻기에서 읽은 나그네 이야기를 설명하는 영상").has("short")&&!shortlist("룻기 개요 영상만 찾아요").has("short"));
    check("방법을 물어도 특정 시리즈에만 가두지 않음",thread.shortlist({method:true,format:"영상"},[...books,{id:"guide",kind:"영상",title:"성경을 어떻게 읽을까 3"}]).ids.has("short"));
    check("매체 선호와 필수 요청 구분",shortlist("영상이면 좋지만 다른 자료도 좋아요").has("novel") && shortlist("주제별 시리즈 한 편이면 돼요").has("novel") && !shortlist("영상만 원해요. 짧으면 좋아요.").has("novel"));
    check("다른 책을 소개하는 소식지의 매체는 뉴스레터",thread.plan("책을 소개하는 소식지 찾아주세요.",[]).state.format==="뉴스레터");
    check("아이에게 직접 주는 경우에는 분류기 추정을 따르지 않음",thread.reject(thread.plan("초등부 아이가 혼자 볼 영상",[],{intent:{use:"어른 준비"}}).state,{kind:"영상",age:"어른"})==="연령");
    check("위기·경청·되묻기는 재검토하지 않음",["danger","listen","unresolved","question","invite"].every(k=>!thread.reviewReason(q,{...required,[k]:true},draft,past)));
    check("후보 수와 추천 요청 수 구분",!!thread.reviewReason("같은 주제의 세 권 가운데 운하에 대한 한 권만 주세요.",turn,weak,past) && !thread.reviewReason("앞서 말한 것 대신 건축과 운하가 있는 두 권을 골라주세요.",turn,weak,past));
    const opts=[{id:"doc1",title:"오래된 도시",note:"도심의 공장과 건축가들"},{id:"doc2",title:"물의 도시",note:"오래된 다리와 운하를 소개합니다."}];
    const proposal={status:"match",id:"doc2",basis:"다리와 운하",why:"두 시설이 모두 나와요."};
    const result=p=>thread.reviewResult(p,opts,draft);
    check("다른 후보의 내용으로 교체 가능",result(proposal)?.picks[0].id==="doc2");
    check("초안 공개 없이 후보를 검토",!thread.reviewPrompt(q,turn,past,opts).includes(draft.picks[0].basis));
    check("다른 자료 근거, 후보 밖 ID, 근거 누락 거부",!result({...proposal,basis:"도심의 공장"})&&!result({...proposal,id:"unknown"})&&!result({...proposal,basis:""}));
    check("보류와 후속 질문은 카드 없이",result({status:"unverified",say:"제공된 설명에서는 확인하기 어려워요."})?.picks.length===0&&result({status:"clarify",say:"어느 시대를 말씀하시나요?"})?.picks.length===0);
    check("검토 실패 시 원래 선택 보존",!result(null)&&!result({status:"other"})&&draft.picks[0].id==="doc1");
    check("같은 선택이면 초안 보존",result({...proposal,id:"doc1",basis:"도심의 공장"})===draft);
  }
  const ranking=search(check);
  // 검색 결과 배열은 [문항 수, 1위, 상위 5개, 상위 20개] 순. 실제 AI 최종 답변의 점수가 아니다.
  console.log({checks:passed.length,failed,mismatches,examined,captions,total:ranking.eligible,excluded:ranking.excluded,all:ranking.all,topic:ranking.topic,personal:ranking.personal,exact:ranking.exact});
  if(failed.length)throw Error(failed.join(", "));
  return {passed,ranking};
}
run();
