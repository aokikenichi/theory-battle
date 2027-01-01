"""Render social cards from existing cover art with Chromium after build.py."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
base=Path('docs').resolve()
cards=json.loads((base/'data/battle.js').read_text()[8:-2])['arena']['cards']
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport=dict(width=1200,height=630))
    page.goto((base/'index.html').as_uri())
    for c in [None]+[x for x in cards if x['id']!='TB-001']:
        title,ja,label,art,path=('Where Great Ideas Clash.','学問を遊び直す。','6 BATTLES　 /　 KENICHI AOKI',
            ''.join(f'<img src="{x["image"]}">' for x in cards if x['id']!='TB-001'), 'assets/arena.jpg')
        if c:
            title,ja,label=c['title'],c['ja'],c['id']+'　 /　'+c['subject']
            art=f'<img src="{c["image"]}">'
            path=c['route']+'assets/share.jpg'
        page.set_content(f"""<!doctype html><html lang="ja"><meta charset="utf-8"><base href="{base.as_uri()}/">
<style>body{{margin:0;background:#0c1928;color:#f6f5f0;display:flex;align-items:center;height:630px;font:700 31px system-ui}}article{{margin:0 32px 0 62px;width:{700 if c else 535}px}}b{{color:#ffca60;letter-spacing:2px;font-size:24px}}h1{{font:normal {72 if c else 90}px/1.06 Georgia;letter-spacing:-3px;margin:42px 0 32px;text-wrap:balance}}aside{{display:flex;min-width:0;flex:1;gap:6px;height:630px}}img{{width:0;height:630px;min-width:0;flex:1;object-fit:cover}}small{{display:block;font-size:19px;color:#adc2d6;margin-top:58px;letter-spacing:2px}}</style>
<article><b>THEORY BATTLE</b><h1>{title}</h1>{ja}<small>{label}</small></article><aside>{art}</aside>""")
        print(path,page.evaluate("[document.body.scrollWidth,document.body.scrollHeight,document.images[0].naturalWidth]"))
        assert page.evaluate('Array.from(document.images).every(x=>x.naturalWidth>0)&&document.body.scrollWidth==1200&&document.body.scrollHeight==630')
        page.screenshot(path=str(base/path),quality=88)
    browser.close()
