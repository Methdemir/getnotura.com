"""Browser release checks against the built Jutsu site (Python Playwright + Chrome)."""
import json
import sys
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

base = sys.argv[1].rstrip("/")
output = Path(sys.argv[2])
output.mkdir(parents=True, exist_ok=True)
root = Path(__file__).resolve().parents[2]
data = root / "src/content/jutsu-web2"
lab = json.loads((data / "lab.json").read_text(encoding="utf-8"))
locales = {code: "/jutsu/" + ({"en": "", "pt": "pt-br/"}.get(code, code + "/")) for code in lab["ui"]}
ids = [entry["id"] for entry in lab["jutsus"]]
widths = (320, 360, 390, 430, 600, 768, 900, 901, 1024, 1440, 1920)
ch = Path("C:/Program Files/Google/Chrome/Application/chrome.exe")
errors = []
overflows = []
missing = []
platform_fonts = {}

def load(page, path):
    response = page.goto(base + path, wait_until="load")
    assert (response and response.ok) or (response is None and "#" in path and page.url == base + path), (path, response)

def observe(page):
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda r: errors.append(f"{r.status} {r.url}") if r.status >= 400 and r.url.startswith(base) else None)
    return page

def active(page, tech):
    expect(page.locator(f'[data-card="{tech}"]')).to_be_visible(timeout=3500)
    expect(page.locator(f'.lab__item[data-id="{tech}"]')).to_have_attribute("aria-pressed", "true")
    expect(page.locator("[data-poster]")).to_have_attribute("src", f"/jutsu/w2/clip/{tech}.webp")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=str(ch) if ch.exists() else None)
    viewport = {"width": 390, "height": 844}
    for code, route in locales.items():
        for mobile in (False, True):
            page = observe(browser.new_page(viewport=viewport if mobile else {"width": 1440, "height": 900},
                        is_mobile=mobile, has_touch=mobile, reduced_motion="reduce", locale=code,
                        timezone_id="Europe/Istanbul"))
            load(page, route)
            assert page.locator("html").get_attribute("dir") == ("rtl" if code == "ar" else "ltr")
            page.evaluate("document.fonts.ready")
            assert page.locator("link[hreflang]").count() == 13
            assert page.locator("[data-card]").count() == len(ids)
            assert page.locator("[data-pill].pill--week").count() == 1
            copy = json.loads((data / f"{code}.json").read_text(encoding="utf-8"))
            expect(page.locator("#clip-title")).to_have_text(copy["clip"]["title"])
            if mobile:
                for tech in ids:
                    page.evaluate("(id) => { location.hash = 'jutsu-' + id; }", tech)
                    active(page, tech)
                page.locator("[data-all]").click()
                expect(page.locator("[data-all]")).to_have_attribute("aria-expanded", "true")
                expect(page.locator(".lab.is-grid .lab__item:visible")).to_have_count(len(ids))
                page.set_viewport_size({"width": 320, "height": 844})
                assert page.locator("[data-lab-list]").evaluate("""list =>
                    list.scrollWidth <= list.clientWidth && [...list.querySelectorAll('.lab__nm')]
                    .every(name => name.scrollWidth <= name.clientWidth + 1)"""), code
                page.set_viewport_size(viewport)
                page.locator(".lab__dock").screenshot(path=output / f"{code}-lab-selector.png", animations="disabled")
                page.locator('.lab__item[data-id="rasengan"]').click()
                expect(page.locator("#jn-rasengan")).to_be_focused()
                active(page, "rasengan")
                assert page.locator("[data-clip-toggle]").evaluate("(b) => b.closest('.clip__scene').querySelector('video').paused")
            else:
                for width in widths:
                    page.set_viewport_size({"width": width, "height": 900})
                    sizes = page.evaluate("""() => {
                      const width = innerWidth;
                      const selectors = '.nj-head, .hero__copy, .hero__copy h1, .lab__title, .lab__how,.clip__copy,.access,.trust,.nj-foot';
                      const runs = Array.from(document.querySelectorAll(selectors), e => {
                        if (!e.getClientRects().length) return null;
                        const box = e.getBoundingClientRect();
                        return e.scrollWidth > e.clientWidth + 3 || box.left < -3 || box.right > width + 3 ? e.className || e.tagName : null;
                      }).filter(Boolean);
                      return [document.documentElement.scrollWidth, innerWidth, runs];
                    }""")
                    if sizes[0] > sizes[1] or sizes[2]:
                        overflows.append((code, width, sizes))
                page.set_viewport_size({"width": 1440, "height": 900})
                if code in ("ja", "ko", "ar", "ru"):
                    cdp = page.context.new_cdp_session(page)
                    cdp.send("DOM.enable")
                    cdp.send("CSS.enable")
                    tree = cdp.send("DOM.getDocument")
                    node = cdp.send("DOM.querySelector", {"nodeId": tree["root"]["nodeId"], "selector": "#hero-title"})
                    platform_fonts[code] = cdp.send("CSS.getPlatformFontsForNode", node)["fonts"]
                    assert any(font["isCustomFont"] and font["glyphCount"] > 0 for font in platform_fonts[code]), platform_fonts
            page.evaluate("""async () => {
              history.replaceState(null, '', location.pathname);
              window.scrollTo({top: 0, behavior: 'instant'});
              await Promise.all(Array.from(document.images).filter(e => e.getClientRects().length).map(async e => {
                e.loading = 'eager';
                await e.decode().catch(() => {});
              }));
              await document.fonts.ready;
            }""")
            missing.extend(page.evaluate("Array.from(document.images).filter(e => e.getClientRects().length && !e.naturalWidth).map(e => e.currentSrc)"))
            page.screenshot(path=output / f"{code}-{'mobile' if mobile else 'desktop'}.png", full_page=True, animations="disabled")
            page.close()

    page = observe(browser.new_page(viewport=viewport, is_mobile=True, has_touch=True, locale="ar"))
    load(page, "/jutsu/")
    suggestion = page.locator("[data-suggestion-link]")
    expect(suggestion).to_be_visible()
    expect(suggestion).to_have_attribute("href", "/jutsu/ar/")
    assert page.url == base + "/jutsu/"
    with page.expect_navigation():
        suggestion.tap()
    load(page, "/jutsu/ar/#jutsu-rasengan")
    assert page.locator("[data-language-suggestion]").is_hidden()
    menu = page.locator("[data-languages] summary")
    menu.press("Enter")
    expect(page.locator("[data-lang-choice]:visible")).to_have_count(12)
    menu.press("Escape")
    expect(menu).to_be_focused()
    expect(page.locator("[data-lang-choice]:visible")).to_have_count(0)
    active(page, "rasengan")
    media = page.locator(".lab__media")
    prev, nxt = page.locator("[data-step='-1']"), page.locator("[data-step='1']")
    assert prev.bounding_box()["x"] > nxt.bounding_box()["x"]
    nxt.click()
    next_id = ids[ids.index("rasengan")+1]
    active(page, next_id)
    page.locator(f'.lab__item[data-id="{next_id}"]').press("ArrowRight")
    active(page, "rasengan")
    media.evaluate("""e => {
       const touch = (clientX, clientY) => new Touch({identifier: 0, target: e, clientX, clientY});
       e.dispatchEvent(new TouchEvent('touchstart', {touches: [touch(100, 120)]}));
       e.dispatchEvent(new TouchEvent('touchend', {changedTouches: [touch(180, 123)]}));
    }""")
    active(page, next_id)
    page.wait_for_timeout(750)
    assert page.locator("[data-lab-list]").evaluate("e => e.scrollLeft < 0")
    page.locator(".lab__media").scroll_into_view_if_needed()
    page.wait_for_function("!document.querySelector('[data-video]').paused")
    page.locator("[data-toggle]").click()
    page.wait_for_function("document.querySelector('[data-video]').paused")
    page.locator("[data-toggle]").click()
    page.wait_for_function("!document.querySelector('[data-video]').paused")
    page.locator("#clip").scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('[data-video]').paused && !document.querySelector('[data-autoplay]').paused")
    page.locator("[data-clip-toggle]").click()
    page.wait_for_function("document.querySelector('[data-autoplay]').paused")
    page.locator("[data-clip-toggle]").click()
    page.wait_for_function("!document.querySelector('[data-autoplay]').paused")
    page.locator("footer").scroll_into_view_if_needed()
    page.wait_for_function("document.querySelector('[data-autoplay]').paused")
    page.close()

    page = observe(browser.new_page(viewport=viewport, java_script_enabled=False))
    for path in ("/jutsu/ar/", "/jutsu/tr/", "/jutsu/"):
        load(page, path)
        expect(page.locator(".lab__card:visible")).to_have_count(len(ids))
        expect(page.locator(".nj-langs summary")).to_be_visible()
        assert page.locator(".clip noscript a").count() == 1
    page.close()
    browser.close()

report = {"responsive_combinations": len(locales) * len(widths), "deep_links": len(locales) * len(ids),
          "errors": errors, "layout_measurements": overflows, "missing_images": missing,
          "platform_fonts": platform_fonts}
(output / "browser-results.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
print(json.dumps(report, indent=2))
assert not errors and not missing and not overflows
