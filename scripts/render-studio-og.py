"""1200x630 share images from the built page's own hero and first three phones.

Usage: run `astro preview --port 4350`, then python scripts/render-studio-og.py
"""
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path(__file__).resolve().parent.parent / 'public/studio'
CSS = """
.sh-head,.sh-catalog__head,.sh-tools,.sh-studio,.sh-contact,.sh-foot,.sh-card__body,.sh-card:nth-child(n+4),.sh-card__icon,.sh-motif,.sh-hero__aside{display:none!important}
body.sh{width:1200px;height:630px;overflow:hidden}.sh-shell{width:1080px!important}
.sh-hero{padding:54px 0 30px!important;border:0!important;display:block!important}
.sh-hero h1{font-size:76px!important}.sh-hero__eyebrow{font-size:23px!important;margin-bottom:14px!important}
.sh-catalog{padding:0!important}.sh-grid{gap:22px!important;margin:0!important;grid-template-columns:repeat(3,1fr)!important}
.sh-card{border-radius:26px 26px 0 0!important}.sh-art{aspect-ratio:10/10!important}
"""
with sync_playwright() as p:
    b = p.chromium.launch(channel='chrome')
    for loc, path in (('en', '/'), ('tr', '/tr/')):
        g = b.new_page(viewport={'width': 1200, 'height': 630}, device_scale_factor=1, reduced_motion='reduce')
        g.goto('http://localhost:4350' + path)
        g.add_style_tag(content=CSS)
        g.evaluate("document.querySelector('.sh-hero__eyebrow').textContent='Sarper Studios'")
        g.wait_for_load_state('networkidle'); g.wait_for_timeout(300)
        g.screenshot(path=OUT / f'og-{loc}.jpg', type='jpeg', quality=86)
    b.close()
