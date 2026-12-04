// Responsive / overflow / fonts / language switcher / links check on the built MomentBack pages, all 11 locales.
// Usage: node scripts/qa/locales.mjs  (needs the dist served at BASE, default http://localhost:4400)
import { mkdirSync, writeFileSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";
const BASE = process.env.BASE || "http://localhost:4400";
const OUT = new URL("../../docs/momentback-web2/qa/locales/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const locales = { en: "", es: "es/", fr: "fr/", "pt-BR": "pt-br/", id: "id/", de: "de/", ja: "ja/", tr: "tr/", ko: "ko/", it: "it/", pl: "pl/" };
const only = process.env.LOCALES ? process.env.LOCALES.split(",") : Object.keys(locales);
const sizes = [
  { name: "320", width: 320, height: 568, dpr: 2, mobile: true },
  { name: "360", width: 360, height: 640, dpr: 2, mobile: true },
  { name: "390", width: 390, height: 844, dpr: 2, mobile: true },
  { name: "768", width: 768, height: 1024, dpr: 1, mobile: true },
  { name: "1280", width: 1280, height: 720, dpr: 1, mobile: false },
  { name: "1920", width: 1920, height: 1080, dpr: 1, mobile: false },
];
const fullFor = new Set((process.env.FULL || "390,1440").split(","));
const PROBE = `(() => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const out = { pageOverflow: document.documentElement.scrollWidth - vw, offscreen: [], clipped: [] };
  const clippedBy = (el) => { for (let p = el.parentElement; p; p = p.parentElement) { const cs = getComputedStyle(p); if (/(hidden|clip|auto|scroll)/.test(cs.overflowX)) return p; } return null; };
  const textSel = "h1,h2,h3,p,a,button,summary,li,dt,dd,figcaption,span,b,small,label";
  for (const el of document.querySelectorAll(textSel)) {
    if (!el.offsetParent && getComputedStyle(el).position !== "fixed") continue;
    if (el.closest("[hidden],[aria-hidden=true] svg")) continue;
    const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    const text = (el.innerText || "").trim().slice(0, 50); if (!text) continue;
    const cs = getComputedStyle(el);
    if (!el.matches(".win,.recw") && (el.scrollWidth > el.clientWidth + 1) && el.clientWidth > 0 && cs.overflowX !== "visible" && cs.textOverflow !== "ellipsis") out.clipped.push(el.tagName + "." + el.className + " '" + text + "'");
    if ((r.right > vw + 1 || r.left < -1) && !clippedBy(el)) out.offscreen.push(el.tagName + "." + el.className + " '" + text + "' " + Math.round(r.left) + ".." + Math.round(r.right));
  }
  out.offscreen = [...new Set(out.offscreen)].slice(0, 12); out.clipped = [...new Set(out.clipped)].slice(0, 12);
  const h1 = document.querySelector("h1"); const b = document.getElementById("bsave"); const sub = document.querySelector(".hero .sub-short, .sub-short, [data-sub-short]");
  out.h1Font = getComputedStyle(h1).fontFamily.split(",")[0]; out.h1Size = getComputedStyle(h1).fontSize;
  const br = b.getBoundingClientRect(); out.saveBottom = Math.round(br.bottom); out.saveVisible = br.bottom <= vh && br.top >= 0;
  const play = [...document.querySelectorAll('a[href*="play.google.com"]')].map((a) => a.getBoundingClientRect()).filter((r) => r.width);
  out.playInFold = play.some((r) => r.bottom <= vh && r.top >= 0);
  out.cameraSentence = (() => { const els = [...document.querySelectorAll(".hero p, .hero span")].filter((e) => e.offsetParent && /\\S/.test(e.innerText)); const s = els.find((e) => e.dataset.k === "sub" || e.classList.contains("sub") || e.classList.contains("sub-short")); if (!s) return null; const r = s.getBoundingClientRect(); return { text: s.innerText.trim().slice(0, 80), visible: r.bottom <= vh && r.top >= 0 && getComputedStyle(s).visibility !== "hidden" }; })();
  return out;
})()`;
const LINKS = `(async () => {
  const res = { switcherHeader: 0, switcherFooter: 0, switcherBad: [], dead: [], anchorsMissing: [], external: [] };
  const sw = document.querySelectorAll("details.lang");
  const check = (d) => { const as = [...d.querySelectorAll("a")]; const cur = as.filter((a) => a.getAttribute("aria-current")); if (cur.length !== 1 || new URL(cur[0].href).pathname !== location.pathname) res.switcherBad.push("current marker wrong"); for (const a of as) if (!a.lang || !a.hreflang) res.switcherBad.push("missing lang on " + a.textContent); return as.length; };
  res.switcherHeader = sw[0] ? check(sw[0]) : 0; res.switcherFooter = sw[1] ? check(sw[1]) : 0;
  const hrefs = new Set();
  for (const a of document.querySelectorAll("a[href]")) {
    const h = a.getAttribute("href");
    if (h.startsWith("#")) { if (h.length > 1 && !document.getElementById(h.slice(1))) res.anchorsMissing.push(h); continue; }
    const u = new URL(a.href);
    if (u.origin === location.origin) hrefs.add(u.pathname); else res.external.push(u.href);
  }
  for (const img of document.querySelectorAll("img[src],source[srcset],video[src],video[poster]")) {
    for (const v of [img.getAttribute("src"), img.getAttribute("poster"), ...(img.getAttribute("srcset") || "").split(",").map((s) => s.trim().split(" ")[0])]) if (v && v.startsWith("/")) hrefs.add(v);
  }
  for (const im of document.querySelectorAll("img[data-src]")) { const b = im.getAttribute("data-src"); hrefs.add(b + "-800.webp"); hrefs.add(b + "-1536.webp"); }
  await Promise.all([...hrefs].map(async (p) => { const r = await fetch(p, { method: "GET" }); if (!r.ok) res.dead.push(p + " " + r.status); }));
  res.checked = hrefs.size; res.external = [...new Set(res.external)];
  return res;
})()`;
const browser = await launch({ port: 9341 });
const report = {};
for (const loc of only) {
  const url = `${BASE}/momentback/${locales[loc]}`;
  report[loc] = {};
  for (const s of sizes) {
    const p = await browser.page(s);
    await p.goto(url + "?qa=" + Date.now(), 2600);
    await p.ev("document.fonts.ready.then(()=>1)");
    const r = await p.ev(PROBE);
    writeFileSync(new URL(`${loc}-${s.name}-fold.png`, OUT), await p.shot());
    if (fullFor.has(s.name) && ["ja", "ko", "de", "tr", "en"].includes(loc)) {
      const h = await p.ev("document.documentElement.scrollHeight");
      for (let y = 0; y < h; y += s.height) { await p.ev(`scrollTo(0,${y})`); await sleep(120); }
      await p.ev("scrollTo(0,0)"); await sleep(700);
      const r2 = await p.ev(PROBE.replace("const vw", "window.scrollTo(0,0); const vw"));
      r.fullOffscreen = r2.offscreen; r.fullClipped = r2.clipped;
      writeFileSync(new URL(`${loc}-${s.name}-full.jpg`, OUT), await p.shot({ format: "jpeg", quality: 72, captureBeyondViewport: true, clip: { x: 0, y: 0, width: s.width, height: h, scale: 1 } }));
    }
    if (s.name === "390") r.links = await p.ev(LINKS);
    if (s.name === "1280") {
      // whole page in a tall viewport for the overflow check of every section
      const h = await p.ev("document.documentElement.scrollHeight");
      for (let y = 0; y < h; y += 700) { await p.ev(`scrollTo(0,${y})`); await sleep(60); }
      await p.ev("scrollTo(0,0)");
    }
    r.fontsLoaded = await p.ev("[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight+' '+f.style).join(' | ')");
    r.errors = p.errors.slice();
    report[loc][s.name] = r;
    const flag = (r.pageOverflow > 0 ? " OVERFLOW" + r.pageOverflow : "") + (r.offscreen.length ? " OFFSCREEN" + r.offscreen.length : "") + (r.clipped.length ? " CLIPPED" + r.clipped.length : "") + (r.saveVisible ? "" : " SAVE-NOT-IN-FOLD") + (r.playInFold ? "" : " PLAY-NOT-IN-FOLD") + (r.cameraSentence && !r.cameraSentence.visible ? " CAMERA-TEXT-HIDDEN" : "") + (r.errors.length ? " JSERR" : "");
    console.log(loc, s.name, "h1", r.h1Font, r.h1Size, "save@" + r.saveBottom, flag || "ok");
    await p.close();
  }
}
writeFileSync(new URL("report.json", OUT), JSON.stringify(report, null, 2));
browser.close();
