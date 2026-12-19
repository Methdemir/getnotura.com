"""Render branded, text-only 1200x630 cards with the same local typefaces as the site."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from html import escape
import json,re
root=Path(__file__).resolve().parents[1]
assets=root/'public/vergi-hesabim'
dest=assets/'share'
dest.mkdir(exist_ok=True)
content=root/'src/content'
seo=json.loads((content/'vergi-seo.json').read_text(encoding='utf8'))
tools=(content/'vergi-tools.ts').read_text(encoding='utf8')
glyphs=dict(re.findall(r'(\w+): (0x[\da-f]+)',tools))
icons=dict(re.findall(r'{id:"([\w-]+)",.*?icon:"(\w+)"',tools))
cards={
 'home':('Vergi hesaplama','Kira, maaş, KDV ve MTV dahil 15 araç','chart','HESAPLAMA MERKEZİ'),
 'catalog':('Vergi hesaplama araçları','Gelirden tapu harcına, 15 hesap tek yerde','checklist','KATALOG'),
 'guides':('Vergi rehberleri','Örnekler, hesap yöntemleri ve kaynaklar','document','REHBERLER'),
}
for key,m in seo.items():
    cards[key]=(m['card'],m['subtitle'],icons[key],'HESAPLAYICI')
for slug,title in re.findall(r'slug:"([^"]+)",short:"([^"]+)"',(content/'vergi-rent.ts').read_text(encoding='utf8')):
    cards[slug]=(title,'2026 kira gelirleri için örnekli rehber','apartment','MART 2027')
cards['kira-yenileme-gunu']=('Kira yenileme günü','Aynı ayda iki farklı tavan nasıl oluştu?','home','KİRA REHBERİ')
cards['ev-satisi-endeksleme']=('Ev satışında Yİ-ÜFE','Endeksleme ve kalan istisna örneği','chart','SATIŞ REHBERİ')
assert len(cards)>=25
with sync_playwright() as pw:
    browser=pw.chromium.launch()
    page=browser.new_page(viewport={'width':1200,'height':630})
    page.route("https://art.invalid/*",lambda r:r.fulfill(headers={"Access-Control-Allow-Origin":"*"},path=assets/r.request.url.split("/")[-1]))
    page.set_default_timeout(6000)
    for name,(label,sub,icon,topic) in cards.items():
        page.set_content(f"""<!doctype html><html lang="tr"><head><meta charset="utf-8">
        <base href="https://art.invalid/"><style>
        @font-face{{font-family:Inter;src:url(Inter.woff2);font-weight:100 900}}
        @font-face{{font-family:Icons;src:url(MaterialIcons.woff2)}}
        body{{margin:0;color:#fff;font:500 31px Inter;background:radial-gradient(ellipse at 88% 50%,#10536a,#08283d 53%,#061e31);height:630px}}
        .grid{{position:absolute;inset:0 0 0 680px;mask-image:linear-gradient(90deg,transparent,#000);
          background:linear-gradient(90deg,#baffe117 1px,transparent 1px),linear-gradient(#baffe117 1px,transparent 1px);background-size:40px 40px}}
        header{{position:absolute;left:76px;top:58px;font-size:38px;font-weight:780;letter-spacing:-1.5px;display:flex;gap:18px;align-items:center}}
        img{{border:2px solid #ffffff38;border-radius:18px}}
        main{{position:absolute;top:181px;left:80px;width:760px}}
        small{{font-size:23px;font-weight:750;letter-spacing:3px;color:#68ecc2}}
        h1{{font-size:75px;letter-spacing:-3px;line-height:1.06;margin:18px 0 21px;text-wrap:balance}}
        p{{color:#d1e3ef;margin:0;line-height:1.35;font-size:31px}}
        .icon{{position:absolute;top:184px;right:75px;width:244px;height:244px;display:grid;place-items:center;background:#72ecc313;border:2px solid #a1ffda52;border-radius:62px;color:#73efc4;font:145px Icons}}
        footer{{position:absolute;bottom:44px;left:80px;right:80px;border-top:1px solid #a5d6de50;padding-top:22px;font-size:23px;color:#b7d7e4;display:flex;justify-content:space-between}}
        </style></head><body><div class="grid"></div><header><img src="icon-64.png" width=64 height=64>Vergi Hesabım</header>
        <main><small>{topic}</small><h1>{escape(label)}</h1><p>{escape(sub)}</p></main>
        <div class="icon">{chr(int(glyphs[icon],16))}</div>
        <footer>Bağımsız vergi hesaplama araçları</footer></body></html>""")
        page.evaluate("document.fonts.ready")
        assert page.evaluate("document.images[0].naturalWidth && document.fonts.check('700 75px Inter') && document.fonts.check('145px Icons') && document.querySelector('main').getBoundingClientRect().bottom < 530"),name
        page.screenshot(path=dest/(name+'.png'))
    browser.close()
print(len(cards),"cards")
