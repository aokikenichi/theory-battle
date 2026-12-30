"""Step 4 UI checks. Run in the package root after playwright install chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os,sys
engines=sys.argv[1:] or ['chromium']
out=[]
def check(browser,url,width):
 page=browser.new_page(viewport={'width':width,'height':900},has_touch=width==390,reduced_motion='reduce',offline=True)
 page.set_default_timeout(4000)
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.on('requestfailed',lambda req:errors.append(req.url))
 page.goto(url)
 result={'engine':browser.browser_type.name,'version':browser.version,'asset':url.split('/')[-1],'viewport':width,'errors':errors,'loadMs':page.evaluate('performance.now()'),'checks':[]}
 out.append(result)
 def ok(group):
  assert not errors,errors
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),group
  result['checks'].append(group)
 def nav(k):
  page.evaluate('k=>location.hash=k',k)
  page.wait_for_function('k=>page===k',arg=k)
 def click(s):
  item=page.locator(s).first
  if width==390:item.tap()
  else:item.click()
 def button(t):
  b=page.get_by_role('button',name=t,exact=True).first
  if width==390:b.tap()
  else:b.click()
 def select(k,v):page.get_by_label(k,exact=True).first.select_option(str(v))
 text=lambda k:page.locator(k).first.inner_text()
 for k in page.evaluate('Object.keys(pages)'):nav(k);ok(k)
 nav('power')
 assert '8.5' in text('#plot') and '29.5' in text('#plot')
 page.locator('#yr').press('ArrowLeft');assert text('#clock')=='2024'
 click('#prov');assert '156 / 664' in text('#community')
 button('共通文献を除く');assert '15 / 563' in text('#community')
 button('引用');assert '89 / 1448' in text('#community')
 button('IIT → GNWT');select('起点とする文献',page.locator('select[aria-label="起点とする文献"] option').last.get_attribute('value'))
 button('共通のみ');assert '9 件' in text('#papers')
 click('#prov');assert '7 件' in text('#papers')
 button('伸び率');assert '41.2%' in text('#plot')
 button('Raw');assert '52.4%' in text('#plot')
 button('Broad');button('Fractional');assert '10.7%' in text('#plot')
 button('Strict');button('累積');button('構成比');button('Balanced')
 click('#play');page.wait_for_function('year>1988&&year<2025');click('#play')
 button('論争史でこの年を見る');page.wait_for_url('**#history');button('全期間');ok('power + history')
 nav('rounds')
 for i in range(3):
  page.locator('button[onclick="selectRound(%d)"]'%i).first.click()
  for j in range(1,4):click('button[onclick="advance(%d)"]'%j)
  assert page.locator('button[onclick="advance(4)"]').is_disabled() and page.locator('.reveal').count()==0
  click('.choice');click('button[onclick="advance(4)"]')
  assert page.locator('.reveal').count()==1
  if i!=1:select('測定','MEG')
  else:button('0.5 秒');assert '655' in text('.reveal')
  button('予想をやり直す');assert page.locator('.reveal').count()==0
  page.locator('.choice').last.click()
  for j in range(4,7):click('button[onclick="advance(%d)"]'%j)
  ok('R0'+str(i+1))
 nav('evidence');select('争点','R03');select('測定','MEG');click('a.heat')
 assert page.locator('#board details[open]').count()>0
 button('解除');assert page.locator('#board details').count()==50
 ok('board')
 nav('network');button('RPT');assert '再帰' in text('#concept');ok('concept')
 nav('math');page.locator('#fLab input').first.press('ArrowRight');ok('map')
 nav('lab')
 for j in range(1,5):
  click('.labnav button[onclick="pickLab(%d)"]'%j)
  if j==1:
   button('1手進む');button('群間を切断');select('初期状態 ABCD',0)
   button('▷ 再生');page.wait_for_function('tick>0');button('停止')
  if j==2:
   button('A→B を分割');assert '0.5' in text('#bench')
   select('現在 s',1);select('候補未来 e',2);assert '2 ibits' in text('#bench')
  if j==3:
   for code in ['E06','E27']:
    select('条件',code);button('証拠を開く')
    if code=='E27':assert '同じデータを再び' in text('#bench')
    page.locator('textarea').fill('判定窓の違い');button('履歴に記録')
   button('末尾を撤回');button('全記録を消去');assert page.locator('#bench .trail').count()==0
  if j==4:
   button('全消灯');assert '活動 0 行' in text('#bench')
   click('.pixels.edit button');button('比較用に固定');button('列順を反転');button('初期化')
  ok('L0'+str(j+1))
 nav('about');page.go_back();page.wait_for_function('page==="lab"')
 page.reload();page.wait_for_function('logbook.length===0&&picks.every(x=>x===null)')
 ok('back, reload');page.close()
with sync_playwright() as p:
 for engine in engines:
  out=[]
  opt={}
  if os.getenv('CHROME') and engine=='chromium':opt['executable_path']=os.environ['CHROME']
  br=getattr(p,engine).launch(**opt)
  try:
   for filename in [Path('TB_Step4_Release_Preview.html'),Path('docs/index.html')]:
    for width in [1366,768,390]:print(engine,width,filename,flush=True);check(br,filename.resolve().as_uri(),width)
  finally:
   br.close()
   Path('validation/browser_'+engine+'.json').write_text(json.dumps(out,indent=2,ensure_ascii=False))
