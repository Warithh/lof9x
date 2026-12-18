/* lof9x — AI hub: updates expander, tools search and filters (v1) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const more = $("[data-more]"), tl = $(".tl");
  if (more && tl) more.addEventListener("click", () => { tl.classList.add("all"); $$(".tl .rv").forEach((x) => x.classList.add("in")); more.parentElement.remove(); });

  const cards = $$(".tool"); if (!cards.length) return;
  const chips = $$(".fchip"), bchips = $$(".bchip"), input = $(".psearch input"), empty = $(".pempty"), count = $(".tcount b");
  const norm = (v) => v.toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  const p = new URLSearchParams(location.search);
  const st = { c: "all", b: new Set(), q: p.get("q") || "" };
  const apply = () => {
    const q = norm(st.q.trim()); let n = 0;
    chips.forEach((x) => x.classList.toggle("on", x.dataset.c === st.c));
    bchips.forEach((x) => x.classList.toggle("on", st.b.has(x.dataset.b)));
    cards.forEach((c) => {
      const bs = c.dataset.b.split(" ");
      const ok = (st.c === "all" || c.dataset.c === st.c) && [...st.b].every((b) => bs.includes(b)) && (!q || norm(c.dataset.q).includes(q));
      c.classList.toggle("hide", !ok); if (ok) n++;
    });
    if (count) count.textContent = n;
    if (empty) empty.hidden = n > 0;
  };
  chips.forEach((x) => x.addEventListener("click", () => { st.c = x.dataset.c; apply(); }));
  bchips.forEach((x) => x.addEventListener("click", () => { st.b.has(x.dataset.b) ? st.b.delete(x.dataset.b) : st.b.add(x.dataset.b); apply(); }));
  if (input) {
    input.value = st.q;
    input.addEventListener("input", () => { st.q = input.value; apply(); });
    addEventListener("keydown", (e) => { if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !$(".palette.open")) { e.preventDefault(); input.focus(); input.scrollIntoView({ block: "center" }); } });
  }
  $$("[data-clear]").forEach((x) => x.addEventListener("click", () => { st.c = "all"; st.b.clear(); st.q = ""; if (input) input.value = ""; apply(); }));
  apply();
})();
