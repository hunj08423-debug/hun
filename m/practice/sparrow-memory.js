'use strict';
// Browser-level preferences are deliberately separate from exercise progress.
// The only text that can be persisted is an explicitly registered group nickname.
const SparrowMemory=(()=>{
 const key='cc.sparrow.preferences.v1',seenKey='cc.sparrow.privacy-seen.v1';
 const choices=Object.freeze({easy:'쉬운 말로 설명해 주세요.',short:'두 문장으로 짧게 답해 주세요.',example:'실제로 할 말을 예로 들어 주세요.'});
 let temp={},seen=false,local=true;
 function read(){
   try{const data=JSON.parse(localStorage.getItem(key)||'{}');return clean(data)}
   catch{local=false;return temp}
 }
 function valid(v){
   if(!v)return true;
   return typeof v==='string'&&/^[가-힣 ]{2,16}$/u.test(v)&&!SparrowPrivacy.find(v)&&
     !/(?:실명|주소|이름|교회|학교|아파트|선생님|연락처|카톡|아이디|전화|목사|전도사)/u.test(v);
 }
 function clean(d){
   const out={};
   if(d?.nickname&&valid(d.nickname))out.nickname=d.nickname;
   for(const k in choices)if(d?.[k]===true)out[k]=true;
   return out;
 }
 function write(values){
   temp=clean(values);
   try{
     if(Object.keys(temp).length)localStorage.setItem(key,JSON.stringify(temp));
     else localStorage.removeItem(key);
     local=true;return true
   }catch{local=false;return false}
 }
 function warned(){try{return seen||localStorage.getItem(seenKey)==='1'}catch{return seen}}
 function notice(){
   seen=true;
   try{localStorage.setItem(seenKey,'1')}catch{}
 }
 function reset(){seen=false;try{localStorage.removeItem(seenKey)}catch{}}
 const style=()=>{const p=local?read():temp;return Object.keys(choices).filter(k=>p[k]).map(k=>choices[k]).join(' ')};
 return {read:()=>local?read():temp,write,valid,warned,notice,reset,style,choices,key,local:()=>local};
})();
