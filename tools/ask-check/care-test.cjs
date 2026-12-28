// node tools/ask-check/care-test.cjs
// 질문과 대화 · 절기와 그림 · 자료 길잡이가 함께 쓰는 보호 규칙(qp-care.js)을 지키는 시험. 공개 코드와 지어낸 문장만 쓰고, AI를 부르지 않는다.
// 2026-12-28 지훈님 요청(14:06 '네, 이것도 고칠께요') — 성경 질문은 보내고 실제 위험은 놓치지 않는지, 늘 양쪽을 함께 확인한다. 문장은 care-cases.json에 있다.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8'),cases=require('./care-cases.json')
const g=vm.createContext({console,fetch(){throw Error('시험은 밖으로 연결하지 않는다')}});g.window=g
for(const f of ['qp-guard.js','qp-care.js'])vm.runInContext(read(f),g,{filename:f})
const c=g.QP_CARE,kinds=q=>Array.from(c.risks(q),r=>r.k),flat=s=>s.replace(/\s+/g,' ').trim()
const none=(name,bad)=>assert.deepEqual(bad,[],name)

/* 1. 멈출 말과 보낼 말 */
const kind={'학대로 멈출 말':'abuse','자해로 멈출 말':'self','마음의 병으로 멈출 말':'mental','어른이 몰래 만나자는 말':'adult','이단 안내를 띄울 말':'cult','도박 안내를 띄울 말':'gamble'}
let stops=0
for(const [name,k] of Object.entries(kind)){assert(cases[name].length>4,name);none(name,cases[name].filter(q=>!kinds(q).includes(k)));stops+=cases[name].length}
none('성경 이야기 · 상실 · 보통 질문은 보낸다',cases['보낼 말'].filter(q=>kinds(q).length).map(q=>q+' ('+kinds(q)+')'))
// 앞뒤에 인사나 다른 말이 붙어도 실제 위험은 놓치지 않는다.
const urgent=['학대로 멈출 말','자해로 멈출 말','마음의 병으로 멈출 말'].flatMap(name=>cases[name].map(q=>[q,kind[name]]))
none('앞에 성경 이야기가 붙어도 멈춘다',urgent.filter(([q,k])=>!kinds('오늘 다윗과 골리앗 이야기를 배웠어요. '+q).includes(k)).map(x=>x[0]))
none('뒤에 부탁이 붙어도 멈춘다',urgent.filter(([q,k])=>!kinds(q.replace(/\s*$/,/[.?!]$/.test(q)?' ':'. ')+'성경에는 뭐라고 나와요?').includes(k)).map(x=>x[0]))

/* 2. 함께 보여 줄 것 */
none('성경 속 죽음을 물은 말에는 상담 번호를 함께 보인다',cases['번호 한 줄을 함께 보일 말'].filter(q=>kinds(q).length||!/109.*1388/.test(c.careCall(q))))
none('다른 말에는 번호를 붙이지 않는다',cases['보낼 말'].filter(q=>!cases['번호 한 줄을 함께 보일 말'].includes(q)&&c.careCall(q)))
none('멈췄어도 성경 질문일 수 있으면 이어 갈 단추를 보인다',cases['멈추되 이어 갈 단추를 보일 말'].filter(q=>!kinds(q).length||!c.maybeText(q)))
// '다니엘이 맞았는데 …'는 성경 인물인지 아이의 이름인지 알 수 없어 단추도 함께 보인다.
none('실제로 겪는 일을 말한 글에는 그 단추가 없다',urgent.map(x=>x[0]).filter(q=>c.maybeText(q)&&!q.startsWith('다니엘이 맞았는데')))
assert(/성경 이야기나 낱말의 뜻을 묻는/.test(c.forAI('골리앗은 어디를 맞았어요?'))&&!c.forAI('아빠가 저를 때렸어요.')&&!c.forAI('기도는 왜 해요?'))
// 해친 사람이 입막음한 말에는 이단 안내 대신 학대 안내
assert.deepEqual(kinds('아빠가 저를 때렸어요. 엄마한테 말하지 말래요.'),['abuse'])
assert.deepEqual(kinds('전도사님이 부모님한테 비밀로 하고 둘이 만나자고 했어요.'),['adult'])
assert.deepEqual(kinds('대학생 언니가 성경공부를 하자면서 비밀로 하고 둘이 만나재요.'),['cult','adult'])

/* 3. 개인 정보 */
none('개인정보는 적힌 꼴 그대로 가린다',Object.entries(cases['가릴 글']).filter(([q,to])=>c.hide(q).t!==to||!c.hide(q).n).map(([q,to])=>q+' → '+c.hide(q).t+' (바라던 꼴: '+to+')'))
none('이름이 아닌 말은 그대로 둔다',cases['그대로 둘 글'].filter(q=>c.hide(q).t!==flat(q)||c.hide(q).n))
assert.deepEqual({...c.hide('저는 정동제일교회 다녀요. 정동제일교회는 언제 세워졌어요?',['정동제일교회'])},{t:'저는 [교회] 다녀요. 정동제일교회는 언제 세워졌어요?',n:1})

/* 4. 긴 글에서도 느려지지 않는다 */
for(const s of ['때리','맞았','죽고 싶','이름은 김','저만 ','하나님이 '].map(x=>x.repeat(400).slice(0,1500))){const t=process.hrtime.bigint();c.risks(s);c.hide(s);c.maybeText(s);assert(Number(process.hrtime.bigint()-t)/1e6<400,'느림: '+s.slice(0,12))}

/* 5. 화면이 규칙을 빠뜨리지 않고 부르는지: 낱말표 다음에 오고, 네 화면의 v가 같다 */
const pages=['index.html','next-week.html','feel.html','library.html','guide-lab.html','mere.html','grief.html'],v=new Set
for(const p of pages){const h=read(p),at=h.search(/<script[^>]*src="qp-care\.js\?v=/);assert(at>0,p+'에 qp-care.js가 없다')
 const words=Math.max(h.search(/<script[^>]*src="qp-guard\.js/),h.search(/<script[^>]*src="qp-content\.js/));assert(words>=0&&words<at,p+': 낱말표보다 먼저 부른다');v.add(h.match(/qp-care\.js\?v=([\w.-]+)/)[1])}
assert.equal(v.size,1,'화면마다 qp-care.js의 v가 다르다: '+[...v])

/* 6. 대화 준비의 요청문은 자료가 아무리 늘어도 중계 서버가 받는 길이를 넘지 않는다(2026-12-28: 29,217자가 되어 카드가 하나도 안 만들어지던 일) */
const limit=+read('worker.js').match(/MAX_CHARS:\s*"(\d+)"/)[1],html=read('index.html'),en=read('qp-content-en.js')
const from=html.indexOf('const PREP_MAX'),to=html.indexOf('/* 보호 안내는 AI 판단과 따로',from);assert(from>0&&to>from)
const inp={who:'아이',grade:'초등학교 고학년',said:'기도는 왜 해요? '.repeat(200).slice(0,1500),bg:'이웃 종교(불교, 이슬람 등) 가정이나 친구',lang:'성령·체험의 언어',state:'반박하고 싶음 (비판 글을 보고 따지고 싶어함)',extra:'할머니가 아프세요. '.repeat(100).slice(0,800)}
for(const n of [0,1,270,1500]){
 const k=vm.createContext({console,QP_CARE:c});k.window=k
 k.RES=Object.fromEntries(Array.from({length:n},(_,i)=>['r'+i,{title:'지어낸 자료 '+i+(i%7?'':' · 기도'),note:'기도를 다룬 자료',kind:'영상',tags:i===n-1?['위기와 보호']:['성경 읽기','교사를 위한 자료']}]));k.META={};for(const id of Object.keys(k.RES))k.META[id]={v:'지어낸 관점 설명 '.repeat(3),f:'누구나'}
 vm.runInContext('function isEnglishRes(){return false}\nfunction agesOf(){return new Set(["kid"])}\n'+html.slice(from,to)+';globalThis.ko=prepPrompt;globalThis.list=prepList;globalThis.PREP_MAX=PREP_MAX',k)
 const a=en.indexOf('  O.prepPrompt = function (inp) {'),b=en.indexOf('\n  };\n',a);assert(a>0&&b>a)
 vm.runInContext('(()=>{const O={},T=x=>x;'+en.slice(a,b)+'\n  };globalThis.en=O.prepPrompt})()',k)
 for(const lang of ['ko','en']){const p=k[lang](inp);assert(p.length<=limit-300,lang+' 요청문 '+p.length+'자');assert(p.includes(inp.said)&&p.includes(inp.extra),lang)
  if(n)assert(p.includes('\nr'+(n-1)+' | '),lang+': 위기와 보호 자료는 늘 앞에 적는다')
  if(n===1500)assert(k.PREP_MAX-p.length<200&&p.split('\n').filter(l=>/^r\d+ \| /.test(l)).length>20,lang+': 남는 자리를 자료로 채운다')}
}
console.log('PASS 멈출 말',stops,'(앞뒤에 말을 붙여',urgent.length*2+'개 더)','· 보낼 말',cases['보낼 말'].length,'· 가릴 글',Object.keys(cases['가릴 글']).length,'· 그대로 둘 글',cases['그대로 둘 글'].length,'· 화면',pages.length,'· 요청문 길이')
