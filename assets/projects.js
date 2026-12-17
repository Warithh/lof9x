/* lof9x — projects filter */
(() => {
  const chips = Array.from(document.querySelectorAll(".fchip"));
  const rows = Array.from(document.querySelectorAll(".proj"));
  const toc = Array.from(document.querySelectorAll(".toc a"));
  const apply = (f) => {
    chips.forEach((c) => c.classList.toggle("on", c.dataset.f === f));
    rows.forEach((r) => { const show = f === "all" || r.dataset.cat === f; r.classList.toggle("hide", !show); if (show) r.classList.add("in"); });
    toc.forEach((a) => a.classList.toggle("dim", f !== "all" && a.dataset.cat !== f));
  };
  chips.forEach((c) => c.addEventListener("click", () => { apply(c.dataset.f); const first = document.querySelector(".proj:not(.hide)"); if (first && scrollY > first.offsetTop) first.scrollIntoView({ behavior: "smooth" }); }));
})();
