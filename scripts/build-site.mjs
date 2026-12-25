// Builds the static pages from data/ and blog/. Run: node scripts/build-site.mjs
// Pages: home, projects, one page per project, AI hub, profile, cv, cases, blog, 404 and the sitemap, in Arabic and English.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://warithh.github.io/lof9x/";
const V = "8";
const LINKEDIN = "https://www.linkedin.com/in/%D9%88%D8%A7%D8%B1%D8%AB-%D9%85%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B9%D9%88%D8%A7%D8%AF%D9%8A-835836319";
const EMAIL = "warthmohamed99@gmail.com";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const json = (f) => JSON.parse(read(f));
const esc = (s) => String(s ?? "").replace(/&(?!(?:amp|lt|gt|quot|#\d+);)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const written = [];
function write(file, html) {
  const to = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.writeFileSync(to, html.replace(/\r\n/g, "\n"));
  written.push(file);
}

const projects = json("data/site-projects.json");
const byId = Object.fromEntries(projects.map((p) => [p.id, p]));
const updates = json("data/updates.json").map((u) => ({ ...u, at: new Date(u.date + " UTC") })).sort((a, b) => b.at - a.at);
const tools = json("data/tools.json");
const now = json("data/now.json");
const posts = json("blog/posts.json");
const cases = json("data/cases.json");

const CARD = '<script src="{up}assets/maker-card.js" defer></script>';

/* Text */
const L = {
  ar: {
    dir: "rtl", name: "وارث العوادي", full: "وارث محمد العوادي", other: "Warith Al-Awadi", swap: "English", skip: "إلى المحتوى", theme: "المظهر الداكن", menu: "القائمة",
    nav: [["projects", "المشاريع"], ["about", "نبذة"], ["hub", "مركز AI"], ["cv", "السيرة"], ["contact", "تواصل"]],
    role: ["أستاذ جامعي", "مطوّر برمجيات"],
    intro: "أدرّس في الكلية التقنية الهندسية في النجف، وأبني الأنظمة التي تعمل بها: الحضور والامتحانات والمختبرات والدراسات العليا، ومحاكيات يتدرّب عليها الطلبة دون إنترنت.",
    waw: "أول حرف من اسمي، وحرف العطف بين العملين.",
    see: "شاهد المشاريع", write: "راسلني",
    liveH: "افتحها الآن", liveP: "مواقع منشورة تعمل من المتصفح مباشرة.", open: "افتح الموقع", details: "كيف بُني",
    insideH: "تعمل داخل الكلية", insideP: "أنظمة يستخدمها الكادر والطلبة. الكود خاص، وأعرضها عند الطلب.",
    allH: "كل المشاريع", allP: `${projects.length} مشروعًا، ولكل واحد صفحة تشرح المشكلة والحل وما بداخله.`, allLink: "تصفّح المشاريع بالصور",
    aboutH: "نبذة", about: ["أنا وارث محمد العوادي، خريج هندسة تقنيات شبكات الحاسوب، وأستاذ في الكلية التقنية الهندسية في النجف.", "أبدأ من القاعة والمكتب قبل الأداة: من يعاني، وأين يضيع الوقت. ثم أبني نسخة تعمل، وأطلقها داخل الكلية، وأحسّنها من الاستخدام الفعلي. وأشارك ما أتعلمه عن أدوات الذكاء الاصطناعي في مركز lof9x وقناة شلون تك."],
    facts: [["العمل", "أستاذ جامعي، ومطوّر برمجيات وحلول ذكاء اصطناعي"], ["المؤسسة", "الكلية التقنية الهندسية، النجف"], ["التخصص", "هندسة تقنيات شبكات الحاسوب"], ["الأدوات", "Python, Flask, FastAPI, TypeScript, React, Flutter, Firebase"], ["اللغات", "العربية والإنجليزية"]],
    cvLink: "السيرة المهنية", profLink: "الملف المهني", photo: "وارث محمد العوادي، أستاذ جامعي ومطوّر برمجيات",
    writeH: "كتابات", writeP: "ملاحظات عن نماذج وأدوات الذكاء الاصطناعي كما أستخدمها في الكلية.", newsH: "آخر ما صدر", newsAll: "كل التحديثات ودليل الأدوات", source: "المصدر",
    contactH: "لنبنِ شيئًا يبقى", contactP: "لديك فكرة لمنصة تعليمية، أو نظام لمؤسستك، أو عمل متكرر تريد أتمتته؟ اكتب لي.", copy: "نسخ البريد", copied: "نُسخ", vcf: "احفظ جهة الاتصال", qr: "رمز QR لموقع وارث العوادي",
    foot: "وارث محمد العوادي، النجف", footNav: [["cv", "السيرة"], ["profile", "الملف المهني"], ["cases", "دراسات الحالة"], ["hub", "مركز AI"], ["feed", "RSS"]],
    cats: { edu: "التعليم والامتحانات", college: "أنظمة الكلية", lab: "المحاكيات والمختبرات", ai: "الذكاء الاصطناعي", tools: "أدوات وأتمتة", kids: "مبادرات للأطفال" },
    problem: "المشكلة", does: "ما يفعله", inside: "من الداخل", tech: "التقنيات", state: "الحالة", kind: "النوع", maker: "المطوّر", liveL: "الموقع", codeL: "الكود", codePrivate: "خاص، ويُعرض عند الطلب", codeOpen: "مفتوح على GitHub", caseL: "دراسة الحالة",
    prev: "السابق", next: "التالي", near: "مشاريع قريبة", share: "شارك", copyLink: "نسخ الرابط", want: "تريد نظامًا مثل هذا لمؤسستك؟", talk: "لنتحدث",
    searchP: "ابحث باسم مشروع أو تقنية", all: "الكل", none: "لا مشروع يطابق بحثك.", reset: "عرض الكل", print: "حفظ PDF", found: "مشروعًا",
    ideasH: "ما أفكر ببنائه", ideasP: "أفكار تربط المشاريع الحالية ببعضها. لم تُبنَ بعد.",
  },
  en: {
    dir: "ltr", name: "Warith Al-Awadi", full: "Warith Mohammed Al-Awadi", other: "وارث العوادي", swap: "العربية", skip: "Skip to content", theme: "Dark theme", menu: "Menu",
    nav: [["projects", "Projects"], ["about", "About"], ["hub", "AI hub"], ["cv", "CV"], ["contact", "Contact"]],
    role: ["University lecturer", "software developer"],
    intro: "I teach at the Engineering Technical College in Najaf, and I build the systems it runs on: attendance, exams, labs and graduate studies, plus simulators students can practise with offline.",
    waw: "The first letter of my name. In Arabic it also means “and”.",
    see: "See the projects", write: "Write to me",
    liveH: "Open them now", liveP: "Published sites that run straight from the browser.", open: "Open the site", details: "How it is built",
    insideH: "Running inside the college", insideP: "Used by staff and students. The code is private, and I demo it on request.",
    allH: "Every project", allP: `${projects.length} projects. Each has a page with the problem, the solution and what is inside.`, allLink: "Browse them with pictures",
    aboutH: "About", about: ["I'm Warith Mohammed Al-Awadi, a computer network technology engineering graduate and a lecturer at the Engineering Technical College in Najaf, Iraq.", "I start from the classroom and the office before the tool: who struggles, and where does the time go? Then I build a working version, launch it inside the college and improve it from real use. I share what I learn about AI tools in the lof9x hub and on the Shlon Tech channel."],
    facts: [["Work", "University lecturer, software and AI solutions developer"], ["Institution", "Engineering Technical College, Najaf"], ["Field", "Computer network technology engineering"], ["Tools", "Python, Flask, FastAPI, TypeScript, React, Flutter, Firebase"], ["Languages", "Arabic and English"]],
    cvLink: "CV", profLink: "Full profile", photo: "Warith Al-Awadi, university lecturer and software developer",
    writeH: "Writing", writeP: "Notes on AI models and tools, as I use them at the college.", newsH: "Latest releases", newsAll: "All updates and the tools directory", source: "Source",
    contactH: "Let's build something that lasts", contactP: "Have an idea for an education platform, a system for your institution, or a repeated task you want automated? Write to me.", copy: "Copy email", copied: "Copied", vcf: "Save my contact", qr: "QR code for Warith Al-Awadi's site",
    foot: "Warith Mohammed Al-Awadi, Najaf", footNav: [["cv", "CV"], ["profile", "Profile"], ["cases", "Case studies"], ["hub", "AI hub"], ["feed", "RSS"]],
    cats: { edu: "Teaching and exams", college: "College systems", lab: "Simulators and labs", ai: "AI products", tools: "Tools and automation", kids: "For children" },
    problem: "The problem", does: "What it does", inside: "Inside", tech: "Built with", state: "Status", kind: "Type", maker: "Developer", liveL: "Site", codeL: "Code", codePrivate: "Private, demo on request", codeOpen: "Open on GitHub", caseL: "Case study",
    prev: "Previous", next: "Next", near: "Related projects", share: "Share", copyLink: "Copy link", want: "Want a system like this for your institution?", talk: "Let's talk",
    searchP: "Search by project or technology", all: "All", none: "No project matches your search.", reset: "Show all", print: "Save as PDF", found: "projects",
    ideasH: "What I'm thinking of building", ideasP: "Ideas that connect the current projects. Not built yet.",
  },
};
const IDEAS = json("data/ideas.json");
/* Older copy joined names with dashes; the pages use plain punctuation. */
const tidy = (s, l) => String(s).replace(/`/g, "").replace(/\s+—\s+/g, l === "ar" ? "، " : ", ");
const cap = (p, l) => p[l].sub && p[l].sub !== p[l].name ? tidy(p[l].sub, l) : "";

/* Shell */
function urls(page) {
  // page: path without language, e.g. "", "projects.html", "p/rafiq.html"
  return { ar: SITE + page, en: SITE + "en/" + page };
}
function shell({ l, page, title, desc, body, og, type = "website", ld, cls = "", noindex, only, scripts = "" }) {
  const t = L[l], depth = (l === "en" ? 1 : 0) + page.split("/").length - 1, up = depth ? "../".repeat(depth) : "./";
  const home = l === "en" ? up + "en/" : up, u = urls(page), self = only ? SITE + page : u[l];
  const href = { projects: home + "projects.html", about: home + "#about", hub: home + "hub.html", cv: home + "cv.html", contact: home + "#contact", profile: home + "profile.html", cases: home + "cases/", feed: up + "feed.xml" };
  const swap = only ? (l === "ar" ? up + "en/" : up) : (l === "ar" ? up + "en/" + page : up + page);
  const image = SITE + (og || `assets/og/og-${l}.png`);
  const here = page.split("/").pop().split(".")[0];
  const html = `<!doctype html>
<html lang="${l}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="author" content="Warith Al-Awadi, وارث محمد العوادي">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1"}">
<meta name="theme-color" content="#ff6238">
<link rel="canonical" href="${self}">
${only ? "" : `<link rel="alternate" hreflang="ar" href="${u.ar}">
<link rel="alternate" hreflang="en" href="${u.en}">
<link rel="alternate" hreflang="x-default" href="${u.ar}">
`}<link rel="alternate" type="application/rss+xml" title="Warith Al-Awadi, AI updates" href="${SITE}feed.xml">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Warith Al-Awadi">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${self}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${l === "ar" ? "ar_IQ" : "en_US"}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/favicon.svg" type="image/svg+xml">
<link rel="icon" href="${up}assets/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${up}assets/apple-touch-icon.png">
<link rel="manifest" href="${up}manifest.webmanifest">
<link rel="me" href="https://github.com/Warithh"><link rel="me" href="${LINKEDIN}">
<link rel="preload" href="${up}assets/fonts/rubik-${l === "ar" ? "arabic" : "latin"}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}assets/site.css?v=${V}">
<script>try{var t=localStorage.getItem("lof9x-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script>
${ld ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": ld }).replace(/</g, "\\u003c")}</script>\n` : ""}</head>
<body${cls ? ` class="${cls}"` : ""}>
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${home}">${WAW}<span>${t.name}</span></a>
<button class="menu" type="button" aria-expanded="false" aria-controls="nav">${t.menu}</button>
<nav id="nav" aria-label="${t.menu}">${t.nav.map(([k, v]) => `<a href="${href[k]}"${k === here ? ' aria-current="page"' : ""}>${v}</a>`).join("")}<a class="swap" href="${swap}" lang="${l === "ar" ? "en" : "ar"}" hreflang="${l === "ar" ? "en" : "ar"}">${t.swap}</a></nav>
<button class="theme" type="button" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg><span class="sr">${t.theme}</span></button>
</div></header>
<main id="main" tabindex="-1">
${body({ up, home, href, t, l })}
</main>
<footer class="foot"><div class="wrap"><p>© 2026 ${t.foot}</p><nav aria-label="footer">${t.footNav.map(([k, v]) => `<a href="${href[k]}">${v}</a>`).join("")}</nav></div></footer>
<div class="toast" role="status" aria-live="polite"></div>
<script src="${up}assets/site.js?v=${V}" defer></script>${scripts.replaceAll("{up}", up)}
</body>
</html>
`;
  write((l === "en" && !only ? "en/" : "") + (page === "" ? "index.html" : page.endsWith("/") ? page + "index.html" : page), html);
}
const WAW = `<svg class="waw" viewBox="0 0 120 120" aria-hidden="true"><circle cx="66" cy="40" r="22" fill="none" stroke="currentColor" stroke-width="16"/><path d="M88 40C88 84 66 102 28 104" fill="none" stroke="currentColor" stroke-width="16" stroke-linecap="round"/></svg>`;
const pic = (up, id, alt, extra = 'loading="lazy"') => `<img src="${up}assets/w/${id}.webp" alt="${esc(alt)}" width="1000" height="900" decoding="async" ${extra}>`;
const PERSON = (l) => ({ "@type": "Person", "@id": SITE + "#person", name: L[l].full, url: SITE });
const crumbs = (l, items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

/* Home */
for (const l of ["ar", "en"]) {
  const t = L[l], live = ["exam-prep", "it-8085", "takleef", "it-division"].map((i) => byId[i]), inside = ["it-attendance", "it-quiz", "postgraduate", "lab-keys"].map((i) => byId[i]);
  shell({
    l, page: "", cls: "home", type: "profile",
    title: l === "ar" ? "وارث العوادي | Warith Al-Awadi، أستاذ جامعي ومطوّر برمجيات" : "Warith Al-Awadi (وارث العوادي), university lecturer and software developer",
    desc: l === "ar" ? "وارث محمد العوادي (Warith Al-Awadi) أستاذ جامعي ومطوّر برمجيات وحلول ذكاء اصطناعي في الكلية التقنية الهندسية النجف، العراق. يبني منصات تعليمية وأنظمة امتحانات ومحاكيات تعمل فعليًا داخل الكلية."
      : "Warith Al-Awadi (وارث محمد العوادي) is a university lecturer and software and AI solutions developer at Al-Najaf Engineering Technical College, Iraq. He builds education platforms, exam systems and simulators used every day.",
    ld: [{
      ...PERSON(l), alternateName: ["وارث محمد العوادي", "وارث العوادي", "Warith Al-Awadi", "Warith Mohammed Al-Awadi", "Warith Alawadi", "lof9x"], image: SITE + "assets/portrait-800.jpg", email: "mailto:" + EMAIL,
      jobTitle: l === "ar" ? ["أستاذ جامعي", "مطوّر برمجيات", "مهندس حلول ذكاء اصطناعي"] : ["University lecturer", "Software developer", "AI solutions engineer"],
      worksFor: { "@type": "CollegeOrUniversity", name: "Al-Najaf Engineering Technical College", alternateName: "الكلية التقنية الهندسية النجف", address: { "@type": "PostalAddress", addressLocality: "Najaf", addressCountry: "IQ" } },
      address: { "@type": "PostalAddress", addressLocality: "Najaf", addressCountry: "IQ" }, nationality: { "@type": "Country", name: "Iraq" }, knowsLanguage: ["ar", "en"],
      knowsAbout: ["Software Engineering", "Artificial Intelligence", "Educational Technology", "Exam Platforms", "Computer Networks", "Flutter", "Firebase", "Workflow Automation"],
      sameAs: ["https://github.com/Warithh", LINKEDIN, "https://www.instagram.com/lof9x", "https://www.instagram.com/shlon.tech", "https://t.me/lof99", SITE + "en/", SITE + "profile.html"],
    }, { "@type": "ProfilePage", "@id": urls("")[l] + "#page", url: urls("")[l], inLanguage: l, mainEntity: { "@id": SITE + "#person" }, isPartOf: { "@id": SITE + "#website" } },
    { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "Warith Al-Awadi", alternateName: ["lof9x", "وارث العوادي"], inLanguage: ["ar", "en"], publisher: { "@id": SITE + "#person" } }],
    body: ({ up, home, href }) => `<section class="hero"><div class="wrap">
<div class="hero-text">
<h1>${l === "ar" ? "وارث <br>العوادي" : "Warith <br><span class=\"nw\">Al-Awadi</span>"}</h1>
<p class="role">${t.role[0]} <b>${l === "ar" ? "و" : "&amp;"}</b> ${t.role[1]}</p>
<p class="intro">${t.intro}</p>
<p class="acts"><a class="btn" href="${href.projects}">${t.see}</a><a class="btn line" href="#contact">${t.write}</a></p>
</div>
<figure class="letter">
<svg viewBox="0 0 600 720" role="img" aria-label="${esc(t.photo)}"><defs><clipPath id="eye"><circle cx="330" cy="236" r="168"/></clipPath></defs>
<image href="${up}assets/portrait-800.webp" x="142" y="28" width="376" height="502" clip-path="url(#eye)" preserveAspectRatio="xMidYMin slice"/>
<circle cx="330" cy="236" r="196" fill="none" stroke="currentColor" stroke-width="64"/><path d="M526 236C526 516 384 668 84 676" fill="none" stroke="currentColor" stroke-width="64" stroke-linecap="round"/></svg>
<figcaption>${t.waw}</figcaption>
</figure>
</div></section>

<section class="wrap part"><header><h2>${t.liveH}</h2><p>${t.liveP}</p></header>
<div class="live">${live.map((p) => `<article><a class="shot" href="${p.live}" tabindex="-1" aria-hidden="true">${pic(up, p.id, "")}</a><h3>${esc(p[l].name)}${cap(p, l) && l === "ar" ? `<small>${esc(cap(p, l))}</small>` : ""}</h3><p>${esc(tidy(p[l].tag, l))}</p><p class="links"><a href="${p.live}">${t.open}<span class="sr"> ${esc(p[l].name)}</span></a><a href="${home}p/${p.id}.html">${t.details}<span class="sr"> ${esc(p[l].name)}</span></a></p></article>`).join("\n")}</div></section>

<section class="band"><div class="wrap part"><header><h2>${t.insideH}</h2><p>${t.insideP}</p></header>
<div class="inside">${inside.map((p) => `<a href="${home}p/${p.id}.html">${pic(up, p.id, "")}<span><strong>${esc(p[l].name)}</strong><span>${esc(tidy(p[l].tag, l))}</span></span></a>`).join("\n")}</div></div></section>

<section class="wrap part" id="work"><header><h2>${t.allH}</h2><p>${t.allP}</p></header>
<div class="ledger">${Object.entries(t.cats).map(([c, label]) => `<section><h3>${label}</h3><ul>${projects.filter((p) => p.cat === c).map((p) => `<li><a href="${home}p/${p.id}.html"><strong>${esc(p[l].name)}</strong><span>${esc(cap(p, l))}</span><em>${esc(tidy(p[l].status, l))}</em></a></li>`).join("")}</ul></section>`).join("\n")}</div>
<p class="acts"><a class="btn" href="${href.projects}">${t.allLink}</a></p></section>

<section class="band" id="about"><div class="wrap part about"><h2>${t.aboutH}</h2><div>${t.about.map((x) => `<p>${x}</p>`).join("")}<p class="acts"><a class="btn line" href="${href.cv}">${t.cvLink}</a><a class="btn line" href="${href.profile}">${t.profLink}</a></p></div>
<dl>${t.facts.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></section>

<section class="wrap part" id="writing"><header><h2>${t.writeH}</h2><p>${t.writeP}</p></header>
<div class="write"><ul class="posts">${posts.slice(0, 3).map((p) => `<li><a href="${up}${postPage(p)}${l === "ar" ? "#ar" : "#en"}"><strong>${esc(tidy(p.title[l], l))}</strong><span>${esc(tidy(p.excerpt[l], l))}</span></a></li>`).join("")}</ul>
<div class="news"><h3>${t.newsH}</h3><ul>${updates.slice(0, 4).map((u) => `<li><a href="${u.link}" target="_blank" rel="noopener">${esc(tidy(u.title[l], l))}</a><time datetime="${iso(u.at)}">${day(u.at, l)}</time></li>`).join("")}</ul><p><a href="${href.hub}#updates">${t.newsAll}</a></p></div></div></section>

<section class="contact" id="contact"><div class="wrap"><div><h2>${t.contactH}</h2><p>${t.contactP}</p>
<p class="mail"><a href="mailto:${EMAIL}">${EMAIL}</a><button type="button" class="btn line" data-copy="${EMAIL}" data-done="${t.copied}">${t.copy}</button></p>
<p class="links"><a href="${LINKEDIN}" rel="me">LinkedIn</a><a href="https://github.com/Warithh" rel="me">GitHub</a><a href="https://t.me/lof99" rel="me">Telegram</a><a href="https://www.instagram.com/lof9x" rel="me">Instagram</a></p></div>
<div class="qr"><img src="${up}assets/qr-site.svg" alt="${t.qr}" width="150" height="150" loading="lazy"><a href="${up}assets/warith-al-awadi.vcf" download>${t.vcf}</a></div></div></section>`,
  });
}

/* Projects */
for (const l of ["ar", "en"]) {
  const t = L[l];
  shell({
    l, page: "projects.html", og: `assets/og/og-projects-${l}.png`,
    title: l === "ar" ? `مشاريع وارث العوادي: ${projects.length} مشروعًا في التعليم وأنظمة الكلية والمحاكيات` : `Projects by Warith Al-Awadi: ${projects.length} education, college-system and simulator builds`,
    desc: l === "ar" ? "كل مشاريع وارث محمد العوادي بتفاصيلها التقنية: منصة الحضور والامتحانات، مسابقات IT Quiz، تدريب الوطني، محاكي الدوائر، مختبر أردوينو، وغيرها." : "Every project by Warith Al-Awadi with technical details: IT Attendance, IT Quiz, National Exam Practice, IT Circuits, IT Arduino and more.",
    ld: [{ "@type": "CollectionPage", url: urls("projects.html")[l], inLanguage: l, isPartOf: { "@id": SITE + "#website" }, mainEntity: { "@type": "ItemList", numberOfItems: projects.length, itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: urls(`p/${p.id}.html`)[l], name: p[l].name })) } }, PERSON(l), crumbs(l, [[t.name, urls("")[l]], [t.nav[0][1], urls("projects.html")[l]]])],
    body: ({ up, home, href }) => `<div class="wrap page"><h1>${t.allH}</h1><p class="lead">${t.allP}</p>
<div class="filter" role="search"><label><span class="sr">${t.searchP}</span><input type="search" id="find" placeholder="${t.searchP}" autocomplete="off"></label><div class="cats">${[["all", t.all], ...Object.entries(t.cats)].map(([c, v]) => `<button type="button" data-cat="${c}" aria-pressed="${c === "all"}">${v}</button>`).join("")}</div></div>
<p class="found" aria-live="polite" data-word="${t.found}"></p>
<div class="grid">${projects.map((p) => `<article id="${p.id}" data-cat="${p.cat}" data-q="${esc([p.ar.name, p.ar.sub, p.en.name, p.en.sub, p[l].tag, ...p.tech].join(" ").toLowerCase())}" data-tech="${esc(p.tech.join("|"))}"><a href="p/${p.id}.html">${pic(up, p.id, "")}<h2>${esc(p[l].name)}</h2></a><p>${esc(tidy(p[l].tag, l))}</p><p class="meta">${esc(tidy(p[l].status, l))}</p></article>`).join("\n")}</div>
<div class="none" hidden><p>${t.none}</p><button type="button" class="btn line" data-reset>${t.reset}</button></div>
<section class="ideas" id="ideas"><h2>${t.ideasH}</h2><p class="lead">${t.ideasP}</p><dl>${IDEAS.map((x) => `<div><dt>${esc(x[l][0])}</dt><dd>${esc(x[l][1])}</dd></div>`).join("")}</dl></section>
<maker-card lang="${l}"></maker-card></div>`,
    scripts: CARD,
  });
}

/* One page per project */
projects.forEach((p, i) => {
  for (const l of ["ar", "en"]) {
    const t = L[l], d = p[l], prev = projects[(i + projects.length - 1) % projects.length], next = projects[(i + 1) % projects.length], url = urls(`p/${p.id}.html`)[l], sub = cap(p, l);
    const by = p.by ? { "@type": "Person", name: p.by[l] } : { "@id": SITE + "#person" };
    const full = sub ? `${d.name}${l === "ar" ? "، " : ", "}${sub}` : d.name;
    shell({
      l, page: `p/${p.id}.html`, og: `assets/p/og/${p.id}.jpg`, type: "article", title: `${full} | ${t.name}`, desc: tidy(d.desc, l),
      ld: [{ "@type": p.app.type || "SoftwareApplication", "@id": url + "#app", name: d.name, description: tidy(d.tag, l), url: p.live || url, image: SITE + `assets/w/${p.id}.webp`, inLanguage: l, author: by, creator: by, keywords: p.tech.join(", "), ...(p.app.category ? { applicationCategory: p.app.category, operatingSystem: p.app.os, featureList: d.does } : {}) }, PERSON(l), crumbs(l, [[t.name, urls("")[l]], [t.nav[0][1], urls("projects.html")[l]], [d.name, url]])],
      body: ({ up, home, href }) => `<div class="wrap page project">
<nav class="crumbs" aria-label="breadcrumb"><a href="${href.projects}">${t.nav[0][1]}</a><span aria-hidden="true">/</span><a href="${href.projects}?cat=${p.cat}">${t.cats[p.cat]}</a></nav>
<div class="head"><div><h1>${esc(d.name)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ""}<p class="lead">${esc(tidy(d.tag, l))}</p>
<p class="acts">${p.live ? `<a class="btn" href="${p.live}">${t.open}</a>` : ""}${p.repo ? `<a class="btn line" href="${p.repo}">${t.codeOpen}</a>` : ""}${p.case ? `<a class="btn line" href="${href.cases}#${p.case}">${t.caseL}</a>` : ""}${!p.live ? `<a class="btn" href="${home}#contact">${l === "ar" ? "اطلب عرضًا" : "Ask for a demo"}</a>` : ""}</p></div>
${pic(up, p.id, full, 'fetchpriority="high"')}</div>
<dl class="facts"><div><dt>${t.state}</dt><dd>${esc(tidy(d.status, l))}</dd></div>${p.by ? `<div><dt>${t.maker}</dt><dd>${esc(p.by[l])}</dd></div>` : ""}<div><dt>${t.codeL}</dt><dd>${p.repo ? t.codeOpen : t.codePrivate}</dd></div>${d.metrics.map(([a, b]) => `<div><dt>${esc(b)}</dt><dd><bdi>${esc(a)}</bdi></dd></div>`).join("")}</dl>
<div class="read"><section><h2>${t.problem}</h2><p class="big">${esc(tidy(d.problem, l))}</p></section>
<section><h2>${t.does}</h2><ul>${d.does.map((x) => `<li>${esc(tidy(x, l))}</li>`).join("")}</ul></section>
<section><h2>${t.inside}</h2><ul>${d.inside.map((x) => `<li>${esc(tidy(x, l))}</li>`).join("")}</ul></section>
<section><h2>${t.tech}</h2><p class="techs">${p.tech.map((x) => `<a href="${href.projects}?tech=${encodeURIComponent(x)}"><bdi>${esc(x)}</bdi></a>`).join("")}</p></section></div>
<p class="share">${t.share}: <a href="https://wa.me/?text=${encodeURIComponent(full + " " + url)}">WhatsApp</a><a href="https://t.me/share/url?url=${encodeURIComponent(url)}&amp;text=${encodeURIComponent(full)}">Telegram</a><a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}">LinkedIn</a><button type="button" data-copy="${url}" data-done="${t.copied}">${t.copyLink}</button></p>
<section class="near"><h2>${t.near}</h2><div class="grid">${p.related.slice(0, 3).map((r) => byId[r]).filter(Boolean).map((r) => `<article><a href="${r.id}.html">${pic(up, r.id, "")}<h3>${esc(r[l].name)}</h3></a><p>${esc(cap(r, l))}</p></article>`).join("")}</div></section>
<nav class="pager" aria-label="${t.prev} / ${t.next}"><a href="${prev.id}.html"><span>${t.prev}</span>${esc(prev[l].name)}</a><a href="${next.id}.html"><span>${t.next}</span>${esc(next[l].name)}</a></nav>
${p.by ? "" : `<maker-card lang="${l}"></maker-card>`}</div>`,
      scripts: p.by ? "" : CARD,
    });
  }
});

/* AI hub */
const CAT = { "Coding AI": ["البرمجة", "Coding"], "AI Chat": ["المحادثة", "Chat"], "Video Generation": ["الفيديو", "Video"], "Productivity AI": ["الإنتاجية", "Productivity"], "Research AI": ["البحث", "Research"], "Image Generation": ["الصور", "Images"], "Audio AI": ["الصوت", "Audio"], "Agents & Automation": ["الوكلاء والأتمتة", "Agents and automation"], "Agentic AI": ["الوكلاء والأتمتة", "Agents and automation"], "Data AI": ["البيانات", "Data"], "Presentation AI": ["العروض", "Presentations"] };
const BADGE = { New: ["جديد", "New"], Free: ["مجاني", "Free"], Students: ["للطلاب", "Students"], Educators: ["للأساتذة", "Educators"], OpenSource: ["مفتوح المصدر", "Open source"], API: ["API", "API"], Popular: ["شائع", "Popular"] };
const KIND = { "Model Release": "نموذج جديد", "Platform Update": "تحديث منصة", "Tool Launch": "أداة جديدة", "Tool Update": "تحديث أداة", "Model Update": "تحديث نموذج" };
for (const l of ["ar", "en"]) {
  const t = L[l], n = l === "ar" ? 0 : 1, H = l === "ar"
    ? { h: "مركز الذكاء الاصطناعي", p: "أتابع إصدارات النماذج والأدوات، وأجرّبها في عملي داخل الكلية، وأكتب هنا ما يستحق: باختصار، وبتاريخ، وبرابط المصدر.", pick: "اختيارات", up: "سجل الإصدارات", more: "اعرض البقية", tools: "دليل الأدوات", find: "ابحث في الأدوات", none: "لا أداة تطابق بحثك.", word: "أداة", write: "كتابات", read: "اقرأ" }
    : { h: "AI hub", p: "I follow model and tool releases, try them in my college work, and write down only what is worth your time: short, dated and linked to the source.", pick: "Picks", up: "Release log", more: "Show the rest", tools: "Tools directory", find: "Search the tools", none: "No tool matches your search.", word: "tools", write: "Writing", read: "Read" };
  const cats = [...new Set(Object.values(CAT).map((c) => c[n]))];
  shell({
    l, page: "hub.html", title: l === "ar" ? "مركز الذكاء الاصطناعي: أدوات وتحديثات ونماذج | وارث العوادي" : "AI hub: tools, updates and models | Warith Al-Awadi", desc: H.p,
    ld: [{ "@type": "CollectionPage", url: urls("hub.html")[l], name: H.h, inLanguage: l, isPartOf: { "@id": SITE + "#website" }, about: "Artificial Intelligence" }, PERSON(l), crumbs(l, [[t.name, urls("")[l]], [H.h, urls("hub.html")[l]]])],
    body: ({ up }) => `<div class="wrap page hub"><h1>${H.h}</h1><p class="lead">${H.p}</p>
<nav class="jump"><a href="#now">${H.pick}</a><a href="#updates">${H.up}</a><a href="#tools">${H.tools}</a><a href="#writing">${H.write}</a><a href="${up}feed.xml">RSS</a></nav>
<section id="now"><h2>${H.pick} <small>${esc(now.weekOf[l])}</small></h2><div class="picks">${now.items.map((x) => `<article><h3><a href="${x.link}" target="_blank" rel="noopener">${esc(x.name[l])}</a></h3><p class="meta">${esc(x.role[l])}</p><p>${esc(tidy(x.why[l], l))}</p></article>`).join("")}</div></section>
<section id="updates"><h2>${H.up}</h2><ol class="log">${updates.map((u, i) => `<li${i > 7 ? ' class="late"' : ""}><time datetime="${iso(u.at)}">${day(u.at, l)}</time><div><h3><a href="${u.link}" target="_blank" rel="noopener">${esc(tidy(u.title[l], l))}</a></h3><p class="meta">${esc(u.organization)}${l === "ar" ? "، " : ", "}${esc(l === "ar" ? KIND[u.category] || u.category : u.category.toLowerCase())}</p><p>${esc(tidy(u.summary[l], l))}</p></div></li>`).join("")}</ol><p class="acts"><button type="button" class="btn line" data-more>${H.more}</button></p></section>
<section id="tools"><h2>${H.tools}</h2><div class="filter" role="search"><label><span class="sr">${H.find}</span><input type="search" id="find" placeholder="${H.find}" autocomplete="off"></label><div class="cats">${[["all", t.all], ...cats.map((c) => [c, c])].map(([c, v]) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === "all"}">${esc(v)}</button>`).join("")}</div><div class="badges">${Object.entries(BADGE).map(([k, v]) => `<label><input type="checkbox" value="${k}"> ${v[n]}</label>`).join("")}</div></div>
<p class="found" aria-live="polite" data-word="${H.word}"></p>
<div class="tools grid">${tools.map((x) => `<article data-cat="${esc(CAT[x.category]?.[n] || x.category)}" data-b="${(x.badges || []).join(" ")}" data-q="${esc([x.name.ar, x.name.en, x.description[l], x.category].join(" ").toLowerCase())}"><h3><a href="${x.link}" target="_blank" rel="noopener">${esc(x.name.en)}</a></h3><p>${esc(tidy(x.description[l], l))}</p><p class="meta">${esc(CAT[x.category]?.[n] || x.category)}${(x.badges || []).includes("Free") ? (l === "ar" ? "، " : ", ") + BADGE.Free[n] : ""}</p></article>`).join("\n")}</div>
<div class="none" hidden><p>${H.none}</p><button type="button" class="btn line" data-reset>${t.reset}</button></div></section>
<section id="writing"><h2>${H.write}</h2><ul class="posts">${posts.map((p) => `<li><a href="${up}${postPage(p)}#${l}"><strong>${esc(tidy(p.title[l], l))}</strong><span>${esc(tidy(p.excerpt[l], l))}</span></a></li>`).join("")}</ul></section>
<maker-card lang="${l}"></maker-card></div>`,
    scripts: CARD,
  });
}

/* Profile, CV and cases */
const CASE_PIC = { "it-division": "it-division", "graduate-studies": "postgraduate", "exam-platforms": "exam-prep" };
const CV = json("data/cv.json");
for (const l of ["ar", "en"]) {
  const t = L[l], c = CV[l], work = ["it-division", "exam-prep", "postgraduate", "it-attendance"].map((i) => byId[i]);
  shell({
    l, page: "profile.html", type: "profile", title: l === "ar" ? "وارث محمد العوادي | الملف المهني" : "Warith Al-Awadi | Professional profile",
    desc: l === "ar" ? "الملف المهني لوارث محمد العوادي، أستاذ جامعي ومطوّر برمجيات وحلول ذكاء اصطناعي في النجف، العراق." : "Professional profile of Warith Al-Awadi, university lecturer and software and AI solutions developer in Najaf, Iraq.",
    ld: [{ "@type": "ProfilePage", url: urls("profile.html")[l], inLanguage: l, mainEntity: { "@id": SITE + "#person" } }, { ...PERSON(l), image: SITE + "assets/portrait-800.jpg", sameAs: ["https://github.com/Warithh", LINKEDIN] }],
    body: ({ up, home, href }) => `<div class="wrap page"><h1>${t.full}</h1><p class="lead">${c.summary}</p>
<maker-card lang="${l}"></maker-card>
<section><h2>${l === "ar" ? "أعمال مختارة" : "Selected work"}</h2><ul class="posts">${work.map((p) => `<li><a href="${home}p/${p.id}.html"><strong>${esc(p[l].name)}</strong><span>${esc(tidy(p[l].tag, l))}</span></a></li>`).join("")}</ul></section>
<p class="acts"><a class="btn" href="${href.projects}">${t.see}</a><a class="btn line" href="${href.cv}">${t.cvLink}</a><a class="btn line" href="${href.cases}">${t.footNav[2][1]}</a><a class="btn line" href="mailto:${EMAIL}">${t.write}</a></p></div>`,
    scripts: CARD,
  });
  shell({
    l, page: "cv.html", cls: "cv", title: l === "ar" ? "السيرة المهنية | وارث العوادي" : "CV | Warith Al-Awadi", desc: c.summary,
    ld: [PERSON(l)],
    body: () => `<div class="wrap page"><div class="cv-head"><div><h1>${t.full}</h1><p class="sub">${c.role}</p></div><button type="button" class="btn" data-print>${t.print}</button></div>
<p class="links"><a href="mailto:${EMAIL}">${EMAIL}</a><a href="${SITE}"><bdi>warithh.github.io/lof9x</bdi></a><a href="https://github.com/Warithh"><bdi>github.com/Warithh</bdi></a><a href="${LINKEDIN}">LinkedIn</a><a href="https://t.me/lof99"><bdi>Telegram @lof99</bdi></a></p>
<p class="big">${c.summary}</p>
${c.sections.map((s) => `<section><h2>${s.title}</h2><div>${(s.entries || []).map((e) => `<h3>${e.title}</h3><p class="meta">${e.meta}</p><ul>${e.items.map((x) => `<li>${x}</li>`).join("")}</ul>`).join("")}${s.items ? `<ul>${s.items.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}${s.text ? `<p>${s.text}</p>` : ""}</div></section>`).join("\n")}</div>`,
  });
  shell({
    l, page: "cases/", title: l === "ar" ? "دراسات الحالة | وارث العوادي" : "Case studies | Warith Al-Awadi", desc: l === "ar" ? "دراسات حالة لأنظمة بناها وارث العوادي: المشكلة والحل والنتيجة." : "Case studies of systems built by Warith Al-Awadi: the problem, the solution and the result.",
    ld: [PERSON(l), crumbs(l, [[t.name, urls("")[l]], [t.footNav[2][1], urls("cases/")[l]]])],
    body: ({ up }) => `<div class="wrap page"><h1>${t.footNav[2][1]}</h1><p class="lead">${l === "ar" ? "المشكلة، والحل، وما تغيّر بعده." : "The problem, the solution, and what changed."}</p>
${cases.map((x) => `<section class="case" id="${x.id}"><div class="head"><div><h2>${esc(x.title[l])}</h2><p class="lead">${esc(tidy(x.subtitle[l], l))}</p></div>${pic(up, CASE_PIC[x.id], x.title[l])}</div><div class="read"><section><h3>${t.problem}</h3><p>${esc(tidy(x.problem[l], l))}</p></section><section><h3>${l === "ar" ? "الحل" : "The solution"}</h3><p>${esc(tidy(x.solution[l], l))}</p></section><section><h3>${l === "ar" ? "النتيجة" : "The result"}</h3><ul>${x.outcomes[l].map((o) => `<li>${esc(tidy(o, l))}</li>`).join("")}</ul></section></div>${x.demo ? `<p class="acts"><a class="btn line" href="${x.demo}">${t.open}</a></p>` : ""}</section>`).join("\n")}</div>`,
  });
}

/* Blog: every post is one page with both languages. HTML posts keep their articles; markdown posts are converted. */
function postPage(p) { return "blog/" + (p.page || p.file.replace(/\.md$/, ".html")); }
function md(src) {
  const inline = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>").replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>');
  return src.replace(/\r/g, "").trim().split(/\n{2,}/).map((b) => {
    const h = b.match(/^(#{1,3})\s+(.+)/);
    if (h) { const rest = b.slice(h[0].length).trim(); return `<h${h[1].length}>${inline(h[2])}</h${h[1].length}>` + (rest ? md(rest) : ""); }
    if (/^\s*[-*] /.test(b)) return "<ul>" + b.split(/\n(?=\s*[-*] )/).map((x) => `<li>${inline(x.replace(/^\s*[-*] /, "").replace(/\n/g, " "))}</li>`).join("") + "</ul>";
    if (/^\s*\d+\. /.test(b)) return "<ol>" + b.split(/\n(?=\s*\d+\. )/).map((x) => `<li>${inline(x.replace(/^\s*\d+\. /, "").replace(/\n/g, " "))}</li>`).join("") + "</ol>";
    return `<p>${inline(b.replace(/\n/g, " "))}</p>`;
  }).join("\n");
}
for (const p of posts) {
  const file = postPage(p);
  let en, ar;
  if (p.file) { en = md(read("blog/" + p.file)); ar = md(read("blog/" + p.fileAr)); }
  else {
    const all = [...read(file).matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)];
    const isAr = (a) => /lang="ar"/.test(a[1]);
    en = all.find((a) => !isAr(a))[2]; ar = all.find(isAr)[2];
  }
  const date = new Date(p.date + "T00:00:00Z");
  const clean = (h, l) => tidy(h.replace(/\s*<p class="(?:eyebrow|by)">[\s\S]*?<\/p>/, "").replace(/ class="hero-sub"/g, ' class="lead"').replace(/href="\.\.\/(en\/)?#(now|updates)"/g, 'href="../$1hub.html#$2"').trim(), l);
  shell({
    l: "ar", page: file, only: true, type: "article", cls: "post", title: `${tidy(p.title.ar, "ar")} | ${tidy(p.title.en, "en")}`, desc: tidy(p.excerpt.ar, "ar"),
    ld: [{ "@type": "BlogPosting", headline: p.title.en, alternativeHeadline: p.title.ar, datePublished: p.date, inLanguage: ["ar", "en"], author: { "@id": SITE + "#person" }, url: SITE + file }, PERSON("ar")],
    body: () => `<div class="wrap page"><nav class="jump"><a href="#ar">العربية</a><a href="#en" lang="en" dir="ltr">English</a></nav>
<article id="ar" lang="ar" dir="rtl"><p class="by">${day(date, "ar")}، وارث العوادي</p>
${clean(ar, "ar")}
</article>
<article id="en" lang="en" dir="ltr"><p class="by">${day(date, "en")}, Warith Al-Awadi</p>
${clean(en, "en")}
</article></div>`,
  });
}

/* Old addresses that moved, and the 404 page */
const moved = (file, to, js) => write(file, `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>وارث العوادي | Warith Al-Awadi</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="${SITE}${to.replace(/^\.\.\//, "")}"><script>${js}</script><noscript><meta http-equiv="refresh" content="0; url=${to}"></noscript></head><body><p><a href="${to}">انتقلت الصفحة. The page has moved.</a></p></body></html>
`);
moved("cases/view.html", "../cases/", `location.replace("./"+(location.search.match(/id=([\\w-]+)/)?"#"+location.search.match(/id=([\\w-]+)/)[1]:""))`);
for (const f of ["tools/index.html", "tools/tool.html"]) moved(f, "../hub.html", `location.replace("../hub.html#tools")`);
write("404.html", `<!doctype html>
<html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>الصفحة غير موجودة | Page not found</title><meta name="robots" content="noindex"><link rel="icon" href="/lof9x/assets/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/lof9x/assets/site.css?v=${V}"><script>try{var t=localStorage.getItem("lof9x-theme");if(t)document.documentElement.dataset.theme=t}catch(e){}</script></head>
<body class="lost"><main class="wrap page"><a class="brand" href="/lof9x/">${WAW}<span>وارث العوادي</span></a><h1>هذه الصفحة غير موجودة</h1><p class="lead">ربما تغيّر عنوانها. ابدأ من المشاريع أو الصفحة الرئيسية.</p><p class="lead" lang="en" dir="ltr">This page does not exist. Try the projects or the home page.</p><p class="acts"><a class="btn" href="/lof9x/projects.html">كل المشاريع</a><a class="btn line" href="/lof9x/">الصفحة الرئيسية</a><a class="btn line" href="/lof9x/en/" lang="en">English</a></p></main></body></html>
`);

/* Sitemap */
const today = process.env.BUILD_DATE || new Date().toISOString().slice(0, 10);
const pairs = ["", "projects.html", ...projects.map((p) => `p/${p.id}.html`), "hub.html", "profile.html", "cv.html", "cases/"];
const loc = (u, alt, img) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod>${alt ? ["ar", "en"].map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${alt[l]}"/>`).join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${alt.ar}"/>` : ""}${img ? `<image:image><image:loc>${SITE}${img}</image:loc></image:image>` : ""}</url>`;
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pairs.flatMap((x) => { const u = urls(x), img = x === "" ? "assets/portrait-800.jpg" : x.startsWith("p/") ? `assets/w/${x.slice(2, -5)}.webp` : ""; return [loc(u.ar, u, img), loc(u.en, u, img)]; }).join("\n")}
${posts.map((p) => loc(SITE + postPage(p))).join("\n")}
</urlset>
`);
console.log(`${written.length} files built`);

function iso(d) { return d.toISOString().slice(0, 10); }
function day(d, l) { return new Intl.DateTimeFormat(l === "ar" ? "ar-IQ-u-nu-latn" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(d); }
