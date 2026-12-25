const EMAIL = "warthmohamed99@gmail.com";
const DEFAULT_LANG = "ar";
const LANGUAGE_KEY = "lof9x_lang";
const THEME_KEY = "lof9x_theme";
const JOURNEY_KEY = "lof9x_journey";
document.documentElement.classList.add("js");

const fallbackI18nByLang = {
  en: {
  brand: { personalTag: "Personal account" },
  nav: { impact: "Impact", now: "Now", updates: "AI Updates", tools: "AI Tools", projects: "Projects", services: "Services", blog: "Insights", contact: "Contact", commandPalette: "Command", theme: "Theme" },
  hero: {
    eyebrow: "Lecturer · AI Engineer · EdTech Builder",
    title: "Practical AI for classrooms, exams, and real workflows",
    subtitle: "Independent hub by Warith Al-Awadi: curated AI tools, education platforms, and automation you can actually use.",
    ctaUpdates: "Latest updates",
    ctaProjects: "Real projects",
    availability: "Available for useful work",
    location: "Najaf · Iraq",
    profileLabel: "Educational systems builder",
    profileRole: "University lecturer and AI solutions engineer",
    profileNote: "I turn classroom and exam problems into clear products that run every day.",
    projectsMetric: "real projects",
    domainsMetric: "work domains",
    languageMetric: "bilingual",
    sideTitle: "Focus",
    features: { one: "Bilingual AR / EN", two: "Live AI updates", three: "Exam & learning platforms", four: "Applied automation" }
  },
  about: {
    title: "About Warith Al-Awadi",
    subtitle: "University lecturer · AI solutions · Educational software",
    bio: "Graduate of Computer Network Technologies Engineering and a lecturer at Al-Najaf Engineering Technical College. I build exam platforms, AI-assisted learning tools, and automation that help students and educators move faster with clearer results.",
    cvButton: "Professional CV",
    tags: {
      aiEngineering: "Applied AI",
      automation: "Automation",
      software: "EdTech Platforms",
      energy: "Exam Systems"
    },
    stats: {
      focusValue: "Applied AI",
      focusLabel: "Classroom and production use",
      audienceValue: "Students + Staff",
      audienceLabel: "Colleges, teachers, and learners",
      missionValue: "Ship useful tools",
      missionLabel: "Clear, fast, and maintainable"
    }
  },
  now: { title: "Picks of the week", subtitle: "Three picks for this week — nothing else.", collegeNote: "Decision vs review — college note", open: "Source" },
  updates: { title: "Latest AI Updates", subtitle: "Verified releases from OpenAI, Google, Anthropic, Z.ai, Liquid, and Cursor." },
  tools: {
    title: "AI Tools Directory",
    subtitle: "Hand-picked tools for teaching, coding, and automation.",
    searchPlaceholder: "Search tools...",
    allCategories: "All Categories",
    allBadges: "All Badges",
    sortLabel: "Sort:",
    sortRelevance: "Relevance",
    sortPopular: "Most Popular",
    sortNewest: "Newest",
    sortName: "Name (A-Z)",
    viewDetails: "Details",
    openPage: "Open Page",
    closeDetails: "Close",
    detailWhat: "What this tool does",
    detailBestFor: "Best for",
    detailHowToUse: "Suggested workflow",
    detailModel: "Usage model",
    noResults: "No matching tools found.",
    showMore: "Show more tools",
    showLess: "Show less"
  },
  impact: { title: "Impact Cases", subtitle: "Problem → solution → modern methods → outcome.", allCases: "All impact cases", readCase: "Read impact case", loadError: "Unable to load impact cases." },
  projects: { title: "Real Projects", subtitle: "Real product UIs from college systems and exam platforms — production screenshots, not mockups." },
  services: {
    title: "How I can help",
    subtitle: "Consulting and build work with measurable classroom or ops outcomes.",
    items: {
      aiAutomation: { title: "AI Automation", description: "Turn repetitive teaching and ops tasks into reliable workflows." },
      aiConsulting: { title: "AI Consulting", description: "Practical roadmaps for adopting AI in education and small teams." },
      smartEnergy: { title: "Exam Platforms", description: "Secure practice and assessment experiences for students." },
      softwareDevelopment: { title: "Web Platforms", description: "Modern bilingual sites and tools ready for real users." },
      educationContent: { title: "EdTech Content", description: "Training material and toolkits for students and instructors." }
    }
  },
  blog: { title: "Insights", subtitle: "Short notes on applied AI and teaching with technology.", read: "Read", close: "Close", loadError: "Unable to load post." },
  contact: {
    title: "Contact",
    subtitle: "lof9x is personal · shlon.tech is educational.",
    personalLabel: "Personal account",
    personalNote: "Personal content, projects, and AI tools via lof9x.",
    eduLabel: "Education account",
    eduNote: "Teaching content and college platforms via shlon.tech.",
    emailTitle: "Email",
    copyEmail: "Copy email",
    copySuccess: "Email copied.",
    copyError: "Copy failed — please copy manually.",
    connectTitle: "Accounts"
  },
  footer: { lastUpdated: "Last update:", accounts: "lof9x · shlon.tech" },
  common: { source: "Source", visit: "Visit", demo: "Live", learn: "Learn" },
  commandPalette: {
    placeholder: "Type a command...",
    commands: { now: "Go to Picks of the week", updates: "Go to AI Updates", tools: "Go to AI Tools", projects: "Go to Projects", switchLanguage: "Switch language", copyEmail: "Copy email", switchTheme: "Switch theme" }
  },
  theme: { dark: "Dark", light: "Light" }
  },
  ar: {
    brand: { personalTag: "حساب شخصي" },
    nav: { now: "الآن", updates: "تحديثات AI", tools: "أدوات AI", projects: "المشاريع", services: "الخدمات", blog: "رؤى", contact: "تواصل", commandPalette: "أوامر", theme: "مظهر" },
    hero: {
      eyebrow: "أستاذ جامعي · مهندس ذكاء اصطناعي · بناء منصات تعليمية",
      title: "ذكاء اصطناعي عملي للقاعات والامتحانات وسير العمل",
      subtitle: "مركز مستقل لوارث العوادي: أدوات AI مختارة، منصات امتحانات، وأتمتة قابلة للاستخدام فورًا.",
      ctaUpdates: "آخر التحديثات",
      ctaProjects: "المشاريع الحقيقية",
      availability: "متاح لبناء شيء مفيد",
      location: "النجف · العراق",
      profileLabel: "صانع أنظمة تعليمية",
      profileRole: "أستاذ جامعي ومهندس حلول AI",
      profileNote: "أحوّل مشاكل القاعات والامتحانات إلى منتجات واضحة تعمل يومياً.",
      projectsMetric: "مشاريع حقيقية",
      domainsMetric: "محاور عمل",
      languageMetric: "ثنائي اللغة",
      sideTitle: "التركيز",
      features: { one: "عربي / إنجليزي", two: "تحديثات AI حية", three: "منصات امتحانات وتعلّم", four: "أتمتة تطبيقية" }
    },
    about: {
      title: "عن وارث العوادي",
      subtitle: "أستاذ جامعي · حلول AI · برمجيات تعليمية",
      bio: "خريج هندسة تقنيات شبكات الحاسوب، وأستاذ في الكلية التقنية الهندسية النجف. أبني منصات امتحانات وأدوات تعلّم مدعومة بالذكاء الاصطناعي وأتمتة تساعد الطلبة والأساتذة على إنجاز أوضح وأسرع.",
      cvButton: "السيرة المهنية",
      tags: {
        aiEngineering: "ذكاء اصطناعي تطبيقي",
        automation: "أتمتة",
        software: "منصات تعليمية",
        energy: "أنظمة امتحانات"
      },
      stats: {
        focusValue: "AI تطبيقي",
        focusLabel: "للاستخدام داخل القاعة والإنتاج",
        audienceValue: "طلبة + كادر",
        audienceLabel: "كليات وأساتذة ومتعلمون",
        missionValue: "أدوات مفيدة",
        missionLabel: "واضحة وسريعة وقابلة للصيانة"
      }
    },
    now: { title: "اختيارات الأسبوع", subtitle: "ثلاث أدوات لهذا الأسبوع — لا أكثر.", collegeNote: "قرار أم مراجعة؟ ملاحظة للكلية", open: "المصدر" },
    updates: { title: "آخر تحديثات الذكاء الاصطناعي", subtitle: "إصدارات موثّقة من OpenAI وGoogle وAnthropic وZ.ai وLiquid وCursor." },
    tools: {
      title: "دليل أدوات الذكاء الاصطناعي",
      subtitle: "أدوات مختارة للتدريس والبرمجة والأتمتة.",
      searchPlaceholder: "ابحث عن أداة...",
      allCategories: "كل الفئات",
      allBadges: "كل الشارات",
      sortLabel: "الترتيب:",
      sortRelevance: "الأكثر صلة",
      sortPopular: "الأكثر شهرة",
      sortNewest: "الأحدث",
      sortName: "الاسم",
      viewDetails: "التفاصيل",
      openPage: "صفحة الأداة",
      closeDetails: "إغلاق",
      detailWhat: "ماذا تفعل الأداة؟",
      detailBestFor: "أفضل استخدام",
      detailHowToUse: "طريقة الاستخدام المقترحة",
      detailModel: "نموذج الاستخدام",
      noResults: "لا توجد نتائج مطابقة.",
      showMore: "عرض المزيد من الأدوات",
      showLess: "عرض أقل"
    },
    projects: { title: "مشاريع حقيقية", subtitle: "واجهات حقيقية من أنظمة الكلية ومنصات الامتحانات — لقطات من الإنتاج وليس مجرّد تصاميم." },
    services: {
      title: "كيف أساعدك",
      subtitle: "استشارة وتنفيذ بنتائج ملموسة في التعليم أو التشغيل.",
      items: {
        aiAutomation: { title: "أتمتة بالذكاء الاصطناعي", description: "تحويل المهام التدريسية والتشغيلية المتكررة إلى تدفقات موثوقة." },
        aiConsulting: { title: "استشارات AI", description: "خارطة طريق عملية لتبنّي الذكاء الاصطناعي في التعليم والفرق الصغيرة." },
        smartEnergy: { title: "منصات امتحانات", description: "تجارب تدريب وتقييم آمنة وواضحة للطلبة." },
        softwareDevelopment: { title: "منصات ويب", description: "مواقع وأدوات حديثة ثنائية اللغة جاهزة للمستخدم الحقيقي." },
        educationContent: { title: "محتوى تعليمي تقني", description: "مواد تدريب وأدوات مساعدة للطلبة والأساتذة." }
      }
    },
    blog: { title: "رؤى", subtitle: "ملاحظات قصيرة عن AI التطبيقي والتعليم بالتقنية.", read: "قراءة", close: "إغلاق", loadError: "تعذر تحميل المقال." },
    contact: {
      title: "تواصل",
      subtitle: "lof9x للحساب الشخصي \u00b7 shlon.tech للحساب التعليمي.",
      personalLabel: "الحساب الشخصي",
      personalNote: "محتوى شخصي، مشاريع، وأدوات AI عبر lof9x.",
      eduLabel: "الحساب التعليمي",
      eduNote: "محتوى تعليمي ومنصات الكلية عبر shlon.tech.",
      emailTitle: "البريد",
      copyEmail: "نسخ البريد",
      copySuccess: "تم نسخ البريد.",
      copyError: "تعذر النسخ — انسخه يدويًا.",
      connectTitle: "الحسابات"
    },
    footer: { lastUpdated: "آخر تحديث:", accounts: "lof9x � shlon.tech" },
    common: { source: "المصدر", visit: "زيارة", demo: "مباشر", learn: "تعلّم" },
    commandPalette: {
      placeholder: "اكتب أمرًا...",
      commands: { now: "الانتقال إلى اختيارات الأسبوع", updates: "الانتقال إلى التحديثات", tools: "الانتقال إلى الأدوات", projects: "الانتقال إلى المشاريع", switchLanguage: "تبديل اللغة", copyEmail: "نسخ البريد", switchTheme: "تبديل المظهر" }
    },
    theme: { dark: "داكن", light: "فاتح" }
  }
};

const fallbackUpdates = [
  {
    title: { en: "Liquid AI d1.3-ultra — #1 decision model", ar: "Liquid AI d1.3-ultra — الأولى في نماذج القرار" },
    summary: { en: "Decision model with rankings, extraction, and audio spans; #1 on Artificial Analysis Decision Index 2.1.", ar: "نموذج قرار مع ترتيب واستخراج ومقاطع صوتية؛ الأول على مؤشر Artificial Analysis للقرار 2.1." },
    organization: "Liquid AI",
    date: "Nov 27, 2026",
    category: "Model Release",
    link: "https://console.liquid.ai"
  },
  {
    title: { en: "Claude Ship — review, fix, and policy approvals", ar: "Claude Ship — مراجعة وإصلاح وموافقات حسب السياسة" },
    summary: { en: "Anthropic agents for GitHub PRs: review, fix CI/conflicts, approve routine changes by policy.", ar: "وكلاء Anthropic لطلبات الدمج: مراجعة، وإصلاح CI والتعارضات، وموافقة روتينية حسب السياسة." },
    organization: "Anthropic",
    date: "Nov 23, 2026",
    category: "Tool Launch",
    link: "https://claude.com/resources/articles/introducing-claude-ship"
  },
  {
    title: { en: "GLM-5.4 — Loop Transformer flagship", ar: "GLM-5.4 — العلم الأول بمعمارية Loop Transformer" },
    summary: { en: "Z.ai Loop Transformer for Generalized Coding across software, vision, and design.", ar: "Loop Transformer من Z.ai للبرمجة المعمّمة عبر البرمجيات والرؤية والتصميم." },
    organization: "Z.ai",
    date: "Nov 23, 2026",
    category: "Model Release",
    link: "https://z.ai/blog/glm-5.4"
  }
];

const fallbackTools = [
  {
    name: { en: "ChatGPT", ar: "شات جي بي تي" },
    description: { en: "All-in-one AI assistant for writing, coding, analysis, voice interaction, and agentic workflows.", ar: "مساعد شامل للكتابة والبرمجة والتحليل والتفاعل الصوتي وبناء تدفقات عمل ذكية." },
    link: "https://chatgpt.com",
    category: "AI Chat"
  },
  {
    name: { en: "Claude", ar: "كلود" },
    description: { en: "Strong long-context assistant for deep reasoning, document analysis, and professional writing.", ar: "مساعد قوي في فهم السياق الطويل والاستدلال وتحليل الوثائق والكتابة الاحترافية." },
    link: "https://claude.ai",
    category: "AI Chat"
  },
  {
    name: { en: "Gemini", ar: "جيمناي" },
    description: { en: "Google's multimodal AI platform for chat, reasoning, coding, and workspace productivity.", ar: "منصة جوجل متعددة الوسائط للمحادثة والاستدلال والبرمجة والإنتاجية." },
    link: "https://gemini.google.com",
    category: "AI Chat"
  },
  {
    name: { en: "Perplexity Assistant", ar: "بيربلكسيتي أسيستنت" },
    description: { en: "AI assistant with web-backed answers and references for accurate knowledge retrieval.", ar: "مساعد ذكي يقدم إجابات مدعومة بالويب مع مراجع للحصول على معرفة أدق." },
    link: "https://www.perplexity.ai",
    category: "AI Chat"
  },
  {
    name: { en: "Cursor", ar: "كيرسر" },
    description: { en: "AI-native code editor for pair programming, refactoring, debugging, and large codebase navigation.", ar: "محرر برمجي مدعوم بالذكاء الاصطناعي للبرمجة الثنائية وإعادة الهيكلة وتتبع المشاريع الكبيرة." },
    link: "https://cursor.com",
    category: "Coding AI"
  },
  {
    name: { en: "GitHub Copilot", ar: "جيت هب كوبايلوت" },
    description: { en: "AI coding companion inside IDEs for suggestions, test generation, and pull request assistance.", ar: "مرافق برمجي داخل بيئات التطوير لتوليد الاقتراحات والاختبارات والمساعدة في طلبات الدمج." },
    link: "https://github.com/features/copilot",
    category: "Coding AI"
  },
  {
    name: { en: "v0 by Vercel", ar: "في صفر من فيرسل" },
    description: { en: "Generates modern UI components and front-end code from prompts with developer-ready output.", ar: "ينشئ مكونات واجهات حديثة وكود واجهات أمامية من النصوص مع مخرجات جاهزة للمطور." },
    link: "https://v0.dev",
    category: "Coding AI"
  },
  {
    name: { en: "Midjourney", ar: "ميدجورني" },
    description: { en: "Premium image generator for concept art, branding visuals, and high-fidelity creative assets.", ar: "مولد صور احترافي للتصميم المفاهيمي والهوية البصرية وإنتاج أصول إبداعية عالية الجودة." },
    link: "https://www.midjourney.com",
    category: "Image Generation"
  },
  {
    name: { en: "DALL-E", ar: "دال إي" },
    description: { en: "Image generation and editing for product mockups, illustrations, and visual storytelling.", ar: "توليد وتحرير الصور للنماذج الأولية للمنتجات والرسوم التوضيحية والسرد البصري." },
    link: "https://openai.com/dall-e",
    category: "Image Generation"
  },
  {
    name: { en: "Runway", ar: "رانواي" },
    description: { en: "AI video suite for text-to-video, image-to-video, and cinematic creative production.", ar: "منصة فيديو ذكية لتحويل النص أو الصورة إلى فيديو وإنتاج مشاهد احترافية." },
    link: "https://runwayml.com",
    category: "Video Generation"
  },
  {
    name: { en: "Perplexity", ar: "بيربلكسيتي" },
    description: { en: "Research answer engine with citations, ideal for technical discovery and trend monitoring.", ar: "محرك بحث وإجابات مع مصادر موثقة مناسب للبحث التقني ومتابعة المستجدات." },
    link: "https://www.perplexity.ai",
    category: "Research AI"
  },
  {
    name: { en: "Notion AI", ar: "نوشن AI" },
    description: { en: "Productivity assistant for notes, documentation, summaries, and collaborative knowledge management.", ar: "مساعد إنتاجية للملاحظات والوثائق والتلخيص وإدارة المعرفة التعاونية." },
    link: "https://www.notion.so/product/ai",
    category: "Productivity AI"
  },
  {
    name: { en: "Zapier AI", ar: "زابير AI" },
    description: { en: "Automates business workflows with AI actions, app integrations, and trigger-based execution.", ar: "أتمتة عمليات الأعمال عبر تكامل التطبيقات وتنفيذ إجراءات ذكية بحسب المحفزات." },
    link: "https://zapier.com/ai",
    category: "Productivity AI"
  },
  {
    name: { en: "NotebookLM", ar: "نوتبوك إل إم" },
    description: { en: "Research and study assistant that turns your sources into grounded summaries, Q&A, and audio overviews.", ar: "مساعد بحث ودراسة يحول مصادرك إلى تلخيصات موثقة وأسئلة وأجوبة وملخصات صوتية." },
    link: "https://notebooklm.google.com",
    category: "Research AI"
  },
  {
    name: { en: "Grok", ar: "غروك" },
    description: { en: "Real-time conversational assistant connected to live information and multimodal reasoning workflows.", ar: "مساعد محادثة بزمن حقيقي متصل بالمعلومات الحية ويدعم الاستدلال متعدد الوسائط." },
    link: "https://grok.com",
    category: "AI Chat"
  },
  {
    name: { en: "n8n", ar: "إن8إن" },
    description: { en: "Open-source workflow automation platform to build AI agents and integrate tools across your stack.", ar: "منصة أتمتة تدفقات عمل مفتوحة المصدر لبناء وكلاء AI وربط الأدوات عبر منظومتك التقنية." },
    link: "https://n8n.io",
    category: "Agents & Automation"
  },
  {
    name: { en: "Gamma", ar: "غاما" },
    description: { en: "AI presentation creator for pitch decks, reports, and visual storytelling in minutes.", ar: "أداة عروض تقديمية ذكية لبناء عروض المستثمرين والتقارير والسرد البصري خلال دقائق." },
    link: "https://gamma.app",
    category: "Presentation AI"
  },
  {
    name: { en: "Power BI Copilot", ar: "باور بي آي كوبايلوت" },
    description: { en: "Natural-language analytics assistant to build dashboards, insights, and executive reports faster.", ar: "مساعد تحليلات باللغة الطبيعية لبناء لوحات معلومات واستخراج رؤى وتقارير تنفيذية بسرعة." },
    link: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
    category: "Data AI"
  },
  {
    name: { en: "Character.AI", ar: "كاركتر AI" },
    description: { en: "Role-based conversational platform for interactive dialogue and persona-driven AI chats.", ar: "منصة محادثات تعتمد الشخصيات للأدوار التفاعلية وحوارات AI الموجهة بالشخصية." },
    link: "https://character.ai",
    category: "AI Chat",
    badges: ["Popular", "Free", "Students"]
  },
  {
    name: { en: "Pi by Inflection", ar: "باي من إنفلكشن" },
    description: { en: "Personal conversational AI assistant focused on supportive dialogue and daily productivity.", ar: "مساعد محادثة شخصي يركز على الحوار الداعم والإنتاجية اليومية." },
    link: "https://pi.ai",
    category: "AI Chat",
    badges: ["Free", "Students"]
  },
  {
    name: { en: "Tabnine", ar: "تاب ناين" },
    description: { en: "AI coding assistant for secure code completion and enterprise development teams.", ar: "مساعد برمجي ذكي للإكمال الآمن للكود داخل فرق التطوير المؤسسية." },
    link: "https://www.tabnine.com",
    category: "Coding AI",
    badges: ["Paid", "Developers", "Enterprise"]
  },
  {
    name: { en: "Sourcegraph Cody", ar: "كودي من سورس غراف" },
    description: { en: "Codebase-aware assistant for large repositories and cross-file engineering tasks.", ar: "مساعد واعٍ بالمشروع للمستودعات الكبيرة ومهام الهندسة عبر ملفات متعددة." },
    link: "https://sourcegraph.com/cody",
    category: "Coding AI",
    badges: ["Paid", "Developers"]
  },
  {
    name: { en: "Aider", ar: "أيدر" },
    description: { en: "Terminal-first AI pair programmer that edits real project files conversationally.", ar: "مرافق برمجي عبر الطرفية يعدل ملفات المشروع فعليًا عبر المحادثة." },
    link: "https://aider.chat",
    category: "Coding AI",
    badges: ["OpenSource", "Developers", "Popular"]
  },
  {
    name: { en: "Continue", ar: "كونتينيو" },
    description: { en: "Open-source IDE extension for AI-assisted coding with flexible model backends.", ar: "إضافة مفتوحة المصدر لبيئات التطوير تدعم البرمجة بالذكاء الاصطناعي بمرونة عالية." },
    link: "https://www.continue.dev",
    category: "Coding AI",
    badges: ["OpenSource", "Free", "Developers"]
  },
  {
    name: { en: "Playground AI", ar: "بلايغراوند AI" },
    description: { en: "Image generation and editing for creators, ads, and social content workflows.", ar: "توليد وتحرير الصور لصناع المحتوى والإعلانات وتدفقات السوشال." },
    link: "https://playground.com",
    category: "Image Generation",
    badges: ["Free", "Designers", "Marketers"]
  },
  {
    name: { en: "Recraft", ar: "ريكرافت" },
    description: { en: "Design-focused AI tool for vectors, icons, and brand-consistent visual assets.", ar: "أداة تصميم ذكية لإنشاء فيكتورات وأيقونات وأصول بصرية متسقة مع العلامة." },
    link: "https://www.recraft.ai",
    category: "Image Generation",
    badges: ["Paid", "Designers"]
  },
  {
    name: { en: "Veed AI", ar: "فيد AI" },
    description: { en: "Browser-based AI video editor for subtitles, social exports, and collaboration.", ar: "محرر فيديو عبر المتصفح للترجمة التلقائية وتصدير السوشال والعمل التعاوني." },
    link: "https://www.veed.io",
    category: "Video Generation",
    badges: ["Paid", "Marketers", "Creators"]
  },
  {
    name: { en: "InVideo AI", ar: "إن فيديو AI" },
    description: { en: "Text-to-video suite for rapid marketing videos and campaign content production.", ar: "منصة تحويل النص إلى فيديو لإنتاج فيديوهات تسويقية ومحتوى الحملات بسرعة." },
    link: "https://invideo.io/ai",
    category: "Video Generation",
    badges: ["Paid", "Marketers", "Creators"]
  },
  {
    name: { en: "Wolfram|Alpha", ar: "وولفرام ألفا" },
    description: { en: "Computational knowledge engine for mathematics, engineering, and science-heavy tasks.", ar: "محرك معرفة حسابي للرياضيات والهندسة والعلوم والمهام التقنية المكثفة." },
    link: "https://www.wolframalpha.com",
    category: "Research AI",
    badges: ["Popular", "Students", "Researchers"]
  },
  {
    name: { en: "ResearchRabbit", ar: "ريسيرش رابيت" },
    description: { en: "Visual discovery tool to map connected papers and build research collections.", ar: "أداة بصرية لاكتشاف وربط الأوراق العلمية وبناء مجموعات بحثية." },
    link: "https://www.researchrabbit.ai",
    category: "Research AI",
    badges: ["Free", "Researchers", "Students"]
  },
  {
    name: { en: "ChatPDF", ar: "شات بي دي إف" },
    description: { en: "Document Q&A assistant for PDFs, reports, and lecture materials.", ar: "مساعد أسئلة وأجوبة لملفات PDF والتقارير ومواد المحاضرات." },
    link: "https://www.chatpdf.com",
    category: "Productivity AI",
    badges: ["Popular", "Free", "Students", "Educators"]
  },
  {
    name: { en: "Taskade AI", ar: "تاسكيد AI" },
    description: { en: "Collaborative productivity workspace with AI agents and project execution tools.", ar: "مساحة إنتاجية تعاونية مع وكلاء AI وأدوات تنفيذ المشاريع." },
    link: "https://www.taskade.com",
    category: "Productivity AI",
    badges: ["Paid", "Businesses", "Teams"]
  },
  {
    name: { en: "Mem", ar: "ميم" },
    description: { en: "AI-powered personal knowledge manager for organizing notes and context-aware writing.", ar: "منصة إدارة معرفة شخصية لتنظيم الملاحظات والكتابة السياقية بالذكاء الاصطناعي." },
    link: "https://mem.ai",
    category: "Productivity AI",
    badges: ["Paid", "Professionals", "Researchers"]
  },
  {
    name: { en: "Pipedream", ar: "بايب دريم" },
    description: { en: "Developer-friendly automation platform for APIs, events, and backend AI workflows.", ar: "منصة أتمتة للمطورين لربط APIs والأحداث وتدفقات الخلفية الذكية." },
    link: "https://pipedream.com",
    category: "Agents & Automation",
    badges: ["API", "Developers", "Paid"]
  },
  {
    name: { en: "Lindy", ar: "ليندي" },
    description: { en: "AI automation platform for task-specific agents across email and operations.", ar: "منصة أتمتة لبناء وكلاء مهام للبريد والعمليات." },
    link: "https://www.lindy.ai",
    category: "Agents & Automation",
    badges: ["New", "Paid", "Businesses"]
  },
  {
    name: { en: "Gumloop", ar: "غوملوب" },
    description: { en: "No-code AI workflow builder for operations teams and repetitive processes.", ar: "منصة بدون كود لبناء تدفقات AI لفرق العمليات والمهام المتكررة." },
    link: "https://www.gumloop.com",
    category: "Agents & Automation",
    badges: ["New", "Paid", "Teams"]
  },
  {
    name: { en: "SlidesAI", ar: "سلايدز AI" },
    description: { en: "AI slide generation assistant for turning long text into structured presentations.", ar: "مساعد لإنشاء الشرائح بالذكاء الاصطناعي من النصوص الطويلة إلى عروض منظمة." },
    link: "https://www.slidesai.io",
    category: "Presentation AI",
    badges: ["Paid", "Students", "Educators"]
  },
  {
    name: { en: "Pitch", ar: "بيتش" },
    description: { en: "Team presentation platform with AI features for startup decks and reporting.", ar: "منصة عروض للفرق بميزات AI لعروض الشركات الناشئة والتقارير." },
    link: "https://pitch.com",
    category: "Presentation AI",
    badges: ["Paid", "Teams", "Businesses"]
  },
  {
    name: { en: "ThoughtSpot Sage", ar: "ثوت سبوت سيج" },
    description: { en: "Natural language analytics assistant for enterprise BI and dashboard intelligence.", ar: "مساعد تحليلات بلغة طبيعية لذكاء الأعمال المؤسسي ولوحات البيانات." },
    link: "https://www.thoughtspot.com",
    category: "Data AI",
    badges: ["Paid", "Enterprise", "Businesses"]
  },
  {
    name: { en: "Hex", ar: "هيكس" },
    description: { en: "Collaborative data workspace combining SQL, notebooks, dashboards, and AI analytics.", ar: "مساحة بيانات تعاونية تجمع SQL ودفاتر التحليل ولوحات المعلومات وتحليلات AI." },
    link: "https://hex.tech",
    category: "Data AI",
    badges: ["Paid", "DataTeams", "Developers"]
  },
  {
    name: { en: "Dataiku", ar: "داتايكو" },
    description: { en: "Enterprise AI and analytics platform for model lifecycle, governance, and operations.", ar: "منصة AI وتحليلات مؤسسية لإدارة دورة حياة النماذج والحوكمة والعمليات." },
    link: "https://www.dataiku.com",
    category: "Data AI",
    badges: ["Paid", "Enterprise", "DataTeams"]
  },
  {
    name: { en: "Deepgram", ar: "ديب غرام" },
    description: { en: "Speech-to-text and voice AI API platform for real-time transcription and voice agents.", ar: "منصة API للصوت والنسخ اللحظي لتطبيقات التفريغ ووكلاء الصوت." },
    link: "https://deepgram.com",
    category: "Audio AI",
    badges: ["API", "Developers", "Paid"]
  },
  {
    name: { en: "AssemblyAI", ar: "أسيمبلي AI" },
    description: { en: "Advanced speech AI APIs for transcription, summarization, and audio intelligence.", ar: "واجهات صوت متقدمة للتفريغ والتلخيص وتحليلات الصوت الذكية." },
    link: "https://www.assemblyai.com",
    category: "Audio AI",
    badges: ["API", "Developers", "Paid"]
  },
  {
    name: { en: "PlayHT", ar: "بلاي إتش تي" },
    description: { en: "Text-to-speech and voice generation platform for narrations and multilingual products.", ar: "منصة تحويل النص إلى صوت وتوليد أصوات للتعليق الصوتي والمنتجات متعددة اللغات." },
    link: "https://play.ht",
    category: "Audio AI",
    badges: ["API", "Creators", "Paid"]
  }
];

const fallbackPosts = [
  {
    title: { en: "AI Systems for Production", ar: "أنظمة AI للإنتاج" },
    excerpt: { en: "From prototype demos to reliable products.", ar: "من النموذج الأولي إلى منتج موثوق." },
    date: "2026-03-01",
    file: "ai-production-systems.md",
    fileAr: "ai-production-systems-ar.md"
  },
  {
    title: { en: "Agentic Automation in 2026", ar: "الأتمتة الوكيلة في 2026" },
    excerpt: { en: "How autonomous workflows improve execution speed.", ar: "كيف ترفع التدفقات الذاتية سرعة التنفيذ." },
    date: "2026-02-20",
    file: "agentic-automation-2026.md",
    fileAr: "agentic-automation-2026-ar.md"
  }
];

const fallbackPostContent = {
  en: {
    "ai-production-systems.md": `
# AI Systems for Production

Building AI products requires more than prompt demos.

## Core principles
- Define measurable business outcomes first.
- Use evaluation datasets and quality gates.
- Add monitoring for drift and failure patterns.
- Keep humans in the loop for high-risk outputs.

## Practical stack
- Retrieval (RAG) for grounded responses.
- Workflow orchestration for repeatable execution.
- Observability for latency, cost, and quality.

## Final advice
Ship small, measure continuously, and improve with real usage data.
`,
    "agentic-automation-2026.md": `
# Agentic Automation in 2026

AI agents create leverage when connected to real workflows.

## High-impact use cases
- Operations automation and approvals.
- Customer support triage and response drafting.
- Sales follow-ups and CRM updates.
- Internal knowledge assistants for teams.

## Implementation steps
- Start with one repetitive workflow.
- Define clear triggers, tools, and guardrails.
- Track KPIs: time saved, error rate, response quality.

## Scaling model
After one successful workflow, expand agent patterns across departments.
`
  },
  ar: {
    "ai-production-systems-ar.md": `
# أنظمة الذكاء الاصطناعي للإنتاج

بناء منتجات AI يحتاج هندسة إنتاجية، وليس مجرد تجارب سريعة.

## مبادئ أساسية
- ابدأ بهدف عمل قابل للقياس.
- اعتمد تقييمًا دوريًا للجودة.
- أضف مراقبة للأخطاء والانحراف.
- اجعل الإنسان ضمن الحلقة في الحالات الحساسة.

## بنية عملية
- استرجاع معرفي (RAG) للإجابات الموثقة.
- أوركسترايشين للمهام متعددة الخطوات.
- لوحات قياس للتكلفة والزمن والدقة.

## الخلاصة
النجاح يأتي من نظام قابل للتكرار والتحسين المستمر.
`,
    "agentic-automation-2026-ar.md": `
# الأتمتة الوكيلة في 2026

وكلاء AI ينتقلون من الضجيج إلى قيمة تشغيلية حقيقية.

## أين يظهر الأثر؟
- أتمتة البحث وإعداد التقارير.
- فرز طلبات الدعم والتشغيل تلقائيًا.
- تسريع دورات تطوير البرمجيات والجودة.

## طريقة تنفيذ صحيحة
- ابدأ بتدفق واحد واضح وعالي الأثر.
- صمم الوكيل بمراحل محددة:
  - جمع السياق
  - تخطيط الإجراءات
  - التنفيذ بصلاحيات مضبوطة
  - تقرير النتائج بسجل تتبع

## النتيجة
أفضل الفرق تمزج حكم الإنسان مع التنفيذ الذاتي الذكي.
`,
    "ai-production-systems.md": `
# أنظمة الذكاء الاصطناعي للإنتاج

بناء منتجات AI يحتاج هندسة إنتاجية، وليس مجرد تجارب سريعة.
`,
    "agentic-automation-2026.md": `
# الأتمتة الوكيلة في 2026

وكلاء AI ينتقلون من الضجيج إلى قيمة تشغيلية حقيقية.
`
  }
};

const platformFallbackByLang = {
  ar: {
    nav: { explore: "استكشف المنصة", courses: "الدورات", account: "حسابي" },
    explore: { eyebrow: "بوابتك إلى عالم وارث", title: "كل ما تحتاجه في مكان واحد", subtitle: "تعلّم، ابنِ، جرّب، وتواصل مع أنظمة وأفكار مصممة للواقع.", courses: "الدورات", coursesNote: "تعلم مهارات المستقبل", services: "الخدمات", servicesNote: "حلول تبنى لك", faq: "الاستفسارات", faqNote: "أجوبة سريعة وواضحة", contact: "تواصل معي", contactNote: "لنبدأ فكرة جديدة", certificates: "الشهادات", certificatesNote: "تعلم موثّق", testimonials: "آراء المتعلمين", testimonialsNote: "تجارب من الواقع", projects: "مشاريعي", projectsNote: "منتجات تعمل فعلاً", channels: "قنواتي", channelsNote: "تابع الجديد" },
    courses: { eyebrow: "تعلم بطريقة عملية", title: "دورات تبني بها مستقبلك", subtitle: "مسارات قصيرة ومباشرة من البرمجة إلى الذكاء الاصطناعي والأنظمة التعليمية.", details: "استكشف المسار ←", ai: { title: "صنّاع الذكاء الاصطناعي", description: "افهم AI وابنِ حلولاً عملية تفيدك في الدراسة والعمل." }, python: { title: "برمجة Python", description: "من الصفر إلى كتابة أدوات حقيقية وأتمتة مهامك اليومية." }, web: { title: "تصميم المواقع", description: "حوّل فكرتك إلى موقع سريع، جميل، ومتجاوب مع كل شاشة." }, flutter: { title: "Flutter & Dart", description: "ابنِ تطبيقات متعددة المنصات بواجهة واحدة وتجربة احترافية." }, automation: { title: "الأتمتة الذكية", description: "اربط أدواتك ووفر وقتك في العمل الأكاديمي والإداري." }, exams: { title: "أنظمة الامتحانات", description: "صمم تجارب تدريب وتقييم تساعد الطلبة على التقدم بثقة." } },
    certificates: { eyebrow: "تعلم موثّق", title: "أنجز المسار، واحمل أثره معك", subtitle: "الدورات ليست فيديوهات فقط؛ هي مشاريع صغيرة، تطبيق عملي، وملف يثبت ما بنيته.", one: "تطبيقات عملية قابلة للعرض", two: "مسارات عربية واضحة", three: "إرشاد من فكرة إلى منتج", cta: "افتح السيرة المهنية" },
    journey: { eyebrow: "منصة تتذكر تقدمك", title: "ابنِ رحلتك، خطوة بعد خطوة", subtitle: "اختر مساراً واحفظ تقدمك على جهازك.", guest: "ملف محلي", dashboardTitle: "رحلتي التعليمية", empty: "لم تبدأ مساراً بعد. اختر ما تريد بناءه اليوم.", trackAi: "مسار الذكاء الاصطناعي", trackAiNote: "AI عملي من الفكرة إلى الأداة", trackWeb: "مسار بناء الويب", trackWebNote: "واجهة جميلة ومنتج قابل للنشر", trackSystems: "مسار الأنظمة", trackSystemsNote: "قواعد بيانات، صلاحيات، وتدفقات عمل", reset: "إعادة ضبط الرحلة", stepOne: "اختر هدفك", stepOneNote: "لا تبدأ من الأدوات؛ ابدأ من المشكلة.", stepTwo: "تعلّم الأساسيات", stepTwoNote: "دروس قصيرة مرتبطة بتطبيق حقيقي.", stepThree: "ابنِ نسخة أولى", stepThreeNote: "حوّل الفكرة إلى شيء يمكن تجربته.", stepFour: "اعرض الأثر", stepFourNote: "وثّق ما أنجزته وشاركه بثقة." },
    start: { eyebrow: "لنبنِ الشيء الصحيح", title: "هل لديك فكرة أو مشكلة؟", subtitle: "أرسل التفاصيل الأولى، وسأقترح عليك الطريق الأنسب.", proof: "فكرة → خطة → تنفيذ", name: "الاسم", namePlaceholder: "كيف أناديك؟", email: "البريد الإلكتروني", emailPlaceholder: "you@example.com", need: "ما الذي تحتاجه؟", optionPlatform: "بناء منصة", optionAutomation: "أتمتة عمل", optionCourse: "دورة وتعلّم", optionConsulting: "استشارة AI", message: "رسالتك", messagePlaceholder: "اكتب الفكرة باختصار...", submit: "ابدأ المحادثة", note: "لا يتم إرسال شيء تلقائياً؛ سيُفتح لك البريد بعد التأكيد." },
    testimonials: { eyebrow: "صوت المجتمع", title: "التقنية تصبح أجمل عندما تخدم الناس", subtitle: "أثر المنصات لا يقاس بالشكل فقط، بل بما يتغير بعدها.", one: { quote: "منصة واضحة اختصرت علينا خطوات كثيرة في العمل اليومي.", name: "فريق شعبة IT", role: "الكلية التقنية الهندسية النجف" }, two: { quote: "التدريب صار أقرب للطالب وأسهل للمشاركة.", name: "طلبة المنصات", role: "تعلم وامتحانات" }, three: { quote: "الفكرة تحولت إلى نظام يعمل فعلاً، لا مجرد عرض.", name: "شريك في التنفيذ", role: "أتمتة وأنظمة تعليمية" } },
    channels: { eyebrow: "كن قريباً", title: "قنواتي المفتوحة", subtitle: "تحديثات، مشاريع، ومحتوى تقني بلا تعقيد.", telegram: "تحديثات مباشرة", github: "الكود والمشاريع", shlon: "تقنية ببساطة" },
    faq: { eyebrow: "هل لديك سؤال؟", title: "أسئلة متكررة", subtitle: "إذا لم تجد ما تبحث عنه، أرسل لي رسالة مباشرة.", one: { q: "ماذا تبني؟", a: "أبني منصات تعليمية وأنظمة امتحانات وأدوات أتمتة وذكاء اصطناعي." }, two: { q: "هل تعمل مع الطلبة والكليات؟", a: "نعم، أعمل على حلول تخدم الطلبة والكادر والعمليات الأكاديمية." }, three: { q: "هل الدورات مناسبة للمبتدئين؟", a: "نعم، تبدأ من الأساسيات وتتقدم عبر مشاريع عملية." }, four: { q: "كيف أتواصل معك؟", a: "راسلني عبر البريد أو Telegram أو Instagram." } },
    status: { online: "الأنظمة تعمل", build: "نسخة وارث الشخصية" },
    assistant: { launcher: "مساعد وارث", kicker: "مساعد محلي · سريع وخصوصي", name: "رفيق وارث", placeholder: "اسألني عن المشاريع أو الدورات...", quickCourses: "ما الدورات؟", quickProjects: "ماذا بنيت؟", quickContact: "كيف أتواصل؟", footnote: "إجابة محلية من محتوى المنصة — لا تُرسل بياناتك.", welcome: "أهلاً! أنا رفيق وارث. أقدر أوجهك إلى المشاريع، الدورات، الخدمات أو طريقة التواصل.", coursesAnswer: "ستجد مسارات عملية في الذكاء الاصطناعي وPython والويب وFlutter والأتمتة وأنظمة الامتحانات.", projectsAnswer: "أبرز الأعمال: منصة شعبة IT، نظام الدراسات العليا، منصات الامتحانات، ومركز أدوات AI.", contactAnswer: "تواصل عبر البريد أو Telegram @lof99 أو GitHub Warithh أو Instagram @shlon.tech.", servicesAnswer: "أساعد في أتمتة العمل وبناء منصات Flutter وFirebase واستشارات AI.", cvAnswer: "السيرة المهنية متاحة من قسم الشهادات أو بطاقة التعريف.", fallback: "أستطيع مساعدتك في المشاريع، الدورات، الخدمات، السيرة، أو التواصل." },
    account: { eyebrow: "رحلتك محفوظة بأمان", registerTitle: "أنشئ حسابك", loginTitle: "تسجيل الدخول", localMode: "الخادم غير مضبوط بعد؛ يمكنك المتابعة محلياً.", name: "الاسم", email: "البريد الإلكتروني", password: "كلمة المرور", submitRegister: "إنشاء حساب", submitLogin: "تسجيل الدخول", haveAccount: "لدي حساب بالفعل", needAccount: "إنشاء حساب جديد", success: "تم تسجيل الدخول وحفظ رحلتك على الخادم.", error: "تعذر إكمال العملية." }
  },
  en: {
    nav: { explore: "Explore", courses: "Courses", account: "My account" },
    explore: { eyebrow: "Your gateway to Warith's world", title: "Everything you need in one place", subtitle: "Learn, build, try, and connect with ideas designed for real life.", courses: "Courses", coursesNote: "Learn future skills", services: "Services", servicesNote: "Solutions built for you", faq: "Questions", faqNote: "Clear, quick answers", contact: "Contact me", contactNote: "Start a new idea", certificates: "Certificates", certificatesNote: "Proof of learning", testimonials: "Student voices", testimonialsNote: "Stories from reality", projects: "My projects", projectsNote: "Products that work", channels: "My channels", channelsNote: "Follow what is new" },
    courses: { eyebrow: "Learn by doing", title: "Courses that build your future", subtitle: "Short paths from programming to AI and educational systems.", details: "Explore path →", ai: { title: "AI Makers", description: "Understand AI and build practical solutions." }, python: { title: "Python Programming", description: "From zero to real tools and automation." }, web: { title: "Web Design", description: "Turn an idea into a fast, responsive website." }, flutter: { title: "Flutter & Dart", description: "Build cross-platform apps with one codebase." }, automation: { title: "Smart Automation", description: "Connect tools and save time in real work." }, exams: { title: "Exam Systems", description: "Design practice and assessment experiences." } },
    certificates: { eyebrow: "Proof of learning", title: "Finish the path. Carry the impact.", subtitle: "Courses combine projects, practice, and a record of what you built.", one: "Practical work you can show", two: "Clear learning paths", three: "Guidance from idea to product", cta: "Open professional CV" },
    journey: { eyebrow: "A platform that remembers your progress", title: "Build your journey, one step at a time", subtitle: "Choose a path and save progress on this device.", guest: "Local profile", dashboardTitle: "My learning journey", empty: "You have not started a path yet.", trackAi: "Applied AI path", trackAiNote: "AI from idea to useful tool", trackWeb: "Web building path", trackWebNote: "Beautiful UI and shippable product", trackSystems: "Systems path", trackSystemsNote: "Data, roles, and workflows", reset: "Reset journey", stepOne: "Choose a goal", stepOneNote: "Start with the problem.", stepTwo: "Learn the basics", stepTwoNote: "Short lessons tied to real work.", stepThree: "Build a first version", stepThreeNote: "Turn the idea into something testable.", stepFour: "Show the impact", stepFourNote: "Document and share what you made." },
    start: { eyebrow: "Let us build the right thing", title: "Have an idea or a problem?", subtitle: "Send the first details and I will suggest the right route.", proof: "Idea → plan → build", name: "Name", namePlaceholder: "What should I call you?", email: "Email", emailPlaceholder: "you@example.com", need: "What do you need?", optionPlatform: "Build a platform", optionAutomation: "Automate work", optionCourse: "Course and learning", optionConsulting: "AI consulting", message: "Message", messagePlaceholder: "Describe the idea briefly...", submit: "Start the conversation", note: "Nothing is sent automatically; email opens after confirmation." },
    testimonials: { eyebrow: "Community voice", title: "Technology gets better when it serves people", subtitle: "Impact is measured by what changes after launch.", one: { quote: "A clear platform removed many steps from our daily work.", name: "IT Division team", role: "Al-Najaf Engineering Technical College" }, two: { quote: "Practice became closer to students and easier to share.", name: "Platform students", role: "Learning and assessment" }, three: { quote: "The idea became a working system, not just a presentation.", name: "Implementation partner", role: "Automation and EdTech" } },
    channels: { eyebrow: "Stay close", title: "Open channels", subtitle: "Updates, projects, and technical content without the noise.", telegram: "Live updates", github: "Code and projects", shlon: "Tech made simple" },
    faq: { eyebrow: "Have a question?", title: "Frequently asked", subtitle: "If you cannot find what you need, send a direct message.", one: { q: "What do you build?", a: "Educational platforms, exam systems, automation, and applied AI tools." }, two: { q: "Do you work with students and colleges?", a: "Yes. I build solutions for students, staff, and academic operations." }, three: { q: "Are the courses beginner-friendly?", a: "Yes. Paths start with fundamentals and grow through projects." }, four: { q: "How can I contact you?", a: "Reach me by email, Telegram, or Instagram." } },
    status: { online: "Systems online", build: "Warith personal build" },
    assistant: { launcher: "Warith assistant", kicker: "Local assistant · fast and private", name: "Warith's Rafiq", placeholder: "Ask about projects or courses...", quickCourses: "What are the courses?", quickProjects: "What have you built?", quickContact: "How can I contact you?", footnote: "Local answers from this site — your data is not sent.", welcome: "Hi! I am Warith's Rafiq. I can guide you to projects, courses, services, or contact options.", coursesAnswer: "Find practical paths in AI, Python, web design, Flutter, automation, and exam systems.", projectsAnswer: "Highlights include the IT Division platform, Graduate Studies system, exam platforms, and AI tools desk.", contactAnswer: "Reach Warith by email, Telegram @lof99, GitHub Warithh, or Instagram @shlon.tech.", servicesAnswer: "I help with automation, Flutter and Firebase platforms, exam systems, and AI consulting.", cvAnswer: "The professional CV is available from the certificates or profile sections.", fallback: "I can help with projects, courses, services, the CV, or contact." },
    account: { eyebrow: "Your journey, saved safely", registerTitle: "Create your account", loginTitle: "Sign in", localMode: "The API is not configured yet; local mode is active.", name: "Name", email: "Email", password: "Password", submitRegister: "Create account", submitLogin: "Sign in", haveAccount: "I already have an account", needAccount: "Create a new account", success: "Signed in. Your journey is saved on the server.", error: "The operation failed." }
  }
};

function mergeI18n(base, extra) {
  if (!extra || typeof extra !== "object") return base;
  const output = { ...base };
  Object.entries(extra).forEach(([key, value]) => { output[key] = value && typeof value === "object" && !Array.isArray(value) ? mergeI18n(output[key] || {}, value) : value; });
  return output;
}

const state = {
  lang: localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANG,
  theme: localStorage.getItem(THEME_KEY) || "dark",
  i18n: fallbackI18nByLang[localStorage.getItem(LANGUAGE_KEY) || DEFAULT_LANG] || fallbackI18nByLang.en,
  updates: [],
  now: null,
  tools: [],
  projects: [],
  blogPosts: [],
  activeCategory: "all",
  activeBadge: "all",
  toolSearch: "",
  toolSort: "relevance",
  toolsExpanded: false
};

const fallbackProjects = [
  {
    "name": {
      "en": "IT Division Platform — Al-Najaf Engineering Technical College",
      "ar": "منصة شعبة تكنولوجيا المعلومات — الكلية التقنية الهندسية النجف"
    },
    "description": {
      "en": "Production Flutter + Firebase system for labs, attendance, exams, bookings, tickets, and staff workflows. Live for college operations.",
      "ar": "نظام إنتاجي بـ Flutter وFirebase لإدارة المختبرات والحضور والامتحانات والحجوزات والتذاكر وسير عمل الكادر — يعمل فعليًا في الكلية."
    },
    "tech": [
      "Flutter",
      "Firebase",
      "Firestore",
      "Cloud Functions",
      "Realtime",
      "RBAC"
    ],
    "image": "./assets/projects/real/it-dashboard.png",
    "demo": "https://edu-platform-najaf-prod-2026.web.app",
    "learn": "./cases/view.html?id=it-division"
  },
  {
    "name": {
      "en": "Graduate Studies Management System",
      "ar": "نظام إدارة الدراسات العليا"
    },
    "description": {
      "en": "End-to-end graduate studies workflows: student records, research stages, staff roles, Arabic-first ops, and delivery-ready college processes.",
      "ar": "إدارة كاملة لسير عمل الدراسات العليا: سجلات الطلبة، المراحل البحثية، أدوار الكادر، واجهة عربية، وعمليات جاهزة للتسليم داخل الكلية."
    },
    "tech": [
      "Flutter",
      "Firebase",
      "Role-based Access",
      "Arabic UX",
      "Workflow Automation"
    ],
    "image": "./assets/projects/real/grad-dashboard.png",
    "learn": "./cases/view.html?id=graduate-studies"
  },
  {
    "name": {
      "en": "Iraqi National English Exam Prep",
      "ar": "منصة التحضير للامتحان الوطني الإنجليزي"
    },
    "description": {
      "en": "Static exam-prep experience with passages, keyed questions, and practice flow for national English assessment.",
      "ar": "تجربة تحضير للامتحان الوطني الإنجليزي مع نصوص وأسئلة مفتاحية ومسار تدريب عملي."
    },
    "tech": [
      "HTML",
      "JavaScript",
      "Assessment UX",
      "GitHub Pages"
    ],
    "image": "./assets/projects/real/exam-en.png",
    "demo": "https://warithh.github.io/warith-exam-iq/",
    "github": "https://github.com/Warithh/warith-exam-iq",
    "learn": "./cases/view.html?id=exam-platforms"
  },
  {
    "name": {
      "en": "Arabic Exam Practice Platform",
      "ar": "منصة تدريب الامتحان العربي"
    },
    "description": {
      "en": "Focused Arabic exam drills with structured practice paths for students.",
      "ar": "تمارين مركّزة للامتحان العربي بمسارات تدريب منظمة للطلبة."
    },
    "tech": [
      "Web",
      "Education",
      "Assessment"
    ],
    "image": "./assets/projects/real/exam-ar.png",
    "github": "https://github.com/Warithh/WARITHARABICEXAM"
  },
  {
    "name": {
      "en": "Engineering Exam Hub",
      "ar": "مركز امتحانات هندسية"
    },
    "description": {
      "en": "Exam-oriented learning hub for engineering students with practical assessment routes.",
      "ar": "مركز تعلّم موجّه للامتحانات لطلبة الهندسة بمسارات تقييم عملية."
    },
    "tech": [
      "Web",
      "Engineering",
      "Assessment"
    ],
    "image": "./assets/projects/real/exam-eng.png",
    "github": "https://github.com/Warithh/engeaxam"
  },
  {
    "name": {
      "en": "AI Agent & Automation Hub (lof9x)",
      "ar": "مركز وكلاء الذكاء الاصطناعي والأتمتة (lof9x)"
    },
    "description": {
      "en": "Bilingual curated hub for AI updates, tool directory, agent workflows, and applied teaching methods.",
      "ar": "مركز ثنائي اللغة لتحديثات AI ودليل الأدوات وتدفقات الوكلاء وطرق التدريس التطبيقية."
    },
    "tech": [
      "Static Web",
      "i18n",
      "Curated AI Tools",
      "Agentic Workflows"
    ],
    "image": "./assets/projects/real/lof9x-home.png",
    "demo": "https://warithh.github.io/lof9x/",
    "github": "https://github.com/Warithh/lof9x"
  },
  {
    "name": {
      "en": "AI Telegram Assistant",
      "ar": "مساعد ذكاء اصطناعي على تيليجرام"
    },
    "description": {
      "en": "Telegram-facing AI entry point for quick answers, content help, and automation handoff.",
      "ar": "مدخل ذكاء اصطناعي عبر تيليجرام للإجابات السريعة والمحتوى وربط الأتمتة."
    },
    "tech": [
      "Telegram Bot",
      "AI API",
      "Automation"
    ],
    "image": "./assets/projects/proj-telegram-bot.jpg",
    "github": "https://github.com/Warithh/warith_ai_bot"
  }
];

const services = [
  "services.items.aiAutomation",
  "services.items.aiConsulting",
  "services.items.smartEnergy",
  "services.items.softwareDevelopment",
  "services.items.educationContent"
];

const elements = {
  html: document.documentElement,
  year: document.getElementById("year"),
  lastBuild: document.getElementById("lastBuild"),
  toast: document.getElementById("toast"),
  langToggle: document.getElementById("langToggle"),
  themeToggle: document.getElementById("themeToggle"),
  impactGrid: document.getElementById("impactGrid"),
  nowGrid: document.getElementById("nowGrid"),
  nowWeek: document.getElementById("nowWeek"),
  updatesGrid: document.getElementById("updatesGrid"),
  toolsGrid: document.getElementById("toolsGrid"),
  projectsGrid: document.getElementById("projectsGrid"),
  servicesGrid: document.getElementById("servicesGrid"),
  blogGrid: document.getElementById("blogGrid"),
  blogViewer: document.getElementById("blogViewer"),
  blogContent: document.getElementById("blogContent"),
  closePost: document.getElementById("closePost"),
  emailText: document.getElementById("emailText"),
  copyEmail: document.getElementById("copyEmail"),
  toolSearch: document.getElementById("toolSearch"),
  toolSort: document.getElementById("toolSort"),
  toolCategories: document.getElementById("toolCategories"),
  toolBadges: document.getElementById("toolBadges"),
  toolsShowMore: document.getElementById("toolsShowMore"),
  toolDetailsModal: document.getElementById("toolDetailsModal"),
  toolDetailsTitle: document.getElementById("toolDetailsTitle"),
  toolDetailsDescription: document.getElementById("toolDetailsDescription"),
  toolDetailsDeep: document.getElementById("toolDetailsDeep"),
  toolDetailsMeta: document.getElementById("toolDetailsMeta"),
  toolDetailsVisit: document.getElementById("toolDetailsVisit"),
  closeToolDetails: document.getElementById("closeToolDetails"),
  palette: document.getElementById("commandPalette"),
  paletteInput: document.getElementById("paletteInput"),
  paletteList: document.getElementById("paletteList"),
  cmdButton: document.getElementById("cmdButton"),
  assistantLauncher: document.getElementById("assistantLauncher"),
  assistantPanel: document.getElementById("assistantPanel"),
  assistantClose: document.getElementById("assistantClose"),
  assistantMessages: document.getElementById("assistantMessages"),
  assistantForm: document.getElementById("assistantForm"),
  assistantInput: document.getElementById("assistantInput"),
  scrollTopButton: document.getElementById("scrollTopButton"),
  readingProgress: document.getElementById("readingProgress"),
  journeyScore: document.getElementById("journeyScore"),
  journeyProgress: document.getElementById("journeyProgress"),
  journeyStatus: document.getElementById("journeyStatus"),
  resetJourney: document.getElementById("resetJourney"),
  startForm: document.getElementById("startForm"),
  accountButton: document.getElementById("accountButton"),
  accountModal: document.getElementById("accountModal"),
  closeAccount: document.getElementById("closeAccount"),
  accountForm: document.getElementById("accountForm"),
  accountTitle: document.getElementById("accountTitle"),
  accountStatus: document.getElementById("accountStatus"),
  accountModeToggle: document.getElementById("accountModeToggle")
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Site-root asset paths (./assets/...) work from home; rewrite for nested pages. */
function resolveAsset(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const cleaned = String(path).replace(/^\.\.\//, "").replace(/^\.\//, "");
  const fromNested = /\/(cases|tools)\//.test(location.pathname);
  return (fromNested ? "../" : "./") + cleaned;
}

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function t(path, fallback = "") {
  const chunks = path.split(".");
  let current = state.i18n;
  for (const chunk of chunks) {
    current = current?.[chunk];
    if (current === undefined) {
      return fallback || path;
    }
  }
  if (typeof current === "string") {
    return current;
  }
  return fallback || path;
}

function pickLangValue(item) {
  if (item == null) return "";
  if (typeof item === "string") return item;
  if (typeof item !== "object") return "";
  return item[state.lang] || item.en || item.ar || item[DEFAULT_LANG] || "";
}

function formatToolDisplayName(item) {
  const ar = item?.name?.ar || "";
  const en = item?.name?.en || "";
  const localized = pickLangValue(item.name);
  if (state.lang === "ar" && ar && en && ar !== en) {
    return `${ar} (${en})`;
  }
  return localized;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 1600);
}

function addAssistantMessage(message, role = "bot") {
  if (!elements.assistantMessages) return;
  const bubble = document.createElement("div");
  bubble.className = `assistant-message ${role}`;
  bubble.textContent = message;
  elements.assistantMessages.appendChild(bubble);
  elements.assistantMessages.scrollTop = elements.assistantMessages.scrollHeight;
}

function assistantAnswer(input) {
  const value = String(input || "").trim().toLowerCase();
  if (!value) return t("assistant.fallback");
  if (/(دور|course|تعلم|learn|python|flutter|بايثون)/i.test(value)) {
    document.getElementById("courses")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return t("assistant.coursesAnswer");
  }
  if (/(مشروع|project|بنيت|built|منصة|platform)/i.test(value)) {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return t("assistant.projectsAnswer");
  }
  if (/(تواصل|contact|email|بريد|تيلي|telegram|github|انستا|instagram)/i.test(value)) {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return t("assistant.contactAnswer");
  }
  if (/(خدم|service|استشار|consult|أتمت|automation)/i.test(value)) {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return t("assistant.servicesAnswer");
  }
  if (/(سير|cv|resume|خبر|من أنت|who)/i.test(value)) {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth", block: "start" });
    return t("assistant.cvAnswer");
  }
  return t("assistant.fallback");
}

function openAssistant() {
  if (!elements.assistantPanel) return;
  elements.assistantPanel.hidden = false;
  elements.assistantPanel.classList.add("is-open");
  elements.assistantLauncher?.setAttribute("aria-expanded", "true");
  if (!elements.assistantMessages?.children.length) addAssistantMessage(t("assistant.welcome"));
  elements.assistantInput?.focus();
}

function closeAssistant() {
  if (!elements.assistantPanel) return;
  elements.assistantPanel.classList.remove("is-open");
  elements.assistantPanel.hidden = true;
  elements.assistantLauncher?.setAttribute("aria-expanded", "false");
}

function setupReadingProgress() {
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (elements.readingProgress) elements.readingProgress.style.width = `${progress}%`;
    elements.scrollTopButton?.classList.toggle("is-visible", window.scrollY > 520);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function readJourney() {
  try {
    return JSON.parse(localStorage.getItem(JOURNEY_KEY)) || { track: null, step: 0 };
  } catch (error) {
    return { track: null, step: 0 };
  }
}

function renderJourney() {
  const journey = readJourney();
  const score = Math.max(0, Math.min(100, journey.step * 25));
  if (elements.journeyScore) elements.journeyScore.textContent = `${score}%`;
  if (elements.journeyProgress) elements.journeyProgress.style.width = `${score}%`;
  if (elements.journeyStatus) {
    elements.journeyStatus.textContent = journey.track
      ? `${journey.track} · ${score}% — ${state.lang === "ar" ? "استمر، أنت تبني شيئاً حقيقياً." : "Keep going — you are building something real."}`
      : t("journey.empty");
  }
  document.querySelectorAll("[data-track]").forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.track === journey.track);
  });
}

async function syncJourneyToApi(journey) {
  if (!window.lof9xApi?.enabled || !localStorage.getItem("lof9x_api_token")) return;
  try { await window.lof9xApi.saveJourney(journey); } catch (error) { /* local progress remains the fallback */ }
}

function setupLearningJourney() {
  document.querySelectorAll("[data-track]").forEach((button) => {
    button.addEventListener("click", () => {
      const journey = readJourney();
      const next = journey.track === button.dataset.track ? Math.min(4, journey.step + 1) : 1;
      const updated = { track: button.dataset.track, step: next };
      localStorage.setItem(JOURNEY_KEY, JSON.stringify(updated));
      syncJourneyToApi(updated);
      renderJourney();
      showToast(state.lang === "ar" ? "تم حفظ رحلتك على هذا الجهاز" : "Your journey is saved on this device");
    });
  });
  elements.resetJourney?.addEventListener("click", () => {
    localStorage.removeItem(JOURNEY_KEY);
    renderJourney();
  });
  renderJourney();
  if (window.lof9xApi?.enabled && localStorage.getItem("lof9x_api_token")) {
    window.lof9xApi.getJourney().then((result) => {
      if (result?.journey) {
        localStorage.setItem(JOURNEY_KEY, JSON.stringify(result.journey));
        renderJourney();
      }
    }).catch(() => {});
  }
}

function setupStartForm() {
  elements.startForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(elements.startForm).entries());
    localStorage.setItem("lof9x_last_inquiry", JSON.stringify({ ...data, createdAt: new Date().toISOString() }));
    if (window.lof9xApi?.enabled) {
      window.lof9xApi.submitInquiry(data).then(() => showToast(state.lang === "ar" ? "تم استلام طلبك" : "Your inquiry was received")).catch(() => showToast(t("account.error")));
      return;
    }
    const subject = encodeURIComponent(`lof9x · ${data.need || "New inquiry"}`);
    const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nNeed: ${data.need}\n\n${data.message || ""}`);
    showToast(state.lang === "ar" ? "تم حفظ الطلب، سيتم فتح البريد الآن" : "Saved — opening your email now");
    window.setTimeout(() => { window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`; }, 350);
  });
}

function openAccount() {
  elements.accountModal?.classList.remove("hidden");
  elements.accountForm?.querySelector("input")?.focus();
}

function closeAccount() { elements.accountModal?.classList.add("hidden"); }

function setupAccount() {
  let loginMode = false;
  const syncMode = () => {
    if (!elements.accountForm) return;
    elements.accountForm.querySelector("#accountName").closest("label").hidden = loginMode;
    elements.accountTitle.textContent = t(loginMode ? "account.loginTitle" : "account.registerTitle");
    elements.accountForm.querySelector("button[type=submit]").textContent = t(loginMode ? "account.submitLogin" : "account.submitRegister");
    elements.accountModeToggle.textContent = t(loginMode ? "account.needAccount" : "account.haveAccount");
    elements.accountStatus.textContent = window.lof9xApi?.enabled ? "API connected" : t("account.localMode");
  };
  elements.accountButton?.addEventListener("click", openAccount);
  elements.closeAccount?.addEventListener("click", closeAccount);
  elements.accountModal?.addEventListener("click", (event) => { if (event.target === elements.accountModal) closeAccount(); });
  elements.accountModeToggle?.addEventListener("click", () => { loginMode = !loginMode; syncMode(); });
  elements.accountForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!window.lof9xApi?.enabled) { showToast(t("account.localMode")); return; }
    const data = Object.fromEntries(new FormData(elements.accountForm).entries());
    try {
      const result = loginMode ? await window.lof9xApi.login(data) : await window.lof9xApi.register(data);
      if (result?.user) { showToast(t("account.success")); closeAccount(); }
    } catch (error) { showToast(t("account.error")); }
  });
  syncMode();
}

function setupAssistant() {
  elements.assistantLauncher?.addEventListener("click", openAssistant);
  elements.assistantClose?.addEventListener("click", closeAssistant);
  elements.assistantForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = elements.assistantInput.value.trim();
    if (!value) return;
    addAssistantMessage(value, "user");
    elements.assistantInput.value = "";
    window.setTimeout(() => addAssistantMessage(assistantAnswer(value)), 180);
  });
  document.querySelectorAll("[data-assistant-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      openAssistant();
      const prompt = button.dataset.assistantPrompt;
      const labels = { courses: t("assistant.quickCourses"), projects: t("assistant.quickProjects"), contact: t("assistant.quickContact") };
      addAssistantMessage(labels[prompt] || prompt, "user");
      window.setTimeout(() => addAssistantMessage(assistantAnswer(prompt)), 180);
    });
  });
  elements.scrollTopButton?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  setupReadingProgress();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    node.placeholder = t(node.dataset.i18nPlaceholder);
  });

  elements.langToggle.textContent = state.lang === "en" ? "AR" : "EN";
  elements.html.lang = state.lang;
  elements.html.dir = state.lang === "ar" ? "rtl" : "ltr";
  elements.year.textContent = new Date().getFullYear();
  elements.emailText.textContent = EMAIL;
  elements.paletteInput.placeholder = t("commandPalette.placeholder");
  elements.toolSort.value = state.toolSort;
  if (elements.themeToggle) {
    elements.themeToggle.textContent = state.theme === "dark" ? t("theme.dark", "Dark") : t("theme.light", "Light");
  }
}

function applyTheme() {
  elements.html.dataset.theme = state.theme === "light" ? "light" : "dark";
  if (elements.themeToggle) {
    elements.themeToggle.textContent = state.theme === "dark" ? t("theme.dark", "Dark") : t("theme.light", "Light");
  }
}

async function loadI18n(lang) {
  try {
    const response = await fetch(`./lang/${lang}.json`, { cache: "no-store" });
    if (!response.ok) throw new Error("i18n fetch failed");
    state.i18n = await response.json();
  } catch (error) {
    state.i18n = mergeI18n(fallbackI18nByLang[lang] || fallbackI18nByLang.en, platformFallbackByLang[lang] || platformFallbackByLang.en);
  }
}


async function loadImpact() {
  const grid = elements.impactGrid;
  if (!grid) return;
  try {
    const response = await fetch("./data/cases.json", { cache: "no-store" });
    if (!response.ok) throw new Error("cases fetch failed");
    renderImpact(await response.json());
  } catch (error) {
    grid.innerHTML = `<article class="card"><p>${escapeHtml(t("impact.loadError"))}</p></article>`;
  }
}

function renderImpact(cases) {
  const grid = elements.impactGrid;
  if (!grid) return;
  grid.innerHTML = "";
  (cases || []).slice(0, 3).forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 45}ms`);
    const title = escapeHtml(pickLangValue(item.title));
    const subtitle = escapeHtml(pickLangValue(item.subtitle));
    const cover = escapeHtml(resolveAsset(item.cover || item.coverFallback || "./assets/project-edtech.svg"));
    const fallback = escapeHtml(resolveAsset(item.coverFallback || "./assets/project-edtech.svg"));
    const href = `./cases/view.html?id=${encodeURIComponent(item.id)}`;
    card.innerHTML = `
      <img class="project-thumb" src="${cover}" alt="${title}" loading="lazy"
        onerror="this.onerror=null;this.src='${fallback}';">
      <div class="card-top">
        <h3>${title}</h3>
        <a class="card-link" href="${href}">${escapeHtml(t("impact.readCase"))}</a>
      </div>
      <p>${subtitle}</p>
    `;
    grid.appendChild(card);
  });
  revealObserver();
}

const fallbackNow = {
  weekOf: { en: "Week of 29 Nov 2026", ar: "أسبوع 29 نوفمبر 2026" },
  note: { en: "Three picks only. Everything else waits.", ar: "ثلاث اختيارات فقط. الباقي ينتظر." },
  items: [
    {
      name: { en: "GPT-6.2 Sol", ar: "GPT-6.2 Sol" },
      role: { en: "Everyday tasks", ar: "للمهام اليومية" },
      why: {
        en: "Everyday coding, writing, and multi-step tasks — keep Astra for the hard session.",
        ar: "البرمجة والكتابة والمهام متعددة الخطوات يوميًا — Astra للجلسة الصعبة فقط."
      },
      link: "https://openai.com/index/introducing-gpt-6-2-astra-sol/"
    },
    {
      name: { en: "Claude Ship", ar: "Claude Ship" },
      role: { en: "PR review & fixes", ar: "مراجعة طلبات الدمج" },
      why: {
        en: "Review and fix college pull requests; approve only what a written policy allows.",
        ar: "مراجعة وإصلاح طلبات دمج الكلية؛ الموافقة فقط لما تسمح به سياسة مكتوبة."
      },
      link: "https://claude.com/resources/articles/introducing-claude-ship"
    },
    {
      name: { en: "Gemini 4 Neon", ar: "Gemini 4 Neon" },
      role: { en: "Fast frontier work", ar: "مهام سريعة متقدمة" },
      why: {
        en: "Short software and knowledge tasks when Sol is not enough and Carbon would be overkill.",
        ar: "مهام برمجة ومعرفة قصيرة حين لا يكفي Sol ويكون Carbon أثقل من اللازم."
      },
      link: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/"
    }
  ]
};

async function loadNow() {
  try {
    const response = await fetch("./data/now.json", { cache: "no-store" });
    if (!response.ok) throw new Error("now fetch failed");
    state.now = await response.json();
  } catch (error) {
    state.now = fallbackNow;
  }
  renderNow();
}

function renderNow() {
  if (!elements.nowGrid) return;
  const data = state.now || fallbackNow;
  if (elements.nowWeek) {
    elements.nowWeek.textContent = pickLangValue(data.weekOf) || "";
  }
  elements.nowGrid.innerHTML = "";
  (data.items || []).forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 45}ms`);
    const name = escapeHtml(pickLangValue(item.name));
    const role = escapeHtml(pickLangValue(item.role));
    const why = escapeHtml(pickLangValue(item.why));
    card.innerHTML = `
      <div class="card-top">
        <h3>${name}</h3>
        <a class="card-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${t("now.open") || t("common.source")}</a>
      </div>
      <p class="eyebrow" style="margin-bottom:0.55rem">${role}</p>
      <p>${why}</p>
    `;
    elements.nowGrid.appendChild(card);
  });
  revealObserver();
}

async function loadUpdates() {
  try {
    const response = await fetch("./data/updates.json", { cache: "no-store" });
    if (!response.ok) throw new Error("updates fetch failed");
    state.updates = await response.json();
  } catch (error) {
    state.updates = fallbackUpdates;
  }
  renderUpdates();
}

function renderUpdates() {
  elements.updatesGrid.innerHTML = "";
  state.updates.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 45}ms`);
    const title = escapeHtml(pickLangValue(item.title));
    const summary = escapeHtml(pickLangValue(item.summary));
    const category = escapeHtml(item.category);
    const org = escapeHtml(item.organization);
    const date = escapeHtml(item.date);
    card.innerHTML = `
      <div class="card-top">
        <h3>${title}</h3>
        <a class="card-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${t("common.source")}</a>
      </div>
      <p>${summary}</p>
      <div class="meta">
        <span class="tag">${category}</span>
        <span class="tag">${org}</span>
        <span class="tag">${date}</span>
      </div>
    `;
    elements.updatesGrid.appendChild(card);
  });
  elements.lastBuild.textContent = `${t("footer.lastUpdated")} ${state.updates[0]?.date || "-"}`;
  revealObserver();
}

async function loadTools() {
  try {
    const response = await fetch("./data/tools.json", { cache: "no-store" });
    if (!response.ok) throw new Error("tools fetch failed");
    state.tools = decorateTools(await response.json());
  } catch (error) {
    state.tools = decorateTools(fallbackTools);
  }
  renderToolCategories();
  renderToolBadges();
  renderTools();
}

async function loadProjects() {
  try {
    const response = await fetch("./data/projects.json", { cache: "no-store" });
    if (!response.ok) throw new Error("projects fetch failed");
    state.projects = await response.json();
  } catch (error) {
    state.projects = fallbackProjects;
  }
  renderProjects();
}

function getLocalizedTool(item) {
  const scoreByBadge = { Popular: 10, New: 8, API: 5, Free: 3, Paid: 2, OpenSource: 4 };
  const popularityScore = (item.badges || []).reduce((sum, badge) => sum + (scoreByBadge[badge] || 1), 0);
  return {
    id: item.id || item.name?.en || item.name?.ar || Math.random().toString(36).slice(2),
    slug: item.slug || slugify(item.name?.en || item.name?.ar || item.id),
    nameEn: item.name?.en || "",
    name: pickLangValue(item.name),
    displayName: formatToolDisplayName(item),
    description: pickLangValue(item.description),
    category: item.category,
    link: item.link,
    badges: item.badges || [],
    added: item.added || "",
    popularityScore
  };
}

function decorateTools(rawTools) {
  const badgeMap = {
    "ChatGPT": ["Popular", "Paid", "API", "New"],
    "Claude": ["Popular", "Paid", "API"],
    "Gemini": ["Popular", "Paid", "API"],
    "DeepSeek Chat": ["Popular", "Free", "API"],
    "Meta AI": ["New", "Free"],
    "Mistral Le Chat": ["New", "Free", "API"],
    "Cursor": ["Popular", "Paid"],
    "GitHub Copilot": ["Popular", "Paid"],
    "Windsurf Editor": ["New", "Paid"],
    "v0 by Vercel": ["Popular", "Free"],
    "Codeium": ["Free", "Popular"],
    "Replit Agent": ["New", "Paid"],
    "Amazon Q Developer": ["New", "Paid", "API"],
    "Midjourney": ["Popular", "Paid"],
    "DALL-E": ["Popular", "Paid", "API"],
    "Adobe Firefly": ["Popular", "Paid"],
    "Ideogram": ["New", "Free"],
    "Stable Diffusion": ["Popular", "OpenSource", "Free"],
    "Leonardo AI": ["Popular", "Paid"],
    "Canva Magic Studio": ["Popular", "Paid"],
    "Runway": ["Popular", "Paid"],
    "Pika": ["New", "Paid"],
    "Luma Dream Machine": ["New", "Paid"],
    "Synthesia": ["Popular", "Paid"],
    "HeyGen": ["Popular", "Paid"],
    "Descript": ["Popular", "Paid"],
    "Perplexity": ["Popular", "Free"],
    "Elicit": ["Popular", "Free"],
    "Consensus": ["Popular", "Free"],
    "Scite": ["Paid"],
    "Semantic Scholar": ["Free"],
    "Connected Papers": ["Free"],
    "Notion AI": ["Popular", "Paid"],
    "Zapier AI": ["Popular", "Paid", "API"],
    "Microsoft Copilot": ["Popular", "Paid"],
    "ClickUp AI": ["Paid"],
    "Slack AI": ["Paid"],
    "Grammarly AI": ["Popular", "Paid"]
  };

  return rawTools.map((tool, index) => ({
    ...tool,
    id: tool.id || `tool-${index + 1}`,
    badges: tool.badges?.length ? tool.badges : (badgeMap[tool.name?.en] || ["Popular"])
  }));
}

function categoryGuidance(category) {
  const data = {
    en: {
      "AI Chat": "Research, ideation, drafting, reasoning, and daily AI assistant workflows.",
      "Coding AI": "Code generation, refactoring, debugging, tests, documentation, and architecture support.",
      "Image Generation": "Visual design, social media assets, branding, concept art, and marketing creatives.",
      "Video Generation": "Video creation, localization, explainers, and short-form content production.",
      "Research AI": "Academic research, citation-backed answers, trend scanning, and literature review.",
      "Productivity AI": "Task automation, summaries, meeting notes, planning, and team productivity.",
      "Audio AI": "Voice generation, voiceovers, dubbing, podcasts, and multilingual audio workflows.",
      "Agents & Automation": "Building autonomous workflows, AI agents, integrations, and business process automation.",
      "Presentation AI": "Generating decks, reports, visual narratives, and executive-ready storytelling assets.",
      "Data AI": "Predictive analytics, dashboard intelligence, business insights, and data-driven decision support."
    },
    ar: {
      "AI Chat": "للبحث الذكي، توليد الأفكار، صياغة المحتوى، الاستدلال، ومهام المساعد اليومي.",
      "Coding AI": "لتوليد الكود، إعادة الهيكلة، اكتشاف الأخطاء، الاختبارات، التوثيق، ودعم المعمارية.",
      "Image Generation": "للتصميم البصري، محتوى السوشال، الهوية البصرية، الفن المفاهيمي، والإعلانات.",
      "Video Generation": "لإنتاج الفيديو، التوطين، الشروحات، والمحتوى المرئي القصير.",
      "Research AI": "للبحث الأكاديمي، الإجابات الموثقة، تتبع الاتجاهات، ومراجعة الأدبيات.",
      "Productivity AI": "لأتمتة المهام، التلخيص، ملاحظات الاجتماعات، التخطيط، ورفع إنتاجية الفرق.",
      "Audio AI": "لتوليد الصوت، التعليق الاحترافي، الدبلجة، البودكاست، وتدفقات الصوت متعددة اللغات.",
      "Agents & Automation": "لبناء وكلاء ذكيين وتدفقات عمل مستقلة وتكاملات وأتمتة عمليات الأعمال.",
      "Presentation AI": "لإنشاء عروض تقديمية وتقارير وسرد بصري احترافي جاهز للإدارة والعملاء.",
      "Data AI": "للتحليلات التنبؤية، ذكاء لوحات المعلومات، استخلاص الرؤى، ودعم القرارات بالبيانات."
    }
  };
  return data[state.lang]?.[category] || data.en[category] || "";
}

function usageModel(tool) {
  const badges = tool.badges || [];
  if (state.lang === "ar") {
    if (badges.includes("Free") && badges.includes("Paid")) return "نسخة مجانية + خطط مدفوعة متقدمة.";
    if (badges.includes("Free")) return "مجانًا مع خيارات توسع مستقبلية.";
    if (badges.includes("Paid")) return "خدمة مدفوعة باشتراك احترافي.";
    return "نموذج استخدام يعتمد على الخدمة والمزود.";
  }
  if (badges.includes("Free") && badges.includes("Paid")) return "Free tier plus advanced paid plans.";
  if (badges.includes("Free")) return "Free access with optional expansion paths.";
  if (badges.includes("Paid")) return "Paid subscription-based professional service.";
  return "Usage model depends on provider and deployment type.";
}

function usageSteps() {
  if (state.lang === "ar") {
    return [
      "حدد الهدف بوضوح (محتوى، كود، بحث، أو إنتاجية).",
      "جهز مدخلات دقيقة (وصف، بيانات، ملفات، أو أمثلة).",
      "نفّذ تجربة أولية، ثم قيّم النتائج وحسّن البرومبت/الإعدادات.",
      "فعّل التكامل أو الأتمتة لتحقيق قيمة عملية مستمرة."
    ];
  }
  return [
    "Define a clear outcome (content, code, research, or productivity).",
    "Prepare precise inputs (prompt, data, files, or examples).",
    "Run a first iteration, evaluate quality, then refine settings/prompts.",
    "Integrate or automate the workflow for repeatable business value."
  ];
}

function renderToolCategories() {
  const categories = Array.from(new Set(state.tools.map((tool) => tool.category)));
  elements.toolCategories.innerHTML = "";
  const allBtn = document.createElement("button");
  allBtn.className = `chip ${state.activeCategory === "all" ? "active" : ""}`;
  allBtn.textContent = t("tools.allCategories");
  allBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    renderToolCategories();
    renderTools();
  });
  elements.toolCategories.appendChild(allBtn);

  categories.forEach((category) => {
    const button = document.createElement("button");
    button.className = `chip ${state.activeCategory === category ? "active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      state.activeCategory = category;
      renderToolCategories();
      renderTools();
    });
    elements.toolCategories.appendChild(button);
  });
}

function renderToolBadges() {
  const allBadges = Array.from(new Set(state.tools.flatMap((tool) => tool.badges || [])));
  elements.toolBadges.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = `chip ${state.activeBadge === "all" ? "active" : ""}`;
  allBtn.textContent = t("tools.allBadges");
  allBtn.addEventListener("click", () => {
    state.activeBadge = "all";
    renderToolBadges();
    renderTools();
  });
  elements.toolBadges.appendChild(allBtn);

  allBadges.forEach((badge) => {
    const button = document.createElement("button");
    button.className = `chip ${state.activeBadge === badge ? "active" : ""}`;
    button.textContent = badge;
    button.addEventListener("click", () => {
      state.activeBadge = badge;
      renderToolBadges();
      renderTools();
    });
    elements.toolBadges.appendChild(button);
  });
}

function openToolDetails(tool) {
  elements.toolDetailsTitle.textContent = tool.displayName || tool.name;
  elements.toolDetailsDescription.textContent = tool.description;
  elements.toolDetailsVisit.textContent = t("common.visit");
  elements.toolDetailsVisit.href = tool.link;
  const guide = typeof window.getToolGuide === "function"
    ? window.getToolGuide(tool, state.lang)
    : {
      what: tool.description,
      bestFor: categoryGuidance(tool.category),
      steps: usageSteps(),
      model: usageModel(tool)
    };
  const steps = Array.isArray(guide.steps) && guide.steps.length ? guide.steps : usageSteps();
  elements.toolDetailsDeep.innerHTML = `
    <p class="deep-title">${t("tools.detailWhat")}</p>
    <p>${escapeHtml(guide.what || tool.description)}</p>
    <p class="deep-title">${t("tools.detailBestFor")}</p>
    <p>${escapeHtml(guide.bestFor || categoryGuidance(tool.category))}</p>
    <p class="deep-title">${t("tools.detailHowToUse")}</p>
    <ul>
      <li>${escapeHtml(steps[0])}</li>
      <li>${escapeHtml(steps[1])}</li>
      <li>${escapeHtml(steps[2])}</li>
      <li>${escapeHtml(steps[3])}</li>
    </ul>
    <p class="deep-title">${t("tools.detailModel")}</p>
    <p>${escapeHtml(guide.model || usageModel(tool))}</p>
  `;
  elements.toolDetailsMeta.innerHTML = `
    <span class="tag">${escapeHtml(tool.category)}</span>
    ${(tool.badges || []).map((badge) => `<span class="tag tag-badge">${escapeHtml(badge)}</span>`).join("")}
  `;
  elements.toolDetailsModal.classList.remove("hidden");
}

function closeToolDetails() {
  elements.toolDetailsModal.classList.add("hidden");
}

function renderTools() {
  const query = state.toolSearch.trim().toLowerCase();
  const filtered = state.tools
    .map((item, index) => ({ ...getLocalizedTool(item), sourceIndex: index }))
    .filter((tool) => state.activeCategory === "all" || tool.category === state.activeCategory)
    .filter((tool) => state.activeBadge === "all" || (tool.badges || []).includes(state.activeBadge))
    .filter((tool) => !query || `${tool.name} ${tool.description}`.toLowerCase().includes(query));

  if (state.toolSort === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.toolSort === "popular") {
    filtered.sort((a, b) => b.popularityScore - a.popularityScore);
  } else if (state.toolSort === "newest") {
    const recency = (tool) => {
      const parsed = Date.parse(tool.added || "");
      if (!Number.isNaN(parsed)) return parsed;
      if ((tool.badges || []).includes("New")) return 1;
      return 0;
    };
    filtered.sort((a, b) => recency(b) - recency(a) || a.sourceIndex - b.sourceIndex);
  }

  elements.toolsGrid.innerHTML = "";
  if (!filtered.length) {
    elements.toolsGrid.innerHTML = `<article class="card">${escapeHtml(t("tools.noResults"))}</article>`;
    if (elements.toolsShowMore) elements.toolsShowMore.hidden = true;
    return;
  }

  const previewLimit = 9;
  const visible = state.toolsExpanded || filtered.length <= previewLimit
    ? filtered
    : filtered.slice(0, previewLimit);

  visible.forEach((tool, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 35}ms`);
    card.innerHTML = `
      <div class="card-top">
        <h3>${escapeHtml(tool.displayName || tool.name)}</h3>
        <a class="card-link" href="${escapeHtml(tool.link)}" target="_blank" rel="noopener">${t("common.visit")}</a>
      </div>
      <p>${escapeHtml(tool.description)}</p>
      <div class="meta">
        <span class="tag">${escapeHtml(tool.category)}</span>
        ${(tool.badges || []).slice(0, 4).map((badge) => `<span class="tag tag-badge">${escapeHtml(badge)}</span>`).join("")}
      </div>
      <div class="meta">
        <a class="card-link" href="./tools/tool.html?slug=${encodeURIComponent(tool.slug)}">${t("tools.openPage")}</a>
        <button class="card-link tool-details-btn" data-tool-id="${escapeHtml(tool.id)}">${t("tools.viewDetails")}</button>
      </div>
    `;
    elements.toolsGrid.appendChild(card);
  });
  elements.toolsGrid.querySelectorAll(".tool-details-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const target = filtered.find((item) => item.id === button.dataset.toolId);
      if (target) openToolDetails(target);
    });
  });

  if (elements.toolsShowMore) {
    const remaining = filtered.length - previewLimit;
    if (!state.toolsExpanded && remaining > 0) {
      elements.toolsShowMore.hidden = false;
      elements.toolsShowMore.textContent = `${t("tools.showMore")} (${remaining})`;
    } else if (state.toolsExpanded && filtered.length > previewLimit) {
      elements.toolsShowMore.hidden = false;
      elements.toolsShowMore.textContent = t("tools.showLess");
    } else {
      elements.toolsShowMore.hidden = true;
    }
  }
  revealObserver();
}

function renderProjects() {
  elements.projectsGrid.innerHTML = "";
  const projectList = state.projects?.length ? state.projects : fallbackProjects;
  projectList.forEach((project, index) => {
    const card = document.createElement("article");
    const featured = Boolean(project.featured);
    card.className = featured ? "card project-card project-card-featured reveal" : "card project-card reveal";
    card.style.setProperty("--stagger", `${index * 45}ms`);
    const isAr = state.lang === "ar";
    const actions = [];
    if (project.demo) actions.push(`<a class="card-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener">${t("common.demo")}</a>`);
    if (project.github) actions.push(`<a class="card-link" href="${escapeHtml(project.github)}" target="_blank" rel="noopener">GitHub</a>`);
    if (project.learn) actions.push(`<a class="card-link" href="${escapeHtml(project.learn)}" target="_blank" rel="noopener">${t("common.learn")}</a>`);
    const actionHtml = actions.length
      ? `<div class="meta">${actions.join("")}</div>`
      : `<div class="meta"><span class="tag">${isAr ? "فكرة مشروع" : "Project Idea"}</span></div>`;
    const status = project.status ? `<span class="project-status">${escapeHtml(pickLangValue(project.status))}</span>` : "";
    card.innerHTML = `
      <div class="project-media">
        <img src="${escapeHtml(resolveAsset(project.image))}" class="project-thumb" alt="${escapeHtml(pickLangValue(project.name))}" loading="${index < 2 ? "eager" : "lazy"}" decoding="async">
        ${status}
      </div>
      <div class="project-body">
        <div class="card-top">
          <h3>${escapeHtml(pickLangValue(project.name))}</h3>
        </div>
        <p>${escapeHtml(pickLangValue(project.description))}</p>
        <div class="meta">
          ${(project.tech || []).map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("")}
        </div>
        ${actionHtml}
      </div>
    `;
    elements.projectsGrid.appendChild(card);
  });
  revealObserver();
}

function renderServices() {
  elements.servicesGrid.innerHTML = "";
  services.forEach((key, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 55}ms`);
    card.innerHTML = `<h3>${escapeHtml(t(key + ".title"))}</h3><p>${escapeHtml(t(key + ".description"))}</p>`;
    elements.servicesGrid.appendChild(card);
  });
  revealObserver();
}

function markdownToHtml(content) {
  const escaped = escapeHtml(content);
  const withCode = escaped.replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>");
  return withCode
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/^\- (.*$)/gim, "<li>$1</li>")
    .replace(/\n{2,}/g, "</p><p>")
    .replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/^(?!<h|<li|<pre|<\/p|<a)(.+)$/gim, "<p>$1</p>")
    .replace(/<p><li>/g, "<ul><li>")
    .replace(/<\/li><\/p>/g, "</li></ul>")
    .replace(/<p><\/p>/g, "");
}

async function loadBlog() {
  try {
    const response = await fetch("./blog/posts.json", { cache: "no-store" });
    if (!response.ok) throw new Error("posts fetch failed");
    state.blogPosts = await response.json();
  } catch (error) {
    state.blogPosts = fallbackPosts;
  }
  renderBlogCards();
}

function renderBlogCards() {
  elements.blogGrid.innerHTML = "";
  state.blogPosts.forEach((post, index) => {
    const card = document.createElement("article");
    card.className = "card reveal";
    card.style.setProperty("--stagger", `${index * 50}ms`);
    const readLabel = t("blog.read");
    const readControl = post.page
      ? `<a class="card-link" href="./blog/${escapeHtml(post.page)}">${readLabel}</a>`
      : `<button class="card-link" data-post-index="${index}">${readLabel}</button>`;
    card.innerHTML = `
      <div class="card-top">
        <h3>${escapeHtml(pickLangValue(post.title))}</h3>
        ${readControl}
      </div>
      <p>${escapeHtml(pickLangValue(post.excerpt))}</p>
      <div class="meta"><span class="tag">${escapeHtml(post.date)}</span></div>
    `;
    const button = card.querySelector("button[data-post-index]");
    if (button) button.addEventListener("click", () => openPost(post));
    elements.blogGrid.appendChild(card);
  });
  revealObserver();
}

function resolvePostFile(post) {
  if (!post) return "";
  if (typeof post.file === "object") {
    return post.file[state.lang] || post.file[DEFAULT_LANG] || "";
  }
  if (state.lang === "ar" && typeof post.fileAr === "string") return post.fileAr;
  return post.file || "";
}

async function openPost(post) {
  const file = typeof post === "string" ? post : resolvePostFile(post);
  try {
    const response = await fetch(`./blog/${file}`, { cache: "no-store" });
    if (!response.ok) throw new Error("post fetch failed");
    const md = await response.text();
    elements.blogContent.innerHTML = markdownToHtml(md);
    elements.blogViewer.classList.remove("hidden");
    elements.blogViewer.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    const langFallback = fallbackPostContent[state.lang] || fallbackPostContent.en;
    const fallbackMd = langFallback[file] || fallbackPostContent.en[file] || `
# ${state.lang === "ar" ? "مقال تقني" : "Technical Post"}

${state.lang === "ar"
  ? "تعذر تحميل هذا الملف من المصدر، لذلك تم عرض نسخة احتياطية من المحتوى."
  : "This post could not be loaded from source, so a fallback article is shown."}
`;
    elements.blogContent.innerHTML = markdownToHtml(fallbackMd);
    elements.blogViewer.classList.remove("hidden");
    elements.blogViewer.scrollIntoView({ behavior: "smooth", block: "start" });
    showToast(t("blog.loadError"));
  }
}

function closePostViewer() {
  elements.blogViewer.classList.add("hidden");
  elements.blogContent.innerHTML = "";
}

function revealObserver() {
  const nodes = [...document.querySelectorAll(".reveal:not(.in)")];
  if (!nodes.length) return;

  const reveal = (element) => element.classList.add("in");

  if (!("IntersectionObserver" in window)) {
    nodes.forEach(reveal);
    return;
  }

  // Large sections (e.g. tools grid) never hit high thresholds — use near-zero.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "120px 0px" }
  );

  nodes.forEach((element) => observer.observe(element));

  // Safety net: never leave content permanently invisible.
  window.setTimeout(() => {
    document.querySelectorAll(".reveal:not(.in)").forEach(reveal);
  }, 1200);
}

function setupGradientBackground() {
  const canvas = document.getElementById("bgCanvas");
  const context = canvas.getContext("2d");
  const blobs = [
    { x: 0.15, y: 0.2, r: 210, dx: 0.0008, dy: 0.0007, color: "rgba(214, 180, 131, 0.20)" },
    { x: 0.85, y: 0.28, r: 185, dx: -0.0006, dy: 0.0005, color: "rgba(246, 222, 187, 0.17)" },
    { x: 0.5, y: 0.85, r: 240, dx: 0.0005, dy: -0.0003, color: "rgba(158, 122, 82, 0.12)" }
  ];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function frame() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    blobs.forEach((blob) => {
      blob.x += blob.dx;
      blob.y += blob.dy;
      if (blob.x > 1 || blob.x < 0) blob.dx *= -1;
      if (blob.y > 1 || blob.y < 0) blob.dy *= -1;
      const gradient = context.createRadialGradient(
        blob.x * canvas.width,
        blob.y * canvas.height,
        0,
        blob.x * canvas.width,
        blob.y * canvas.height,
        blob.r
      );
      gradient.addColorStop(0, blob.color);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(blob.x * canvas.width, blob.y * canvas.height, blob.r, 0, Math.PI * 2);
      context.fill();
    });
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  frame();
}

function setupHeroParallax() {
  const hero = document.querySelector(".hero-main");
  if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  window.addEventListener("mousemove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 8;
    const y = (event.clientY / window.innerHeight - 0.5) * 6;
    hero.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;
  });
}

function setupPlatformMotion() {
  document.body.classList.add("motion-ready");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cursorGlow = document.getElementById("cursorGlow");
  const clock = document.getElementById("liveClock");

  const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat(state.lang === "ar" ? "ar-IQ" : "en-US", {
      hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(new Date());
  };
  updateClock();
  window.setInterval(updateClock, 1000);

  if (reduceMotion) return;

  window.addEventListener("pointermove", (event) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${event.clientX}px`;
      cursorGlow.style.top = `${event.clientY}px`;
    }
  }, { passive: true });

  const nav = document.getElementById("primaryNavigation");
  const navToggle = document.getElementById("mobileNavToggle");
  const closeNav = () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };
  navToggle?.addEventListener("click", () => {
    const isOpen = nav?.classList.toggle("is-open") || false;
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  if ("IntersectionObserver" in window && nav) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll("a").forEach((link) => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle("active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    nav.querySelectorAll("a[href^='#']").forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  }

  document.querySelectorAll("[data-magnetic]").forEach((tile) => {
    tile.addEventListener("pointermove", (event) => {
      const rect = tile.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
      tile.style.transform = `perspective(700px) rotateX(${y}deg) rotateY(${x}deg) translateY(-5px)`;
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.transform = "";
    });
  });
}

function getCommands() {
  return [
    { label: t("commandPalette.commands.now"), run: () => document.getElementById("now")?.scrollIntoView({ behavior: "smooth" }) },
    { label: t("commandPalette.commands.updates"), run: () => document.getElementById("updates").scrollIntoView({ behavior: "smooth" }) },
    { label: t("commandPalette.commands.tools"), run: () => document.getElementById("tools").scrollIntoView({ behavior: "smooth" }) },
    { label: t("commandPalette.commands.projects"), run: () => document.getElementById("projects").scrollIntoView({ behavior: "smooth" }) },
    { label: t("commandPalette.commands.switchLanguage"), run: () => toggleLanguage() },
    { label: t("commandPalette.commands.copyEmail"), run: () => copyEmail() },
    { label: t("commandPalette.commands.switchTheme"), run: () => toggleTheme() }
  ];
}

function renderPaletteList(filter = "") {
  const normalized = filter.trim().toLowerCase();
  const commands = getCommands().filter((cmd) => cmd.label.toLowerCase().includes(normalized));
  elements.paletteList.innerHTML = "";

  commands.forEach((command) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = command.label;
    button.addEventListener("click", () => {
      command.run();
      closePalette();
    });
    item.appendChild(button);
    elements.paletteList.appendChild(item);
  });
}

function openPalette() {
  elements.palette.classList.remove("hidden");
  renderPaletteList();
  setTimeout(() => elements.paletteInput.focus(), 20);
}

function closePalette() {
  elements.palette.classList.add("hidden");
  elements.paletteInput.value = "";
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast(t("contact.copySuccess"));
  } catch (error) {
    showToast(t("contact.copyError"));
  }
}

function toggleTheme(forceTheme) {
  state.theme = forceTheme || (state.theme === "dark" ? "light" : "dark");
  localStorage.setItem(THEME_KEY, state.theme);
  applyTheme();
}

function readLangFromUrl() {
  const param = new URLSearchParams(location.search).get("lang");
  return param === "en" || param === "ar" ? param : null;
}

function syncLangUrl(lang) {
  const url = new URL(location.href);
  url.searchParams.set("lang", lang);
  history.replaceState(null, "", url);
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = url.href;
}

async function toggleLanguage(forceLang) {
  state.lang = forceLang || (state.lang === "en" ? "ar" : "en");
  localStorage.setItem(LANGUAGE_KEY, state.lang);
  syncLangUrl(state.lang);
  await loadI18n(state.lang);
  applyTranslations();
  renderNow();
  renderUpdates();
  renderToolCategories();
  renderToolBadges();
  renderTools();
  renderProjects();
  renderServices();
  renderBlogCards();
  renderJourney();
}

function bindEvents() {
  elements.langToggle.addEventListener("click", () => toggleLanguage());
  elements.themeToggle?.addEventListener("click", () => toggleTheme());
  elements.copyEmail.addEventListener("click", copyEmail);
  elements.closePost.addEventListener("click", closePostViewer);
  elements.closeToolDetails.addEventListener("click", closeToolDetails);
  elements.toolSearch.addEventListener("input", (event) => {
    state.toolSearch = event.target.value;
    renderTools();
  });
  elements.toolSort.addEventListener("change", (event) => {
    state.toolSort = event.target.value;
    renderTools();
  });
  elements.toolsShowMore?.addEventListener("click", () => {
    state.toolsExpanded = !state.toolsExpanded;
    renderTools();
    if (!state.toolsExpanded) {
      document.getElementById("tools")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  elements.cmdButton.addEventListener("click", openPalette);
  elements.toolDetailsModal.addEventListener("click", (event) => {
    if (event.target === elements.toolDetailsModal) closeToolDetails();
  });
  elements.palette.addEventListener("click", (event) => {
    if (event.target === elements.palette) closePalette();
  });
  elements.paletteInput.addEventListener("input", (event) => {
    renderPaletteList(event.target.value);
  });
  document.addEventListener("keydown", (event) => {
    const isCommand = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
    if (isCommand) {
      event.preventDefault();
      openPalette();
    }
    if (event.key === "Escape") {
      closePalette();
      closePostViewer();
      closeToolDetails();
    }
  });
}

async function init() {
  try {
    const urlLang = readLangFromUrl();
    if (urlLang) state.lang = urlLang;
    applyTheme();
    await loadI18n(state.lang);
    applyTranslations();
    await Promise.allSettled([loadImpact(), loadNow(), loadUpdates(), loadTools(), loadProjects(), loadBlog()]);
    renderServices();
    setupGradientBackground();
    setupHeroParallax();
    setupPlatformMotion();
    bindEvents();
    setupAssistant();
    setupLearningJourney();
    setupStartForm();
    setupAccount();
    revealObserver();
  } catch (error) {
    renderProjects();
    renderServices();
    setupPlatformMotion();
    bindEvents();
    setupAssistant();
    setupLearningJourney();
    setupStartForm();
    setupAccount();
    revealObserver();
    showToast("Loaded in safe mode.");
  }
}

init();
