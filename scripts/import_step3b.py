import csv,json,pathlib
P=pathlib.Path
a=P('TB_Step3B/inherited/step3a');b=a/'TB_Step1B/data'
def read(p):return json.loads(p.read_text())
def rows(p):return list(csv.DictReader(p.open(encoding='utf-8-sig')))
def data(name):return read(a/'data'/(name+'.json'))
corpus=read(a/'TB_Step2/data/corpus.json')
works={}
for r in rows(b/'normalized/works.csv'):
 tags=[r[s] for s in ('Strict','Balanced','Broad')]
 if any(tags) or r['id'] in corpus['works']:
  works[r['id']]=dict(y=int(r['year']),title=r['title'],doi=r['doi'],c=int(r['citations']),f=float(r['fwci']) if r['fwci'] else None,role=r['role'],tags=tags,a=[],i=[])
names={}
for k,t in [('a','author'),('i','institution')]:
 for r in rows(b/f'normalized/work_{t}s.csv'):
  if r['work'] in works:works[r['work']][k].append(r[t])
 keys=set(x for w in works.values() for x in w[k])
 names.update({r['id']:r['name'] for r in rows(b/f'normalized/{t}s.csv') if r['id'] in keys})
edges=[[x['u'],x['v']] for x in read(b/'networks/network_edges.json') if x['kind']=='cite' and x['spec']=='Balanced']
network=data('theory_network')
D=dict(works=works,edges=edges,names=names,catalog=corpus['catalog'],round=data('rounds'),evidence=data('evidence'),lab=data('lab_contents'),copy=[{k:c[k] for k in ('id','title','route','paragraphs','sources')} for c in data('contents')],src=data('sources'),history=data('chronicle'),q=rows(a/'data/cogitate_results.csv'),math=data('mathematical_foundations'),future=data('future_questions'),nodes=network['nodes'],relations=network['edges'],claims=data('claims'),predictions=data('predictions'),checks=rows(b/'classified/validation_studies.csv'),stamp=read(a/'manifest.json')['snapshot'])
print('sources',[(k,len(v)) for k,v in D.items()])
def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
assert len(rows(b/'normalized/works.csv'))==1094
for l in D['lab']:
 for key in list(l):
  if key not in ('id','title','guide','limitations','basis','references'):del l[key]
for key,v in D.items():
 P('src',key+'.json').write_text(json.dumps(v,ensure_ascii=False,indent=None if key in ('works','names','edges') else 2)+'\n')
