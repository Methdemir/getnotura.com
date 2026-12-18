"""Run against a connected local Android Chrome on a separate synthetic tab."""
import argparse
from pathlib import Path
from runpy import run_path
from playwright.sync_api import sync_playwright, expect

parser = argparse.ArgumentParser()
parser.add_argument("--port",default=9428,type=int)
parser.add_argument("--shots",type=Path,required=True)
args=parser.parse_args()
args.shots.mkdir(exist_ok=True,parents=True)
source=Path(__file__).parent
cases=run_path(str(source/"test-vergi-standard.py"))["CASES"]
cases += [
 ("maas",dict(ay="1",brut="60000"),"47.356,63"),
 ("mtv",dict(model_yili="2026",motor_hacmi="1300",ilk_tescil_yili="2026",tasit_degeri="309100"),"5.750,00"),
 ("tapu-harci",dict(satis_bedeli="1000000",emlak_vergi_degeri="1500000"),"60.000,00"),
 ("vuk-ceza-ve-hadleri",dict(yil="2024",date="2024-08-02",compare="2025",search="fatura"),"8"),
]
seen=set()
with sync_playwright() as pw:
    browser=pw.chromium.connect_over_cdp(f"http://127.0.0.1:{args.port}")
    page=browser.contexts[0].new_page()
    page.set_default_timeout(18000)
    try:
        for slug,inputs,amount in cases:
            if slug in seen: continue
            page.goto("http://127.0.0.1:4178/vergi-hesabim/hesaplayicilar/"+slug+"/")
            for name,value in inputs.items():
                field=page.locator(f'[name="{name}"]')
                if field.evaluate("el=>el.tagName")=="SELECT": field.select_option(value)
                else: field.fill(value)
            page.locator("#vh-submit").click()
            expect(page.locator("#vh-total")).to_have_text(amount+("" if slug.startswith("vuk") else " TL"))
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"),slug
            if slug=="kdv":
                page.evaluate("""() => {Object.defineProperty(navigator,'share',{value:async o=>{window.shared=o.text}})}""")
                page.locator("[data-share-summary]").click()
                assert amount in page.evaluate("window.shared")
            if slug in ("kdv","mtv","maas","tapu-harci"):
                page.locator("#vh-title").evaluate("e=>e.scrollIntoView()")
                page.screenshot(path=args.shots/("m21-"+slug+".png"))
            print(slug,"OK",flush=True)
            seen.add(slug)
        assert len(seen)==12
        gmsi=run_path(str(source/"test-vergi-browser.py"))
        gmsi["begin"](page)
        gmsi["property_input"](page,"20000")
        advance=gmsi["next_step"]
        advance(page)
        for label in ["Bu kapsam bana uyuyor","İstisna koşullarını sağlıyorum","Gerçek gider"]:
            page.get_by_role("radio",name=label,exact=False).check()
            if label!="Gerçek gider": advance(page)
        page.locator('[data-field="goturu_baslangic_yili"]').select_option("0")
        page.locator('[data-field="expense_mode"]').select_option("itemized")
        page.locator('[data-field="expense_sigorta"]').fill("60000")
        advance(page)
        advance(page)
        expect(page.locator(".vx-comparison")).to_contain_text("2.730,00 TL")
        expect(page.locator("#summary-tax")).to_have_text("20.475,00 TL")
        assert page.evaluate("document.documentElement.scrollWidth<=innerWidth")
        page.locator("#gmsi-result-title").evaluate("e=>e.scrollIntoView()")
        page.screenshot(path=args.shots/"m21-karsilastirma.png")
        print("GMSI comparison OK",flush=True)
    finally:
        page.close()
