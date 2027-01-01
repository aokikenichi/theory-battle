import subprocess, json,tempfile,re
from pathlib import Path
from lxml import html
from urllib.parse import urlparse
with tempfile.TemporaryDirectory() as d:
 f=Path(d,'views.json')
 subprocess.run(['node','tests/integration.js',str(f)],check=True)
 views=json.loads(f.read_text())
callbacks,urls,routes,content,ids=set(),set(),set(),set(),set()
for key,s in views.items():
 root=html.fromstring('<div>'+s+'</div>')
 for a in root.xpath('//@href'):
  if a.startswith('#'):
   assert a[1:] in views,a
   routes.add(a[1:])
  elif a.startswith('battles/'):
   assert a in {f'battles/tb-{k:03}/' for k in (2,7,11,19,23)} and Path('docs',a,'index.html').exists()
  else:
   u=urlparse(a)
   assert u.scheme=='https' and u.netloc and 'undefined' not in a and ' ' not in a,a
   urls.add(a)
 content.update(root.xpath('//@data-c'))
 ids.update(root.xpath('//details/@id'))
 callbacks.update(root.xpath('//@onclick | //@onchange | //@oninput'))
 assert not root.xpath('//select[not(@aria-label)]')
 assert not root.xpath('//img[not(@alt)]')
 if key=='evidence':assert len(root.xpath('//details[@id]'))==50
 if key=='L05':assert len(root.xpath('//*[contains(@class,"edit ")]//button'))==128 or len(root.xpath('//*[contains(@class,"pixels edit")]//button'))==128
 if key.startswith('R') and 's' in key:assert 'class="reveal"' not in s
assert len(routes)==15 and len(content)==20 and len(ids)==50
subprocess.run(['node','-e','for(let s of JSON.parse(require("fs").readFileSync(0,"utf8"))){new Function("event",s)}'],input=json.dumps(sorted(callbacks)),check=True,text=True)
res=dict(views=len(views),handlers=len(callbacks),external_syntax=len(urls),routes=sorted(routes),content=sorted(content),evidence=len(ids))
print(res)
Path('validation/markup.json').write_text(json.dumps(res,indent=2))
Path('validation/link_inventory.txt').write_text('\n'.join(sorted(urls)))
