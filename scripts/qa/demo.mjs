// Interactive demo scenarios on the built MomentBack pages (EN + TR by default).
// Usage: node scripts/qa/demo.mjs   (dist served at BASE, default http://localhost:4400)
import { writeFileSync, mkdirSync } from "node:fs";
import { launch, sleep } from "./cdp.mjs";
const BASE = process.env.BASE || "http://localhost:4400";
const OUT = new URL("../../docs/momentback-web2/qa/demo/", import.meta.url);
mkdirSync(OUT, { recursive: true });
const pages = (process.env.PAGES || "en:/momentback/,tr:/momentback/tr/").split(",").map((s) => s.split(":"));
const browser = await launch({ port: 9345 });
const results = [];
const T = `(+document.getElementById("head").style.left.replace("%","")||0)*0.6`;
const state = `(() => ({ t: ${T}, hud: document.getElementById("hudt").textContent, status: document.getElementById("status").textContent,
  frame: +(document.querySelector("#scene img.on")||{dataset:{f:0}}).dataset.f, save: !document.getElementById("bsave").hidden, stop: !document.getElementById("bstop").hidden,
  again: !document.getElementById("again").hidden, focus: document.activeElement && document.activeElement.id,
  thumbs: [...document.querySelectorAll("#strip img")].map(i=>i.classList.contains("in")?1:0).join("") }))()`;
async function waitT(p, target, max = 20000) { const t0 = Date.now(); while (Date.now() - t0 < max) { const s = await p.ev(state); if (s.t >= target) return s; await sleep(50); } throw new Error("timeout waiting t>=" + target); }
async function waitFor(p, pred, max = 20000) { const t0 = Date.now(); while (Date.now() - t0 < max) { const s = await p.ev(state); if (pred(s)) return s; await sleep(80); } throw new Error("timeout " + pred); }
const fixed = (tpl) => tpl.split(/\{\w+\}/).sort((a, b) => b.length - a.length)[0].trim();
function check(lang, name, ok, detail) { results.push({ lang, name, ok, detail }); console.log(`${ok ? "PASS" : "FAIL"} ${lang} ${name}${detail ? " — " + detail : ""}`); }
async function open(path, opts = {}) { const p = await browser.page({ width: 390, height: 844, dpr: 2, mobile: true, ...opts }); await p.goto(BASE + path + "?d=" + Date.now(), 2200); return p; }
for (const [lang, path] of pages) {
  const M = await (async () => { const p = await open(path); const m = await p.ev(`JSON.parse(document.getElementById("scene").dataset.msgs)`); await p.close(); return m; })();
  // 1. Normal: SAVE after the dive, STOP, playback, the catch frame at the end, focus handling.
  { const p = await open(path);
    const s0 = await waitT(p, 38); await p.click("#bsave"); let s = await p.ev(state);
    check(lang, "save after dive: recording", s.stop && !s.save && s.focus === "bstop", `t=${s0.t.toFixed(1)} hud="${s.hud}"`);
    check(lang, "save after dive: honest message", s.status.includes(fixed(M.savedAfter)), s.status.slice(0, 70));
    await sleep(1200); await p.click("#bstop"); s = await p.ev(state);
    check(lang, "stop: playback starts, focus kept", s.status === M.stopped && s.focus === "restart", `focus=${s.focus}`);
    s = await waitFor(p, (x) => x.again, 15000);
    check(lang, "finish: shows the catch frame (4)", s.frame === 4, `frame=${s.frame}`);
    check(lang, "finish: says the dive is in the clip", s.status.includes(fixed(M.finishHas)), s.status.slice(0, 80));
    check(lang, "finish: focus stays on visible Start over", s.focus === "restart", `focus=${s.focus}`);
    writeFileSync(new URL(`${lang}-finish.png`, OUT), await p.shot());
    await p.ev(`document.getElementById("again").scrollIntoView({block:"center"})`); await sleep(300); await p.click("#again"); await p.ev("scrollTo(0,0)"); s = await p.ev(state); await sleep(600); const s2 = await p.ev(state);
    check(lang, "watch again restarts", s.save && !s.again && s2.t > s.t && s2.t < 10, `t=${s2.t.toFixed(1)}`);
    await p.close(); }
  // 2. Early SAVE (before 30 s held): keeps only what is held, dive not in it if stopped early.
  { const p = await open(path);
    await waitT(p, 12); await p.click("#bsave"); let s = await p.ev(state);
    const n = s.status.match(/\d+/)?.[0];
    check(lang, "early save: honest count", s.status.includes(fixed(M.savedEarly)) && +n >= 11 && +n <= 14, s.status.slice(0, 80));
    await sleep(800); await p.click("#bstop"); s = await waitFor(p, (x) => x.again, 15000);
    check(lang, "early save + early stop: dive not in clip", s.status.includes(fixed(M.finishNot)) && s.frame !== 4, `frame=${s.frame} ${s.status.slice(0, 60)}`);
    await p.close(); }
  // 3. Auto stop at the end of the scene.
  { const p = await open(path);
    await waitT(p, 40); await p.click("#bsave"); let s = await waitFor(p, (x) => x.again, 25000);
    check(lang, "auto stop at end -> playback -> saved", s.frame === 4 && s.hud.length > 0, `hud="${s.hud}"`);
    await p.close(); }
  // 4. No SAVE: the moment passes and nothing is kept.
  { const p = await open(path);
    let s = await waitFor(p, (x) => x.status === M.passed, 20000); await sleep(400); s = await p.ev(state);
    check(lang, "no save: passed message, loop restarts", s.save && s.t < 5, s.status.slice(0, 60));
    await p.close(); }
  // 5. Start over mid-recording.
  { const p = await open(path);
    await waitT(p, 20); await p.click("#bsave"); await sleep(400); await p.click("#restart"); let s = await p.ev(state);
    check(lang, "start over mid-recording", s.save && !s.stop && s.t < 2 && s.status === M.idle && s.focus === "bsave", `t=${s.t.toFixed(1)} focus=${s.focus}`);
    await p.close(); }
  // 6. Viewport gating: the clock stops while SAVE is not fully on screen (360x640) and while the scene is scrolled away.
  { const p = await open(path, { width: 360, height: 640 });
    await waitT(p, 4); await p.ev(`scrollTo(0, document.getElementById("bsave").getBoundingClientRect().top + scrollY + 20)`);
    await sleep(300); const a = await p.ev(state); await sleep(1500); const b = await p.ev(state);
    check(lang, "gating: frozen while SAVE is partly off screen", Math.abs(b.t - a.t) < 0.3, `${a.t.toFixed(1)} -> ${b.t.toFixed(1)}`);
    await p.ev(`scrollTo(0, 2400)`); await sleep(300); const c = await p.ev(state); await sleep(1500); const d = await p.ev(state);
    check(lang, "gating: frozen while scene is scrolled away", Math.abs(d.t - c.t) < 0.3, `${c.t.toFixed(1)} -> ${d.t.toFixed(1)}`);
    await p.ev(`scrollTo(0,0)`); await sleep(1200); const e = await p.ev(state);
    check(lang, "gating: resumes when SAVE is visible again", e.t > d.t + 2, `${d.t.toFixed(1)} -> ${e.t.toFixed(1)}`);
    await p.close(); }
  // 7. Keyboard only.
  { const p = await open(path);
    await waitT(p, 38); await p.ev(`document.getElementById("bsave").focus()`); await p.key("Enter", "Enter", 13); let s = await p.ev(state);
    check(lang, "keyboard: Enter on SAVE -> focus STOP", s.stop && s.focus === "bstop", `focus=${s.focus}`);
    await sleep(600); await p.key("Enter", "Enter", 13); s = await p.ev(state);
    check(lang, "keyboard: Enter on STOP -> focus Start over", s.focus === "restart", `focus=${s.focus}`);
    s = await waitFor(p, (x) => x.again, 15000);
    check(lang, "keyboard: finish -> focus on visible Start over", s.focus === "restart", `focus=${s.focus}`);
    const ring = await p.ev(`getComputedStyle(document.activeElement).outlineStyle`);
    check(lang, "keyboard: visible focus ring", ring !== "none", ring);
    await p.close(); }
  // 8. Reduced motion: static scene after the dive, SAVE -> STOP -> result without animation.
  { const p = await open(path, { reduce: true });
    let s = await p.ev(state); await sleep(1200); const s2 = await p.ev(state);
    check(lang, "reduced motion: static, no clock", s.t === s2.t && s.status === M.reduced, `t=${s.t.toFixed(1)}`);
    await p.click("#bsave"); await p.click("#bstop"); s = await p.ev(state);
    check(lang, "reduced motion: immediate result with the catch", s.again && s.frame === 4, `frame=${s.frame}`);
    const anim = await p.ev(`getComputedStyle(document.querySelector(".mband .reel img")).animationName`);
    check(lang, "reduced motion: Miller reel not animated", anim === "none", anim);
    await p.ev(`document.getElementById("recvid").scrollIntoView()`); await sleep(500);
    await p.click("#playrec"); await sleep(800); const playing = await p.ev(`!document.getElementById("recvid").paused`);
    await p.ev(`scrollTo(0,0)`); await sleep(800); const pausedAfter = await p.ev(`document.getElementById("recvid").paused`);
    check(lang, "reduced motion: video pauses when scrolled away", playing && pausedAfter, `playing=${playing} pausedAfter=${pausedAfter}`);
    await p.close(); }
  // 9. JavaScript disabled.
  { const p = await open(path, { js: false });
    const r = await p.ev(`({ js: document.documentElement.classList.contains("js"), frame: (()=>{const i=document.querySelector('#scene img[data-f="1"]');return i.complete&&i.naturalWidth>0&&getComputedStyle(i).opacity!=="0"})(),
      ctrls: getComputedStyle(document.querySelector(".ctrls")).display, hud: getComputedStyle(document.getElementById("hud")).display,
      video: document.getElementById("recvid").hasAttribute("controls"), playrec: getComputedStyle(document.getElementById("playrec")).display,
      rvHidden: [...document.querySelectorAll(".rv")].filter(e=>getComputedStyle(e).opacity==="0").length,
      text: document.querySelector(".sub-short, .sub") && document.body.innerText.includes(${JSON.stringify("")}) })`).catch((e) => ({ error: e.message }));
    check(lang, "no JS: first frame visible", r.frame === true, JSON.stringify(r));
    check(lang, "no JS: dead demo controls hidden", r.ctrls === "none" && r.hud === "none", `ctrls=${r.ctrls} hud=${r.hud}`);
    check(lang, "no JS: recording playable with native controls", r.video === true && r.playrec === "none", `controls=${r.video}`);
    check(lang, "no JS: no content left invisible", r.rvHidden === 0, `hidden .rv=${r.rvHidden}`);
    writeFileSync(new URL(`${lang}-nojs.png`, OUT), await p.shot());
    await p.close(); }
}
writeFileSync(new URL("results.json", OUT), JSON.stringify(results, null, 2));
const failed = results.filter((r) => !r.ok).length;
console.log(failed ? `${failed} of ${results.length} checks failed.` : `All ${results.length} demo checks passed.`);
browser.close();
process.exit(failed ? 1 : 0);
