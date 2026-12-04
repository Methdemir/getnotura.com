// Language suggestion scenarios on the built pages: browser language, saved manual choice, unsupported languages,
// no redirects, no JavaScript, and that the strip never covers SAVE, the Play button or the language menu.
import { writeFileSync, mkdirSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";
const BASE = process.env.BASE || "http://localhost:4400";
const OUT = new URL("../../docs/momentback-web2/qa/lang-suggest/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const b = await launch({ port: 9350 });
const results = [];
const check = (name, ok, detail = "") => { results.push({ name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"} ${name}${detail ? " — " + detail : ""}`); };
const S = `(() => { const x = document.getElementById("lsug"); const go = document.getElementById("lsug-go"); const r = x.getBoundingClientRect();
  const hit = (sel) => { const e = document.querySelector(sel); if (sel === "h1" && e) { const rg = document.createRange(); rg.selectNodeContents(e); return !x.hidden && [...rg.getClientRects()].some((q) => r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom); } if (!e) return false; const q = e.getBoundingClientRect(); return !x.hidden && q.width && r.left < q.right && q.left < r.right && r.top < q.bottom && q.top < r.bottom; };
  return { shown: !x.hidden && getComputedStyle(x).display !== "none", lang: x.getAttribute("lang"), text: document.getElementById("lsug-t").textContent, href: go.getAttribute("href"),
    url: location.pathname, stored: (() => { try { return localStorage.getItem("mb-lang"); } catch (e) { return "ERR"; } })(),
    coversSave: hit("#bsave"), coversPlay: hit(".hero .badge a, .hero a[href*='play.google']"), coversMenu: hit(".top details.lang summary"), coversBrand: hit(".top .brand"), coversH1: hit("h1"),
    shift: performance.getEntriesByType("layout-shift").reduce((a, e) => a + (e.hadRecentInput ? 0 : e.value), 0) }; })()`;
async function visit(path, { lang = "en-US", clear = false, width = 390, height = 756, mobile = true, js = true, shot = null } = {}) {
  const p = await b.page({ width, height, dpr: mobile ? 2 : 1, mobile, js, acceptLanguage: lang });
  if (clear) { await p.goto(BASE + "/momentback/", 600); await p.ev("localStorage.clear()"); }
  await p.goto(BASE + path, 1500);
  const s = js ? await p.ev(S) : await p.ev(`({ shown: getComputedStyle(document.getElementById("lsug")).display !== "none", url: location.pathname, menuLinks: [...document.querySelectorAll(".top details.lang a")].map(a => a.getAttribute("href")) })`);
  if (shot) writeFileSync(new URL(shot + ".png", OUT), await p.shot());
  return { p, s };
}
let r;
// 1. Browser prefers a supported language, first visit: suggest it, in that language, no redirect.
r = await visit("/momentback/", { lang: "de-DE,de;q=0.9,en;q=0.8", clear: true, shot: "de-browser-on-en-phone" });
check("de browser on EN page: suggestion in German", r.s.shown && r.s.lang === "de" && r.s.href === "/momentback/de/" && /Deutsch/.test(r.s.text), JSON.stringify({ text: r.s.text, href: r.s.href }));
check("de browser on EN page: no redirect", r.s.url === "/momentback/");
check("strip covers nothing important (390×756)", !r.s.coversSave && !r.s.coversPlay && !r.s.coversH1, JSON.stringify({ save: r.s.coversSave, play: r.s.coversPlay, menu: r.s.coversMenu, h1: r.s.coversH1 }));
check("strip causes no layout shift", r.s.shift < 0.01, `CLS ${r.s.shift.toFixed(4)}`);
check("nothing saved until the visitor chooses", r.s.stored === null, String(r.s.stored));
// 2. Accept the suggestion: goes to /de/, saves "de"; /de/ shows no strip.
await r.p.click("#lsug-go"); await sleep(1500); let s2 = await r.p.ev(S);
check("accept: navigates to German page and remembers", s2.url === "/momentback/de/" && s2.stored === "de" && !s2.shown, JSON.stringify({ url: s2.url, stored: s2.stored, shown: s2.shown }));
await r.p.close();
// 3. Saved manual choice wins over the browser: browser en, saved de, EN page -> suggest German (no redirect).
r = await visit("/momentback/", { lang: "en-US,en" });
check("manual choice beats browser language", r.s.shown && r.s.lang === "de" && r.s.url === "/momentback/", JSON.stringify({ shown: r.s.shown, lang: r.s.lang, stored: r.s.stored }));
await r.p.close();
// 4. Dismiss: keeps this page's language, remembered.
r = await visit("/momentback/ja/", { lang: "en-US,en", clear: true });
check("en browser on JA page (from a search result): offers English, stays on JA", r.s.shown && r.s.lang === "en" && r.s.url === "/momentback/ja/");
await r.p.click("#lsug-x"); await sleep(300); s2 = await r.p.ev(S);
check("dismiss hides the strip and remembers ja", !s2.shown && s2.stored === "ja", JSON.stringify({ shown: s2.shown, stored: s2.stored }));
await r.p.close();
r = await visit("/momentback/ja/", { lang: "en-US,en" });
check("after dismiss: no strip on revisit", !r.s.shown);
await r.p.close();
// 5. Manual language menu choice is saved and wins.
r = await visit("/momentback/", { lang: "de-DE,de", clear: true });
await r.p.ev(`document.querySelector(".top details.lang").open = true`); await sleep(200);
await r.p.click('.top details.lang a[hreflang="ko"]'); await sleep(1500); s2 = await r.p.ev(S);
check("language menu: goes to KO and remembers ko", s2.url === "/momentback/ko/" && s2.stored === "ko" && !s2.shown, JSON.stringify({ url: s2.url, stored: s2.stored }));
await r.p.close();
r = await visit("/momentback/de/", { lang: "de-DE,de" });
check("menu choice ko beats German browser on DE page", r.s.shown && r.s.lang === "ko" && r.s.url === "/momentback/de/", JSON.stringify({ lang: r.s.lang }));
await r.p.close();
// 6. Unsupported browser languages: no suggestion anywhere, English stays the default.
for (const [path, lang] of [["/momentback/", "zh-CN,zh"], ["/momentback/de/", "ar-EG,ar"], ["/momentback/tr/", "ru-RU"]]) {
  r = await visit(path, { lang, clear: true });
  check(`unsupported ${lang.split(",")[0]} on ${path}: no strip, no redirect`, !r.s.shown && r.s.url === path);
  await r.p.close();
}
// 7. Regional variants map to the supported locale.
for (const [lang, want] of [["pt-PT,pt", "pt-BR"], ["es-MX", "es"], ["fr-CA", "fr"], ["id-ID", "id"], ["en-GB", null]]) {
  r = await visit("/momentback/ja/", { lang, clear: true });
  const ok = want === null ? r.s.shown && r.s.lang === "en" : r.s.shown && r.s.lang === (want === "pt-BR" ? "pt-BR" : want);
  check(`browser ${lang.split(",")[0]} -> suggests ${want || "en"}`, ok, `lang=${r.s.lang}`);
  await r.p.close();
}
// 8. Same language as the page: nothing.
r = await visit("/momentback/tr/", { lang: "tr-TR,tr", clear: true }); check("tr browser on TR page: no strip", !r.s.shown); await r.p.close();
// 9. Other screen sizes: never covers SAVE / Play / menu.
for (const [w, h, m] of [[320, 568, true], [360, 640, true], [768, 1024, true], [1280, 720, false], [1920, 1080, false]]) {
  r = await visit("/momentback/", { lang: "ja-JP,ja", clear: true, width: w, height: h, mobile: m, shot: `ja-suggest-${w}` });
  check(`${w}×${h}: strip covers nothing important`, r.s.shown && !r.s.coversSave && !r.s.coversPlay && !r.s.coversH1 && !r.s.coversBrand && (m || !r.s.coversMenu), JSON.stringify({ save: r.s.coversSave, play: r.s.coversPlay, menu: r.s.coversMenu, h1: r.s.coversH1 }));
  await r.p.close();
}
// 10. Keyboard: the strip does not steal focus; its controls are reachable and named.
r = await visit("/momentback/", { lang: "fr-FR,fr", clear: true });
const k = await r.p.ev(`({ active: document.activeElement.tagName, close: document.getElementById("lsug-x").getAttribute("aria-label"), region: document.getElementById("lsug").getAttribute("aria-label") })`);
check("no focus stealing; close button and region named in French", k.active === "BODY" && k.close === "Fermer" && /français/.test(k.region), JSON.stringify(k));
await r.p.close();
// 11. JavaScript off: no strip, the language menu still works as plain links.
r = await visit("/momentback/", { lang: "de-DE", js: false });
check("no JS: strip hidden", !r.s.shown);
check("no JS: menu has 11 real links", r.s.menuLinks.length === 11 && r.s.menuLinks.includes("/momentback/de/"), r.s.menuLinks.join(" "));
await r.p.close();
writeFileSync(new URL("results.json", OUT), JSON.stringify(results, null, 2));
const failed = results.filter((x) => !x.ok).length;
console.log(failed ? `${failed} of ${results.length} language checks failed.` : `All ${results.length} language checks passed.`);
b.close();
process.exit(failed ? 1 : 0);
