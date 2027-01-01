'use strict'
const seq=n=>Array.from({length:n},(_,i)=>i), sq=x=>x*x
function orbit(rows,u,H,c,a,mode){
 return rows.map(([r,v,e,g,d,b])=>{
  let B=g*Math.abs(g)+u*d*d+.7*b*b,N=B/r*.000324078,x=a/N
  let nu=mode?Math.sqrt(.5+Math.sqrt(.25+x*x)):.5+Math.sqrt(.25+x)
  return {r,v,e,bar:Math.sqrt(B),halo:Math.sqrt(B+sq(H*r)/(r*r+c*c)),mond:Math.sqrt(B*nu),N,acc:v*v/r*.000324078,nu}
 })
}
const cost=(o,k)=>o.reduce((s,r)=>s+sq((r[k]-r.v)/r.e),0)/o.length
function gridfit(rows,u){
 let best=[Infinity]
 for(let H=0;H<=300;H+=5)for(let c=.5;c<=25;c+=.5){
 let f=cost(orbit(rows,u,H,c,1.2,0),'halo')
 if(f<best[0])best=[f,H,c]
 }return best
}
const flat=(M,a)=>Math.pow(1.3271244e20*M*a*1e-10,.25)/1000
const copies=(b,e,L)=>seq(9).map(t=>100*(b*(1-e)**L)**t)
const loop=(a,b,s,t)=>Boolean(a&&b&&s&&t), kept=(p,q)=>100*p*(1-q)
function transitions(s){
 let m={},a=s.split(' ')
 for(let i=0;i<a.length-1;i++){let k=a[i],l=a[i+1];m[k]??={};m[k][l]=(m[k][l]||0)+1}
 return a.slice(0,-1).map((k,i)=>[k,a[i+1],m[k][a[i+1]]/Object.values(m[k]).reduce((x,y)=>x+y)])
}
function move(s,j){
 let w=s.split(' '),head=w.splice(j,1)[0]
 return head[0].toUpperCase()+head.slice(1)+' '+w.join(' ')+'?'
}
const bias=(p,k)=>p*4**k/(1-p+p*4**k)
const lf=[0];for(let i=1;i<=500;i++)lf[i]=lf[i-1]+Math.log(i)
const lB=(a,b)=>lf[a-1]+lf[b-1]-lf[a+b-1]
const term=(p,k)=>k===0?0:k*Math.log(p)
const mass=(n,x,p)=>Math.exp(lf[n]-lf[x]-lf[n-x]+term(p,x)+term(1-p,n-x))
const pdf=(a,b,p)=>Math.exp(term(p,a-1)+term(1-p,b-1)-lB(a,b))
function tail(n,k,p){let t=0;for(let i=k;i<=n;i++)t+=mass(n,i,p);return Math.min(1,t)}
const cdf=(a,b,p)=>tail(a+b-1,a,p)
function quant(a,b,q){let l=0,h=1;for(let i=0;i<44;i++){let m=(l+h)/2;if(cdf(a,b,m)<q)l=m;else h=m}return (l+h)/2}
function intervals(n,x,a,b){
 let z=1.959963984540054,p=x/n,d=1+z*z/n,m=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d
 return [[x?m-h:0,x===n?1:m+h],[quant(a+x,b+n-x,.025),quant(a+x,b+n-x,.975)]]
}
function coverage(n,p,a,b){
 let total=[0,0],items=seq(n+1).map(x=>{let pair=intervals(n,x,a,b)
 pair.forEach(([l,r],j)=>{if(l<=p&&p<=r)total[j]+=mass(n,x,p)});return pair})
 return {total,items}
}
function test(n,x,a,b,alpha,p){
 let k=n+1;while(k>0&&tail(n,k-1,.5)<=alpha+1e-13)k--
 return {k,pv:tail(n,x,.5),power:tail(n,k,p),size:tail(n,k,.5),bf:Math.exp(lB(a+x,b+n-x)-lB(a,b)+n*Math.log(2))}
}
const age=()=>[(66.043-66.038)*1000,Math.hypot(.011,.025)*1000]
const sky=(t,A,B,tau)=>[-A*Math.exp(-t/tau),B*Math.exp(-t/30)]
const past=(a,y)=>a.filter(v=>v.year<=y)
