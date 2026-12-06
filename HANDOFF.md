# HANDOFF — موقع lof9x

الحالة المشتركة بين Claude وCodex وCursor. حدّثه بعد كل مهمة.

## آخر عمل: Codex، 2026-12-06 (ربط Render API)

- زوّد المستخدم رابط الـAPI المنشور: `https://lof9x-api.onrender.com`.
- فحصت `https://lof9x-api.onrender.com/api/health` بنجاح؛ الخدمة ترجع `ok: true` واسم `lof9x-api`.
- ربطت الرابط في `api-config.js`، لذلك ستستخدم الواجهة الحسابات والرحلة والطلبات عبر Render بدلاً من الوضع المحلي.

## آخر عمل: Codex، 2026-12-06 (تجهيز النشر وإصلاح الوضع المحلي)

- أضيف `render.yaml` لنشر `backend` كـRender Web Service مع health check ومتغيرات سرية، ورفعت الإعداد والكود إلى `origin/main`.
- أصلحت fallback الترجمة في `script.js`: عند فتح `index.html` مباشرة من `file://` تظهر النصوص العربية/الإنجليزية الجديدة بدلاً من مفاتيح مثل `courses.title`.
- فحصت Render كخيار نشر مجاني للتجربة؛ النشر الخارجي لم يكتمل لأن جهاز العمل لا يملك جلسة Render أو CLI/API token.

## آخر عمل: Codex، 2026-12-06 (بدء Backend حقيقي)

- أضيف `backend/` بخادم Node.js بلا اعتماديات خارجية: health، courses، register/login/logout، جلسات Bearer، `/api/me`، حفظ رحلة المتعلم، استقبال inquiries، وقائمة inquiries للمشرف.
- كلمات المرور لا تحفظ خاماً؛ تستخدم `scrypt` مع salt، والجلسات تحفظ hash للتوكن مع انتهاء صلاحية، وهناك CORS محدود وrate limit وحجم request محدود والتحقق من المدخلات.
- أضيف `api-client.js` و`api-config.js` لربط الموقع اختيارياً بالخادم؛ عند بقاء `LOF9X_API_BASE` فارغاً يستمر الوضع المحلي، وعند ضبطه تعمل الحسابات والرحلة والطلبات عبر API.
- أضيفت واجهة حساب بسيطة في الموقع (إنشاء/دخول) مع إخفاء الخادم غير المضبوط، دون ادعاء أن الوضع المحلي حساب حقيقي.
- الاختبار الفعلي نجح: `/api/health`، إنشاء مستخدم، PUT/GET journey، وPOST inquiry. تم حذف `backend/data/test-store.json` بعد الاختبار.
- تشغيل الخادم: راجع `backend/README.md` و`backend/.env.example`. لا تنشر `ADMIN_PASSWORD` أو تخزن `backend/data/store.json` في Git.

## آخر عمل: Codex، 2026-12-06 (إعادة تصميم المنتج والـPWA)

- أضيفت «رحلة المتعلم» مع ثلاثة مسارات، تقدم محفوظ في `localStorage`، خطوات roadmap، وإعادة ضبط؛ هذا يعمل حالياً كملف محلي/ضيف ويمكن ربطه لاحقاً بحساب Backend حقيقي.
- أضيف نموذج «ابدأ مشروعك» للخدمات والمنصات والأتمتة والدورات والاستشارات؛ يحفظ آخر طلب محلياً ثم يفتح رسالة mailto بعد إجراء المستخدم.
- أضيف `manifest.webmanifest` و`sw.js` لتثبيت الموقع كتطبيق وكاش shell أساسي عند النشر عبر HTTPS/GitHub Pages.
- وحّدت طبقة الترجمة العربية والإنجليزية للأقسام الجديدة؛ اختبرت 186 مفتاحاً في `index.html`، ونجح `node --check script.js` و`node --check sw.js` وتحليل JSON.
- ما يحتاج Backend حقيقياً (حسابات، لوحة إدارة مشتركة، شهادات موقّعة، تحليلات مركزية، ومساعد API) لم يُزوّر داخل الواجهة؛ نقاط الربط الحالية محلية وجاهزة للمرحلة التالية.

## آخر عمل: Codex، 2026-12-06 (مساعد وارث والتفاعل الذكي)

- أضيف مساعد محلي عائم باسم «رفيق وارث» يعمل بلا API: نافذة محادثة، أسئلة سريعة، إجابات عن الدورات والمشاريع والخدمات والتواصل والسيرة، وينقل الزائر للقسم المناسب.
- أضيف شريط تقدم قراءة أعلى الصفحة وزر رجوع للأعلى، مع حركة فتح للمساعد وفقاعة ضوء وتفاعل كامل للموبايل.
- بقيت الإجابات محلية داخل JavaScript لحماية مفاتيح API وخصوصية الموقع على GitHub Pages.
- التحقق: `node --check script.js` نجح، وجميع 151 مفتاح ترجمة في `index.html` موجودة بالعربية والإنجليزية.

## آخر عمل: Codex، 2026-12-06 (توسعة المنصة والموشن)

- استجابة لملاحظة المستخدم: توسعت الصفحة لتصبح منصة كاملة بهوية وارث، لا Hero فقط.
- أضيفت شاشة افتتاح متحركة، وهج مؤشر، بطاقات استكشاف، ستة مسارات دورات (AI وPython والويب وFlutter والأتمتة وأنظمة الامتحانات)، قسم شهادات، آراء، قنوات، FAQ، وشريط حالة/ساعة حي.
- أضيفت حركات فعلية: intro curtain، reveal sections، tilt/magnetic cards، glow يتبع المؤشر، hover sheen، FAQ open animation، responsive layouts، ودعم prefers-reduced-motion.
- أضيفت مفاتيح الترجمة لكل الأقسام إلى `lang/ar.json` و`lang/en.json`، مع بقاء المشاريع والأدوات والأخبار والمقالات الحالية كما هي.
- التحقق: `node --check script.js` نجح، و144 مفتاح ترجمة في `index.html` موجودة في العربية، و`git diff --check` نظيف مع تجاهل CRLF.

## آخر عمل: Codex، 2026-12-06 (واجهة شخصية جديدة)

- راجعت الموقع المرجعي `Basher_Web` بصريًا، ثم طوّرت افتتاحية lof9x فوق البنية الحالية دون كسر الأقسام الديناميكية.
- أضيفت بطاقة شخصية في الـHero بصورة وارث، حالة تواجد، المسمى المهني، موقع النجف، مؤشرات المشاريع/المحاور/الثنائية اللغوية، وشارات Flutter/Firebase/AI/Web.
- أضيفت طبقة هوية بصرية جديدة: أخضر ليموني مع تركواز داكن، شبكة Hero متجاوبة، حدود داخلية، ظلال ووهج، وثقة/توفر تحت أزرار الدعوة.
- أضيفت مفاتيح الترجمة الجديدة إلى `lang/ar.json` و`lang/en.json`؛ بقية الصفحة وبيانات المشاريع والأدوات والأخبار بقيت كما هي.
- التحقق: `node --check script.js` نجح. فحص JSON وHTML مطلوب قبل النشر، ثم راجع لقطة GitHub Pages بعد الرفع.

## آخر عمل: Cursor، 2026-12-01 (تنظيف وترتيب)

- حُذف إلى سلة المحذوفات: `Globe Loader (standalone).html`، و`updates.json` القديم (الموقع يعتمد على `data/updates.json` فقط).
- كاش HyperFrames حول الفيديو الحالي: `.hyperframes` و`.thumbnails` و`.waveform-cache`.
- صور مشاريع قديمة استُبدلت بـ `assets/projects/real/` (أُبقي `proj-telegram-bot.jpg` لأنه ما زال مستخدمًا).
- أُضيف `.gitignore` لكاش الفيديو ومجلدات المحرر المحلية.
- الفيديو النهائي ما زال في: `videos/ai-programmer-cartoon/output/معاناة-المبرمج-مع-AI.mp4`.

## عمل سابق: Cursor، 2026-11-30 (فيديو كارتوني عن معاناة المبرمجين مع AI)

- فيديو كارتوني HyperFrames: `videos/ai-programmer-cartoon/` — قصة «دوامة البرومبت»، 18.5 ث، 1920×1080.
- الملف النهائي: `videos/ai-programmer-cartoon/output/معاناة-المبرمج-مع-AI.mp4`.
- تعليق عربي (صوت Ibrahim) + موسيقى آلية من ElevenLabs داخل `assets/audio/`.
- خيار Kling 3 Pro جاهز في Flow على ElevenLabs إن طُلب لاحقًا.
- Flow: https://elevenlabs.io/app/flows/dkYhKK8liDrYI8mUI3mt

## عمل سابق: Cursor، 2026-11-29 (اقتراحات → تنفيذ)

- قسم **ما أستخدمه الآن** من `data/now.json` على الصفحة الرئيسية (`#now`) والإنجليزية؛ ثلاث أدوات للأسبوع فقط (Sol، Claude Ship، Neon).
- ملاحظة تطبيقية: `blog/decision-vs-review.html` — نماذج القرار مقابل وكلاء المراجعة في أنظمة الكلية؛ أُضيفت إلى `posts.json` و`en/`.
- قصة إنستغرام: `assets/stories/story-updates-nov29-2026.html` (افتحها بدقة 1080×1920 وصوّر للنشر).
- إيقاع أسبوعي: كل أحد حدّث `data/now.json` ثم `data/updates.json` وأعد بناء RSS. لا تُضف أداة إلى الدليل إلا بروابط مصدر رسمي وحقل `added`.
- نُشر إلى GitHub Pages.

## عمل سابق: Cursor، 2026-11-29 (نشر أحدث تقنيات AI)

- أُضيفت إصدارات 23–27 نوفمبر: Liquid AI d1.3-ultra، Workspace MCP GA، Claude Ship، GLM-5.4، تقطيع ملفات Gemini API، وGPT-6.2 في تبويب Chat.
- أدوات جديدة في أول الدليل: Claude Ship وZ.ai Chat وLiquid Console؛ وتحديث أوصاف ChatGPT وClaude وGemini وClaude Code.
- مقال نوفمبر حُدّث بتاريخ 29 نوفمبر، والصفحة الإنجليزية `en/`، و`posts.json`، و`llms.txt`، ووصف مشروع lof9x.
- أُعيد بناء `feed.xml` بـ `python scripts/build-feed.py` (25 عنصرًا).
- نُشر إلى GitHub Pages عبر المستودع `Warithh/lof9x`.

## عمل سابق: Cursor، 2026-11-23 (تحديث العالم + تطويرات الموقع)

- أُضيفت إصدارات كانت ناقصة أو أحدث: GPT-6.2 Astra/Sol (17 نوفمبر)، وصولهما إلى Microsoft Copilot (20)، Inkling 2 Mini (20)، Grok Bot 1.0 وGemini Decision 1 (11).
- أدوات جديدة في أول الدليل: Codex وGrok Bot، وتحديث وصف ChatGPT لـ GPT-6.2.
- مقال نوفمبر حُدّث بتاريخ 23 نوفمبر، والصفحة الإنجليزية `en/`، و`posts.json`، و`llms.txt`، ووصف مشروع lof9x.
- أُعيد بناء `feed.xml` بـ `python scripts/build-feed.py` (19 عنصرًا).

## عمل سابق: Cursor، 2026-11-19 (المقال والصفحة الإنجليزية والخلاصة)

- مقال ثابت ثنائي اللغة: `blog/november-2026-models.html`.
- صفحة إنجليزية نصها في الملف: `en/index.html`.
- خلاصة RSS: `feed.xml`، وتُعاد بناؤها بـ `python scripts/build-feed.py`.
- ترتيب الأدوات «الأحدث» يعتمد على حقل `added`.
- السيرة ودراسات الأثر تحمل اسم Warith Al-Awadi في العنوان وبيانات المشاركة.
- نص صفحة GitHub الشخصية في `profile/README.md`، ويُرفع إلى المستودع `Warithh/Warithh` إن سمح الحساب.

## عمل سابق: Cursor، 2026-11-19 (الصفحة العالمية وآخر نماذج AI)

- أُضيفت إصدارات 9–18 نوفمبر 2026: Gemini 4 Neon وHydrogen وCarbon، وQwen4-Max، وClaude Fable 5.2، مع روابط الإعلانات الأصلية.
- أُضيفت أدوات Claude Code وGoogle Antigravity وQwen إلى الدليل.
- الصفحة صارت قابلة للمشاركة بالإنجليزية عبر `?lang=en`، مع اسم Warith Al-Awadi في العنوان وبيانات التعريف و`README.md` و`llms.txt`.

## عمل سابق: Cursor، 2026-11-13 (تسجيل المشروع)

- المكان الحقيقي: `E:\WARITH\warith coding\for student\lof9x`.
- الباب: `E:\WARITH\مشاريعي\شخصي - موقع lof9x`.
- المستودع: `https://github.com/Warithh/lof9x.git`.
- كاش جلسات Cursor يبقى في `C:\Users\user\.cursor\projects\e-WARITH-warith-coding-for-student-lof9x`.

## ما هو المشروع

موقع شخصي ثابت (HTML وCSS وJavaScript) يُنشر على GitHub Pages: `https://warithh.github.io/lof9x/`.
