# Doctor Hiring — design system and rebuild notes

This document records what the rebuild is built on: the ten sites studied, the principles
extracted from them, the tokens and rules the site follows, and the reasoning behind the
three concept directions. It is the reference for any future page added to the site.

Site: `doctorhiring.github.io` — Arabic (فصحى), RTL, static, GitHub Pages.
Brand: emerald + gold, Kufam for display, luxury register, no stock "AI startup" look.

---

## 1. Sites studied

Ten sites in medical recruitment, healthcare employment and premium health institutions.
For each: layout skeleton, type system, palette, container width, and how they order content.

| # | Site | Type | What it does well | What we took |
|---|------|------|-------------------|--------------|
| 1 | CompHealth (comphealth.com) | US locum tenens | Editorial magazine feel; heavy serif display (Archer) against a clean grotesque (Gotham); content organised as a front page, not a landing page | The idea of a *front page*: a dated masthead line, a register of openings, sections numbered like a publication |
| 2 | Weatherby Healthcare | US locum tenens | Restrained single-accent palette; Helvetica Now at large sizes with tight leading; every claim carries a number next to it | One accent colour only, used for actions and small marks; numbers set in tabular figures so lists align |
| 3 | LocumTenens.com | US locum tenens | Dense filters above a result list; each row is scannable in one glance (title, place, type, action) | The row as the core unit: identity at the start edge, meta in a fixed column, action at the end edge |
| 4 | AMN Healthcare | US, largest | Wide 1328–1366px container; strong vertical rhythm; section headers with a small label above a large title | Wide-but-measured container (1180px here, see §3); the kicker-above-title header pattern used on every section |
| 5 | Medacs Healthcare | UK / Gulf | Calm, document-like pages; long body copy held to a narrow measure; recruitment facts in definition lists | Definition-list presentation of job facts (label / value rows) instead of stat cards |
| 6 | NHS Professionals | UK public | Plain, trustworthy, no marketing gloss; explicit "what happens next" steps | The numbered process, stated in plain sentences, with no promises attached |
| 7 | Nuffield Health | UK private health | Quiet luxury: cream ground, deep green, generous whitespace, photography used sparingly | The whole palette direction: warm paper ground, deep emerald ink, gold as a hairline accent |
| 8 | Cleveland Clinic | US academic health | 1300px container with a 700–800px text measure; hierarchy carried by size and weight, not colour | Type-only hierarchy; body measure capped near 46–52 characters per line |
| 9 | TeamHealth | US physician staffing | Job cards that read as records, not ads: specialty, location, commitment, then apply | Record-like job entries; no badge confetti, no icon rows |
| 10 | King's College London (kcl.ac.uk) | University health faculty | Institutional serif/grotesque pairing (King's Bureau Grot); strict grid; long pages that stay legible | The serif-adjacent display face (Kufam) paired with a neutral Arabic text face (IBM Plex Sans Arabic) |

### Shared principles extracted

1. **A front page, not a pitch.** The strongest sites read like a publication: a masthead line
   with the date and count, numbered sections, a register of what is currently open. The
   reader knows where they are without a hero video.
2. **One accent.** A single accent colour, used for actions, indices and rules. Everything
   else is ink on paper. Two accents plus a gradient is the tell of a template.
3. **Type carries the hierarchy.** Size, weight and measure do the work; colour is not a
   hierarchy tool. H1 to body is a ratio, not a rainbow.
4. **The row is the unit.** Listings are rows with a fixed structure: index, identity, meta,
   action. Rows scale from 320px to 1440px by re-flowing, not by hiding information.
5. **Measured width.** Content sits in a 1180px container, but text is capped at 46–62
   characters. Full-width paragraphs are the single most common legibility failure in the
   sector.
6. **Evidence, stated plainly.** Numbers and process steps appear as text; no counter
   animations, no logo walls, no "trusted by thousands".
7. **Quiet motion.** Nothing enters with a bounce. Reveals are 8px and a short blur; hover
   changes are 180ms; nothing loops except a single marquee.
8. **Real institutional weight.** Serif-adjacent display type, hairline rules, generous
   whitespace. Luxury here means restraint and precision, not gold gradients.

---

## 2. What we deliberately avoided

These are the patterns that make a site read as machine-made, and each one is excluded by
rule (the owner asked for this explicitly):

- Inter / Roboto / Poppins as the display face.
- Purple-to-blue gradients, glassmorphism, glowing buttons, neon shadows.
- One-word italic headlines with a gradient word.
- Rows of identical stat cards with big numbers and small labels.
- Three-column "features" grids with line icons in circles.
- Emoji as icons; icon + text pairs repeated down the page.
- Centered everything, and a hero that is only a headline and two buttons.
- Em dashes in Arabic copy, and Latin punctuation inside Arabic sentences.

---

## 3. Foundations

### Colour

| Token | Value | Use |
|-------|-------|-----|
| `--color-paper` | `#f5f0e4` | page ground |
| `--color-paper-2` | `#fbf8f0` | cards, alternating bands |
| `--color-emerald` | `#0f3a2e` | display type, dark bands |
| `--color-emerald-deep` | `#0a2a21` | the darkest band |
| `--color-gold` | `#a97c33` | indices, rules, links, one CTA |
| `--color-gold-soft` | `#d9b978` | gold on emerald |
| `--color-ink` | `#14231d` | body text |
| `--color-ink-soft` | `#3b4b43` | secondary text |
| `--color-muted` | `#6f6b5e` | meta, captions |
| `--color-line` | `rgba(20,35,29,.13)` | hairlines |
| `--color-line-strong` | `rgba(20,35,29,.28)` | frame edges |

Rules: gold never appears as a fill for large areas; emerald bands carry cream text; no
colour is used to signal state except the single "paused / closed" note, which uses a
muted brown, not red.

### Type

- Display: **Kufam Variable** (self-hosted, `font-display: swap`). Headings, numbers, buttons.
- Text: **IBM Plex Sans Arabic** (self-hosted). Body, meta, captions.
- Scale (fluid, `clamp()`): H1 2.1→4.2rem, H2 1.7→2.9rem, H3 1.15→1.35rem, lead 1→1.12rem,
  body 0.9–0.95rem, meta 0.72–0.8rem.
- Display line-height 1.3–1.4; body 1.85–1.95 (Arabic needs more leading than Latin).
- Measures: lead 46ch, body 52–62ch, job summary 48ch.
- All numerals in the interface are Arabic-Indic (٠١٢٣) via `ar2()`; phone numbers and the
  copyright line stay Latin and are set `dir="ltr"`.

### Layout

- Container 1180px, padding `clamp(18px, 5vw, 44px)`.
- 12-column grid on ≥768px; sections are `md:grid-cols-12` with 7/5 or 4/8 splits.
- Vertical rhythm: section padding `clamp(56px, 9vw, 104px)`; hairline rule above each
  section header; rows separated by 1px `--color-line`.
- Breakpoints: 560, 640, 720, 768, 860, 900. Nothing is hidden at any width; rows re-flow.

### Components

- `Button` — variants `solid` (emerald), `gold`, `line` (1px emerald), `quiet` (text).
  Min height 44px everywhere (touch target). Hover: 180ms background/ink shift, no scale.
- `Accordion` (FAQ) — Radix, one open at a time, 200ms height transition, chevron rotates.
- `Sheet` (mobile menu) — Radix dialog, slides from the inline start, focus trapped.
- `BlurFade` — reveal wrapper: 8px rise + 6px blur, 620ms, `ease-out-quint`, once.
- `Marquee` — one only (specialty index), 40s linear, pauses on hover, `prefers-reduced-motion`
  stops it.

### States

Every list and form has all four: default, hover/focus-visible, empty ("لا توجد طلبات في هذا
التخصص حاليًا" with a WhatsApp route), and error (WhatsApp fallback if the action cannot
complete). Loading is not simulated; the site is static and prerendered, so no skeletons.

---

## 4. The three concepts

All three use the same content, the same copy and the same URLs. They differ in visual
language only, and all three are viewable side by side at `/concepts/`.

### A — السجل (the register) — **shipped**
An editorial front page. Cream paper, emerald ink, gold hairlines, a masthead line with the
date and the number of open requests, numbered sections, and a register of openings set as
a table with an index column. Type is large and quiet; the only decoration is a rule and a
gold index. This is the direction the site now ships, because it carries the most
information with the least noise, and it holds at 375px without collapsing into cards.

### B — الليل (night cinema)
Near-black ground, emerald-tinted, gold type. The page reads as a title sequence: a full-bleed
statement, then a horizontal rail of openings instead of a vertical list, then one statement
band. Denser and more dramatic; each job is a frame rather than a row. Preserved at
`/concepts/` as an alternative for campaigns or a future landing page.

### C — الأطلس (the atlas)
Sand ground, teal ink, brick accent, blueprint grid. Openings are plotted as an atlas: a
four-cell map plate for the Gulf markets, then a ledger with dotted leaders and coordinate
codes. The most distinctive of the three, and the most editorial; heavier to read for a
candidate in a hurry.

The owner's pick decides which one becomes the live site; A is live now.

---

## 5. RTL and accessibility rules

- `dir="rtl"` on `<html>`, logical properties everywhere (`margin-inline`, `inset-inline`,
  `border-inline`). No `left`/`right` in component CSS.
- Numbers, phone numbers and the Latin wordmark are `dir="ltr"` islands.
- Focus is always visible: 2px gold outline offset 2px; never `outline: none` without a
  replacement.
- Contrast: body ink on paper ≥ 7:1; muted meta ≥ 4.6:1; gold on emerald ≥ 4.5:1 for text,
  gold hairlines are decorative only.
- Every icon-only control has an `aria-label`; the accordion and sheet are Radix primitives
  with correct roles; the skip link is the first focusable element.
- `prefers-reduced-motion` removes reveals, the marquee and all transitions over 100ms.

---

## 6. The institutions section

Demand-side page for hospitals and medical complexes (`/institutions/`), added because
complexes are starting to arrive at the site. Same shell as the rest of the site, no new
type sizes or colours.

- Order follows the owner's approved message order: who we are for and what we cover first,
  then services, then the way to start. No numbers or prices.
- Sections: hero + "أرسل هذه المعلومات لنبدأ" brief card (five fields), ٠١ coverage
  (specialties, degrees, nursing and technicians, SCFHS status and licensing, nationalities,
  readiness), ٠٢ five-step process, ٠٣ value rows + a grid of currently open needs pulled
  from `jobs` (open status only), ٤ terms, dark CTA band.
- `institutions` copy lives in `src/data/content.ts`; the page in `src/pages/Institutions.tsx`;
  its own `.inst-chips` / `.inst-mini` rules in `src/styles.css`.
- The home page carries a band (`#institutions`, after the jobs register) with the same
  message and two ways in: the page, or WhatsApp with the institution opener.
- Copy rules applied: no "verified" claims, no "free" wording, no outcome promises, SCFHS
  status described as something we state per candidate, not something we guarantee.

---

## 7. Build

- Vite + React 19, prerendered to static HTML at build time (`scripts/prerender.mjs`), one
  route per job page, plus `/` and `/concepts/`.
- Output keeps every existing URL: `/`, `/jobs/<slug>/` for the six slugs, `sitemap.xml`,
  `robots.txt`, the Google verification files and the OG images.
- Fonts self-hosted under `/assets/fonts`, no external requests except GoatCounter.
- CSP in `index.html` limits scripts to self + GoatCounter.

## 8. Review log

Checked at 375px and 1440px, all pages, with Playwright screenshots:

- Fixed: grid columns on the services/process ledgers were collapsing to a single column at
  desktop widths (title and body stacked in the middle column, right half empty).
- Fixed: a duplicated community-row block inside a `560px` media query was overriding the
  desktop four-column layout.
- Fixed: meta rows had dangling `·` separators on wrap; replaced with hairline dividers.
- Fixed: job-page fact rows had a meaningless `—` index column; replaced with a clean
  label/value definition list.
- Fixed: display line-heights were too tight for Arabic diacritics (1.2 → 1.36/1.4).
- Fixed: spec-grid borders used physical `left`/`right` and broke in RTL.
- Fixed: concept meta blocks had the section letter floating outside the text column.
- Added: `<noscript>` fallback so revealed sections are readable without JavaScript.
- Added: `/institutions/` page and the home institutions band; chips rewritten from a
  wrapping pill row to a hairline grid so six items read as a register, not a tag cloud.
- Fixed: chip rows with no city fell back to the country so every row carries a label.
- Added: offer categories (`Job.category`, `jobCategories` in content) shown as a tag on every
  card and job page, with a "حسب التصنيف" filter row in the register. Dental offers are split
  into تأشيرة عمل / نقل كفالة / داخل المملكة as the owner organises them.
- Fixed: the register's filters overflowed the page sideways at 375px; each filter row now
  scrolls on its own and the page keeps `scrollWidth == clientWidth`.
- Updated: specialty tile notes (الجلدية → تجميل وليزر، التمريض → بكالوريوس ودبلوم، جميع الخبرات).
- Fixed: the skip link leaked above the sticky header (the bar was not clipping its overflow), so
  it showed as a gold strip above the header while scrolling and in full-page captures. The
  header now clips its overflow; at rest the link sits at `top:-60px` fully outside the header
  box, and it drops to `top:10px` on keyboard focus only.
- Replaced: the raster emblem (`4-emblem-white-256.png`, white artwork on transparent) with a
  drawn SVG mark in `src/components/site/Mark.tsx`. The raster carried a large white disc that
  read as a circular frame on cream paper and its line art disappeared at 34px. The mark is a
  stethoscope drawn with `currentColor`: emerald in the header and footer, gold on the hero
  plate. The header mark is 26px, the wordmark 0.94rem.
- Changed: the header is a visible six-item nav bar (الرئيسية / الطلبات / المؤسسات / التصنيف
  والتسجيل / خدماتنا / تواصل معنا) at every width. The hamburger and the sheet menu are gone.
  One row from 820px up; below that the brand and the WhatsApp button take the first row and the
  nav wraps into two centred lines (header 125px at 375px). The six labels need ~440px on one
  legible line, so a single line is not possible at 375.
- Added: `scroll-margin-top` on anchored sections (82px, 140px below 820px) so a nav click does
  not land the section under the sticky header.
- Split: the offers now live on their own page `/jobs/` (hero, the three filter groups, the full
  register, the paused note and the Qatar note). The home page keeps a three-offer teaser under
  the same `#jobs` anchor old links point at, followed by a panel with two 60px buttons into
  `/jobs/`. The hero button, the nav item and the job-page "كل الطلبات الحالية" links all point
  at `/jobs/`. Hero specialty tiles deep-link `/jobs/?spec=<specialty>`, read on mount so the
  prerendered HTML and the first client render still match.
- Promoted: the institutions band on the home page is now a bordered panel with an emerald tint
  and two 60px buttons instead of a hairline divider between two sections.

## Review log — 2 Dec 2026 (afternoon, post-publish)
- Published the rebuild; then reconciled the live site with the previous static build item by item (old commit `b8139ba` vs published `c999e19`).
- Restored after the owner's decision: implant-jeddah back to `open` (apply CTA, reassurance line, JobPosting schema, sitemap entry), hero «تابع القناة» button, back-to-top «↑», `employmentType: TEMPORARY` + bullet lines in the derm-locum schema, place suffix in job page titles, Organization `sameAs` block on home, and the AE/BH/KW place filter.
- New section on `/institutions/`: «أطباء وتخصصات متاحة لمؤسستك اليوم» — six anonymised rows built from the ready-doctors tab of the tracker (specialty, SCFHS grade, readiness, experience); no names, contacts or documents. Count is derived from the row list.
- The «آخر تحديث» date is now generated at build time (Cairo time, Arabic-Indic digits) and every announced count is derived from the single `status` field, so the headline can never disagree with `/jobs/`. Paused/closed requests, if any, render in a separate «طلبات متوقفة مؤقتًا» block.
- 2 Dec 2026 (later): the owner made the original logo the site identity. Header, hero plate and footer now use the extracted old emblem (recoloured emerald for light surfaces, white for dark, alpha kept) with the "Doctor Hiring" wordmark set in the same Playfair 700 the old site used (`/assets/playfair-700.woff2`). No frame or ring. Header emblem 30px (149×30 lockup at 1440, 138×30 at 375), plate 86px stacked, footer 42px. favicon 64×64 and apple-touch 180×180 are an emerald rounded tile with the white emblem; `og:image` is a 1200×630 cream card with the dark lockup.

## ٢ ديسمبر — قسم الترشيحات في صفحة المنشئات (٣:٥٨ م)
طلب العميل: الترشيحات تظهر في قسم المنشئات الأول، وجنب كل ترشيح زر يتواصل بخصوصه، بلا أي بيانات شخصية.
- القسم بقى ٦ صفوف مرشحين بكود مرجعي (DH-01 … DH-06) مع التخصص والتصنيف والمدينة والجاهزية، وسنوات الخبرة سطر صغير تحت التخصص.
- زر «تواصل بخصوصه» لكل صف يفتح واتساب برسالة فيها الكود والتخصص والدرجة والمدينة، ثم اسم المنشأة والمدينة والتخصص المطلوب وموعد الاحتياج.
- مفيش أسماء أو أرقام أو جهات عمل أو جنسيات في الصفحة؛ اتأكدت من ناتج البناء.
- الجاهزية مكتوبة بأمانة: «موقف نقل الكفالة غير محدد» لملف واحد بدل ادعاء جاهزية.

## ٢ ديسمبر — عمود الجنسية وتنبيه تأشيرات اليمن والسودان (٤:١٨ م)
طلب العميل: «ضيف الجنسيه او البلد»؛ الجنسية لو مذكورة في الملف، وإلا البلد اللي هو فيه، وغير المعروف «غير مذكورة». ومعاه معلومة العميل: تأشيرات العمل لليمن والسودان غير متاحة حاليًا.
- عمود «الجنسية» في جدول الأطباء فقط (الكوادر مفيش في ملفاتها جنسية مذكورة). القيم: اليمن (DH-01، DH-13)، السودان (DH-02)، مصر (DH-07، DH-08)، «غير مذكورة» للباقي.
- «السودان» لـ DH-02 مصدرها تبويب «الترشيحات» في شيت المتابعة («جنسيتها سودانية»)، ومفيش ملف مرشح مستقل ليها في الذاكرة.
- شارة «تأشيرة العمل غير متاحة» على كل صف يمني أو سوداني، وسطر تنبيه تحت الجدول بنص العميل.
- تنبيه مفتوح: DH-13 في اليمن و«تحتاج استقدامًا»، فتنبيه التأشيرة يعني إنها مش قابلة للاستقدام حاليًا؛ محتاج قرار العميل تفضل معروضة ولا تخرج من «المتاح الآن».
- قرار صاحب العمل (٤:٢٢ م): شارة التأشيرة على الملفات اللي برة المملكة وجنسيتها يمنية أو سودانية بس — اتشالت من DH-01 و DH-02 لأنهم جوه المملكة بنقل كفالة. DH-13 اتشالت من العرض واتحفظت في `hiddenRows` زي التمريض، والعدّاد بقى ١٢. عمود الجنسية اتضاف لقسم الكوادر بـ«غير مذكورة» للاتساق.
