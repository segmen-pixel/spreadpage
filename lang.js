// 日本語と英語のどちらか一方だけを出す。URL の #ja / #en が優先、無ければブラウザの言語 (日本語以外は英語)。
// スクリプトが動かないときは、両方が並んだまま読める。
(function () {
  var sections = document.querySelectorAll("section[lang]");
  var links = document.querySelectorAll("nav.lang a");
  function pick() {
    var hash = location.hash.slice(1);
    var first = ((navigator.languages && navigator.languages[0]) || navigator.language || "en").toLowerCase();
    var want = hash === "ja" || hash === "en" ? hash : first.indexOf("ja") === 0 ? "ja" : "en";
    document.documentElement.lang = want;
    document.documentElement.classList.add("one-lang");
    sections.forEach(function (s) { s.hidden = s.lang !== want; });
    links.forEach(function (a) {
      if (a.hash.slice(1) === want) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  }
  pick();
  addEventListener("hashchange", function () { pick(); scrollTo(0, 0); });
})();
