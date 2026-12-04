/*
 * MomentBack home: the interactive replay demo (an illustrated kingfisher scene).
 * The only client script on sarperstudios.com/momentback/ pages. No network, no camera, no tracking.
 * Storage: one key in the browser, "mb-lang" (the visitor's own language choice); it never leaves the device.
 * Localized strings come from the data-msgs attribute on #scene (rendered by Astro).
 * The scene clock runs only while the scene is mostly visible AND the SAVE control is fully on screen,
 * so the event never happens before the visitor can reach SAVE.
 */
(function () {
  var root = document.documentElement; root.classList.add("js");
  var $ = function (id) { return document.getElementById(id); };
  // Language suggestion. Never redirects: the URL the visitor came to (search result, shared link) always stays.
  // A manual choice (language menu, the strip's buttons) is saved on this device only and wins over the browser language.
  // Browser languages outside the 11 locales get no suggestion, so English stays the default.
  (function () {
    var box = $("lsug"); if (!box) return;
    var map = {}; try { map = JSON.parse(box.getAttribute("data-suggest") || "{}"); } catch (e) { return; }
    var current = box.getAttribute("data-current");
    var load = function () { try { return localStorage.getItem("mb-lang"); } catch (e) { return null; } };
    var save = function (v) { try { localStorage.setItem("mb-lang", v); } catch (e) {} };
    var codes = Object.keys(map);
    var match = function (tag) {
      tag = String(tag || "").toLowerCase(); if (!tag) return null;
      if (tag === "pt" || tag.indexOf("pt-") === 0) return map["pt-BR"] ? "pt-BR" : null;
      var base = tag.split("-")[0];
      for (var i = 0; i < codes.length; i++) if (codes[i].toLowerCase() === tag || codes[i].toLowerCase() === base) return codes[i];
      return null;
    };
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    var browser = null; for (var j = 0; j < langs.length && !browser; j++) browser = match(langs[j]);
    var saved = load(); if (saved && !map[saved]) saved = null;
    var menu = document.querySelectorAll("details.lang a[hreflang]");
    for (var k = 0; k < menu.length; k++) menu[k].addEventListener("click", function () { var m = match(this.getAttribute("hreflang")); if (m) save(m); });
    var target = saved || browser;
    if (!target || target === current) return;
    var s = map[target];
    $("lsug-t").textContent = s.text;
    var go = $("lsug-go"); var full = document.createElement("span"), short = document.createElement("span"); full.className = "lg-full"; full.textContent = s.go; short.className = "lg-short"; short.textContent = s.name; go.textContent = ""; go.appendChild(full); go.appendChild(short); go.setAttribute("aria-label", s.go); go.href = s.href; go.setAttribute("hreflang", s.lang);
    var x = $("lsug-x"); x.setAttribute("aria-label", s.close);
    box.setAttribute("lang", s.lang); box.setAttribute("aria-label", s.text);
    go.addEventListener("click", function () { save(target); });
    x.addEventListener("click", function () { save(current); box.classList.remove("show"); box.hidden = true; });
    box.hidden = false; requestAnimationFrame(function () { box.classList.add("show"); });
  })();
  var scene = $("scene"); if (!scene) return;
  var M = {}; try { M = JSON.parse(scene.getAttribute("data-msgs") || "{}"); } catch (e) {}
  var tpl = function (s, v) { return String(s || "").replace(/\{(\w+)\}/g, function (_, k) { return v[k] != null ? v[k] : ""; }); };
  var D = 60, HOLD = 30, SPEED = 5, MOMENT = 36, PB = 12;
  var FR = [0, 27, 32, 35, 40, 49];
  var imgs = scene.querySelectorAll("img"), thumbs = $("strip").querySelectorAll("img");
  var win = $("win"), recw = $("recw"), head = $("head"), hud = $("hud"), hudt = $("hudt"), status = $("status"), msave = $("msave"), mstop = $("mstop");
  var bsave = $("bsave"), bstop = $("bstop"), again = $("again"), restart = $("restart"), ruler = $("ruler");
  for (var r = 0; r < 30; r++) ruler.appendChild(document.createElement("i"));
  var ticks = ruler.children, visible = false;
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var small = matchMedia("(max-width:760px)").matches;
  var t = 0, last = null, saveAt = null, stopAt = null, mode = "hold", raf = 0, from = 0, end = 0, pt = 0;
  function loadFrames() { imgs.forEach(function (im) { var b = im.getAttribute("data-src"); if (b) { im.src = b + (small ? "-800.webp" : "-1536.webp"); im.removeAttribute("data-src"); } }); }
  if (document.readyState === "complete") setTimeout(loadFrames, 150); else addEventListener("load", function () { setTimeout(loadFrames, 150); });
  function frame(x) { var f = 1; for (var i = 0; i < FR.length; i++) if (x >= FR[i]) f = i + 1; return f; }
  function fmt(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
  function pc(s) { return Math.max(0, Math.min(D, s)) / D * 100; }
  function showFrame(f) { imgs.forEach(function (im) { im.classList.toggle("on", +im.dataset.f === f); }); }
  function show(x) { showFrame(frame(x)); }
  function draw() {
    var x = mode === "play" ? pt : t; show(x); head.style.left = pc(x) + "%";
    var hs = saveAt === null ? t - HOLD : saveAt - HOLD, he = saveAt === null ? t : saveAt;
    win.style.left = pc(hs) + "%"; win.style.width = (pc(he) - pc(hs)) + "%";
    recw.classList.toggle("on", saveAt !== null);
    if (saveAt !== null) { var re = stopAt === null ? t : stopAt; recw.style.left = pc(saveAt) + "%"; recw.style.width = (pc(re) - pc(saveAt)) + "%"; msave.hidden = false; msave.style.left = pc(saveAt) + "%"; }
    if (stopAt !== null) { mstop.hidden = false; mstop.style.left = pc(stopAt) + "%"; }
    var heldNow = saveAt === null ? Math.min(HOLD, t) : Math.min(HOLD, saveAt);
    for (var q = 0; q < 30; q++) ticks[q].classList.toggle("on", q < Math.round(heldNow));
    ruler.classList.toggle("rec", mode === "rec");
    hud.classList.toggle("rec", mode === "rec"); hud.classList.toggle("play", mode === "play");
    if (mode === "hold") hudt.textContent = t < HOLD ? tpl(M.holding, { t: fmt(t) }) : M.ready;
    else if (mode === "rec") hudt.textContent = tpl(M.clip, { t: fmt(t - Math.max(0, saveAt - HOLD)) });
    else if (mode === "play") hudt.textContent = tpl(M.playback, { a: fmt(pt - from), b: fmt(end - from) });
  }
  function fitTop() { // "Start over" shows only its icon when it would touch the status pill
    restart.classList.remove("icon"); var x = hud.getBoundingClientRect(), y = restart.getBoundingClientRect();
    if (x.width && y.width && x.left < y.right + 8 && y.left < x.right + 8 && x.top < y.bottom && y.top < x.bottom) restart.classList.add("icon");
  }
  function reset() { saveAt = null; stopAt = null; t = 0; mode = "hold"; recw.style.width = "0"; msave.hidden = true; mstop.hidden = true; bsave.hidden = false; bstop.hidden = true; again.hidden = true; thumbs.forEach(function (x) { x.classList.add("in"); }); }
  function tick(now) {
    if (last === null) last = now; var dt = Math.min(0.1, (now - last) / 1000); last = now;
    if (!visible || document.hidden) { raf = requestAnimationFrame(tick); return; }
    if (mode === "hold" || mode === "rec") t = Math.min(D, t + dt * SPEED);
    if (mode === "play") { pt = Math.min(end, pt + dt * PB); if (pt >= end) { finish(inDemo()); return; } }
    if (mode === "done") return;
    draw();
    if (t >= D && mode === "rec") stop();
    else if (t >= D && mode === "hold") { status.textContent = M.passed; reset(); }
    raf = requestAnimationFrame(tick);
  }
  function startLoop() { cancelAnimationFrame(raf); last = null; raf = requestAnimationFrame(tick); }
  function save() {
    if (mode !== "hold") return; saveAt = t; mode = "rec"; bsave.hidden = true; bstop.hidden = false; bstop.focus();
    var kept = Math.round(Math.min(HOLD, saveAt));
    status.textContent = tpl(saveAt < MOMENT - 4 ? M.savedEarly : M.savedAfter, { n: kept });
    if (reduce) t = Math.min(D, saveAt + 10); draw();
  }
  function inDemo() { return scene.contains(document.activeElement); }
  function stop() {
    if (mode !== "rec") return; var keep = inDemo(); stopAt = t; from = Math.round(Math.max(0, saveAt - HOLD)); end = Math.round(stopAt); bstop.hidden = true;
    thumbs.forEach(function (x, i) { var a = FR[i], b = i + 1 < FR.length ? FR[i + 1] : D; x.classList.toggle("in", b > from && a < end); });
    status.textContent = M.stopped;
    draw(); if (reduce) { finish(keep); return; } if (keep) restart.focus({ preventScroll: true }); mode = "play"; pt = from; draw();
  }
  function finish(focusAgain) {
    mode = "done"; var has = from <= MOMENT && end >= MOMENT - 2; showFrame(has ? 4 : frame(end)); hud.classList.remove("rec", "play");
    hudt.textContent = tpl(M.saved, { t: fmt(end - from) }); again.hidden = false; if (focusAgain) restart.focus({ preventScroll: true }); // stays on the visible in-scene control
    status.textContent = tpl(has ? M.finishHas : M.finishNot, { len: fmt(end - from), from: fmt(from), to: fmt(end), n: Math.round(saveAt - from) });
  }
  function startOver() {
    reset(); status.textContent = M.idle; draw();
    if (reduce) { t = MOMENT + 3; draw(); status.textContent = M.reduced; } else startLoop();
  }
  // Measured after the browser lays out (no forced layout); re-runs when the pill text or the scene width changes.
  if ("ResizeObserver" in window) { var ro = new ResizeObserver(function () { fitTop(); }); ro.observe(hud); ro.observe(scene); }
  bsave.addEventListener("click", save); bstop.addEventListener("click", stop);
  again.addEventListener("click", function () { startOver(); bsave.focus(); });
  restart.addEventListener("click", function () { startOver(); bsave.focus(); });
  if (reduce) { SPEED = 0; t = MOMENT + 3; draw(); status.textContent = M.reduced; } else { draw(); startLoop(); }
  var sceneOk = false, ctrlOk = false;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { sceneOk = es[0].intersectionRatio >= 0.55; visible = sceneOk && ctrlOk; }, { threshold: [0, 0.55, 1] }).observe(scene);
    new IntersectionObserver(function (es) { ctrlOk = es[0].intersectionRatio >= 0.99; visible = sceneOk && ctrlOk; }, { threshold: [0, 0.99, 1] }).observe(scene.querySelector(".ctrls"));
  } else visible = true;
  var rec = $("recvid"), pr = $("playrec");
  if (rec && pr) {
    rec.removeAttribute("controls"); // native controls stay for visitors without JavaScript
    var setLabel = function () { pr.textContent = rec.paused ? M.playLabel : M.pauseLabel; };
    pr.addEventListener("click", function () { rec.dataset.user = "1"; if (rec.paused) rec.play().then(setLabel, setLabel); else { rec.pause(); setLabel(); } });
    var pauseRec = function () { if (!rec.paused) { rec.pause(); setLabel(); } };
    document.addEventListener("visibilitychange", function () { if (document.hidden) pauseRec(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { var e = es[0];
        if (!e.isIntersecting) pauseRec();
        else if (!reduce && e.intersectionRatio > 0.6 && rec.paused && !rec.dataset.user) rec.play().then(setLabel, function () {});
      }, { threshold: [0, 0.6] }).observe(rec);
    }
  }
  var rv = document.querySelectorAll(".rv");
  if (!reduce && "IntersectionObserver" in window) { var o2 = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); o2.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" }); rv.forEach(function (e) { o2.observe(e); }); }
  else rv.forEach(function (e) { e.classList.add("in"); });
  var top = document.querySelector(".top"); addEventListener("scroll", function () { top.classList.toggle("scrolled", scrollY > 8); }, { passive: true });
})();
