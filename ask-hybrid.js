// 자료 길잡이. 공개 자료의 순서만 바꾸며 질문과 벡터는 저장하지 않는다.
(function (global) {
  "use strict";
  function fuse(lex, semantic, exact = false) {
    if (!lex.length || !semantic?.length) return lex.slice();
    const scores = new Map(lex.map((id,i) => [id,1/(21+i)]));
    const seen = new Set();
    for (const id of semantic) {
      if (!scores.has(id) || seen.has(id)) continue;
      scores.set(id,scores.get(id)+1/(21+seen.size));
      seen.add(id);
    }
    if (!seen.size) return lex.slice();
    const order = lex.slice().sort((a,b)=>scores.get(b)-scores.get(a));
    const promote = (id,i) => {
      const n = order.indexOf(id);
      if (n>i) order.splice(i,0,order.splice(n,1)[0]);
    };
    // 한 검색에서만 강한 후보도 상세 정보 묶음 안에 남긴다.
    promote(lex[0],exact?0:3);
    promote(seen.values().next().value,4);
    return order;
  }

  // 이 모델 버전을 받기로 한 브라우저에서만 캐시를 읽는다.
  // 주소의 옵션, 채팅창 열기, 질문 전송만으로는 대용량 파일을 받지 않는다.
  const preferenceKey="qp-guide-e5-q8-v1";
  function create(documents, useIndex=false, passages=null, model='E5') {
    const kure=model==='KURE-v2'&&!!passages;
    const preferenceKey=kure?'qp-guide-kure-v2-1':'qp-guide-e5-q8-v1';
    const cacheName=kure?'cc-guide-kure-v2-1':'cc-guide-e5-q8-v1';
    const mode=new URLSearchParams(location.search).get("hybrid");
    const supported=mode!=="0" && !!global.Worker && !!global.crypto?.subtle &&
      /^https?:$/.test(location.protocol==="about:" && location.href==="about:srcdoc" ? new URL(document.baseURI).protocol : location.protocol) && (mode==="1" || !(navigator.deviceMemory<=2));
    const pending=new Map();
    const observers=new Set();
    let seq=0, worker, timer, releaseTimer, completed=0, generation=0;
    let ready, settle, status="idle", reason="", progress=0, preference="", saving=false;
    try {preference=global.localStorage.getItem(preferenceKey)||""}catch{}
    function remember(value) {
      preference=value;
      try {global.localStorage.setItem(preferenceKey,value)}catch{}
    }
    function emit() {for(const fn of observers)fn()}
    function subscribe(fn) {observers.add(fn);return ()=>observers.delete(fn)}
    function stop(next,why="") {
      ++generation;
      clearTimeout(releaseTimer);
      clearTimeout(timer);
      if(worker){
        worker.onmessage=worker.onerror=worker.onmessageerror=null;
        worker.terminate();
      }
      settle?.(false);
      worker=ready=settle=null;
      for(const finish of pending.values())finish(null);
      saving=false;
      status=next; reason=why; progress=0;
      emit();
    }
    function fail(why) {
      if(why==="missing" || why==="checksum")remember("partial");
      stop("fallback",why);
    }
    function resetTimer() {
      clearTimeout(timer);
      // 파일을 계속 받는 동안에는 기다린다. 질문 자체는 기본 검색으로 바로 처리한다.
      timer=setTimeout(()=>fail("timeout"),60000);
    }
    async function start(run,download) {
      const docs=documents();
      let signature;
      if(useIndex) {
        // 주일 대화는 길잡이의 소개글을 복제하지 않고 공개 색인을 공유한다.
        // 워커가 ID 목록과 정렬 순서, 색인 버전, 벡터 체크섬까지 다시 확인한다.
        const response=await fetch(new URL("guide-model/index.json",document.baseURI),{mode:"same-origin",cache:"no-cache"});
        if(!response.ok)throw Error("index");
        const index=await response.json();
        if(run!==generation)return;
        if(!/^[0-9a-f]{64}$/.test(index.catalog) || JSON.stringify(index.ids)!==JSON.stringify(docs.map(d=>d.id)))return fail("catalog");
        signature=index.catalog;
      }else{
        const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(docs)));
        signature=Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("");
      }
      if(run!==generation)return;
      let unit;
      if(passages){
        const rows=passages.entries();
        const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(rows)));
        if(run!==generation)return;
        if(Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,"0")).join("")!==passages.catalog)return fail("catalog");
        unit={ids:rows.map(row=>row[0]),sha256:passages.sha256,catalog:passages.catalog};
      }
      worker=new Worker(new URL(kure?"guide-model/kure-v2-1/worker.mjs?v=30a":"guide-model/rank-worker.mjs?v=20261218.1",document.baseURI),{type:"module"});
      worker.onerror=()=>fail("worker");
      worker.onmessageerror=()=>fail("message");
      worker.onmessage=({data})=>{
        if(run!==generation)return;
        if(data.type==="progress"){
          resetTimer();
          progress=Math.max(progress,Math.min(100,Math.floor(data.loaded*100/data.total)));
          emit();
        }else if(data.type==="ready" && data.count===docs.length && (!unit||data.units===unit.ids.length)){
          clearTimeout(timer);
          status="ready"; progress=100; saving=false;
          if(data.cached===false){reason="temporary";remember("partial")}
          else remember("on");
          settle(true);emit();
        }else if(data.type==="rank" && Array.isArray(data.ids) && data.ids.length===docs.length){
          if(unit){
            const set=new Set(data.passages);
            if(!Array.isArray(data.passages)||set.size!==unit.ids.length||data.passages.length!==set.size||unit.ids.some(id=>!set.has(id)))return fail("index");
          }
          pending.get(data.seq)?.(unit?{works:data.ids,passages:data.passages}:data.ids);
        }else fail(data.reason||"invalid");
      };
      worker.postMessage({type:"init",signature,ids:docs.map(d=>d.id),download,cacheName,unit});
    }
    function prepare(download) {
      if(!supported || status==="clearing")return Promise.resolve(false);
      clearTimeout(releaseTimer);
      if(ready)return ready;
      if(!download && (preference!=="on" || status==="fallback"))return Promise.resolve(false);
      if(download)remember("partial");
      const run=++generation;
      ready=new Promise(resolve=>{settle=resolve});
      status="loading"; progress=0; reason=""; saving=download;
      resetTimer();emit();
      start(run,download).catch(()=>{if(run===generation)fail("startup")});
      return ready;
    }
    function releaseLater(){
      clearTimeout(releaseTimer);
      if(!ready)return;
      releaseTimer=setTimeout(()=>{
        if(pending.size || status==="loading")return releaseLater();
        stop("idle");
      },120000);
    }
    function rank(text,signal) {
      if(!text || signal?.aborted || status!=="ready")return Promise.resolve(null);
      return new Promise(resolve=>{
        const id=++seq;
        const abort=()=>finish(null);
        const timeout=setTimeout(abort,kure?45000:passages?10000:1500);
        const finish=ids=>{
          if(!pending.delete(id))return;
          clearTimeout(timeout);
          signal?.removeEventListener("abort",abort);
          if(ids)completed++;
          resolve(ids);
        };
        pending.set(id,finish);
        signal?.addEventListener("abort",abort,{once:true});
        try{worker.postMessage({type:"query",seq:id,text})}catch{abort()}
      });
    }
    // 2026-12-23 지훈님 요청(16:36 '시간이 오래걸려요') — 한 질문을 여러 표현으로 찾을 때 하나씩 기다리지 않고 함께 보낸다.
    const rankAll=(texts,signal)=>Promise.all(texts.map(text=>rank(text,signal)));
    async function remove() {
      if(status==="clearing")return;
      remember("later");
      stop("clearing");
      try {
        await global.caches.delete(cacheName);
        stop("idle","removed");
      } catch {
        remember("partial");
        stop("fallback","remove");
      }
    }
    function pause(){
      if(status==="loading" || status==="ready")stop("idle");
    }
    return {
      warm:()=>prepare(false),download:()=>prepare(true),pause,remove,subscribe,
      later:()=>{if(!preference)remember("later")},
      sync(value){preference=value||"";if(preference!=="on")stop("idle")},
      rank,rankAll,releaseLater,supported,preferenceKey,model,
      disable(){stop("idle");remember("later");emit()},
      get status(){return status},get reason(){return reason},get preference(){return preference},
      get progress(){return progress},get downloading(){return saving},get completed(){return completed}
    };
  }
  // 대화를 가로막지 않는 선택 안내. 받기 동작은 아래 버튼 하나에서만 시작한다.
  function bind(hybrid,aiOff){
    if(!hybrid?.supported)return null;
    const by=id=>document.getElementById(id);
    const box=by("askModel"),toggle=by("amToggle"),panel=by("amPanel"),details=by("amDetails");
    const label=by("amLabel"),hint=by("amHint"),notice=by("amNotice");
    const info=by("amInfo"),how=by("amHow"),data=by("amData"),meter=by("amMeter");
    const start=by("amStart"),dismiss=by("amDismiss"),remove=by("amRemove"),stop=by("amStop");
    const log=by("askLog") || box;
    let last="",opened=false;
    function expand(show){
      const bottom=log.scrollTop>0 && log.scrollHeight-log.scrollTop-log.clientHeight<4;
      opened=show;
      toggle.setAttribute("aria-expanded",String(show));panel.hidden=!show;
      if(!show)details.open=false;
      box.scrollTop=0;
      if(bottom)log.scrollTop=log.scrollHeight;
    }
    function render(){
      const {status,reason,progress,downloading,preference}=hybrid;
      const busy=status==="loading",active=status==="ready",clearing=status==="clearing";
      const failed=status==="fallback",incomplete=preference==="partial";
      const state=[status,reason,downloading,preference].join("-");
      if(busy){
        meter.value=progress;
        const s=progress>=100?"확인 중":downloading?progress+"%":"불러오는 중";
        if(hint.textContent!==s)hint.textContent=s;
      }
      if(last===state)return;
      last=state;
      const net=navigator.connection;
      data.hidden=active || busy || clearing || !(net?.saveData || net?.type==="cellular" ||
        /2g|3g/.test(net?.effectiveType) || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent));
      meter.hidden=stop.hidden=!busy;
      start.hidden=active || busy || clearing;
      remove.hidden=busy || clearing || !(incomplete || preference==="on");
      start.textContent=incomplete || failed?"다시 받기 · 약 138MB":"약 138MB 받기";
      dismiss.textContent=active || busy || clearing?"접기":"기본 검색 유지";
      label.textContent="뜻으로도 찾기";
      info.textContent="‘룻’이 떠오르지 않을 때 ‘나오미 곁에 남은 며느리’로도 관련 자료를 찾아요.";
      how.textContent="‘받기’를 누르면 이 사이트의 검색용 AI 모델을 브라우저에 저장해요. 따로 설치할 필요가 없어요. 받지 않아도 바로 질문할 수 있어요.";
      if(busy){
        label.textContent=downloading?"검색 모델 받는 중":"뜻으로도 찾기";
        info.textContent="지금 바로 질문하셔도 돼요. 준비되는 동안에는 기본 검색을 사용해요.";
        how.textContent="중단해도 저장이 끝난 부분은 다음에 다시 쓸 수 있어요.";
        notice.textContent=downloading?"검색 모델을 받아요. 지금도 기본 검색으로 질문할 수 있어요.":"저장한 검색 모델을 불러와요.";
      }else if(active){
        hint.textContent=reason==="temporary"?"이번에만 사용 중":"사용 중";
        info.textContent="기본 검색과 함께 질문의 뜻에 가까운 자료도 찾아요.";
        how.textContent=reason==="temporary"?"브라우저가 일부 파일을 저장하지 못했어요. 다음에는 다시 선택해야 할 수 있어요.":"다음에도 이 브라우저에 저장된 모델을 사용해요. 모델을 지우면 대화는 그대로 두고 기본 검색으로 돌아가요.";
        notice.textContent="검색 모델 준비가 끝났어요.";
      }else if(clearing){
        hint.textContent="지우는 중";info.textContent="저장한 검색 모델을 지우고 있어요.";how.textContent="";
      }else{
        hint.textContent=preference?"기본 검색 중":"선택 기능";
        notice.textContent="";
        if(reason==="removed"){
          info.textContent="저장한 검색 모델을 지웠어요. 계속 기본 검색으로 질문할 수 있어요.";
          notice.textContent=info.textContent;
        }else if(failed || incomplete){
          const message={
            missing:"저장된 파일 일부가 없어 기본 검색을 사용해요.",
            checksum:"파일이 원본과 달라 사용하지 않았어요. 기본 검색은 계속 쓸 수 있어요.",
            catalog:"자료 목록이 바뀌어 지금은 기본 검색을 사용해요.",
            index:"자료 목록을 확인하지 못해 기본 검색을 사용해요.",
            remove:"기본 검색으로 전환했어요. 브라우저에 저장한 모델은 지웠는지 확인하지 못했어요."
          };
          info.textContent=message[reason] || (failed?"준비를 마치지 못했어요. 기본 검색은 계속 쓸 수 있어요.":"받기를 중단했어요. 기본 검색으로 계속 질문할 수 있어요.");
          start.hidden=["catalog","index","remove"].includes(reason);
          if(!start.hidden)how.textContent="다시 받으면 이 브라우저에 저장된 부분을 확인하고, 부족한 부분만 이 사이트에서 받아요.";
          else how.textContent="";
          hint.textContent=reason==="missing"?"다시 받기 필요":failed?"기본 검색으로 전환":"받기 중단됨";
          notice.textContent=info.textContent;
        }
      }
      if([stop,start,remove].some(el=>el.hidden && document.activeElement===el))toggle.focus({preventScroll:true});
    }
    function open(){
      if(by("askBox")?.classList?.contains("reading")){if(aiOff())hybrid.pause();return}
      box.hidden=aiOff();
      if(box.hidden){hybrid.pause();expand(false);return}
      render();hybrid.warm();
    }
    toggle.onclick=()=>expand(!opened);
    dismiss.onclick=()=>{hybrid.later();expand(false);render();toggle.focus({preventScroll:true})};
    start.onclick=()=>{
      if(aiOff()){open();return}
      expand(false);toggle.focus({preventScroll:true});hybrid.download();
    };
    stop.onclick=()=>{toggle.focus({preventScroll:true});hybrid.pause()};
    remove.onclick=()=>{toggle.focus({preventScroll:true});hybrid.remove()};
    hybrid.subscribe(render);
    global.addEventListener("storage",e=>{
      if(e.key===preferenceKey || e.key===null){
        // 다른 탭에서 모델을 지우면 이 탭의 실행기도 정리한다.
        if(e.newValue==="later" || !e.newValue)hybrid.sync(e.newValue);
        else if(e.newValue==="on" && hybrid.status!=="loading"){
          hybrid.sync("on");if(!by("askBox")?.hidden)open();
        }
      }
      if(e.key==="qp-ai-off" || e.key===null){
        if(!by("askBox")?.hidden || aiOff())open();
      }
    });
    return {open,collapse:()=>expand(false)};
  }
  const createForIds=(ids,passages,model)=>create(()=>ids().map(id=>({id})),true,passages,model);
  global.ASK_HYBRID={create,createForIds,fuse,bind};
})(window);
