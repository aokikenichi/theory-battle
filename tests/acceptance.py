"""Run the reader journeys over HTTP, or verify a deployed copy byte for byte."""
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright
import json,sys
from urllib.parse import urlsplit

live='--live' in sys.argv
canonical='https://aokikenichi.github.io/theory-battle/'
class Pages(SimpleHTTPRequestHandler):
 def __init__(self,*args,**kwargs):super().__init__(*args,directory='docs',**kwargs)
 def do_GET(self):
  self.path=self.path.removeprefix('/theory-battle')
  super().do_GET()
 def log_message(self,*args):pass
if live:base=canonical
else:
 srv=ThreadingHTTPServer(('127.0.0.1',0),Pages)
 Thread(target=srv.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{srv.server_port}/theory-battle/'
out=[]
def check(browser,width):
 ctx=browser.new_context(viewport={'width':width,'height':875},has_touch=width<500,reduced_motion='reduce')
 p=ctx.new_page()
 p.set_default_timeout(9000)
 errors=[];requests=set()
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.on('requestfailed',lambda x:errors.append(x.url))
 p.on('request',lambda req:requests.add(req.url.split('#')[0]))
 p.on('response',lambda r:errors.append(r.status) if r.status>=400 else None)
 def action(loc):
  if width<500:loc.first.tap()
  else:loc.first.click()
 def click(s):action(p.locator(s))
 def button(s):action(p.get_by_role('button',name=s,exact=True))
 def checkroute(k):
  p.wait_for_function('r=>page===r',arg=k)
  assert p.locator('h1').count()==1,k
  assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(width,k)
  assert not errors,errors
 def nav(k):
  p.evaluate('r=>location.hash=r',k)
  checkroute(k)
 def link(k):
  click('a[href="#'+k+'"]');checkroute(k)
 def select(k,v):p.get_by_label(k,exact=True).first.select_option(str(v))
 def measure(expr):
  return p.evaluate("""async () => {await new Promise(requestAnimationFrame);let t=performance.now();
  """+expr+"""
  let js=performance.now()-t;document.body.getBoundingClientRect();await new Promise(requestAnimationFrame);
  return [Math.round(js*10)/10, Math.round((performance.now()-t)*10)/10]}""")
 print(browser.browser_type.name,width,flush=True)
 response=p.goto(base)
 assert response.status==200
 checkroute('home')
 footer=p.locator('footer').inner_text()
 assert 'v2.0.0' in footer and 'Theory Battle Home' in footer
 assert p.locator('[property="og:image"]').get_attribute('content')==canonical+'assets/arena.jpg'
 assert p.locator('[rel="canonical"]').get_attribute('href')==canonical
 perf=p.evaluate("""() => {let n=performance.getEntriesByType('navigation')[0], d=performance.getEntriesByType('resource').find(e=>e.name.includes('battle.js'));return {loadMs:n.loadEventEnd,domMs:n.domContentLoadedEventEnd,dataMs:d.duration,heapBytes:performance.memory?.usedJSHeapSize||null}}""")
 routes=p.evaluate('Object.keys(pages)')
 for k in routes:
  nav(k)
  assert p.evaluate("Array.from(document.querySelectorAll('svg')).every(e=>e.hasAttribute('aria-label'))")
  assert p.evaluate("Array.from(document.querySelectorAll('input,select,textarea')).every(e=>e.labels.length||e.hasAttribute('aria-label'))")
  assert p.evaluate("Array.from(document.querySelectorAll('a[target]')).every(e=>e.rel.includes('noopener')&&e.protocol==='https:')")
 assert len(routes)==15
 nav('arena')
 assert p.locator('main .rule').count()==20 and p.locator('main .rule a').count()==0
 assert p.locator('.matches a').count()==6
 click('.match[href="#overview"]');checkroute('overview')
 link('home')
 click('.hero a[href="#overview"]');checkroute('overview')
 link('tape');click('a[onclick^="pickLab(0"]');checkroute('lab')
 click('#bench a[onclick^="selectRound(1"]');checkroute('rounds')
 for i in range(1,4):click(f'button[onclick="advance({i})"]')
 assert not p.locator('.reveal').count() and p.locator('button[onclick="advance(4)"]').is_disabled()
 p.locator('.choice').first.press('Enter')
 click('button[onclick="advance(4)"]')
 assert '123' in p.locator('.reveal').inner_text()
 button('0.5 秒')
 click('button[onclick="selectRound(0)"]')
 assert p.evaluate('st===0 && picks[0]===null && duration===1.5')
 click('button[onclick="selectRound(1)"]')
 assert p.evaluate('st===4 && picks[1]===0 && duration===.5')
 link('home');click('a.feature[href="#power"]');checkroute('power')
 p.locator('#yr').press('ArrowLeft')
 assert p.evaluate('year===2024 && document.activeElement.id==="yr"')
 p.locator('#yr').press('End');button('共通のみ')
 assert '7 件' in p.locator('#papers').inner_text()
 click('#prov');button('累積')
 assert all(x in p.locator('.score').inner_text() for x in ['24.1%','75.9%','246','78','36'])
 button('FWCI');assert '3.42' in p.locator('#distribution').inner_text()
 assert '検証候補' in p.locator('#debate').inner_text()
 button('機関');assert '128 /' in p.locator('#community').inner_text()
 button('引用');button('GNWT → IIT');assert '33 / 180' in p.locator('#community').inner_text()
 button('条件を初期化')
 perf['year']=measure('toYear(2024);')
 perf['community']=measure('vSet("kind",1);')
 button('2025');before=p.evaluate('performance.now()');click('#play');p.wait_for_function('year>1988 && year<2025')
 perf['firstTickWithClickMs']=p.evaluate('performance.now()')-before
 click('#play');assert p.evaluate('!timer')
 button('2025');button('論争史でこの年を見る');checkroute('history')
 assert p.locator('#events article a').first.get_attribute('href').startswith('https://')
 p.go_back();checkroute('power');p.go_forward();checkroute('history')
 button('全期間');assert p.locator('#events article').count()==25
 link('tape');click('main a[href="#math"]');checkroute('math')
 click('#fLab a[href="#lab"]');checkroute('lab')
 button('1手進む');assert p.evaluate('tick===4 && document.querySelector(".scope .tag").textContent.includes("1000")')
 button('群間を切断');assert '0000' in p.locator('.scope .tag').inner_text()
 click('#bench a[href="#lab"]');assert p.evaluate('labID===2')
 select('現在 s',1);select('候補過去 c',2);select('候補未来 e',2)
 assert p.locator('#bench').inner_text().count('2 ibits')==2
 button('B→A を分割');assert '0.5' in p.locator('#bench').inner_text()
 link('rounds');click('button[onclick="advance(5)"]')
 click('.stage a[href="#evidence"]');checkroute('evidence')
 assert p.evaluate('filters.round==="R02"')
 button('解除');assert p.locator('#board details').count()==50
 select('争点','R03');select('測定','MEG');select('判定','Not Tested')
 assert '一致する条件がありません' in p.locator('#board').inner_text()
 button('解除');click('#itemE06 summary')
 assert p.locator('#itemE06 a[href*="#Fig3"]').count()
 button('外部研究・論証だけを見る');assert p.locator('#board details').count()==8
 click('#itemE43 summary');click('#itemE43 a[href="#lab"]');checkroute('lab')
 assert p.evaluate('labID===3&&target==="E43"')
 button('証拠を開く');select('読んだ後','0')
 p.locator('textarea').fill('</textarea><img src=x onerror=alert(1)>')
 button('履歴に記録')
 assert not p.locator('#bench img').count() and '<img' in p.locator('#bench .trail').inner_text()
 click('#bench a[href="#next"]');checkroute('next')
 link('network');button('RPT');assert '再帰' in p.locator('#concept').inner_text()
 perf['network']=measure('connect(1);')
 link('lab');click('.labnav button[onclick="pickLab(4)"]')
 button('全消灯');click('.pixels.edit button')
 assert '活動 1 行' in p.locator('#bench').inner_text()
 perf['lab']=measure('preset(2);')
 button('初期化')
 p.goto(base+'#power');checkroute('power')
 p.reload();checkroute('power');assert p.evaluate('!logbook.length && picks.every(x=>x===null)')
 if live:
  nav('rounds')
  for j in range(3):
   click(f'button[onclick="selectRound({j})"]')
   for i in range(1,4):click(f'button[onclick="advance({i})"]')
   assert p.locator('button[onclick="advance(4)"]').is_disabled()
   click('.choice');click('button[onclick="advance(4)"]')
   assert p.locator('.reveal').count()==1
   for i in [5,6]:click(f'button[onclick="advance({i})"]')
  nav('evidence');select('争点','R03');select('測定','MEG');click('a.heat')
  link('network');link('evidence')
  assert p.evaluate("filters.round==='R03' && filters.method==='MEG'")
  assert p.locator('#board details[open]').count()==1
  link('network');assert p.locator('[data-c="C13"]').count()==1
 assert all(u.startswith(base) for u in requests),requests
 assert not errors,errors
 out.append(dict(engine=browser.browser_type.name,version=browser.version,width=width,status=response.status,requests=len(requests),routes=len(routes),scenarios='ABCD',timing=perf,errors=errors))
 ctx.close()
with sync_playwright() as pw:
 for name in (['chromium'] if live else ['chromium','webkit']):
  br=getattr(pw,name).launch()
  try:
   if not live:
    root=br.new_page()
    assert root.goto(base.removesuffix('theory-battle/')+'#power').ok
    root.wait_for_selector('#yr');root.close()
   for width in ([1366,390] if live else [1366,768,390,320]):check(br,width)
   for f in Path('docs').rglob('*'):
    if f.is_file() and f.name!='.nojekyll':
     r=br.new_page()
     resp=r.request.get(base+f.relative_to('docs').as_posix())
     assert resp.status==200 and resp.body()==f.read_bytes(),f
     r.close()
   if live:
    r=br.new_page()
    assert r.goto(base+'missing-page').status==404
    r.locator('a[href="/theory-battle/"]').click()
    r.wait_for_selector('.hero')
  finally:
   br.close()
   Path('validation',('production' if live else 'local')+'.json').write_text(json.dumps(out,indent=2))
if not live:srv.shutdown()
print('PASS',len(out))
