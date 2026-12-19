"""Test the built rent articles, not a dev server or production host."""
from pathlib import Path
from argparse import ArgumentParser
from playwright.sync_api import sync_playwright
import json

parser = ArgumentParser()
parser.add_argument('--shots', type=Path, required=True)
parser.add_argument('--axe', type=Path)
args = parser.parse_args()
args.shots.mkdir(parents=True,exist_ok=True)
base = 'http://127.0.0.1:4178/vergi-hesabim/'
with sync_playwright() as pw:
    for kind in ('chromium','firefox','webkit'):
        browser = getattr(pw,kind).launch()
        page = browser.new_page(locale='tr-TR')
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: errors.append('nonlocal request or engine') if
                not r.url.startswith('http://127.0.0.1:4178/') or 'tax-engine.js' in r.url else None)
        page.goto(base+'rehberler/')
        urls = page.locator('.ve-shelf a').evaluate_all('links=>links.map(a=>a.href)')
        assert len(set(urls))==5
        for url in urls:
            slug=url.split('/')[-2]
            assert page.goto(url).ok
            page.evaluate('document.fonts.ready')
            assert page.locator('article.ve-story table tbody tr').count() >= 3
            assert page.locator('article.ve-story a[href*="kira-gelir-vergisi"]').count() >= 1
            for width in (320,390,768,1280):
                page.set_viewport_size({'width':width,'height':900})
                assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(kind,slug,width)
                if kind=='chromium' and width in (390,1280):
                    page.screenshot(path=args.shots/f'{slug}-{width}.png',full_page=True)
            if args.axe and kind=='chromium':
                page.add_script_tag(path=str(args.axe))
                violations=page.evaluate("""async()=> (await axe.run({runOnly:{type:"tag",
                  values:["wcag2a","wcag2aa","wcag21a","wcag21aa"]}})).violations.map(v=>v.id)""")
                if violations: errors.append((slug,violations))
        assert not errors,errors
        print(kind,'5 articles, 4 widths, no tax bundle or external requests',flush=True)
        browser.close()
