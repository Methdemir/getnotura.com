"""Local-only coverage for every public tool. No real financial data."""
import argparse
import json
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:4178"
HOME = BASE + "/vergi-hesabim/"
CATALOG = HOME + "hesaplayicilar/"
WIDTHS = (320, 360, 390, 768, 1440, 1920)


def run(pw, engine, shots, axe):
    browser = getattr(pw, engine).launch()
    context = browser.new_context(locale="tr-TR", viewport={"width": 1440, "height": 960})
    page = context.new_page()
    page.set_default_timeout(10000)
    errors, paints = [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: errors.append(r.url.split("?")[0]) if
            (not r.url.startswith(BASE + "/") or urlsplit(r.url).query or r.method != "GET" or r.post_data)
            else None)
    page.goto(HOME)
    page.locator('[data-category="Faiz ve süre"]').click()
    expect(page.locator("[data-tool]:visible")).to_have_count(3)
    page.locator("#catalog-clear").click()
    page.locator("#catalog-query").fill("gmsi")
    expect(page.locator("[data-tool]:visible")).to_have_count(1)
    page.goto(CATALOG)
    urls = page.locator("[data-tool] a").evaluate_all("links=>links.map(l=>l.href)")
    assert len(set(urls)) == len(urls) >= 13
    sitemap = page.request.get(BASE + "/sitemap.xml").text()
    for url in urls:
        slug = url.split("/")[-2]
        response = page.goto(url)
        assert response.ok and "noindex" in response.headers["x-robots-tag"]
        page.locator("#gmsi-interactive, #vh-ready").wait_for()
        canonical = url.replace(BASE, "https://sarperstudios.com")
        assert canonical in sitemap and page.locator('link[rel="canonical"]').get_attribute("href") == canonical
        records = [json.loads(s) for s in page.locator('script[type="application/ld+json"]').all_text_contents()]
        assert any(r.get("@type") == "WebApplication" and r["citation"] for r in records)
        assert page.locator("h1").count() == 1
        page.evaluate("document.fonts.ready")
        paints += page.evaluate("performance.getEntriesByName('first-contentful-paint').map(p=>p.startTime)")
        for width in WIDTHS:
            page.set_viewport_size({"width": width, "height": 880})
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (slug, width)
        if axe and engine == "chromium":
            page.add_script_tag(path=str(axe))
            issues = page.evaluate("""async () => (await axe.run({runOnly:{type:'tag',
                values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations
                .map(v=>[v.id,v.nodes.map(n=>n.target)])""")
            if issues:
                errors.append((slug, issues))
        if engine == "chromium" and shots:
            page.set_viewport_size({"width": 1280, "height": 900})
            page.screenshot(path=shots / (slug+".png"), full_page=True)
        assert not context.cookies()
        assert page.evaluate("!localStorage.length && !sessionStorage.length")
    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(CATALOG + "kdv/")
    page.locator('[name="tutar"]').fill("1000")
    page.locator('[name="oran"]').select_option("20")
    page.locator("#vh-submit").click()
    expect(page.locator("#vh-total")).to_have_text("1.200,00 TL")
    with page.expect_download() as download:
        page.locator("[data-png]").click()
    assert download.value.path().read_bytes().startswith(b"\x89PNG")
    if shots and engine == "chromium":
        download.value.save_as(shots / "kdv-ozet.png")
        page.screenshot(path=shots / "kdv-mobil.png",full_page=True)
        # Capture at the browser API boundary without touching the system clipboard.
        page.evaluate("""() => {
          Object.defineProperty(navigator,'share',{value:undefined});
          Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>{window.copied=t}}});
        }""")
        page.locator("[data-share-summary]").click()
        text = page.evaluate("window.copied")
        assert "1.200,00 TL" in text and "1.000,00" not in text
        page.emulate_media(media="print")
        assert not page.locator(".vx-header").is_visible()
        page.pdf(path=shots / "kdv-yazdir.pdf",format="A4")
        page.emulate_media(media="screen")
    page.locator("[form=vh-form]").click()
    expect(page.locator('[name="tutar"]')).to_have_value("")
    page.route("**/rules_kdv_*.json",lambda route: route.abort())
    page.reload()
    expect(page.locator("#vh-loading button")).to_be_visible()
    assert page.locator("#vh-form").is_hidden()
    assert not errors, errors
    browser.close()
    print(engine,len(urls),"tools",len(WIDTHS),"widths, schema, sitemap, local requests, export, reset and load errors OK",
          "localhost FCP median ms "+str(round(sorted(paints)[len(paints)//2])) if paints else "",flush=True)


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--shots",type=Path)
    parser.add_argument("--axe",type=Path)
    args=parser.parse_args()
    if args.shots:
        args.shots.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as playwright:
        for kind in ("chromium","firefox","webkit"):
            run(playwright,kind,args.shots,args.axe)
