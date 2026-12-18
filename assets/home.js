/* lof9x — Warith Al-Awadi · home v2 interactions */
(() => {
  "use strict";
  const doc = document.documentElement;
  const lang = doc.lang === "en" ? "en" : "ar";
  const ROOT = new URL("../", (document.currentScript && document.currentScript.src) || location.href);
  const LROOT = lang === "en" ? new URL("en/", ROOT) : ROOT;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  doc.classList.remove("no-js");

  const T = {
    ar: {
      copied: "نُسخ البريد ✓", dark: "داكن", light: "فاتح", search: "اكتب أمرًا أو قسمًا…",
      cmds: [
        ["work", "الأعمال المختارة", "#work"], ["projects", "كل المشاريع (19)", "./projects.html"], ["ideas", "مختبر الأفكار", "./projects.html#ideas"], ["expertise", "مجالات الخبرة", "#expertise"],
        ["process", "طريقة العمل", "#process"], ["about", "عن وارث", "#about"],
        ["writing", "الكتابات والتحديثات", "#writing"], ["contact", "تواصل", "#contact"],
        ["copy", "نسخ البريد الإلكتروني", "copy"], ["theme", "تبديل الوضع الفاتح/الداكن", "theme"],
        ["cv", "السيرة المهنية", "./cv.html"], ["hub", "مركز أدوات وتحديثات AI", "./hub.html"],
        ["en", "English version", "./en/"], ["github", "GitHub", "https://github.com/Warithh"],
        ["linkedin", "LinkedIn", "https://www.linkedin.com/in/%D9%88%D8%A7%D8%B1%D8%AB-%D9%85%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B9%D9%88%D8%A7%D8%AF%D9%8A-835836319"]
      ],
      hint: ["↑↓ تنقل", "Enter فتح", "Esc إغلاق"]
    },
    en: {
      copied: "Email copied ✓", dark: "Dark", light: "Light", search: "Type a command or section…",
      cmds: [
        ["work", "Selected work", "#work"], ["projects", "All projects (19)", "./projects.html"], ["ideas", "Ideas lab", "./projects.html#ideas"], ["expertise", "Expertise", "#expertise"],
        ["process", "How I work", "#process"], ["about", "About Warith", "#about"],
        ["writing", "Writing & updates", "#writing"], ["contact", "Contact", "#contact"],
        ["copy", "Copy email address", "copy"], ["theme", "Toggle light / dark", "theme"],
        ["cv", "Résumé / CV", "../cv.html"], ["hub", "AI tools & updates hub", "../hub.html"],
        ["ar", "النسخة العربية", "../"], ["github", "GitHub", "https://github.com/Warithh"],
        ["linkedin", "LinkedIn", "https://www.linkedin.com/in/%D9%88%D8%A7%D8%B1%D8%AB-%D9%85%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B9%D9%88%D8%A7%D8%AF%D9%8A-835836319"]
      ],
      hint: ["↑↓ navigate", "Enter open", "Esc close"]
    }
  }[lang];
  const EMAIL = "warthmohamed99@gmail.com";
  /* every project is one keystroke away in the palette */
  const PJ = [["it-attendance", "IT Attendance", "منصة الحضور والامتحانات", "IT Attendance", "Attendance & exams platform"], ["it-quiz", "IT Quiz", "بنك المعلومات — مسابقات حيّة", "IT Quiz", "Live quiz competitions"], ["it-division", "IT Division Platform", "منصة شعبة تكنولوجيا المعلومات", "IT Division Platform", "IT Division platform"], ["postgraduate", "Postgraduate System", "منظومة إدارة الدراسات العليا", "Postgraduate System", "Postgraduate studies system"], ["lab-keys", "IT Lab Keys", "مفاتيح المختبرات", "IT Lab Keys", "Lab key handover"], ["it-toolkit", "IT Toolkit", "عُدّة مختبرات الحاسوب", "IT Toolkit", "Lab maintenance toolkit"], ["it-circuits", "IT Circuits", "محاكي الدوائر التماثلية والرقمية", "IT Circuits", "Analog & digital circuit simulator"], ["it-8085", "IT 8085", "مختبر المعالج 8085", "IT 8085", "Intel 8085 lab"], ["it-arduino", "IT Arduino", "مختبر أردوينو التفاعلي", "IT Arduino", "Interactive Arduino lab"], ["rafiq", "Rafiq", "رفيق — مساعد ويندوز العربي", "Rafiq", "Arabic desktop AI companion"], ["nabd", "Nabd", "نبض — مساعد رعاية بالكاميرا", "Nabd", "On-device care assistant"], ["speako", "Speako", "سبيكو — محادثة إنجليزية بالصوت", "Speako", "Voice-first English speaking coach"], ["shlon-company", "Shlon Tech Office", "شركة شلون تك الرقمية", "Shlon Tech Office", "A digital AI company"], ["wifi-analyzer", "Wi-Fi Analyzer", "محلل الواي فاي", "Wi-Fi Analyzer", "Wi-Fi analyzer"], ["exam-prep", "Exam Prep Platforms", "منصات التحضير للامتحانات", "Exam Prep Platforms", "Exam preparation platforms"], ["digital-rescuer", "Digital Rescuer", "المنقذ الرقمي", "Digital Rescuer", "Safety game for kids"], ["scratch-booklet", "Scratch Adventures", "كتيب مغامرات سكراتش مع بديع", "Scratch Adventures", "Scratch adventures with Badee"], ["morning-unit", "Morning Unit Planner", "خدّام الوحدة الصباحية", "Morning Unit Planner", "Daily duty roster"], ["telegram-bot", "AI Telegram Assistant", "مساعد ذكاء اصطناعي على تيليجرام", "AI Telegram Assistant", "AI assistant on Telegram"]];
  PJ.forEach((p) => T.cmds.push([p[0] + " " + p[3].toLowerCase() + " " + p[1], lang === "ar" ? `مشروع · ${p[1]} — ${p[2]}` : `Project · ${p[3]} — ${p[4]}`, "./p/" + p[0] + ".html"]));

  /* toast */
  const toast = $(".toast");
  let toastTimer;
  const say = (msg) => { if (!toast) return; toast.textContent = msg; toast.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 1800); };

  /* theme */
  const themeBtn = $("#themeBtn");
  const setTheme = (t) => {
    doc.dataset.theme = t;
    try { localStorage.setItem("lof9x-theme", t); } catch (e) {}
    if (themeBtn) themeBtn.setAttribute("aria-label", t === "dark" ? T.light : T.dark);
    const meta = $('meta[name="theme-color"]'); if (meta) meta.content = t === "dark" ? "#06080f" : "#f6f2ea";
    field && field.recolor();
  };
  const toggleTheme = () => setTheme(doc.dataset.theme === "dark" ? "light" : "dark");
  themeBtn && themeBtn.addEventListener("click", toggleTheme);

  /* copy email */
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); } catch (e) {
      const t = document.createElement("textarea"); t.value = EMAIL; document.body.appendChild(t); t.select(); document.execCommand("copy"); t.remove();
    }
    say(T.copied);
  };
  $$("[data-copy-email]").forEach((b) => b.addEventListener("click", copyEmail));

  /* nav: scrolled state, progress, active link, mobile menu */
  const nav = $(".nav"), bar = $(".progress"), links = $$(".nav-links a[href^='#']");
  const sections = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  const onScroll = () => {
    const y = scrollY, h = document.body.scrollHeight - innerHeight;
    nav && nav.classList.toggle("scrolled", y > 30);
    if (bar) bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
    let cur = null; sections.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s.id; });
    links.forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + cur ? "true" : "false"));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const menuBtn = $("#menuBtn"), navLinks = $(".nav-links");
  menuBtn && menuBtn.addEventListener("click", () => { const o = navLinks.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(o)); });
  navLinks && navLinks.addEventListener("click", (e) => { if (e.target.closest("a")) { navLinks.classList.remove("open"); menuBtn && menuBtn.setAttribute("aria-expanded", "false"); } });

  /* Najaf clock */
  const clock = $("#najafTime");
  if (clock) {
    const fmt = new Intl.DateTimeFormat(lang === "ar" ? "ar-IQ-u-nu-latn" : "en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Baghdad" });
    const tick = () => { clock.textContent = fmt.format(new Date()); };
    tick(); setInterval(tick, 15000);
  }

  /* role rotator */
  const rot = $(".rotator");
  if (rot && !reduce) {
    const items = $$("span", rot); let i = 0;
    setInterval(() => {
      const prev = items[i]; i = (i + 1) % items.length; const next = items[i];
      prev.classList.remove("on"); prev.classList.add("off");
      next.classList.remove("off"); next.classList.add("on");
      setTimeout(() => prev.classList.remove("off"), 700);
    }, 2600);
  }

  /* reveal */
  const io = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  $$(".rv").forEach((el) => io ? io.observe(el) : el.classList.add("in"));

  /* count-up */
  const counters = $$("[data-count]");
  const cio = "IntersectionObserver" in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, end = +el.dataset.count, pad = el.dataset.pad ? +el.dataset.pad : 0;
    if (reduce) { el.firstChild.nodeValue = String(end).padStart(pad, "0"); return; }
    const t0 = performance.now(), dur = 1400;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 4))); el.firstChild.nodeValue = String(v).padStart(pad, "0"); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.4 }) : null;
  counters.forEach((c) => cio && cio.observe(c));

  /* spotlight cards */
  if (fine) $$(".card").forEach((c) => c.addEventListener("pointermove", (e) => {
    const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }));

  /* portrait tilt */
  const arch = $(".arch"), portrait = $(".portrait");
  if (arch && fine && !reduce) {
    portrait.addEventListener("pointermove", (e) => { const r = portrait.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; arch.style.setProperty("--ry", x * 8 + "deg"); arch.style.setProperty("--rx", -y * 8 + "deg"); });
    portrait.addEventListener("pointerleave", () => { arch.style.setProperty("--ry", "0deg"); arch.style.setProperty("--rx", "0deg"); });
  }

  /* magnetic buttons */
  if (fine && !reduce) $$(".btn").forEach((b) => {
    b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`; });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });

  /* footer signature light */
  const sig = $(".signature");
  if (sig && fine) sig.addEventListener("pointermove", (e) => { const r = sig.getBoundingClientRect(); sig.style.setProperty("--sx", e.clientX - r.left + "px"); });

  /* command palette */
  const pal = $(".palette"), input = pal && $("input", pal), list = pal && $("ul", pal);
  let sel = 0, shown = [];
  const run = (c) => {
    close();
    const act = c[2];
    if (act === "copy") return copyEmail();
    if (act === "theme") return toggleTheme();
    if (act.startsWith("#")) { const t = $(act); if (t) { t.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }); return; } location.href = new URL(act, LROOT).href; return; }
    if (act.startsWith("http")) window.open(act, "_blank", "noopener"); else location.href = new URL(act, LROOT).href;
  };
  const render = () => {
    const q = input.value.trim().toLowerCase();
    shown = T.cmds.filter((c) => !q || c[1].toLowerCase().includes(q) || c[0].toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(0, shown.length - 1));
    list.innerHTML = "";
    shown.forEach((c, i) => {
      const li = document.createElement("li"); li.setAttribute("role", "option"); li.setAttribute("aria-selected", String(i === sel));
      li.textContent = c[1]; const s = document.createElement("small"); s.textContent = c[2].startsWith("http") ? "↗" : c[2].startsWith("#") ? c[2] : "⏎"; li.appendChild(s);
      li.addEventListener("click", () => run(c)); li.addEventListener("pointermove", () => { if (sel !== i) { sel = i; render(); } });
      list.appendChild(li);
      if (i === sel) li.scrollIntoView({ block: "nearest" });
    });
  };
  const open = () => { if (!pal) return; pal.classList.add("open"); input.value = ""; sel = 0; render(); setTimeout(() => input.focus(), 20); };
  const close = () => { pal && pal.classList.remove("open"); };
  if (pal) {
    input.placeholder = T.search;
    $(".palette-foot", pal).innerHTML = T.hint.map((h) => `<span>${h}</span>`).join("");
    input.addEventListener("input", () => { sel = 0; render(); });
    pal.addEventListener("click", (e) => { if (e.target === pal) close(); });
    $$("[data-palette]").forEach((b) => b.addEventListener("click", open));
    addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? close() : open(); return; }
      if (!pal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowDown") { e.preventDefault(); sel = (sel + 1) % shown.length; render(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = (sel - 1 + shown.length) % shown.length; render(); }
      else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); run(shown[sel]); }
    });
  }

  /* neural field (hero canvas) */
  const canvas = $("#field");
  var field = null;
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1, pts = [], gold = "240,195,109", cyan = "124,200,255", raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    const readColors = () => {
      const cs = getComputedStyle(doc);
      const hex = (v) => { v = v.trim().replace("#", ""); if (v.length === 3) v = v.split("").map((c) => c + c).join(""); const n = parseInt(v, 16); return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; };
      gold = hex(cs.getPropertyValue("--gold")); cyan = hex(cs.getPropertyValue("--cyan"));
    };
    const build = () => {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(150, (W * H) / 9500));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28, r: Math.random() * 1.6 + 0.5, c: Math.random() < 0.18 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
      const L = 130, L2 = L * L, M = 190;
      for (const p of pts) {
        if (!reduce) { p.x += p.vx; p.y += p.vy; }
        if (p.x < -20) p.x = W + 20; if (p.x > W + 20) p.x = -20; if (p.y < -20) p.y = H + 20; if (p.y > H + 20) p.y = -20;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < M && d > 0.1 && !reduce) { const f = (1 - d / M) * 0.9; p.x += (dx / d) * f; p.y += (dy / d) * f; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < L2) {
            const mx = (a.x + b.x) / 2 - mouse.x, my = (a.y + b.y) / 2 - mouse.y, near = Math.max(0, 1 - Math.hypot(mx, my) / 260);
            ctx.strokeStyle = `rgba(${gold},${(1 - d2 / L2) * (0.1 + near * 0.55)})`; ctx.lineWidth = 0.6 + near * 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        const near = Math.max(0, 1 - Math.hypot(p.x - mouse.x, p.y - mouse.y) / 240);
        ctx.fillStyle = `rgba(${p.c ? cyan : gold},${0.35 + near * 0.65})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r + near * 1.4, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduce && visible) raf = requestAnimationFrame(draw);
    };
    const hero = canvas.parentElement;
    hero.addEventListener("pointermove", (e) => { const r = canvas.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top; if (mouse.x < -999) { mouse.x = mouse.tx; mouse.y = mouse.ty; } });
    hero.addEventListener("pointerleave", () => { mouse.tx = mouse.ty = -9999; });
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (reduce) draw(); }, 150); });
    if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was && !reduce) { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); } }).observe(canvas);
    readColors(); build(); draw();
    field = { recolor() { readColors(); if (reduce) draw(); } };
  }

  /* service worker */
  if ("serviceWorker" in navigator && location.protocol === "https:") addEventListener("load", () => navigator.serviceWorker.register(lang === "en" ? "../sw.js" : "./sw.js", { scope: lang === "en" ? "../" : "./" }).catch(() => {}));
})();
