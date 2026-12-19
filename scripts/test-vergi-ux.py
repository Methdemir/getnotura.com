"""Catalog scaling, GMSI receipt and form-context checks on a local preview."""
import os
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright, expect

BASE = os.environ.get("VH_BASE", "http://127.0.0.1:4178").rstrip("/")
assert urlsplit(BASE).hostname in ("localhost", "127.0.0.1")
HOME = BASE + "/vergi-hesabim/"
CAT = HOME + "hesaplayicilar/"


def verify(page):
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto(HOME)
    page.locator('[data-category="Faiz ve süre"]').click()
    tiles = page.locator("[data-tool]:visible")
    expect(tiles).to_have_count(3)
    page.locator("#catalog-clear").click()
    expect(tiles).to_have_count(12)
    query = page.locator("#catalog-query")
    for text, first in [("g.m.s.i.", "gmsi"), ("is yeri stopaj", "withholding"),
                        ("kdv hesaplama", "kdv"), ("2026 KDV","kdv"),("2025 GMSİ","gmsi"), ("BRÜTTEN NETE", "salary"),
                        ("arac vergisi", "mtv"), ("tapu masrafı", "deed"),
                        ("gecikme zammi", "delay-fee"), ("gelir vergisi tarifesi", "brackets"),
                        ("damga", "stamp"), ("e-smm", "smm"), ("gecikme faizi", "delay-interest"),
                        ("2026 kira zammi","rent-rise"), ("2025 ev satisi","gains"), ("kira artisi", "rent-rise"), ("deger artis kazanci", "gains"), ("tecil", "deferment"), ("vuk ceza", "vuk")]:
        query.fill(text)
        expect(tiles.first, text).to_have_attribute("data-id", first)
    query.press("ArrowDown")
    expect(tiles.first.locator("a")).to_be_focused()
    query.fill("zzzzzz")
    expect(tiles).to_have_count(0)
    expect(page.locator("#catalog-status")).to_contain_text("bulunamadı")
    page.locator("#catalog-clear").click()
    query.fill("e-smm")
    query.press("Enter")
    page.wait_for_url(CAT+"serbest-meslek-makbuzu/")
    # Inject synthetic server-rendered entries before the catalog module indexes them.
    def grow(route):
        res = route.fetch()
        source = res.text()
        before, after = source.split('id="catalog-tools"', 1)
        extras = "".join(f'<li data-tool="Gelir ve kira" data-id="ux{i}" data-keywords="örnek {i}"><a href="#ux{i}">Örnek {i}</a></li>'
                         for i in range(16, 101))
        route.fulfill(response=res,body=before+'id="catalog-tools"'+after.replace('</ul>', extras+'</ul>', 1))
    page.route(CAT, grow)
    page.goto(CAT)
    expect(tiles).to_have_count(24)
    expect(page.locator("#catalog-status")).to_contain_text("100")
    for n in (48,72,96,100):
        page.locator("#catalog-more").click()
        expect(tiles).to_have_count(n)
    query.fill("ornek 100")
    expect(tiles).to_have_count(1)
    expect(tiles.first).to_have_attribute("data-id","ux100")
    assert "ornek" not in page.url
    page.goto(CAT+"kira-gelir-vergisi/")
    field = lambda key:page.locator('[data-field="'+key+'"]')
    prop = lambda key:page.locator('[data-property-field="'+key+'"]')
    advance = lambda:page.locator("#gmsi-next").click()
    field("yil").select_option("2025")
    advance()
    field("tur").filter(visible=True).last.check()
    advance()
    expect(page.locator("[data-rent-label]")).to_contain_text("Aylık brüt")
    prop("period").select_option("annual")
    expect(page.locator("[data-rent-label]")).to_contain_text("Yıllık toplam brüt")
    prop("amount").fill("480000")
    expect(page.locator("#rent-subtotal")).to_contain_text("480.000,00")
    advance()
    field("scope").first.check()
    advance()
    field("stopaj").first.check()
    field("kesilen_tevkifat").fill("96000")
    advance()
    field("method").first.check()
    advance()
    advance()
    expect(page.locator(".vx-refund")).to_contain_text("16.840,00")
    page.evaluate("""() => Object.defineProperty(navigator,"share",{value:async data=>{window.summary=data.text}})""")
    page.locator("[data-share-summary]").click()
    assert "16.840,00" in page.evaluate("window.summary")
    page.locator("#gmsi-edit").click()
    page.locator("#gmsi-check-inputs").click()
    expect(prop("amount")).to_have_value("480000")
    page.locator('[data-go="1"]').click()
    field("tur").first.check()
    expect(page.locator('[data-go="6"]')).to_be_disabled()
    expect(field("scope").first).not_to_be_checked()
    assert not errors,errors
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")


if __name__ == "__main__":
    with sync_playwright() as pw:
        kind=os.getenv("VH_BROWSER","chromium")
        browser=getattr(pw,kind).launch()
        page=browser.new_page(viewport={"width":360,"height":800},locale="tr-TR")
        page.set_default_timeout(12000)
        verify(page)
        browser.close()
        print(kind,"19 search intents, 100 tools, GMSI refund, summary and edit checks passed.")
