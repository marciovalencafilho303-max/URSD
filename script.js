// script.js — Construct Communist landing page
// Página estática: pequenos ajustes de layout conforme o viewport.

(() => {
  const page = document.querySelector(".page");
  const sidebar = document.querySelector(".sidebar");

  function syncLayout() {
    const compact = window.innerWidth <= 760;
    page.dataset.layout = compact ? "compact" : "wide";
    sidebar.dataset.layout = compact ? "compact" : "wide";
  }

  window.addEventListener("resize", syncLayout, { passive: true });
  syncLayout();
})();
