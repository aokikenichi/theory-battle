import csv,json,hashlib,re,subprocess
from pathlib import Path as P
from statistics import median,mean
from lxml import html
D=json.loads(P('docs/data/battle.js').read_text()[8:-2])
arena=D.pop('arena')
cards=arena['cards']
assert {c['id'] for c in cards}=={'TB-001','TB-002','TB-007','TB-011','TB-019','TB-023'}
assert [sum(c[k] for c in cards) for k in ['rounds','visualizations','labs','evidence']]==[23,67,21,90]
assert D=={p.stem:json.loads(p.read_text()) for p in P('src').glob('*.json')}
for k,n in dict(works=411,catalog=26,copy=20,src=31,evidence=50,q=27,history=25,nodes=7,relations=7,lab=5,round=3).items():assert len(D[k])==n,k
assert {x[0] for x in D['catalog']}=={f'TB-{i:03}' for i in range(1,27)}
for i,e in enumerate(D['evidence'],1):
 assert e['claim'] in D['claims'] and e['sourceURL']==D['src'][e['source']]['url'] and e['limitation'] and e['locator'],e['id']
 assert (e['dataset']=='COG-EXP1')==(i<=42)
 if i==16:assert e['status']=='Not Tested'
 elif i<=42:assert D['predictions'][e['prediction']]['round']==e['round']
 if e['proponent']:assert e['proponentSource'] in D['src']
assert all(w in D['works'] for pair in D['edges'] for w in pair)
assert all(x['url'].startswith('https://') for x in D['src'].values())
rows=list(D['works'].values())
orig=P('TB_Step3B/inherited/step3a/TB_Step1B/data/normalized/works.csv')
if orig.exists():
 raw=list(csv.DictReader(orig.open(encoding='utf-8-sig')))
 assert len(raw)==1094
 assert {r['id'] for r in raw if r['Balanced']}=={k for k,v in D['works'].items() if v['tags'][1]}
 for r in raw:
  if r['id'] in D['works']:
   w=D['works'][r['id']]
   assert [r[s] for s in ('Strict','Balanced','Broad')]==w['tags'] and int(r['citations'])==w['c'] and int(r['year'])==w['y']
 print('Step 1B 1094 rows OK')
for t in 'GI':
 group=[w for w in rows if t in w['tags'][1]]
 def count(a,b):return sum(1/len(w['tags'][1]) for w in group if a<=w['y']<=b)
 n=count(1988,2026)
 actual=[sum(w['tags'][1]==t for w in group),len(group),n,round(n/324*100,1),sum(w['c'] for w in group),round(mean(w['c'] for w in group),1),median(w['c'] for w in group),round(median(w['f'] for w in group if w['f']!=None),2),*[len(set(i for w in group for i in w[k])) for k in 'ai'],round((count(2023,2025)/count(2020,2022)-1)*100,1)]
 assert actual==dict(G=[60,96,78,24.1,17747,184.9,14,2.22,306,208,41.2],I=[228,264,246,75.9,23700,89.8,9,3.42,514,321,-5.3])[t],actual
 print(t,actual)
allowed={'.nojekyll','index.html','404.html','data/battle.js','assets/cover.png','assets/css/arena.css'}|{'assets/js/'+k+'.js' for k in 'models reader power rounds labs atlas start'.split()}
allowed.update(['sitemap.xml','assets/arena.jpg','assets/icon.svg'])
allowed.update(f"battles/tb-{i:03}/{path}" for i in (2,7,11,19,23) for path in ('index.html','assets/cover.webp','assets/share.jpg'))
files={str(p.relative_to('docs')):p for p in P('docs').rglob('*') if p.is_file()}
assert files.keys()==allowed,files.keys()^allowed
for name,p in files.items():
 assert not p.is_symlink()
 if p.suffix in ('.webp','.jpg'):
  assert p.read_bytes()[:2]==(b'RI' if p.suffix=='.webp' else bytes([255,216]))
  continue
 if p.suffix=='.png':
  s=p.read_bytes()
  assert s[16:24]==(1200).to_bytes(4,'big')+(630).to_bytes(4,'big')
  continue
 s=p.read_text()
 assert not re.search(r'/Users/|/home/|/mnt/data|localhost|api[_-]?key|github_pat_|gh[pousr]_|PRIVATE KEY|fetch\(|XMLHttpRequest|sendBeacon|localStorage|[\w.+-]+@[\w.-]+\.[a-z]+',s,re.I),p
 if p.suffix=='.js':subprocess.run(['node','--check',p],check=True)
 if p.suffix=='.html':html.fromstring(s,parser=html.HTMLParser(recover=False))
P('validation/assets.json').write_text(json.dumps({k:[v.stat().st_size,hashlib.sha256(v.read_bytes()).hexdigest()]for k,v in files.items()},indent=2))
print('Files',len(files),'bytes',sum(p.stat().st_size for p in files.values()))
