// Extract the same public Korean fields that the lexical index reads. No questions or labels from the evaluation.
"use strict";
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs');
const root=path.resolve(__dirname,'../..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8').replace(/\r/g,'');
const s=read('library.html');
function part(a,b){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return s.slice(i,j)}
const decl=name=>part('const '+name+' = ','\n');
function build(){
 const c=vm.createContext({URL,location:{search:""},document:{baseURI:'https://local.invalid/library.html',getElementById:()=>true}});
 vm.runInContext('globalThis.window=globalThis',c);
 for(const f of ['qp-content.js','ask-cards.js','ask-search-info.js'])vm.runInContext(read(f),c,{filename:f});
 const code=[decl("LB_EN"),part("const VO_ON = ","const CHECKED = "),
 ...["IDS","NR_IDS","LIST","Q","T","M","byFirst"].map(decl),
 '({LIST,RES,Q,T,M,byFirst,info:window.ASK_SEARCH_INFO})'].join('\n');
 return vm.runInContext('{\n'+code+'\n}',c);
}

const lib=build();
const docs=lib.LIST.map(id=>({
  id,text:[lib.RES[id].title,lib.Q(id),...(lib.RES[id].tags||[]),lib.T(id),lib.M(id).f,lib.byFirst(id),lib.info.positive(id)].filter(Boolean).join(' · ')
}));
if(new Set(docs.map(d=>d.id)).size!==docs.length)throw Error('duplicate id');
process.stdout.write(JSON.stringify(docs));
