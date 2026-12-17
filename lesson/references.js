'use strict';

// 그림 수록 여부와 무관하게 책 이름과 장을 읽는다.
// [이름, 약칭, 마지막 장, 자료 길잡이의 bp- ID, 앞 영상의 마지막 장, 뒤 영상 ID]
const books = [
  ["창세기","창",50,"gen",11,"gen2"],
  ["출애굽기","출",40,"exo1",18,"exo2"],
  ["레위기","레",27,"lev"],
  ["민수기","민",36,"num"],
  ["신명기","신",34,"deut"],
  ["여호수아","수",24,"joshua"],
  ["사사기","삿",21,"judg"],
  ["룻기","룻",4,"ruth"],
  ["사무엘상","삼상",31,"1sam"],
  ["사무엘하","삼하",24,"2sam"],
  ["열왕기상","왕상",22,"kings"],
  ["열왕기하","왕하",25,"kings"],
  ["역대상","대상",29,"chron"],
  ["역대하","대하",36,"chron"],
  ["에스라","스",10,"ezneh"],
  ["느헤미야","느",13,"ezneh"],
  ["에스더","에",10,"esth"],
  ["욥기","욥",42,"job"],
  ["시편","시",150,"psalms"],
  ["잠언","잠",31,"prov"],
  ["전도서","전",12,"eccl"],
  ["아가","아",8,"song"],
  ["이사야","사",66,"isa1",39,"isa2"],
  ["예레미야","렘",52,"jer"],
  ["예레미야애가","애",5,"lam"],
  ["에스겔","겔",48,"ezek1",33,"ezek2"],
  ["다니엘","단",12,"dan"],
  ["호세아","호",14,"hos"],
  ["요엘","욜",3,"joel"],
  ["아모스","암",9,"amos"],
  ["오바댜","옵",1,"obad"],
  ["요나","욘",4,"jonah"],
  ["미가","미",7,"mic"],
  ["나훔","나",3,"nah"],
  ["하박국","합",3,"hab"],
  ["스바냐","습",3,"zeph"],
  ["학개","학",2,"hag"],
  ["스가랴","슥",14,"zech"],
  ["말라기","말",4,"mal"],
  ["마태복음","마",28,"matt1",13,"matt2"],
  ["마가복음","막",16,"mark"],
  ["누가복음","눅",24,"luke1",9,"luke2"],
  ["요한복음","요",21,"john",12,"john2"],
  ["사도행전","행",28,"acts1",12,"acts2"],
  ["로마서","롬",16,"rom1",4,"rom2"],
  ["고린도전서","고전",16,"1cor"],
  ["고린도후서","고후",13,"2cor"],
  ["갈라디아서","갈",6,"gal"],
  ["에베소서","엡",6,"eph"],
  ["빌립보서","빌",4,"phil"],
  ["골로새서","골",4,"col"],
  ["데살로니가전서","살전",5,"1thess"],
  ["데살로니가후서","살후",3,"2thess"],
  ["디모데전서","딤전",6,"1tim"],
  ["디모데후서","딤후",4,"2tim"],
  ["디도서","딛",3,"titus"],
  ["빌레몬서","몬",1,"phlm"],
  ["히브리서","히",13,"heb"],
  ["야고보서","약",5,"jas"],
  ["베드로전서","벧전",5,"1pet"],
  ["베드로후서","벧후",3,"2pet"],
  ["요한일서","요일",5,"1john"],
  ["요한이서","요이",1,"1john"],
  ["요한삼서","요삼",1,"1john"],
  ["유다서","유",1,"jude"],
  ["요한계시록","계",22,"rev1",11,"rev2"]
];
const byName = new Map();
for (const row of books) {
  byName.set(row[0],row);
  byName.set(row[1],row);
}
for (const [alias,name] of Object.entries({
  '아가서':'아가','계시록':'요한계시록','요한1서':'요한일서',
  '요한2서':'요한이서','요한3서':'요한삼서','아모스서':'아모스'
})) byName.set(alias,byName.get(name));

const clean = s => s.normalize('NFKC').replace(/[‐‑〜～–—−]/g,'~').replace(/[\t ]+/g,' ').trim();
function parse(s) {
  const m=clean(s).replace(/\s/g,'').match(/^([가-힣]+(?:[123]서)?)(\d{1,3})(?:([:장편])(\d{1,3})절?(?:(?:~|-|부터)(\d{1,3})절?(?:까지)?)?|([장편]))?$/);
  if(!m)return null;
  const [,name,ch,unit,start,end,suffix]=m;
  const row=byName.get(name);
  if(!row || +ch<1 || +ch>row[2] || ((unit||suffix)==='편' && row[0]!=='시편'))return null;
  const a=Number(start||1),b=Number(end||start||999);
  if(!a||a>b||a>176||(start&&b>176))return null;
  return [row[0],+ch,a,b,!!start];
}
function refLabel([book,c,s,e,has=true]){
  return book+' '+c+(has?':'+s+(e===s?'':'~'+e):(book==='시편'?'편':'장'));
}

// 한 줄씩 읽어 페이지의 제목과 다음 줄의 절 번호가 합쳐지지 않도록 한다.
// 약칭은 다른 단어의 끝에 붙여 읽지 않으며 쪽수만 있는 숫자는 무시한다.
const names=[...byName.keys()].sort((a,b)=>b.length-a.length)
  .map(name=>[...name].join(' *')).join('|');
const refPattern=new RegExp(String.raw`(?:^|[^가-힣A-Za-z0-9])((?:${names}) *\d{1,3} *(?:[:장편] *\d{1,3} *절?(?: *(?:~|-|부터) *\d{1,3} *절?(?: *까지)?)?|[장편]))(?! *(?:[:\d~;?'’/\-]|부터))`,'g');
function scanRefs(text){
  const refs=new Set();
  for(const line of clean(text).replace(/(\d) *; *(?=\d)/g,'$1:').split(/[\r\n]+/)){
    for(const m of line.matchAll(refPattern)){
      const p=parse(m[1]);
      if(p)refs.add(refLabel(p));
    }
  }
  return [...refs];
}

const groupNames={kings:'열왕기상하',chron:'역대상하',ezneh:'에스라-느헤미야','1john':'요한1~3서'};
function overview([book,chapter]){
  const [, ,last,first,split,second]=byName.get(book);
  const part2=split && chapter>split;
  const id=part2?second:first;
  const range=!split?'':part2?' '+(split+1)+'~'+last+'장':' 1~'+split+'장';
  return {title:(groupNames[id]||book)+range+' 개요',href:'library.html?res=bp-'+id};
}