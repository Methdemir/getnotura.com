/* Sarper Studios home: filters the server-rendered app list and steps through each phone's screens. No network, no storage. */
(function () {
  "use strict";
  var search = document.getElementById("search");
  var count = document.getElementById("count");
  var empty = document.getElementById("empty");
  var reset = document.getElementById("reset");
  var cards = Array.prototype.slice.call(document.querySelectorAll("#cards > li"));
  var filters = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));

  // A screen that fails to load gives way to the app's icon behind it.
  Array.prototype.forEach.call(document.querySelectorAll(".sh-phone__shot"), function (shot) {
    function drop() { shot.hidden = true; }
    if (shot.complete && shot.currentSrc && !shot.naturalWidth) drop();
    shot.addEventListener("error", drop);
  });

  // Swiping is native scrolling; the buttons step it (wrapping round) and the dots follow it.
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  Array.prototype.forEach.call(document.querySelectorAll(".sh-swipe"), function (swipe) {
    var slides = swipe.parentNode.querySelector(".sh-slides");
    var dots = swipe.querySelectorAll("i");
    function current() { return Math.round(slides.scrollLeft / slides.clientWidth) || 0; }
    slides.addEventListener("scroll", function () {
      for (var i = 0; i < dots.length; i += 1) dots[i].className = i === current() ? "on" : "";
    }, { passive: true });
    swipe.addEventListener("click", function (event) {
      var button = event.target.closest("button");
      if (!button) return;
      var next = (current() + Number(button.getAttribute("data-step")) + dots.length) % dots.length;
      slides.scrollTo({ left: next * slides.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
    });
  });

  if (!search || !count || !empty || !reset) return;
  var category = "all";

  // Same folding as foldSearch() in src/content/studio-catalog.ts.
  function fold(text) {
    return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i");
  }

  function apply() {
    var words = fold(search.value).split(/\s+/).filter(Boolean);
    var shown = 0;
    cards.forEach(function (card) {
      var text = card.getAttribute("data-search");
      var match =
        (category === "all" || card.getAttribute("data-category") === category) &&
        words.every(function (word) { return text.indexOf(word) >= 0; });
      card.hidden = !match;
      if (match) shown += 1;
    });
    var label = shown + " " + count.getAttribute(shown === 1 ? "data-one" : "data-other");
    if (count.textContent !== label) count.textContent = label;
    empty.hidden = shown > 0;
  }

  function choose(next) {
    category = next;
    filters.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-filter") === next));
    });
    apply();
  }

  filters.forEach(function (button) {
    button.addEventListener("click", function () { choose(button.getAttribute("data-filter")); });
  });
  search.addEventListener("input", apply);
  reset.addEventListener("click", function () {
    search.value = "";
    choose("all");
    search.focus();
  });
  // A browser may restore the field's text on back navigation.
  window.addEventListener("pageshow", apply);
})();
