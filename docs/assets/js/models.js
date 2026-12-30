// Pure operations shared by the view and the regression tests.
const seq=n=>Array.from({length:n},(_,i)=>i),ints=(v,max)=>{if(!Number.isInteger(v)||v<0||v>max)throw RangeError("範囲外");return v}
const sig=(w,x,u,h)=>1/(1+Math.exp(h-w*x-u))
function transit(n,loop,cut){return (ints(n,15)<<1 & (cut?10:14))|(loop&&!cut?n>>3:0)}
function stream(n,loop,cut){let s=[n];while(s.length<7)s.push(transit(s.at(-1),loop,cut));return s}
const mismatch=l=>seq(16).filter(n=>transit(n,l,false)!=transit(n,l,true)).length
const states=['00','01','10','11']
function tpm(d=0){
 ints(d,2)
 return seq(4).map(s=>seq(4).map(t=>
  (d==2?.5:+((s&1)==(t>>1)))*(d==1?.5:+((s>>1)==(t&1)))))
}
function intrinsic(s,e,c,d){
 ;[s,e,c].forEach(v=>ints(v,3))
 const m=tpm(),part=tpm(d),base=seq(4).map(j=>m.reduce((v,r)=>v+r[j]/4,0)),cause=m.map(r=>r[s]/(4*base[s]))
 const info=(a,b,z)=>a===0?0:a*Math.log2(b/z)
 return {m,part,base,cause,effect:m[s],ie:info(m[s][e],m[s][e],base[e]),ic:info(cause[c],m[c][s],base[s])}
}
function diversity(v){
 if(!Array.isArray(v)||v.length!==16)throw RangeError()
 for(let x of v)ints(x,255)
 return [v.reduce((a,b)=>a|b,0).toString(2).replaceAll('0','').length,new Set(v).size]
}
const pattern=(n,p)=>{if(!ints(n,8)||!ints(p,16))throw RangeError();return seq(16).map(j=>1<<(j%p%n))}
function record(list,id,before,after,why){
 const e=D.evidence.find(v=>v.id==id)
 if(!e||e.id==='E16'||!why.trim()||why.length>300)throw RangeError()
 const repeat=e.dataset?list.some(v=>v.dataset===e.dataset):null
 list.push({id,dataset:e.dataset,before:ints(before,2),after:ints(after,2),why:why.trim(),repeat})
 return repeat
}
function undo(list,clear=false){if(clear)list.length=0;else list.pop();return list.at(-1)?.id||list.length}
const answer=r=>r.choices.split('／')[r.answerIndex]
function quart(a,q){if(!a.length)return null;let i=q*(a.length-1),j=Math.floor(i);return a[j]+(a[Math.ceil(i)]-a[j])*(i-j)}
function stats(l,k){let a=l.map(w=>D.works[w][k]).filter(Number.isFinite).sort((a,b)=>a-b),n=a.length,total=a.reduce((x,y)=>x+y,0)
 return {n,total,avg:n?total/n:null,q:[0,.25,.5,.75,1].map(u=>quart(a,u)),top:total?100*a.slice(-3).reduce((v,x)=>v+x,0)/total:null}}
const annualCache=new Map()
function series(y,s,r){
 const key=y+'-'+s+'-'+r
 if(!annualCache.has(key))annualCache.set(key,aggregate(y,s,r))
 return annualCache.get(key)
}
function aggregate(y,s,r){
 let b=Object.values(D.works).filter(w=>w.tags[s]&&w.y<=y),a=b.filter(w=>w.y===y)
 const count=(l,t)=>l.reduce((v,w)=>v+(w.tags[s].includes(t)?r?1:1/w.tags[s].length:0),0)
 let one=['G','I'].map(t=>count(a,t)),total=one[0]+one[1]
 return ['G','I'].map((t,j)=>{
  let recent=count(b.filter(w=>w.y>y-3),t),prior=count(b.filter(w=>w.y<=y-3&&w.y>y-6),t)
  return {annual:one[j],cum:count(b,t),share:total?one[j]/total:null,mom:y>=1993&&y<2026&&prior?recent/prior-1:null,recent,prior,both:a.filter(w=>w.tags[s]=='GI').length}
 })
}
function encounter(y,s=1){let list=Object.keys(D.works).filter(w=>D.works[w].tags[s]&&D.works[w].y>y-3&&D.works[w].y<=y),shared=list.filter(w=>D.works[w].tags[s]=='GI')
 return {list,shared,label:shared.length+' / '+list.length,ratio:list.length?shared.length/list.length:0}}
