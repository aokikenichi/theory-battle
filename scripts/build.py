import json
from pathlib import Path as P
P('validation').mkdir(exist_ok=True)
released=P('publication.txt').read_text().strip() if P('publication.txt').exists() else ''
D={f.stem:json.loads(f.read_text()) for f in sorted(P('src').glob('*.json'))}
def dump(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
P('docs/data/battle.js').write_text('const D='+dump(D)+';\n')
files=['data/battle.js']+['assets/js/'+t+'.js' for t in ['models','reader','power','rounds','labs','atlas','start']]
css='assets/css/arena.css'
for single in [0,1]:
 get=lambda f:P('docs',f).read_text()
 style='<style>'+get(css)+'</style>' if single else '<link rel="stylesheet" href="'+css+'">'
 scripts='\n'.join('<script>'+get(f)+'</script>' if single else '<script src="'+f+'"></script>' for f in files)
 path='TB_Step4_Release_Preview.html' if single else 'docs/index.html'
 P(path).write_text(P('scripts/template.html').read_text().replace('@@DATE@@',('初版公開 '+released+'　/　') if released else '').replace('@@STYLE@@',style).replace('@@JS@@',scripts))
