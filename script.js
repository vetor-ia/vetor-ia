/* Vetor Inteligência Aplicada — alternância de tema e menu móvel */
(function () {
  "use strict";

  var root = document.documentElement;
  var KEY = "vetor-theme";
  var toggle = document.getElementById("theme-toggle");

  function current() {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function apply(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (toggle) {
      var label = toggle.querySelector(".theme-label");
      if (label) label.textContent = theme === "light" ? "Tema claro" : "Tema escuro";
      toggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
      toggle.setAttribute("aria-label", theme === "dark" ? "Tema escuro ativo. Alternar para tema claro" : "Tema claro ativo. Alternar para tema escuro");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#F7F8FA" : "#090B0E");
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
  }

  apply(current(), false);

  if (toggle) {
    toggle.addEventListener("click", function () {
      apply(current() === "dark" ? "light" : "dark", true);
    });
  }

  // Sincroniza o tema entre abas
  window.addEventListener("storage", function (e) {
    if (e.key === KEY && (e.newValue === "light" || e.newValue === "dark")) apply(e.newValue, false);
  });

  // Menu móvel
  var menuBtn = document.getElementById("menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.hasAttribute("hidden");
      if (open) menu.removeAttribute("hidden"); else menu.setAttribute("hidden", "");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        menu.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menu");
      });
    });
  }
})();
