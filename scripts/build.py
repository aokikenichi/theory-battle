"""Run from the repository root. All inputs are local."""
import csv, html, json, shutil
from pathlib import Path as P

src, out = P('src/episodes'), P('docs')
base = 'https://aokikenichi.github.io/theory-battle/'
P('validation').mkdir(exist_ok=True)
def read(p):
    return json.loads(p.read_text())
def dump(x):
    return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')

def meta(title, description, route='', art='assets/arena.jpg'):
    t, d = map(html.escape, (title,description))
    return f"""<title>{t}</title>
<meta name="description" content="{d}">
<meta name="theme-color" content="#0c1928">
<link rel="canonical" href="{base}{route}">
<link rel="icon" href="{'../../' if route else ''}assets/icon.svg">
<meta property="og:type" content="website">
<meta property="og:locale" content="ja_JP">
<meta property="og:site_name" content="THEORY BATTLE">
<meta property="og:title" content="{t}">
<meta property="og:description" content="{d}">
<meta property="og:url" content="{base}{route}">
<meta property="og:image" content="{base}{route}{art}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{t}">
<meta name="twitter:card" content="summary_large_image">"""

data = {f.stem:read(f) for f in sorted(P('src').glob('*.json'))}
catalog = {row[0]:row for row in data['catalog']}
arena = read(src/'arena.json')
published = set(arena['published'])
assert len(published)==len(arena['published']) and published <= catalog.keys()
cards = {c['id']:c for c in read(src/'catalog/cards.json')}
cards['TB-001'] = dict(id='TB-001', title=catalog['TB-001'][1], ja='意識はどのように生まれるのか？',
    description='顔が消えた瞬間、脳はもう一度点火する？', route='#overview', image='assets/cover.png',
    rounds=len(data['round']),labs=len(data['lab']),evidence=len(data['evidence']),visualizations=14)
visuals = list(csv.reader((src/'reports/visualizations.csv').open(encoding='utf-8-sig')))[1:]
assert len({r[0] for r in visuals}) == len(visuals)
shared = src/'shared'
scripts = '\n'.join((shared/(n+'.js')).read_text() for n in ['models','plots','labs','reader'])
def episode(card, following):
    key=card['id'].lower()
    root=src/'battles'/key
    d=read(root/'content/episode.json')
    d.update(labs=read(root/'labs/spec.json'),ev=read(root/'content/evidence.json'),
             sources=read(root/'sources/ledger.json'),img='assets/cover.webp', **read(root/'content/guide.json'))
    obs=root/'data/observations.json'
    if obs.exists():
        d['data']=read(obs)
    assert d['id']==card['id'] and card['route']==f'battles/{key}/'
    assert card['canonical']==base+card['route'] and card['image']==card['route']+d['img']
    for k,v in dict(title=d['title'],ja=d['jp'],description=d['hook'],axis=d['axis'],field=d['field'],
                    rounds=len(d['rounds']),labs=len(d['labs']),evidence=len(d['ev']),sources=len(d['sources'])).items():
        assert card[k]==v,(key,k)
    card['visualizations']=sum(r[0].startswith(d['id']+'-V') for r in visuals)
    dest=out/card['route']
    (dest/'assets').mkdir(exist_ok=True,parents=True)
    shutil.copyfile(root/d['img'],dest/d['img'])
    title=d['jp']+' | '+d['title']+' • THEORY BATTLE'
    head=meta(title,d['question']+' '+d['lead'],card['route'],'assets/share.jpg')
    nxt='../../'+following['route']
    page=f"""<!doctype html><html lang="ja"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{head}<style>{(shared/'style.css').read_text()}</style></head>
<body><a class="skip" href="#view" onclick="event.preventDefault();view.focus()">本文へ</a>
<header id="head"></header><div id="sub" class="sub"></div>
<main id="view" tabindex="-1"><noscript>JavaScript を有効にしてご覧ください。</noscript></main>
<footer class="night"><div class="wrap">
<div class="row spread"><a href="../../#arena">← Battle Arena</a><a class="btn gold" href="{nxt}">次の対決　{following['ja']} →</a></div>
<div class="row spread"><a href="../../">Theory Battle Home</a><small>v2.0.0　/　Research Presence ≠ Empirical Evidence ≠ Truth</small>
<a href="https://aokikenichi.github.io/">← 個人サイト TOP</a></div></div></footer>
<script>const DATA={dump({key:d})};</script><script>{scripts}
route()</script></body></html>"""
    (dest/'index.html').write_text(page)

ordered=sorted((cards[k] for k in published),key=lambda c:arena['display'][c['id']][0])
for i,c in enumerate(ordered):
    assert catalog[c['id']][1]==c['title']
    c['order'],c['subject'],c['kind'],c['match'],c['alt']=arena['display'][c['id']]
    c['status']='published'
    if c['id']!='TB-001':
        episode(c,ordered[(i+1)%len(ordered)])
data['arena']={'date':arena['date'],'cards':ordered,'first':P('publication.txt').read_text().strip()}
(out/'data/battle.js').write_text('const D='+dump(data)+';\n')
urls=[base]+[c['canonical'] for c in ordered if 'canonical' in c]
(out/'sitemap.xml').write_text('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+
    ''.join(f'<url><loc>{url}</loc></url>' for url in urls)+'</urlset>\n')
files=['data/battle.js']+['assets/js/'+t+'.js' for t in ['models','reader','power','rounds','labs','atlas','start']]
style='<link rel="stylesheet" href="assets/css/arena.css">'
tags='\n'.join('<script src="'+f+'"></script>' for f in files)
head=meta('THEORY BATTLE | Where Great Ideas Clash. 学問を遊び直す。',
    '意識、宇宙、生命、言語、確率、地球史。6つの学問の対決で、実験と観測の結果を予想し、証拠を読み、数理モデルを動かそう。')
(out/'index.html').write_text(P('scripts/template.html').read_text().replace('@@META@@',head)
    .replace('@@DATE@@',arena['date']).replace('@@STYLE@@',style).replace('@@JS@@',tags))
print({k:sum(c[k] for c in ordered) for k in ['rounds','visualizations','labs','evidence']})
