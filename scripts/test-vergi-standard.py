"""Local, synthetic Phase 2 form and receipt checks. Set VH_BASE and VH_BROWSER if needed."""
import os
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("VH_BASE", "http://127.0.0.1:4178").rstrip("/")
BROWSER = os.environ.get("VH_BROWSER", "chromium")
assert urlsplit(BASE).hostname in ("127.0.0.1", "localhost", "::1")

# Expected totals are literals. This checks UI binding, direction, rule selection
# and the receipt as well as the Dart calculation.
CASES = [
    ("kira-stopaji", dict(odeme_tarihi="2021-09-30", islem="net", tutar="9000"), "1.000,00"),
    ("kira-stopaji", dict(odeme_tarihi="2021-10-01", islem="brut", tutar="10000"), "2.000,00"),
    ("kira-stopaji", dict(odeme_tarihi="2026-12-31", islem="stopaj", tutar="2000"), "2.000,00"),
    ("gelir-vergisi-tarifesi", dict(yil="2025", gelir_turu="ucret_disi", matrah="408000"), "79.160,00"),
    ("gelir-vergisi-tarifesi", dict(yil="2026", gelir_turu="ucret", matrah="190000"), "28.500,00"),
    ("kdv", dict(yon="haricten_dahile", tutar="1.000,00", oran="20"), "1.200,00"),
    ("kdv", dict(yon="dahilden_harice", tutar="1100", oran="10"), "1.000,00"),
    ("kdv", dict(yon="kdvden_matraha", tutar="75", oran="ozel", ozel_oran="7,5"), "1.000,00"),
    ("gecikme-zammi", dict(anapara="10000", vade_tarihi="2026-01-10", odeme_tarihi="2026-02-10"), "10.370,00"),
    ("gecikme-zammi", dict(anapara="1", vade_tarihi="2026-01-10", odeme_tarihi="2026-01-11"), "2,00"),
    ("gecikme-faizi", dict(anapara="10000", vade_tarihi="2026-11-26", bitis_tarihi="2027-01-26"), "10.690,00"),
    ("gecikme-faizi", dict(anapara="10000", vade_tarihi="2026-01-10", bitis_tarihi="2026-02-09"), "10.000,00"),
    ("gecikme-faizi", dict(anapara="10000", vade_tarihi="2026-01-10", bitis_tarihi="2026-02-11"), "10.370,00"),
    ("tecil-faizi", dict(tecil_turu="genel", vade_tarihi="2026-11-20", basvuru_tarihi="2026-11-25",
                         taksit_tutari="36000", odeme_tarihi="2026-11-28"), "36.136,00"),
    ("tecil-faizi", dict(tecil_turu="b21_gecis", vade_tarihi="2026-11-20", basvuru_tarihi="2026-12-01",
                         taksit_tutari="36000", odeme_tarihi="2026-12-04"), "36.094,00"),
    ("tecil-faizi", {
        "tecil_turu": "b21_yeni", "vade_tarihi": "2026-11-30", "basvuru_tarihi": "2026-12-10",
        "taksit_sayisi": "2", "taksitler.0.taksit_tutari": "36000", "taksitler.0.odeme_tarihi": "2027-02-28",
        "taksitler.1.taksit_tutari": "36000", "taksitler.1.odeme_tarihi": "2027-03-31",
    }, "75.474,00"),
    ("damga-vergisi", dict(kagit_turu="kira", aylik_kira="10000", sure_ay="12", istisna="yok"), "226,80"),
    ("damga-vergisi", dict(kagit_turu="kira", aylik_kira="10000", sure_ay="12", istisna="konut_gercek_kisi"), "0,00"),
    ("damga-vergisi", dict(kagit_turu="beyanname:kdv", sure_ici_duzeltme="evet"), "0,00"),
    ("damga-vergisi", dict(kagit_turu="beyanname:yillik_gelir", sure_ici_duzeltme="hayir"), "1.189,50"),
    ("damga-vergisi", dict(kagit_turu="mukavelename", tutar="5000000000", istisna="yok"), "29.115.961,10"),
    ("serbest-meslek-makbuzu", dict(islem="brut", tutar="10000", stopaj_orani="20", kdv_orani="20",
                                   kdv_tevkifat_payi="5"), "9.000,00"),
    ("serbest-meslek-makbuzu", dict(islem="net_ucret", tutar="8300", stopaj_orani="17", kdv_orani="0"), "8.300,00"),
    ("serbest-meslek-makbuzu", dict(islem="tahsilat", tutar="10000", stopaj_orani="20", kdv_orani="20",
                                   kdv_tevkifat_payi="0"), "10.000,00"),
]


INVALID = [
    ("kira-stopaji", dict(odeme_tarihi="2027-01-01", islem="net", tutar="9000"), "odeme_tarihi"),
    ("damga-vergisi", dict(kagit_turu="kira", aylik_kira="10000", sure_ay="12"), "istisna"),
    ("kdv", dict(yon="kdvden_matraha", tutar="1000", oran="ozel", ozel_oran="0"), "ozel_oran"),
    ("gecikme-zammi", dict(anapara="10000", vade_tarihi="2026-12-31", odeme_tarihi="2027-01-01"), "odeme_tarihi"),
    ("gecikme-faizi", dict(anapara="10000", vade_tarihi="2026-02-09", bitis_tarihi="2026-01-10"), "bitis_tarihi"),
    ("tecil-faizi", {
        "tecil_turu": "genel", "vade_tarihi": "2026-11-20", "basvuru_tarihi": "2026-11-25",
        "taksit_sayisi": "2", "taksitler.0.taksit_tutari": "36000", "taksitler.0.odeme_tarihi": "2026-11-28",
        "taksitler.1.taksit_tutari": "36000", "taksitler.1.odeme_tarihi": "2026-11-24",
    }, "taksitler.1.odeme_tarihi"),
]


def run():
    with sync_playwright() as p:
        browser = getattr(p, BROWSER).launch()
        context = browser.new_context(viewport={"width": 320, "height": 740}, locale="tr-TR")
        problems = []

        def local_only(route):
            request = route.request
            if request.method == "GET" and request.url.startswith(BASE + "/") and "?" not in request.url:
                route.continue_()
            else:
                problems.append("Unexpected network request")
                route.abort()

        context.route("**/*", local_only)
        page = context.new_page()
        page.set_default_timeout(8000)
        page.on("pageerror", lambda e: problems.append(str(e)))
        for slug, values, expected in CASES + INVALID:
            response = page.goto(f"{BASE}/vergi-hesabim/hesaplayicilar/{slug}/")
            assert response and response.status == 200, slug
            for key, value in values.items():
                control = page.locator(f'#vh-form [name="{key}"]')
                if control.evaluate("el => el.tagName") == "SELECT":
                    control.select_option(value)
                else:
                    control.fill(value)
                    control.blur()
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), slug
            page.locator("#vh-submit").click()
            if (slug, values, expected) in INVALID:
                expect(page.locator("#vh-error"), slug).to_be_visible()
                expect(page.locator(f'#vh-form [name="{expected}"]')).to_have_attribute("aria-invalid", "true")
                expect(page.locator("#vh-result")).to_be_hidden()
            else:
                expect(page.locator("#vh-result"), slug).to_be_visible()
                expect(page.locator("#vh-total"), slug).to_have_text(expected + " TL")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), slug
            assert not problems, problems
            assert page.evaluate("!localStorage.length && !sessionStorage.length")
        page.goto(f"{BASE}/vergi-hesabim/hesaplayicilar/tecil-faizi/")
        plan = page.locator('[name="taksit_sayisi"]')
        first = page.locator('[name="taksit_tutari"]')
        first.fill("36000")
        plan.select_option("72")
        expect(page.locator('[name="taksitler.0.taksit_tutari"]')).to_have_value("36000")
        expect(page.locator('[name="taksitler.71.odeme_tarihi"]')).to_be_visible()
        plan.select_option("1")
        expect(first).to_have_value("36000")
        assert not context.cookies() and not problems
        browser.close()
        print(f"{BROWSER}: {len(CASES)} receipts + {len(INVALID)} invalid scenarios across 8 tools passed.")


if __name__ == "__main__":
    run()
