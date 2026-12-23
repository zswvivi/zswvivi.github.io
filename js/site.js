/* Theme persistence & toggle (light / dark), zero external dependencies */
(function () {
  var STORAGE_KEY = "site-theme";
  var root = document.documentElement;

  function getPreferredTheme() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {}
    }
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      var isDark = theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      var toLight = btn.getAttribute("data-label-light") || "Switch to light mode";
      var toDark = btn.getAttribute("data-label-dark") || "Switch to dark mode";
      btn.setAttribute("aria-label", isDark ? toLight : toDark);
      btn.setAttribute("title", isDark ? toLight : toDark);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var current = root.getAttribute("data-theme") || getPreferredTheme();
    applyTheme(current, false);

    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = (root.getAttribute("data-theme") || getPreferredTheme()) === "dark" ? "light" : "dark";
        applyTheme(next, true);
      });
    }
  });
})();
