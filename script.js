// script.js — Construct Communist landing page
(() => {
  const page = document.querySelector(".page");
  const sidebar = document.querySelector(".sidebar");

  function updateLayout() {
    const mode = window.matchMedia("(max-width: 760px)").matches ? "compact" : "wide";
    page.dataset.layout = mode;
    sidebar.dataset.layout = mode;
  }

  updateLayout();
  window.addEventListener("resize", updateLayout, { passive: true });
})();
