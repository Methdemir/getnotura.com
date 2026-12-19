"""Salary scope smoke tests for local preview."""
import sys
from playwright.sync_api import sync_playwright, expect

BASE = "http://127.0.0.1:4178/vergi-hesabim/"

def check(page, name):
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(BASE+"hesaplayicilar/maas/")
    form = page.locator("#vh-form")
    field = lambda key: form.locator(f"[name='{key}']")
    submit = page.locator("#vh-submit")
    for kind in ("sgdp", "kismi", "diger"):
        field("calisma_durumu").select_option(kind)
        expect(submit).to_be_disabled()
        expect(field("brut")).to_have_count(0)
        expect(form).to_contain_text("kapsam dışında")
    field("calisma_durumu").select_option("standart")
    expect(submit).to_be_enabled()
    field("ay").select_option("1")
    field("brut").fill("33.029,99")
    submit.click()
    expect(page.locator("#vh-error")).to_contain_text("33.030")
    field("brut").fill("33030")
    submit.click()
    expect(page.locator("#vh-total")).to_have_text("28.075,50 TL")
    page.locator("#vh-edit").click()
    field("yon").select_option("netten_brute")
    field("net").fill("28.075,49")
    submit.click()
    expect(page.locator("#vh-error")).to_contain_text("28.075")
    field("net").fill("28.075,50")
    submit.click()
    expect(page.locator("#vh-total")).to_have_text("33.030,00 TL")
    for slug in ("", "hesaplama-yontemi/", "mevzuat-guncellemeleri/"):
        assert page.goto(BASE+slug).ok
        expect(page.locator("h1")).to_have_count(1)
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
    assert not errors, errors
    print(name, "OK")

with sync_playwright() as pw:
    for name in sys.argv[1:] or ["chromium", "firefox", "webkit"]:
        browser = getattr(pw, name).launch()
        check(browser.new_page(viewport={"width":320, "height":740}, locale="tr-TR"), name)
        browser.close()
