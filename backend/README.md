# lof9x API

خادم Node.js صغير بلا اعتماديات خارجية، مخصص للمرحلة الأولى من المنصة.

## التشغيل

```powershell
Copy-Item .env.example .env
$env:ADMIN_EMAIL = "you@example.com"
$env:ADMIN_PASSWORD = "ضع-كلمة-مرور-قوية-هنا"
npm start
```

النقاط الحالية:

- `GET /api/health`
- `GET /api/courses`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/me`
- `GET|PUT /api/journey` للمستخدم المسجل
- `POST /api/inquiries` للطلبات العامة
- `GET /api/admin/inquiries` للمشرف فقط

## ربط الواجهة

بعد نشر الـAPI على HTTPS، ضع رابطه في `../api-config.js`:

```js
window.LOF9X_API_BASE = "https://api.example.com";
```

عند بقاء القيمة فارغة تستمر المنصة في وضعها المحلي: تقدم الرحلة في `localStorage` وطلبات المشاريع عبر البريد. الإعداد الحالي للمشروع يشير إلى `https://lof9x-api.onrender.com`.

## نشر سريع على Render

الملف `../render.yaml` يجهّز Web Service من مجلد `backend`. بعد ربط مستودع GitHub، اختر Blueprint وأدخل قيم `ALLOWED_ORIGINS` و`ADMIN_EMAIL` و`ADMIN_PASSWORD` كمتغيرات سرية. بعد ظهور رابط `onrender.com` ضعه في `api-config.js` ثم انشر الواجهة.

البيانات تحفظ في `backend/data/store.json` محلياً، ولا تُضاف إلى Git. قبل النشر الإنتاجي يُفضّل نقل التخزين إلى PostgreSQL أو Firebase وإضافة HTTPS/Reverse Proxy ومراقبة مركزية.
