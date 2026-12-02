# Doctor Hiring — source snapshot

هذا هو مصدر الموقع المنشور على https://doctorhiring.github.io (فرع main فيه ناتج البناء فقط).
هذا الفرع (src-snapshot) هو النسخة الدائمة من المصدر.

## التشغيل والبناء
```
npm ci          # أو npm install
npm run build   # ينتج dist/ ويولّد 10 مسارات مسبقًا
npx vite preview --port 4173 --strictPort
```

## أين تُعدَّل الأشياء
- `src/data/content.ts` — كل المحتوى: الوظائف (مع `status` و`slug`)، المؤسسات، الأطباء المتاحون، الأسئلة الشائعة، القنوات، الأرقام.
- `src/pages/` — الصفحات. `src/components/site/` — الهيدر والفوتر واللوجو.
- `src/entry-server.tsx` — SEO وJSON-LD والـ prerender (عنوان الصفحة، JobPosting، sitemap).
- `src/styles.css` — كل الأنماط. `vite.config.ts` — `__BUILD_DATE__` (تاريخ «آخر تحديث» يُحسب وقت البناء).
- `public/` — اللوجو والخطوط والأيقونات وملفات التحقق (لا تحذف ملفات التحقق `*.txt` و`google*.html`).
- `DESIGN.md` — سجل القرارات التصميمية والمراجعات.

## النشر
الناتج هو `dist/` ويُنشر على فرع `main` في هذا الريبو (GitHub Pages). لا يوجد `git push` ببيانات اعتماد: النشر يتم من متصفح مسجّل دخول على حساب DoctorHiring عبر رفع أرشيف `dist` ثم فكّه بـ workflow مؤقت يُحذف بعد التأكد، ثم التحقق من الشجرة بـ `git ls-tree -r --name-only origin/main`.

## قواعد ثابتة
- لا نشر بدون كلمة «انشر» من صاحب العمل، ومعاينة 1440 و375 قبلها.
- لا فتح/قفل طلبات بالجملة. حقل `status` واحد يحكم الكارت والصفحة والـ schema والـ sitemap معًا.
- أدوات مجانية فقط. عربية فصحى وRTL. بلا كلمة «free» وبلا ادعاء توثيق غير مثبت.
- الروابط الحية يجب ألا تنكسر: `/`، `/jobs/<slug>/` للست صفحات، `sitemap.xml`، `robots.txt`.
