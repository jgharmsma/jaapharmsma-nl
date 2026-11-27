(function () {
  var knop = document.getElementById("themaknop");
  if (!knop) return;
  function donker() {
    var t = document.documentElement.dataset.theme;
    if (t === "dark") return true;
    if (t === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function label() {
    var tekst = donker() ? "Switch to light theme" : "Switch to dark theme";
    knop.setAttribute("aria-label", tekst);
    knop.setAttribute("title", tekst);
  }
  knop.addEventListener("click", function () {
    var nieuw = donker() ? "light" : "dark";
    document.documentElement.dataset.theme = nieuw;
    try { localStorage.setItem("thema", nieuw); } catch (e) { /* opslag niet beschikbaar */ }
    label();
  });
  label();
})();
