/* Ninja Jutsu Web 2.0 — client script. No dependencies, no inline script. */
(function () {
  "use strict";
  var doc = document;
  var M = {};
  try { M = JSON.parse(doc.body.getAttribute("data-msgs") || "{}"); } catch (e) { M = {}; }
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // ?motion=on: review only, local hosts only.
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && /[?&]motion=on(?:&|$)/.test(location.search)) { reduce = false; doc.documentElement.classList.add("motion-on"); }
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  var rtl = doc.documentElement.dir === "rtl";
  var menu = $("[data-languages]");
  var suggestion = $("[data-language-suggestion]");
  if (menu && suggestion) {
    var options = JSON.parse(suggestion.getAttribute("data-options"));
    var currentLang = suggestion.getAttribute("data-current");
    var saveLanguage = function (lang) { try { localStorage.setItem("nj-language", lang); } catch (e) {} };
    var saved;
    try { saved = localStorage.getItem("nj-language"); } catch (e) {}
    var preferred = [saved].concat(navigator.languages || [], navigator.language || "").map(function (lang) {
      return (lang || "").toLowerCase().split("-")[0];
    }).find(function (lang) { return Object.hasOwn(options, lang); });
    var link = $("[data-suggestion-link]", suggestion);
    var dismiss = $("[data-suggestion-dismiss]", suggestion);
    if (preferred && preferred !== currentLang) {
      var choice = options[preferred];
      suggestion.lang = choice.lang;
      suggestion.dir = choice.dir;
      link.href = choice.href;
      link.textContent = choice.text;
      dismiss.setAttribute("aria-label", choice.dismiss);
      suggestion.hidden = false;
      link.addEventListener("click", function () { saveLanguage(preferred); });
      dismiss.addEventListener("click", function () { saveLanguage(currentLang); suggestion.hidden = true; $("summary", menu).focus(); });
    }
    menu.addEventListener("click", function (e) {
      var choice = e.target.closest("[data-lang-choice]");
      if (choice) saveLanguage(choice.getAttribute("data-lang-choice"));
    });
    menu.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.open) { menu.open = false; $("summary", menu).focus(); }
    });
    doc.addEventListener("click", function (e) { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  }

  /* ---------- weekly free PRO technique (exact port of lib/monetization/weekly_free.dart) ---------- */
  function localMondayWeekIndex(now) {
    var day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
    var days = Math.round((day - Date.UTC(1970, 0, 5)) / 86400000);
    return days >= 0 ? Math.floor(days / 7) : -Math.floor((-days + 6) / 7);
  }
  function weeklyId(now) {
    var pool = M.weekly || [];
    if (!pool.length) return null;
    var w = localMondayWeekIndex(now);
    return pool[((w % pool.length) + pool.length) % pool.length];
  }
  function applyWeekly() {
    var id = weeklyId(new Date());
    if (!id) return;
    var name = (M.names && M.names[id]) || id;
    var hud = $("[data-weekly-hud]");
    if (hud) { $("[data-weekly-hud-text]", hud).textContent = (M.hudWeekly || "") + " · " + name; hud.hidden = false; }
    var t = $("[data-weekly-name]"); if (t) t.textContent = name;
    $$("[data-tag]").forEach(function (el) {
      var on = el.getAttribute("data-tag") === id;
      el.classList.toggle("is-week", on);
      if (on) el.textContent = M.week || "";
    });
    $$("[data-pill]").forEach(function (el) {
      if (el.getAttribute("data-pill") !== id) return;
      el.classList.remove("pill--pro"); el.classList.add("pill--week"); el.textContent = M.weeklyTag || "";
    });
    $$("[data-seal]").forEach(function (el) { el.classList.toggle("is-week", el.getAttribute("data-seal") === id); });
  }
  applyWeekly();

  /* ---------- 01 hero: hold the sign → ring fills → clones (the app's own trigger, on the page) ---------- */
  var hero = $("[data-hero]");
  if (hero) {
    var pctEl = $("[data-hud-pct]", hero);
    var ring = $("[data-ring]", hero);
    var hold = $("[data-hold]", hero);
    var main = $(".hero__main", hero);
    var p = 1, dir = 0, raf = 0, busy = false, heroVisible = true, interacted = false;
    var HOLD_MS = 650, INTRO_MS = 950, DRAIN_MS = 260;
    var draw = function () {
      if (ring) ring.style.strokeDashoffset = String(100 - p * 100);
      if (pctEl) pctEl.textContent = String(Math.round(p * 100));
    };
    var fire = function () {
      dir = 0; p = 1; draw();
      hero.classList.remove("is-armed");
      hero.classList.add("is-cast");
      if (hold) hold.classList.remove("is-holding");
      if (navigator.vibrate && !reduce) { try { navigator.vibrate([14, 40, 22]); } catch (e) {} }
      busy = true;
      setTimeout(function () { busy = false; hero.classList.add("is-ready"); }, 900);
    };
    // Time-based: the ring reaches 100% after exactly `ms`, whatever the frame rate.
    var p0 = 0, t0 = 0, span = HOLD_MS;
    var step = function () {
      p = p0 + dir * (performance.now() - t0) / span;
      if (p >= 1) { p = 1; draw(); raf = 0; fire(); return; }
      if (p <= 0) { raf = 0; dir = 0; restore(); return; }
      draw();
      raf = requestAnimationFrame(step);
    };
    var run = function (d, ms) {
      dir = d; p0 = p; t0 = performance.now();
      span = d > 0 ? ms || HOLD_MS : DRAIN_MS; // time for a full 0→100% (or 100→0%) sweep
      if (!raf) raf = requestAnimationFrame(step);
    };
    // An abandoned hold restores the finished scene.
    var restore = function () {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      dir = 0; p = 1; draw();
      hero.classList.remove("is-armed");
      hero.classList.add("is-ready");
    };
    var arm = function () {
      hero.classList.remove("is-cast");
      hero.classList.add("is-armed");
      p = 0; draw();
    };
    if (reduce) {
      hero.classList.add("is-ready");
    } else if (window.scrollY < 80 && !location.hash) {
      arm();
      var intro = function () {
        setTimeout(function () {
          if (interacted) return;
          if (heroVisible && !doc.hidden) run(1, INTRO_MS); else restore();
        }, 450);
      };
      if (main && !main.complete) { main.addEventListener("load", intro, { once: true }); main.addEventListener("error", intro, { once: true }); }
      else intro();
    } else hero.classList.add("is-ready");

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        if (!heroVisible && raf) restore();
      }).observe(hero);
    }
    doc.addEventListener("visibilitychange", function () { if (doc.hidden && raf) restore(); });

    if (hold) {
      var downAt = 0;
      var down = function (e) {
        if (busy) return;
        if (e.button !== undefined && e.button !== 0) return;
        interacted = true;
        if (reduce) { arm(); setTimeout(fire, 60); return; }
        if (hero.classList.contains("is-cast") || p >= 1) arm();
        hold.classList.add("is-holding");
        downAt = performance.now();
        if (hold.setPointerCapture && e.pointerId !== undefined) { try { hold.setPointerCapture(e.pointerId); } catch (x) {} }
        run(1, HOLD_MS);
      };
      var up = function () {
        hold.classList.remove("is-holding");
        if (dir > 0 && p < 1) {
          // Quick tap = instant cast; released hold drains.
          if (performance.now() - downAt < 260) run(1, 280); else run(-1);
        }
      };
      hold.addEventListener("pointerdown", down);
      hold.addEventListener("pointerup", up);
      // pointercancel = scrolling: no cast, restore.
      hold.addEventListener("pointercancel", function () { hold.classList.remove("is-holding"); if (dir > 0) restore(); });
      hold.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      // Keyboard: instant cast.
      hold.addEventListener("click", function (e) {
        if (e.detail !== 0 || busy) return;
        interacted = true;
        if (reduce) { arm(); setTimeout(fire, 60); return; }
        arm(); run(1, 300);
      });
    }
  }

  /* ---------- 02 lab ---------- */
  var lab = $("[data-lab]");
  if (lab) {
    var items = $$(".lab__item", lab);
    var cards = $$("[data-card]", lab);
    var ids = cards.map(function (c) { return c.getAttribute("data-card"); });
    var video = $("[data-video]", lab);
    var poster = $("[data-poster]", lab);
    var tex = $("[data-tex]", lab);
    var bigkj = $("[data-bigkj]", lab);
    var count = $("[data-count]", lab);
    var toggle = $("[data-toggle]", lab);
    var media = $(".lab__media", lab);
    var stage = $("[data-stage]", lab);
    var list = $("[data-lab-list]", lab);
    var all = $("[data-all]", lab);
    var allT = all && $("[data-all-t]", all);
    var setGrid = function (on) {
      if (!all || on === lab.classList.contains("is-grid")) return;
      lab.classList.toggle("is-grid", on);
      all.setAttribute("aria-expanded", on ? "true" : "false");
      allT.textContent = all.getAttribute(on ? "data-close" : "data-open");
    };
    if (all) all.addEventListener("click", function () { setGrid(!lab.classList.contains("is-grid")); });
    var current = ids.indexOf((cards.filter(function (c) { return !c.hidden; })[0] || cards[0]).getAttribute("data-card"));
    var inView = false;
    var userPaused = reduce;
    var seq = 0, swap;
    var base = "/jutsu/w2/clip/";

    var setPlayUi = function (playing) {
      toggle.classList.toggle("is-paused", !playing);
      toggle.setAttribute("aria-label", playing ? M.pause : M.play);
    };
    setPlayUi(!userPaused);

    var casting = false;
    var playVideo = function () {
      // no autoplay during the ring window
      if (userPaused || !inView || casting || doc.hidden) return;
      var id = ids[current];
      if (video.getAttribute("data-id") !== id) { video.src = base + id + ".mp4"; video.setAttribute("data-id", id); }
      var p = video.play();
      if (p && p.then) p.then(function () { if (video.getAttribute("data-id") === ids[current]) video.classList.add("is-on"); }).catch(function () {});
      else video.classList.add("is-on");
    };
    var stopVideo = function () { video.pause(); };

    var centerItem = function (btn, behavior) {
      if (!btn || list.scrollWidth <= list.clientWidth) return;
      var item = btn.getBoundingClientRect(), strip = list.getBoundingClientRect();
      var delta = item.left + item.width / 2 - strip.left - strip.width / 2;
      list.scrollBy({ left: delta, behavior: behavior });
    };
    var select = function (i, opts) {
      opts = opts || {};
      i = (i + ids.length) % ids.length;
      var my = ++seq;
      current = i;
      var id = ids[i];
      var card = cards[i];
      cards.forEach(function (c, k) { c.hidden = k !== i; });
      items.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-id") === id ? "true" : "false"); });
      lab.style.setProperty("--el", card.getAttribute("data-color"));
      lab.style.setProperty("--ax", card.getAttribute("data-ax") + "%");
      lab.style.setProperty("--ay", card.getAttribute("data-ay") + "%");
      bigkj.textContent = card.getAttribute("data-kanji");
      var t = card.getAttribute("data-tex");
      if (t) { tex.src = t; tex.hidden = false; tex.setAttribute("data-blend", card.getAttribute("data-blend")); } else tex.hidden = true;
      count.textContent = (i < 9 ? "0" : "") + (i + 1);
      var wasGrid = lab.classList.contains("is-grid");
      setGrid(false);
      video.classList.remove("is-on");
      stopVideo();
      video.removeAttribute("src"); video.removeAttribute("data-id"); video.load();
      poster.src = base + id + ".webp";
      video.setAttribute("poster", base + id + ".webp");
      if (swap) swap.cancel();
      if (!reduce && !opts.quiet && poster.animate) swap = poster.animate(
        [{ opacity: 0.2, transform: "scale(1.025)" }, { opacity: 1, transform: "none" }],
        { duration: 320, easing: "ease-out" }
      );
      if (wasGrid && opts.fromList) {
        var title = $("h3", card);
        title.tabIndex = -1;
        title.focus({ preventScroll: true });
        // Let the collapsed grid paint before scrolling it back into view.
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            if (my !== seq) return;
            stage.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            centerItem(items[i], reduce ? "auto" : "smooth");
          });
        });
      } else if (opts.scrollItem !== false) centerItem(items[i], reduce ? "auto" : "smooth");
      if (opts.hash !== false && history.replaceState) history.replaceState(null, "", "#jutsu-" + id);
      // Show the pose ring before the preview.
      lab.classList.remove("is-casting", "is-cast");
      casting = false;
      if (reduce || opts.quiet) { playVideo(); return; }
      casting = true;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (my !== seq) return;
          lab.classList.add("is-casting");
          setTimeout(function () {
            if (my !== seq) return;
            casting = false;
            lab.classList.remove("is-casting");
            if (inView && !doc.hidden) lab.classList.add("is-cast");
            playVideo();
          }, 560);
        });
      });
    };

    items.forEach(function (b, i) { b.addEventListener("click", function () { select(i, { fromList: true }); }); });
    list.addEventListener("keydown", function (e) {
      var k = e.key;
      var fwd = k === "ArrowDown" || k === "ArrowRight";
      var back = k === "ArrowUp" || k === "ArrowLeft";
      if (!fwd && !back && k !== "Home" && k !== "End") return;
      e.preventDefault();
      var n = k === "Home" ? 0 : k === "End" ? ids.length - 1 : current + (fwd ? 1 : -1);
      if (rtl && (k === "ArrowRight" || k === "ArrowLeft")) n = current + (fwd ? -1 : 1);
      select(n); items[(n + ids.length) % ids.length].focus({ preventScroll: true });
    });
    $$("[data-step]", lab).forEach(function (b) {
      b.addEventListener("click", function () { select(current + Number(b.getAttribute("data-step"))); });
    });
    toggle.addEventListener("click", function () {
      userPaused = !userPaused;
      setPlayUi(!userPaused);
      if (userPaused) stopVideo(); else playVideo();
    });
    // swipe on the stage (mobile)
    var sx = null, sy = null;
    media.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    media.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) select(current + ((dx < 0) !== rtl ? 1 : -1));
    }, { passive: true });

    // deep link: #jutsu-<id>
    var fromHash = function () {
      var m = /^#jutsu-([a-z_]+)$/.exec(location.hash);
      if (!m || ids.indexOf(m[1]) < 0) return;
      select(ids.indexOf(m[1]), { hash: false, quiet: true });
      setTimeout(function () { stage.scrollIntoView({ block: "start" }); }, 0);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);

    if ("IntersectionObserver" in window) {
      var stripReady = false;
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          inView = en.isIntersecting && en.intersectionRatio >= 0.35;
          lab.classList.toggle("is-in-view", inView);
          if (inView) {
            if (!stripReady) { stripReady = true; centerItem(items[current], "instant"); }
            playVideo();
          } else stopVideo();
        });
      }, { threshold: 0.35 }).observe(media);
    } else inView = true;
    doc.addEventListener("visibilitychange", function () { if (doc.hidden) stopVideo(); else playVideo(); });
  }

  /* ---------- lazy autoplay videos (clip section) ---------- */
  var autos = $$("video[data-autoplay]");
  var load = function (v) {
    var s = $("source[data-src]", v);
    if (s) { s.src = s.getAttribute("data-src"); s.removeAttribute("data-src"); v.load(); }
  };
  var start = function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); };
  autos.forEach(function (v) {
    v._paused = reduce; // the visitor's choice wins over the observer
    var btn = v.parentNode.querySelector("[data-clip-toggle]");
    var ui = function () {
      if (!btn) return;
      btn.classList.toggle("is-paused", v._paused);
      btn.setAttribute("aria-label", btn.getAttribute(v._paused ? "data-play" : "data-pause"));
    };
    ui();
    if (btn) btn.addEventListener("click", function () {
      v._paused = !v._paused; ui();
      if (v._paused) v.pause(); else { load(v); start(v); }
    });
  });
  if (autos.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        var v = en.target;
        v._inView = en.isIntersecting && en.intersectionRatio >= 0.3;
        if (v._inView && !v._paused && !doc.hidden) { load(v); start(v); } else v.pause();
      });
    }, { threshold: 0.3 });
    autos.forEach(function (v) { io.observe(v); });
    doc.addEventListener("visibilitychange", function () {
      autos.forEach(function (v) {
        if (doc.hidden) v.pause();
        else if (v._inView && !v._paused) { load(v); start(v); }
      });
    });
  }
})();
