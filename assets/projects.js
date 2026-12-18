/* lof9x — projects: category filter, live search, technology filter, lightbox, share, print (v2) */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const ar = document.documentElement.lang !== "en";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const toast = (m) => { const t = $(".toast"); if (!t) return; t.textContent = m; t.classList.add("show"); clearTimeout(toast.k); toast.k = setTimeout(() => t.classList.remove("show"), 1800); };

  /* ---------- list page: category + search + technology ---------- */
  const rows = $$(".proj");
  if (rows.length) {
    const chips = $$(".fchip"), toc = $$(".toc a"), input = $(".psearch input"), empty = $(".pempty"), techBar = $(".tech-on");
    const params = new URLSearchParams(location.search);
    const st = { cat: "all", q: params.get("q") || "", tech: params.get("tech") || "" };
    const norm = (v) => v.toLowerCase().normalize("NFKD").replace(/[\u064B-\u065F\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    const sync = () => {
      const u = new URL(location.href);
      st.q ? u.searchParams.set("q", st.q) : u.searchParams.delete("q");
      st.tech ? u.searchParams.set("tech", st.tech) : u.searchParams.delete("tech");
      history.replaceState(null, "", u);
    };
    const apply = () => {
      const q = norm(st.q.trim()); let n = 0;
      chips.forEach((c) => c.classList.toggle("on", c.dataset.f === st.cat));
      rows.forEach((r) => {
        const techs = $$(".tchip", r).map((b) => b.dataset.tech);
        const show = (st.cat === "all" || r.dataset.cat === st.cat) && (!q || norm(r.dataset.q).includes(q)) && (!st.tech || techs.includes(st.tech));
        r.classList.toggle("hide", !show); if (show) { r.classList.add("in"); n++; }
        $$(".tchip", r).forEach((b) => b.classList.toggle("on", b.dataset.tech === st.tech));
      });
      const vis = new Set(rows.filter((r) => !r.classList.contains("hide")).map((r) => r.id));
      toc.forEach((a) => a.classList.toggle("dim", !vis.has(a.getAttribute("href").slice(1))));
      if (empty) empty.hidden = n > 0;
      if (techBar) { techBar.hidden = !st.tech; $("span", techBar).textContent = st.tech ? (ar ? `المشاريع التي تستخدم ${st.tech}: ${n}` : `Projects using ${st.tech}: ${n}`) : ""; }
      sync();
    };
    const toList = () => { const first = $(".proj:not(.hide)") || empty; const bar = $(".filters-bar"); if (first && bar && scrollY + bar.offsetHeight + 90 > first.getBoundingClientRect().top + scrollY) return; if (first) first.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); };
    chips.forEach((c) => c.addEventListener("click", () => { st.cat = c.dataset.f; apply(); toList(); }));
    if (input) {
      input.value = st.q;
      input.addEventListener("input", () => { st.q = input.value; apply(); });
      input.addEventListener("keydown", (e) => { if (e.key === "Escape") { input.value = ""; st.q = ""; apply(); input.blur(); } });
      addEventListener("keydown", (e) => { if (e.key === "/" && !/input|textarea/i.test(document.activeElement.tagName) && !$(".palette.open")) { e.preventDefault(); input.focus(); } });
    }
    $$(".tchip").forEach((b) => b.addEventListener("click", () => { st.tech = st.tech === b.dataset.tech ? "" : b.dataset.tech; apply(); if (st.tech) toList(); }));
    $$("[data-clear]").forEach((b) => b.addEventListener("click", () => { st.cat = "all"; st.q = ""; st.tech = ""; if (input) input.value = ""; apply(); }));
    apply();
    if (st.q || st.tech) setTimeout(toList, 300);
  }

  /* ---------- lightbox ---------- */
  const lbLinks = $$("[data-lb]");
  if (lbLinks.length) {
    const box = document.createElement("div");
    box.className = "lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true");
    box.innerHTML = `<button class="lb-x" type="button" aria-label="${ar ? "إغلاق" : "Close"}">✕</button><button class="lb-nav lb-p" type="button" aria-label="${ar ? "السابق" : "Previous"}">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lb-nav lb-n" type="button" aria-label="${ar ? "التالي" : "Next"}">›</button>`;
    document.body.appendChild(box);
    const img = $("img", box), cap = $("figcaption", box);
    let i = 0, last = null;
    const visible = () => lbLinks.filter((a) => !a.closest(".hide"));
    const show = (k) => { const v = visible(); if (!v.length) return; i = (k + v.length) % v.length; img.src = v[i].getAttribute("href"); img.alt = cap.textContent = v[i].dataset.lb; $$(".lb-nav", box).forEach((b) => (b.hidden = v.length < 2)); };
    const open = (a) => { last = a; show(visible().indexOf(a)); box.classList.add("open"); document.body.style.overflow = "hidden"; $(".lb-x", box).focus(); };
    const close = () => { box.classList.remove("open"); document.body.style.overflow = ""; if (last) last.focus(); };
    lbLinks.forEach((a) => a.addEventListener("click", (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); open(a); }));
    $(".lb-x", box).addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box || e.target.tagName === "FIGURE") close(); });
    const step = (d) => show(i + d);
    $(".lb-p", box).addEventListener("click", () => step(-1));
    $(".lb-n", box).addEventListener("click", () => step(1));
    addEventListener("keydown", (e) => {
      if (!box.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(i + 1);
      else if (e.key === "ArrowLeft") show(i - 1);
    });
  }

  /* ---------- share + print ---------- */
  $$("[data-copy-link]").forEach((b) => b.addEventListener("click", async () => {
    const url = b.dataset.copyLink;
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: document.title, url }); return; } catch (e) { /* fall through */ } }
    try { await navigator.clipboard.writeText(url); } catch (e) { const t = document.createElement("textarea"); t.value = url; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove(); }
    toast(ar ? "نُسخ الرابط ✓" : "Link copied ✓");
  }));
  $$("[data-print]").forEach((b) => b.addEventListener("click", () => {
    $$(".proj.hide").forEach((r) => r.classList.add("print-skip"));
    $$("img[loading=lazy]").forEach((im) => (im.loading = "eager"));
    $$(".rv").forEach((el) => el.classList.add("in"));
    setTimeout(() => print(), 350);
  }));
})();
