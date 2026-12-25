/* Highlight the section currently being read. The contents stay in the page. */
(function () {
  function init() {
    const nav = document.querySelector(".page-toc");
    if (!nav) return;
    const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    let activeIndex = -1;
    let queued = false;
    function highlight() {
      queued = false;
      const top = 96;
      let current = 0;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= top) current = index;
      });
      const root = document.documentElement;
      if (window.scrollY + window.innerHeight >= root.scrollHeight - 4 && root.scrollHeight > window.innerHeight) {
        current = sections.length - 1;
      }
      if (current === activeIndex) return;
      activeIndex = current;
      links.forEach((link, index) => {
        link.classList.toggle("is-active", index === current);
        if (index === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
      const sidebar = nav.closest(".toc-sidebar");
      const link = links[current];
      if (sidebar && link && sidebar.scrollHeight > sidebar.clientHeight) {
        const outer = sidebar.getBoundingClientRect();
        const inner = link.getBoundingClientRect();
        if (inner.top < outer.top) sidebar.scrollTop -= outer.top - inner.top;
        else if (inner.bottom > outer.bottom) sidebar.scrollTop += inner.bottom - outer.bottom;
      }
    }
    function schedule() {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(highlight);
      }
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    window.addEventListener("load", schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    schedule();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();
})();
