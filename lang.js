(function () {
  var knoppen = document.querySelectorAll("[data-lang]");
  if (!knoppen.length) return;

  var panels = document.querySelectorAll("[data-lang-panel]");
  var meta = document.querySelector("meta[name='description']");
  var titles = {
    en: document.documentElement.dataset.titleEn || document.title,
    nl: document.documentElement.dataset.titleNl || document.title
  };
  var descriptions = {
    en: document.documentElement.dataset.descEn || (meta ? meta.getAttribute("content") : ""),
    nl: document.documentElement.dataset.descNl || (meta ? meta.getAttribute("content") : "")
  };

  function geldig(taal) {
    return taal === "nl" ? "nl" : "en";
  }

  function uitUrl() {
    try {
      var q = new URLSearchParams(window.location.search).get("lang");
      if (q === "nl" || q === "en") return q;
    } catch (e) { /* URLSearchParams niet beschikbaar */ }
    return null;
  }

  function uitOpslag() {
    try {
      var t = localStorage.getItem("artikel-taal");
      if (t === "nl" || t === "en") return t;
    } catch (e) { /* opslag niet beschikbaar */ }
    return null;
  }

  function zet(taal) {
    taal = geldig(taal);
    document.documentElement.lang = taal;
    document.title = titles[taal];
    if (meta && descriptions[taal]) meta.setAttribute("content", descriptions[taal]);

    for (var i = 0; i < panels.length; i++) {
      var panel = panels[i];
      var match = panel.getAttribute("data-lang-panel") === taal;
      panel.hidden = !match;
    }

    for (var j = 0; j < knoppen.length; j++) {
      var knop = knoppen[j];
      var actief = knop.getAttribute("data-lang") === taal;
      knop.setAttribute("aria-pressed", actief ? "true" : "false");
    }

    try { localStorage.setItem("artikel-taal", taal); } catch (e) { /* opslag niet beschikbaar */ }

    try {
      var url = new URL(window.location.href);
      if (taal === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", "nl");
      window.history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (e) { /* history niet beschikbaar */ }
  }

  for (var k = 0; k < knoppen.length; k++) {
    knoppen[k].addEventListener("click", function (ev) {
      zet(ev.currentTarget.getAttribute("data-lang"));
    });
  }

  zet(uitUrl() || uitOpslag() || "en");
})();
