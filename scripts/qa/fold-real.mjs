// SAVE / Play / camera sentence on the first screen at real phone viewports (browser bars subtracted).
// 411x756 = Galaxy M21 Chrome measured on device; 393x727 Pixel-class; 360x640 small; 375x635 iPhone SE-class; 412x780 large.
import { launch } from "./cdp.mjs";
const BASE = process.env.BASE || "http://localhost:4400";
const locales = { en: "", es: "es/", fr: "fr/", "pt-BR": "pt-br/", id: "id/", de: "de/", ja: "ja/", tr: "tr/", ko: "ko/", it: "it/", pl: "pl/" };
const sizes = [[411, 756], [393, 727], [375, 635], [360, 640], [412, 780], [320, 568], [768, 1024, 1], [1024, 768, 1], [1280, 720, 1]];
const b = await launch({ port: 9347 });
let fails = 0;
for (const [w, h, dpr] of sizes) {
  const row = [];
  for (const [loc, seg] of Object.entries(locales)) {
    const p = await b.page({ width: w, height: h, dpr: dpr || 2.625, mobile: !dpr });
    await p.goto(`${BASE}/momentback/${seg}`, 1800); await p.ev("document.fonts.ready.then(()=>1)");
    const r = await p.ev(`(()=>{const vh=innerHeight;const s=document.getElementById("bsave").getBoundingClientRect();const sub=[...document.querySelectorAll(".hero .sub,.hero .sub-short")].find(e=>getComputedStyle(e).display!=="none");const R=(e)=>e.getBoundingClientRect();const hit=(a,b)=>{const x=R(a),y=R(b);return x.width&&y.width&&x.left<y.right&&y.left<x.right&&x.top<y.bottom&&y.top<x.bottom};
      const sc=R(document.getElementById("scene"));const cut=[...document.querySelectorAll("#bsave,#hud,#restart,.scene-note")].some(e=>{const r=R(e);return r.width&&(r.left<sc.left-1||r.right>sc.right+1)});
      const clash=hit(document.getElementById("hud"),document.getElementById("restart"))||hit(document.querySelector(".scene-note"),document.getElementById("bsave"));
      const copyR=R(document.querySelector(".copy h1")).right, over=innerWidth>1023&&[...document.querySelectorAll(".copy h1,.copy .lede")].some(e=>{const rg=document.createRange();rg.selectNodeContents(e);return [...rg.getClientRects()].some(r=>r.right>sc.left+2)});
      return {clash,cut,over,save:Math.round(s.bottom),vh,sub:!!sub&&sub.getBoundingClientRect().bottom<=vh,ov:document.documentElement.scrollWidth-document.documentElement.clientWidth}})()`);
    const ok = r.save <= r.vh && r.sub && r.ov <= 0 && !r.clash && !r.cut && !r.over; if (!ok) fails++;
    row.push(`${loc}:${r.save}${ok ? "" : "✗" + (r.clash ? "clash" : "") + (r.cut ? "cut" : "") + (r.over ? "over" : "")}`);
    await p.close();
  }
  console.log(`${w}x${h}  ${row.join("  ")}`);
}
b.close();
console.log(fails ? `${fails} combinations miss the first screen.` : "SAVE on the first screen everywhere.");
process.exit(fails ? 1 : 0);
