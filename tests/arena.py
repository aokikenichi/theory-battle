"""Exercise each episode through Arena over the Pages path, locally or live."""
from playwright.sync_api import sync_playwright
from pathlib import Path as P
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
import sys, json

live='--live' in sys.argv
canonical='https://aokikenichi.github.io/theory-battle/'
base=canonical
class Pages(SimpleHTTPRequestHandler):
 def do_GET(self):
  self.path=self.path.removeprefix('/theory-battle')
  super().do_GET()
 def log_message(self,*args):pass
if not live:
 srv=ThreadingHTTPServer(('127.0.0.1',0),lambda *a,**kw:Pages(*a,directory='docs',**kw))
 Thread(target=srv.serve_forever,daemon=True).start()
 base=f'http://127.0.0.1:{srv.server_port}/theory-battle/'
log=[];errors=[]
def inspect(t,label):
 t.wait_for_function("document.querySelector('main').innerText.length>15")
 diff=t.evaluate('document.documentElement.scrollWidth-innerWidth')
 assert diff<=1,(label,diff)
 assert not errors,(label,errors)
 assert not t.evaluate("/NaN|undefined|Infinity/.test(document.querySelector('main').innerText+Array.from(document.querySelectorAll('main svg'),e=>e.outerHTML).join(''))"),label
def click(t,sel,n=0):
 t.locator(sel).nth(n).click()
def nav(t,k):
 click(t,'.sub a',k);t.wait_for_function(f"document.querySelectorAll('.sub a')[{k}].classList.contains('sel')")
def tab(t,k):
 click(t,'main .tabs a',k);t.wait_for_function(f"document.querySelectorAll('main .tabs a')[{k}].classList.contains('sel')")

with sync_playwright() as pw:
 for eng in (['chromium'] if live else ['chromium','webkit']):
  b=getattr(pw,eng).launch()
  if not live:
   local=b.new_page()
   local.set_default_timeout(6000)
   local.goto(P('docs/index.html').resolve().as_uri())
   for i in range(1,6):
    local.locator('.match').nth(i).click()
    local.locator('.sub a').first.wait_for()
    local.locator('header a[href$="#arena"]').click()
    local.locator('.future-list').wait_for()
   local.close()
  for w in ([1366,390] if live else [1366,768,390]):
   t=b.new_page(viewport={'width':w,'height':900},has_touch=w==390)
   t.set_default_timeout(10000)
   t.on('pageerror',lambda e:errors.append(str(e)))
   t.on('request',lambda req:errors.append(req.url) if not req.url.startswith(base) else None)
   t.on('response',lambda resp:errors.append(resp.url) if resp.status>=400 else None)
   assert t.goto(base+'#invalid').ok
   t.locator('.hero').wait_for()
   click(t,'header a[href="#arena"]')
   t.locator('.future-list').wait_for()
   assert t.locator('.future-list article').count()==20 and not t.locator('.future-list a').count()
   assert t.locator('.match').count()==6
   for key in ['TB-002','TB-007','TB-011','TB-019','TB-023']:
    print(eng,b.version,w,key,flush=True)
    link=t.locator('.match[data-id="'+key+'"]')
    route='battles/'+key.lower()+'/'
    if w==390:link.tap()
    else:
     t.keyboard.press("Tab");link.focus()
     assert link.evaluate('e=>getComputedStyle(e).outlineStyle!="none"')
     link.press('Enter')
    t.locator('.sub a').first.wait_for()
    assert t.url==base+route,t.url
    assert t.locator('link[rel=canonical]').get_attribute('href')==canonical+route
    assert t.locator('[property="og:image"]').get_attribute('content')==canonical+route+'assets/share.jpg'
    assert t.locator('header .portal-home').get_attribute('href')=='https://aokikenichi.github.io/'
    assert t.evaluate("!window.localStorage.length && !S.memo && !S.pick.length")
    assert t.locator('h1').count()==1
    load=t.evaluate("performance.getEntriesByType('navigation')[0].loadEventEnd")
    t.locator('.hero').wait_for();assert key in t.locator('.hero').inner_text()
    inspect(t,key);nav(t,1)
    for j in range(4):
     tab(t,j);assert not t.locator('#answer article').count()
     click(t,'.choices button');assert t.locator('#answer article').count()==2
     inspect(t,key+'R'+str(j)); click(t,'#answer button');assert not t.locator('#answer article').count()
     click(t,'.choices button',1)
    nav(t,2);count=t.locator('main .tabs a').count()
    for j in range(count):
     tab(t,j);inspect(t,key+'L'+str(j));out=t.locator('#out');initial=out.inner_html()
     ctrl=t.locator('.control input,.control select')
     for k in range(ctrl.count()):
      item=ctrl.nth(k)
      if item.evaluate("e=>e.tagName")=='SELECT':item.select_option(index=1 if item.input_value()=='0' else 0)
      else:item.press('Home' if float(item.input_value())>float(item.get_attribute('min')) else 'End')
      inspect(t,key+'L'+str(j)+str(k))
     assert initial!=out.inner_html(),(key,j)
     click(t,'.board button');assert out.inner_html()==initial
     if not j and key=='TB-002':click(t,'.board button',1);assert out.inner_html()!=initial
     if not j and key=='TB-023':
      for _ in range(10):click(t,'#out button',2)
      assert '2026' in out.inner_text() and '主な引き金' in out.inner_text()
    nav(t,3);assert t.locator('article').count()==8
    t.locator('main select').first.select_option(index=1);t.locator('main select').nth(1).select_option(index=1);inspect(t,'filter')
    nav(t,4);click(t,'.track button');inspect(t,'history')
    nav(t,5);inspect(t,'math');click(t,'.ref');t.locator('.highlight').wait_for();inspect(t,'refs')
    t.go_back();t.locator('.formula').first.wait_for()
    nav(t,6);t.locator('textarea').fill('<b>test</b>'+key);nav(t,7);inspect(t,'library');nav(t,6)
    assert t.locator('textarea').input_value()=='<b>test</b>'+key

    click(t,'main button');assert not t.locator('textarea').input_value()
    nav(t,7)
    assert t.evaluate('D.sources.every(s=>s.url.startsWith("https://")&&[...document.links].some(a=>a.href===new URL(s.url).href))')
    t.go_back();t.locator('textarea').wait_for()
    t.go_forward();t.locator('.lit').first.wait_for()
    t.goto(base+route+'#'+key.lower()+'/lab/2')
    t.locator('#out').wait_for();t.reload();t.locator('#out').wait_for()
    assert t.evaluate('i===1&&!S.memo&&!S.pick.length')
    t.goto(base+route+'#invalid/constructor/99')
    t.locator('.hero').wait_for()
    click(t,'header a[href="../../#arena"]');t.locator('.future-list').wait_for()
    assert t.url==base+'#arena'
    log.append(dict(engine=eng,version=b.version,width=w,id=key,rounds=4,labs=count,loadMs=load,status='PASS'))
   click(t,'header a[href="#news"]')
   t.wait_for_selector('[data-c="C20"]')
   assert t.locator('main a[href^="battles/"]').count()==5
   assert not errors,errors
   t.close()
  b.close()
if not live:srv.shutdown()
P('validation',('arena-live' if live else 'arena')+'.json').write_text(json.dumps(log,indent=1))
print('PASS',len(log))
