// Progressive enhancement: the full catalog is already in the HTML and works with
// JavaScript disabled. This only filters the visible cards as you type.
(function () {
  var searchEl = document.getElementById("search");
  var hintEl = document.getElementById("searchHint");
  var emptyEl = document.getElementById("emptyState");
  if (!searchEl) return;

  var cards = Array.prototype.slice.call(document.querySelectorAll(".card"));
  var sections = Array.prototype.slice.call(document.querySelectorAll(".category"));

  function apply() {
    var q = searchEl.value.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var hay = card.getAttribute("data-search") || "";
      var match = !q || hay.indexOf(q) !== -1;
      card.hidden = !match;
      if (match) shown++;
    });

    // Hide a category heading when all of its cards are filtered out.
    sections.forEach(function (sec) {
      var visible = sec.querySelectorAll(".card:not([hidden])").length;
      sec.hidden = visible === 0;
    });

    emptyEl.hidden = shown !== 0;
    if (!q) {
      hintEl.textContent = "";
    } else {
      hintEl.textContent = shown + (shown === 1 ? " resource matches " : " resources match ") + '"' + searchEl.value.trim() + '"';
    }
  }

  searchEl.addEventListener("input", apply);
  apply();
})();
