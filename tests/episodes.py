from pathlib import Path as P
import os
os.chdir('src/episodes')
import json,subprocess,math,itertools
import numpy as np
from scipy.stats import binom,beta
from scipy.special import betaln
from collections import Counter
def read(p):return json.loads(P(p).read_text())
allids=set(); audit={}
for root in sorted(P('battles').glob('tb-*')):
 d=read(root/'content/episode.json');ev=read(root/'content/evidence.json');labs=read(root/'labs/spec.json');ss=read(root/'sources/ledger.json')
 ids=[v['id'] for v in d['theories']+d['rounds']+ev+labs+ss]+[v['claimId'] for v in ev]
 assert len(ids)==len(set(ids)) and not set(ids)&allids and all(x.startswith(d['id']) for x in ids)
 allids.update(ids)
 assert len(set(s['url'] for s in ss))==len(ss)
 cited={s for e in ev+labs+d['events']+d['theories'] for s in e['sources']}
 assert cited<={s['id'] for s in ss}
 assert {e['round'] for e in ev}=={e['id'] for e in d['rounds']}
 assert {k for e in ev for k in e['theory']}=={e['id'] for e in d['theories']}
 html=(P('../../docs/battles')/root.name/'index.html').read_text()
 built=json.loads(html.split('const DATA=',1)[1].split(';</script>',1)[0])[root.name]
 assert built==dict(d,ev=ev,labs=labs,sources=ss,img='assets/cover.webp',**read(root/'content/guide.json'),**({'data':read(root/'data/observations.json')} if (root/'data').exists() else {}))
 assert P('shared/models.js').read_text() in html
 audit[d['id']]=dict(ids=len(ids),datasets=len({v['dataset'] for v in ev}),refs=len(ss),other_refs=[s['id'] for s in ss if s['id'] not in cited])
tests=[]
def check(id,expr,expected):
 tests.append([id,expr,expected])
obs=read('battles/tb-002/data/observations.json')
assert sum(len(g['rows']) for g in obs.values())==177
for name,g in obs.items():
 r,v,e,gas,d,b=np.array(g['rows']).T
 B=gas*abs(gas)+.5*d**2+.7*b**2
 N=B/r*.000324078
 for mode in [0,1]:
  y=np.sqrt((N**2+np.sqrt(N**4+4*N**2*1.2**2))/2) if mode else (N+np.sqrt(N**2+4*1.2*N))/2
  check('002-L02' if mode else '002-L01','orbit(obs["'+name+'"].rows,.5,125,3,1.2,'+str(mode)+').map(w=>[w.bar,w.halo,w.mond,w.acc])',np.column_stack([np.sqrt(B),np.sqrt(B+125**2/(1+(3/r)**2)),np.sqrt(y*r/.000324078),v*v/r*.000324078]).tolist())
check('002-L03','flat(16e10,1.2)/flat(1e10,1.2)',2)
check('002-L01','gridfit([[1,5,1,5,0,0]],1)[0]',0)
check('007-L01','copies(2,.5,1)',[100]*9)
check('007-L01','copies(1,.5,2)[3]',100/64)
for t in itertools.product([0,1],repeat=4):check('007-L02','loop('+','.join(map(str,t))+')',sum(t)==4)
check('007-L03','kept(.8,.25)',60)
check('011-L01',"transitions('a b a c').map(t=>t[2])",[.5,1,.5])
check('011-L02',"move('the cat that is sleeping can swim',5)","Can the cat that is sleeping swim?")
check('011-L02',"move('the cat that is sleeping can swim',3)","Is the cat that sleeping can swim?")
check('011-L03','bias(.5,1)',.8)
for n,x,a,b,p in [(10,8,1,1,.5),(8,0,1,2,.04),(9,9,3,1,.99),(60,37,21,6,.29),(1,1,1,1,.5),(100,82,30,30,.7)]:
 A=a+x;B=b+n-x
 check('019-L01',f'[mass({n},{x},{p}),cdf({A},{B},.5)]',[binom.pmf(x,n,p),beta.cdf(.5,A,B)])
 check('019-L03',f'pdf({A},{B},{p})',beta.pdf(p,A,B))
 check('019-L02',f'intervals({n},{x},{a},{b})[1]',beta.ppf([.025,.975],A,B).tolist())
 k=next((j for j in range(n+2) if binom.sf(j-1,n,.5)<=.05),n+1)
 check('019-L04',f'Object.values(test({n},{x},{a},{b},.05,.8))',[k,binom.sf(x-1,n,.5),binom.sf(k-1,n,.8),binom.sf(k-1,n,.5),np.exp(betaln(A,B)-betaln(a,b)+n*np.log(2))])
 if n<=60:
  xs=np.arange(n+1);w=binom.pmf(xs,n,p)
  l,h=beta.ppf(.025,a+xs,b+n-xs),beta.ppf(.975,a+xs,b+n-xs)
  check('019-L02',f'coverage({n},{p},{a},{b}).total',[w[abs(xs-n*p)<=1.95996398454*math.sqrt(p*(1-p)*n)].sum(),w[(l<=p)&(h>=p)].sum()])
check('019-L02','coverage(10,.5,1,1).total[0]',1002/1024)
assert '97.85%' in P('battles/tb-019/content/evidence.json').read_text() and '0.978515625' in P('battles/tb-019/labs/spec.json').read_text()
events=read('battles/tb-023/content/episode.json')['events']
check('023-L01','past('+json.dumps(events)+',1980).length',1)
check('023-L02','age()',[5,math.sqrt(746)])
check('023-L03','sky(0,4,1,2).reduce((a,b)=>a+b)',-3)
check('023-L03','sky(30,0,1,2)[1]',1/math.e)
ages=read('battles/tb-023/data/observations.json')['ages']
assert len(set(v['occurrence_no'] for v in ages))==20
assert sorted(Counter(v['early_interval'] for v in ages).values())==[1,2,4,13]
source=P('shared/models.js').read_text()+'\nconst obs='+json.dumps(obs)+';console.log(JSON.stringify(['+','.join(e for _,e,_ in tests)+']))'
result=json.loads(subprocess.check_output(['node'],input=source,text=True))
assert len(result)==len(tests)
log=[]
for (lab,expr,want),got in zip(tests,result):
 if isinstance(want,str):assert want==got
 else:np.testing.assert_allclose(got,want,rtol=1e-9,atol=1e-11)
 log.append(dict(lab=lab,case=expr[:110],result='PASS',actual=got if len(str(got))<160 else 'array '+str(np.shape(got))))
print(audit,len(log),Counter(w['lab'] for w in log))
P('../../validation/episodes.json').write_text(json.dumps(dict(audit=audit,checks=log),ensure_ascii=False,indent=1))
