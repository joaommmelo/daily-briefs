/* Inlined into the <head> of every shell and brief page, before any stylesheet,
   so the stored theme is on <html> before first paint. "system" is the absence
   of a stored choice: CSS then follows prefers-color-scheme on its own. */
(function () {
  var KEY = "brief:theme";
  var root = document.documentElement;

  function read() {
    try {
      var stored = localStorage.getItem(KEY);
      return stored === "light" || stored === "dark" ? stored : "system";
    } catch (err) {
      return "system";
    }
  }

  function apply(mode) {
    var forced = mode === "light" || mode === "dark";
    if (forced) root.setAttribute("data-theme", mode);
    else root.removeAttribute("data-theme");
    var metas = document.querySelectorAll('meta[name="theme-color"]');
    for (var i = 0; i < metas.length; i++) {
      var meta = metas[i];
      meta.setAttribute("content", meta.getAttribute("data-" + (forced ? mode : meta.getAttribute("data-scheme"))));
    }
  }

  function save(mode) {
    try {
      if (mode === "system") localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, mode);
    } catch (err) { /* storage blocked: the choice lasts for this page only */ }
    apply(mode);
  }

  apply(read());
  window.briefTheme = { read: read, apply: apply, save: save };
  // another tab or the shell changed it: follow along
  window.addEventListener("storage", function (event) {
    if (event.key === KEY || event.key === null) apply(read());
  });
})();
