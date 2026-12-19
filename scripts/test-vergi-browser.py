"""Playwright smoke and visual evidence for the local Vergi Hesabım build."""
import os
import argparse
import re
from pathlib import Path

from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:4178"
HOME = f"{BASE}/vergi-hesabim/"
CATALOG = f"{HOME}hesaplayicilar/"
GMSI = f"{CATALOG}kira-gelir-vergisi/"
CHROME = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")


def next_step(page):
    page.locator("#gmsi-next").click()


def begin(page, kind="Konut", year="2026"):
    response = page.goto(GMSI, wait_until="networkidle")
    assert response.headers["x-robots-tag"].startswith("noindex")
    page.locator("#gmsi-interactive").wait_for()
    assert page.locator("#summary-tax").inner_text() == "—"
    page.locator('[data-field="yil"]').select_option(year)
    next_step(page)
    page.get_by_role("radio", name=kind, exact=False).check()
    next_step(page)


def property_input(page, amount, monthly="12", share=None, index=0):
    row = page.locator(".vx-property").nth(index)
    if monthly is None:
        row.locator('[data-property-field="period"]').select_option("annual")
    else:
        row.locator('[data-property-field="kira_ayi_sayisi"]').select_option(monthly)
    row.locator('[data-property-field="amount"]').fill(amount)
    if share:
        row.locator('[data-property-field="gelir_kapsami"]').select_option("tasinmazin_tamami")
        row.locator('[data-property-field="hisse_orani"]').fill(share)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--shots", type=Path, required=True)
    parser.add_argument("--axe", type=Path)
    parser.add_argument("--cdp")
    args = parser.parse_args()
    args.shots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as playwright:
        if args.cdp:
            browser = playwright.chromium.connect_over_cdp(args.cdp)
            page = browser.contexts[0].new_page()
            begin(page)
            property_input(page,"20.000")
            next_step(page)
            page.get_by_role("radio",name="Bu kapsam bana uyuyor").check()
            next_step(page)
            page.get_by_role("radio",name="İstisna koşullarını sağlıyorum").check()
            next_step(page)
            page.get_by_role("radio",name=re.compile("^Götürü gider")).check()
            next_step(page)
            next_step(page)
            assert page.locator("#summary-tax").inner_text() == "23.205,00 TL"
            page.evaluate("window.scrollTo(0,0)")
            page.screenshot(path=args.shots / "m21-gmsi.png")
            print("M21 / Chrome: 23.205,00 TL, cihaz ekran görüntüsü alındı.")
            page.close()
            return

        kwargs = {"executable_path":str(CHROME)} if CHROME.exists() else {}
        kind=os.environ.get("VH_BROWSER","chromium")
        browser = getattr(playwright,kind).launch(**(kwargs if kind=="chromium" else {}))
        context = browser.new_context(viewport={"width":1440,"height":1024},locale="tr-TR")
        page = context.new_page()
        requests, errors = [], []
        context.on("request", lambda r: requests.append((r.method,r.url,r.post_data)))
        page.on("pageerror", lambda error: errors.append(str(error)))
        violations = []

        def scan(label):
            if args.axe:
                page.add_script_tag(path=str(args.axe))
                found = page.evaluate("async () => (await axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])")
                violations.extend((label,issue) for issue in found)

        def shot(filename):
            page.evaluate("document.fonts.ready")
            page.screenshot(path=args.shots / filename,full_page=True,animations="disabled")

        page.goto(HOME,wait_until="networkidle")
        shot("01-ana-sayfa.png")
        scan("Ana sayfa")
        assert not any("tax-engine.js" in req[1] for req in requests)
        page.get_by_role("button",name="Araç ara").focus()
        page.keyboard.press("Enter")
        assert page.get_by_role("dialog").is_visible()
        page.locator("#vx-query").fill("GMSI")
        assert page.locator("#vx-search-results a:visible").is_visible()
        page.keyboard.press("Escape")
        page.get_by_role("dialog").wait_for(state="hidden")
        page.wait_for_function("document.activeElement.id === 'vx-search-open'")

        page.goto(CATALOG)
        page.locator("#catalog-query").fill("isyeri")
        assert set(page.locator("[data-tool]:visible").evaluate_all("els=>els.map(e=>e.dataset.id)")) == {"gmsi","withholding","rent-rise"}
        page.locator("#catalog-category").select_option("Faiz ve süre")
        assert page.locator("[data-tool]:visible").count() == 0
        assert "bulunamadı" in page.locator("#catalog-status").inner_text()
        assert page.request.get(CATALOG+"kdv/").status == 200

        page.goto(GMSI)
        next_step(page)
        assert page.locator('[data-field="yil"]').get_attribute('aria-invalid') == 'true'
        begin(page)
        next_step(page)
        assert page.locator("#gmsi-error").is_visible()
        property_input(page,"20.000","12")
        assert page.locator("#summary-annual").inner_text() == "240.000,00 TL"
        assert page.locator("#summary-tax").inner_text() == "—"
        shot("02-gmsi-tasinmazlar.png")
        scan("GMSİ taşınmaz girişi")
        next_step(page)
        page.get_by_role("radio",name=re.compile("Kapsam dışında")).check()
        next_step(page)
        assert page.locator("#gmsi-error").is_visible()
        page.get_by_role("radio",name="Bu kapsam bana uyuyor").check()
        next_step(page)
        page.get_by_role("radio",name="İstisna koşullarını sağlıyorum").check()
        next_step(page)
        page.get_by_role("radio",name=re.compile("^Gerçek gider")).check()
        page.locator('[data-field="goturu_baslangic_yili"]').select_option("2025")
        next_step(page)
        assert "gelir yılı dolmadan" in page.locator("#gmsi-error").inner_text()
        page.locator('[data-field="goturu_baslangic_yili"]').select_option("0")
        page.locator('[data-field="expense_mode"]').select_option("itemized")
        page.locator('[data-field="expense_sigorta"]').fill("60.000")
        next_step(page)
        next_step(page)
        assert page.locator("#summary-tax").inner_text() == "20.475,00 TL"
        assert "2.730,00 TL" in page.locator("#gmsi-receipt").inner_text()
        assert "Temmuz 2027" in page.locator("#gmsi-receipt").inner_text()
        assert "doğrulanmış tutar" in page.locator("#gmsi-receipt").inner_text()
        assert "60.000,00 TL" in page.locator("#gmsi-receipt").text_content()
        shot("03-gmsi-sonuc.png")
        scan("GMSİ sonuç")
        page.locator("#gmsi-edit").click()
        assert page.locator("#summary-tax").inner_text() == "—"

        begin(page,"İş yeri","2025")
        property_input(page,"900.000",None,"50")
        next_step(page)
        page.get_by_role("radio",name="Bu kapsam bana uyuyor").check()
        next_step(page)
        page.get_by_role("radio",name="Evet, stopaj kesildi").check()
        page.locator('[data-field="kesilen_tevkifat"]').fill("90.002")
        next_step(page)
        page.get_by_role("radio",name=re.compile("^Götürü gider")).check()
        next_step(page)
        next_step(page)
        assert "%20" in page.locator("#gmsi-error").inner_text()
        page.locator('[data-field="kesilen_tevkifat"]').fill("90.000")
        next_step(page)
        next_step(page)
        next_step(page)
        assert "1.189,50 TL" in page.locator("#gmsi-receipt").inner_text()
        assert "İade Talep Edilebilecek Stopaj" in page.locator("#gmsi-receipt").inner_text()
        assert page.locator("#summary-tax").inner_text() == "0,00 TL"
        page.locator("#gmsi-reset").click()
        assert page.locator("#summary-annual").inner_text() == "—"

        begin(page)
        property_input(page,"20000.12",None,index=0)
        for _ in range(19):
            page.locator("#gmsi-add").click()
        assert page.locator("#gmsi-add").is_disabled()
        property_input(page,"10.000",None,index=19)
        assert page.locator("#summary-annual").inner_text() == "—"
        page.get_by_role("button",name="20. taşınmazı sil").click()
        assert page.locator("#gmsi-add").is_enabled()

        page.set_viewport_size({"width":390,"height":844})
        page.goto(HOME,wait_until="networkidle")
        assert page.get_by_label("Menü",exact=True).is_visible()
        page.get_by_label("Menü",exact=True).click()
        assert page.get_by_role("navigation",name="Mobil menü").is_visible()
        page.get_by_label("Menü",exact=True).click()
        shot("04-mobil-ana-sayfa.png")

        begin(page)
        property_input(page,"32.000,50","10","50")
        assert page.locator("#summary-annual").inner_text() == "160.002,50 TL"
        shot("05-mobil-gmsi.png")
        page.locator("#vx-theme").click()
        assert page.locator("html").get_attribute("data-theme") == "dark"
        shot("06-mobil-gmsi-koyu.png")
        scan("Koyu tema GMSİ")

        for width in (320,360,390,768,1440,1920):
            page.set_viewport_size({"width":width,"height":850})
            for url in (HOME,GMSI,CATALOG):
                page.goto(url,wait_until="networkidle")
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width,url)
        assert not errors, errors
        assert all(method == "GET" and url.startswith(BASE + "/") and data is None for method,url,data in requests), requests
        assert not [url for _,url,_ in requests if "?" in url]
        assert page.evaluate("localStorage.length === 0 && sessionStorage.length === 0 && document.cookie === ''")
        assert context.cookies() == []
        assert not violations, violations
        print(f"Tarayıcı akışları, 6 ekran genişliği, ağ/gizlilik ({len(requests)} yerel GET) ve klavye odakları geçti.")
        if args.axe:
            print("axe WCAG A/AA: 4 görünümde ihlal bulunmadı.")
        browser.close()


if __name__ == "__main__":
    main()
