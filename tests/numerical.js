const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
let basedir='tests/',read=p=>fs.readFileSync(p,'utf8'),get=p=>JSON.parse(read(basedir+p+'.json'))
vm.runInThisContext(read('docs/data/battle.js')+read('docs/assets/js/models.js'))
let out=[],hist=[]
for(let {lab,input:i,expected} of get('lab_test_cases')){
 let s=i[1],v=lab==='L03'&&i!=='TPM'?intrinsic(s,seq(4).indexOf([0,2,1,3][s]),[0,2,1,3][s],0):null
 let value=({M02:()=>+sig(...i).toFixed(3),L02:()=>i[0]=='差'?mismatch(s):stream(1,...i),L03:()=>i=='TPM'?tpm():({cause:v.cause,ii:v.ie,baseline:v.base[s],cut11:i[0]==='cut11'?tpm(s+1)[3]:null})[i[0]],L01:()=>answer(D.round.find(x=>x.id==i)),L04:()=>['undo','reset'].includes(i)?undo(hist,i==='reset'):record(hist,i,1,1,'確認'),L05:()=>diversity(i)})[lab]()
 assert.deepEqual(value,expected);out.push({lab,input:i,value,expected,pass:true})
}
let years=JSON.parse(read('tests/yearly.json')),comparisons=0
let specs=['Strict','Balanced','Broad']
for(let row of years){
 let s=specs.indexOf(row.spec),y=+row.year,l=Object.values(D.works).filter(w=>w.tags[s]&&w.y===y)
 let check=(k,v)=>{let target=row[k]===''?null:+row[k];assert(v===target||(v!=null&&target!=null&&Math.abs(v-target)<1e-8),[row.spec,y,k,target,v].join(' '));comparisons++}
 check('n',l.length)
 for(let raw of [0,1])series(y,s,raw).forEach((z,j)=>{
  let t='GI'[j],g=l.filter(w=>w.tags[s].includes(t)),key=t+(raw?'':'frac')
  check('both',z.both);check(key,z.annual);check(key+'cum',z.cum);check(key+'mom',z.mom);check(t+(raw?'rawshare':'share'),z.share)
  check(t+'authors',new Set(g.flatMap(w=>w.a)).size);check(t+'inst',new Set(g.flatMap(w=>w.i)).size);check(t+'cites',g.reduce((a,w)=>a+w.c,0))
 })
}
assert.equal(years.length,117)
let works=Object.keys(D.works),rel=w=>D.works[w].tags[1],L=works.filter(rel),G=L.filter(w=>rel(w).includes('G')),I=L.filter(w=>rel(w).includes('I'))
assert.deepEqual([L.length,G.length,I.length,L.filter(w=>rel(w)=='GI').length,L.filter(w=>D.works[w].y<=2025).length],[324,96,264,36,276])
for(let [j,l] of [G,I].entries()){
 let c=stats(l,'c'),f=stats(l,'f')
 assert.deepEqual([c.total,+c.avg.toFixed(1),c.q[2],+f.q[2].toFixed(2) ],[[17747,184.9,14,2.22],[23700,89.8,9,3.42]][j])
 let edges=D.edges.filter(([a])=>rel(a)=='GI'[j]);assert.deepEqual([edges.filter(([a,b])=>rel(b)=='IG'[j]).length,edges.length],[[33,180],[89,1448]][j])
}
for(let k of ['a','i'])for(let omit of [false,true]){
 let [g,i]=[G,I].map(l=>new Set(l.filter(w=>!omit||rel(w)!='GI').flatMap(w=>D.works[w][k])))
 assert.equal([...g].filter(x=>i.has(x)).length,k==='a'?omit?15:156:omit?35:128)
 if(!omit)assert.deepEqual([g.size,i.size],k==='a'?[306,514]:[208,321])
}
assert.deepEqual([encounter(2022).label,encounter(2025).label],['8 / 92','16 / 95'])
for(let d of seq(3))for(let s of seq(4))for(let e of seq(4)){
 let v=intrinsic(s,e,e,d);assert.equal(v.part[s].reduce((x,y)=>x+y),1);assert.equal(v.ie,v.ic);assert.equal(v.ie,[0,2,1,3][s]===e?2:0)
}
for(let f of [()=>diversity([0]),()=>transit(16,1,0),()=>tpm(3),()=>record(hist,'E06',1,1,' '),()=>record(hist,'E00',0,1,'x'),()=>record(hist,'E06',1,2,'x'.repeat(301)),()=>pattern(3,0),()=>intrinsic(-1,0,1,0)])assert.throws(f,RangeError)
assert.deepEqual(diversity(Array(16).fill(255)),[8,1])
for(let n of seq(16))for(let c of [true,false])for(let l of [true,false]){let a=stream(n,l,c);assert.equal(a[4],c||!l?0:n)}
let q=[120,102,34,576,583,65,73,123,99,24,0,1,150,194,25,12,13,8,.5,12,472,30,21,81,57,65,70]
assert.deepEqual(D.q.map(x=>+x.value),q)
for(let [j,e] of D.evidence.entries()){assert.equal(e.id,'E'+String(j+1).padStart(2,'0'));assert(D.src[e.source]);assert(!e.prediction||e.prediction==='outside'||D.predictions[e.prediction]);for(let id of e.quantitative)assert(D.q.some(a=>a.id===id))}
for(let x of [...D.copy,...D.relations,...D.history,...D.nodes,...D.math])for(let k of x.sources||[x.source])assert(D.src[k],k)
let result={cases:out,annualRows:years.length,comparisons,additional:['全期間集計','引用方向','著者・機関','3年対比','TPM 48組','回路64組','不正入力8','全点灯','A01–27','E・Source ID'],pass:true}
fs.writeFileSync('validation/numerical_test_results.json',JSON.stringify(result,null,2))
console.log(out.length,comparisons)
