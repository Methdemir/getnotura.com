"""Run with a built preview, e.g. python scripts/vergi-preview.py in another terminal."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = os.getenv("VH_BASE", "http://127.0.0.1:4178").rstrip("/")
CHROME = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")


def verify(page):
    errors = []
    page.on("pageerror", lambda exc: errors.append(exc.stack))

    def start(slug):
        response = page.goto(f"{BASE}/vergi-hesabim/hesaplayicilar/{slug}/")
        assert response.ok
        expect(page.locator("#vh-form")).to_be_visible()

    def pick(name, value):
        page.locator(f"#vh-form [name='{name}']").select_option(str(value))

    def fill(name, value):
        page.locator(f"#vh-form [name='{name}']").fill(str(value))

    def submit(amount=None, *checks):
        page.locator("#vh-submit").click()
        expect(page.locator("#vh-result")).to_be_visible()
        if amount is not None:
            expect(page.locator("#vh-total")).to_have_text(amount)
        for text in checks:
            expect(page.locator("#vh-result")).to_contain_text(text)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        page.locator("#vh-edit").click()

    start("maas")
    pick("ay", 1)
    fill("brut", "60.000,00")
    pick("isveren_maliyeti", 1)
    submit("47.356,63 TL", "73.050,00 TL")
    pick("ay", 5)
    pick("yon", "netten_brute")
    pick("birikim", "same")
    fill("net", 40000)
    submit("51.826,13 TL", "Ocaktan beri")
    pick("yil", 2025)
    pick("birikim", "known")
    fill("onceki_kumulatif_matrah", 130000)
    pick("isveren_sirasi", 2)
    pick("engellilik_derecesi", 2)
    pick("isveren_indirim_puani", 0)
    submit(None, "2025", "0 puan indirim")

    start("tapu-harci")
    fill("satis_bedeli", "1.000.000")
    fill("emlak_vergi_degeri", "1.500.000")
    submit("60.000,00 TL", "1.500.000,00 TL")
    fill("emlak_vergi_degeri", "")
    pick("rol", "alici")
    pick("doner_ekle", 1)
    pick("il", "ANKARA")
    pick("doner_tapu_ilce_id", 1)
    pick("doner_standart_onay", 0)
    page.locator("#vh-submit").click()
    expect(page.locator("#vh-error")).to_contain_text("tahminini kapatın")
    pick("doner_standart_onay", 1)
    submit("20.000,00 TL", "25.568,00 TL", "45.568,00 TL")
    pick("il", "ADANA")
    expect(page.locator("[name=doner_tapu_ilce_id]")).to_have_value("")

    start("mtv")
    pick("model_yili", 2026)
    pick("motor_hacmi", 1300)
    pick("ilk_tescil_yili", 2026)
    pick("tasit_degeri", 309100)
    submit("5.750,00 TL", "2.875,00 TL")
    pick("model_yili", 2018)
    pick("ilk_tescil_yili", 2018)
    expect(page.locator("[name=tasit_degeri]")).to_have_value("")
    pick("tasit_degeri", 40000)
    submit("2.238,00 TL", "40.000 TL ve altı")
    pick("model_yili", 2016)
    pick("ilk_tescil_yili", 2017)
    pick("motor_hacmi", 1600)
    fill("kasko_degeri", "20.000")
    submit(None, "I/A", "Vergi dairesine başvuru gerekir.")
    pick("arac_tipi", "elektrikli_otomobil")
    pick("motor_hacmi", 70)
    submit(None, "I/A")
    pick("arac_tipi", "motosiklet")
    pick("motor_hacmi", 250)
    submit("589,00 TL")
    pick("arac_tipi", "minibus")
    submit("4.540,00 TL")
    pick("arac_tipi", "panelvan_karavan")
    pick("sadece_elektrikli", 1)
    pick("motor_gucu_kw", 116)
    submit(None, "115 kW üzeri")
    pick("arac_tipi", "otobus")
    pick("sadece_elektrikli", 0)
    pick("oturma_yeri", 25)
    submit("10.372,00 TL")
    pick("arac_tipi", "yuk_tasiti")
    pick("azami_toplam_agirlik", 1500)
    submit("4.094,00 TL")
    pick("arac_tipi", "hava_tasiti")
    pick("zirai_ilaclama", 1)
    pick("azami_kalkis_agirligi", 1150)
    submit(None, "Zirai ilaçlama")
    pick("thk_istisna", 1)
    submit("0,00 TL", "Türkkuşu")

    start("vuk-ceza-ve-hadleri")
    pick("yil", 2024)
    pick("date", "2024-08-02")
    pick("compare", 2025)
    fill("search", "fatura")
    submit("8", "50.000,00 TL", "70.000,00 TL")
    pick("date", "2024-01-01")
    pick("article", "353")
    submit(None, "Md. 353/1")
    fill("search", "xyz123")
    submit("0", "Kayıt bulunamadı")
    pick("yil", 2026)
    pick("compare", 2024)
    pick("compareDate", "2024-08-02")
    fill("search", "")
    pick("article", "all")
    for year in (2020, 2021, 2022, 2023, 2025, 2026):
        pick("yil", year)
        submit(None, str(year), "2024")
    assert not errors, errors


if __name__ == "__main__":
    with sync_playwright() as pw:
        kind = os.getenv("VH_BROWSER", "chromium")
        kwargs = {"executable_path": str(CHROME)} if kind == "chromium" and CHROME.exists() else {}
        browser = getattr(pw, kind).launch(**kwargs)
        verify(browser.new_page(viewport={"width": 360, "height": 800}, locale="tr-TR"))
        browser.close()
        print(f"{kind}: salary, deed, all 8 vehicle classes and VUK comparisons passed.")
