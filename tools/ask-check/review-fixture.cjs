// 검색·대화 회귀 시험에서만 새 검토 단계를 모의한다. 기존 단계의 후보와 근거는 각 시험에서 확인한다.
const assert=require('node:assert/strict')
module.exports=function review(input,rate=()=> 'skip'){
 if(input.includes('사건 관계를 검색할 단서만 만든다'))return {events:[],look:[]}
 if(!/대목별 읽을 이유 검사|최종 안내 점검이다|문장별 출처 대조/.test(input))return
 assert(input.length<=15000)
 const data=JSON.parse(input.split('\n').at(-1))
 if(data.대목){
  assert(data.대목.length>0&&data.대목.length<=18)
  return {ratings:data.대목.map(d=>[d.번호,rate(d)])}
 }
 if(data.추천초안){
  const support=data.추천초안.map((d,k)=>{
   assert(d.근거.includes(d.대조한구절))
   return {card:d.카드번호,source:d.근거번호,role:k?'extra':'main',gain:k?'다른 대목을 함께 살펴봐요.':''}
  })
  return {checks:data.사용자표현.요청.map(d=>({need:d.번호,support,complete:true}))}
 }
 assert(data.문장.length&&data.자료.length)
 return {rows:data.문장.map(([id,ids])=>{
  assert(ids.length&&ids.every(n=>data.자료[n-1]))
  return [id,'I']
 })}
}
