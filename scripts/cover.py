"""Use the site's own SVG and typography to render its social card."""
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 browser=p.chromium.launch()
 page=browser.new_page(viewport={'width':1200,'height':630},offline=True)
 page.goto(Path('docs/index.html').resolve().as_uri())
 page.add_style_tag(content="""
 body{background:#0c1928}header .wrap{min-height:84px}nav,main,footer,.hero .row,.hero p{display:none}
 .wrap{width:1090px}.hero{min-height:460px;padding:0}.hero h1{font-size:53px}
 .duel{font-size:78px}.strip span{font-size:25px}.strip small{font-size:14px}.logo{font-size:28px}
 """)
 page.screenshot(path='docs/assets/cover.png')
 for width in (1366,768,390):
  page.set_viewport_size(dict(width=width,height=860))
  page.reload()
  for route in ['home','power','network','rounds','evidence','lab','math','tape','history','overview','arena','next','library','about','news']:
   page.evaluate('r=>location.hash=r',route)
   page.wait_for_function('r=>page===r',arg=route)
   page.screenshot(path=f'validation/{route}-{width}.jpg',quality=76)
 browser.close()
