// lof9x: theme, phone menu, copy buttons, and search with filters on the projects and hub pages.
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement;

  const theme = $(".theme"), sync = () => theme && theme.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  theme?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; sync();
    try { localStorage.setItem("lof9x-theme", root.dataset.theme); } catch { /* private window */ }
  });
  sync();

  const top = $(".top"), menu = $(".menu");
  const open = (on) => { top.classList.toggle("open", on); menu.setAttribute("aria-expanded", String(on)); };
  menu?.addEventListener("click", () => open(!top.classList.contains("open")));
  $("#nav")?.addEventListener("click", (e) => { if (e.target.closest("a")) open(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && top?.classList.contains("open")) { open(false); menu.focus(); } });

  const toast = $(".toast"); let timer;
  $$("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    let ok = true;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { ok = false; }
    toast.textContent = ok ? b.dataset.done : b.dataset.copy; toast.classList.add("on");
    clearTimeout(timer); timer = setTimeout(() => toast.classList.remove("on"), ok ? 2000 : 8000);
  }));
  $("[data-print]")?.addEventListener("click", () => print());
  const more = $("[data-more]");
  more?.addEventListener("click", () => { const log = $(".log"), first = $(".late a", log); log.classList.add("all"); more.parentElement.hidden = true; first?.focus(); });

  const find = $("#find");
  if (find) {
    const norm = (v) => v.toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    const items = $$("article[data-q]").map((el) => ({ el, q: norm(el.dataset.q) })), cats = $$("[data-cat]").filter((x) => x.tagName === "BUTTON");
    const boxes = $$(".badges input"), found = $(".found"), none = $(".none"), url = new URLSearchParams(location.search);
    let cat = cats.some((c) => c.dataset.cat === url.get("cat")) ? url.get("cat") : "all", tech = url.get("tech") || "";
    find.value = url.get("q") || tech;
    const run = () => {
      const words = norm(find.value).split(/\s+/).filter(Boolean), want = boxes.filter((b) => b.checked).map((b) => b.value); let n = 0;
      for (const { el, q } of items) {
        const text = tech ? el.dataset.tech?.split("|").includes(tech) : words.every((w) => q.includes(w));
        const ok = text && (cat === "all" || el.dataset.cat === cat) && want.every((b) => el.dataset.b.split(" ").includes(b));
        el.hidden = !ok; if (ok) n++;
      }
      cats.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.cat === cat)));
      found.textContent = `${n} ${found.dataset.word}`; found.hidden = !n; none.hidden = n > 0;
    };
    find.addEventListener("input", () => { tech = ""; run(); });
    cats.forEach((c) => c.addEventListener("click", () => { cat = c.dataset.cat; run(); }));
    boxes.forEach((b) => b.addEventListener("change", run));
    $("[data-reset]").addEventListener("click", () => { cat = "all"; tech = ""; find.value = ""; boxes.forEach((b) => { b.checked = false; }); run(); find.focus(); });
    run();
  }

  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register(new URL("../sw.js", $("script[src*='site.js']").src)).catch(() => {});
})();
