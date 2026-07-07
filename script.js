(function () {
  var catalog = document.getElementById("catalog");
  var searchEl = document.getElementById("search");
  var hintEl = document.getElementById("searchHint");
  var emptyEl = document.getElementById("emptyState");
  var countEl = document.getElementById("resourceCount");

  var RES = window.RESOURCES || [];
  var CATS = window.CATEGORIES || [];
  countEl.textContent = RES.length + " resources, all free to reuse.";

  function esc(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function highlight(text, q) {
    var safe = esc(text);
    if (!q) return safe;
    var re = new RegExp("(" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
    return safe.replace(re, "<mark>$1</mark>");
  }

  function pageLabel(n) { return n + (n === 1 ? " page" : " pages"); }

  function render(q) {
    q = (q || "").trim();
    var ql = q.toLowerCase();
    catalog.innerHTML = "";
    var shown = 0;

    CATS.forEach(function (cat) {
      var items = RES.filter(function (r) {
        if (r.cat !== cat.name) return false;
        if (!ql) return true;
        return (r.title + " " + r.desc + " " + r.cat).toLowerCase().indexOf(ql) !== -1;
      });
      if (!items.length) return;
      shown += items.length;

      var section = document.createElement("section");
      section.className = "category";
      var head = '<div class="cat-head"><h2>' + esc(cat.name) + "</h2>" +
        '<span class="cat-note">' + esc(cat.note) + "</span></div>";
      var cards = items.map(function (r) {
        return '<article class="card">' +
          "<h3>" + highlight(r.title, q) + "</h3>" +
          "<p>" + highlight(r.desc, q) + "</p>" +
          '<div class="meta">' +
          '<span class="pages">' + pageLabel(r.pages) + "</span>" +
          '<span class="links">' +
          '<a class="open" href="resources/' + encodeURIComponent(r.file) + '" target="_blank" rel="noopener">Open</a>' +
          '<a class="dl" href="resources/' + encodeURIComponent(r.file) + '" download>Download</a>' +
          "</span></div></article>";
      }).join("");
      section.innerHTML = head + '<div class="cards">' + cards + "</div>";
      catalog.appendChild(section);
    });

    emptyEl.hidden = shown !== 0;
    if (!ql) {
      hintEl.textContent = "";
    } else {
      hintEl.textContent = shown + (shown === 1 ? " resource matches " : " resources match ") + '"' + q + '"';
    }
  }

  searchEl.addEventListener("input", function () { render(searchEl.value); });
  render("");
})();
