#!/usr/bin/env node
/**
 * فحص الأصول اللايف: بعد النشر، بيفتح كل صفحة على الموقع الحي وبيطلب كل أصل
 * بتشاور عليه (CSS، JS، خطوط، صور) وبيتأكد إن الرد ٢٠٠ — مش الصفحات بس.
 *
 * السبب: مرة الصفحات رجعت ٢٠٠ وحزم الـJS كانت ٤٠٤، فالموقع ظهر بجافاسكريبت مكسور.
 *
 * التشغيل: node scripts/verify-live-assets.mjs [https://doctorhiring.github.io]
 */
import fs from 'node:fs'
import path from 'node:path'

const BASE = (process.argv[2] || 'https://doctorhiring.github.io').replace(/\/+$/, '')
const DIST = path.resolve('dist')
const CONCURRENCY = 6

/**
 * القائمة بقت **كل** مسارات الموقع: بنقرا الـsitemap الحي ونضيف عليه الصفحات
 * اللي مش فيه (noindex أو صفحات مستقلة أو 404). قبل كده كانت ١٥ صفحة مكتوبة
 * بالإيد، و/collect/pediatric-dentistry/ و/concepts/ ما كانوش فيها أصلًا —
 * وده بالظبط اللي خلّى عطل الجافاسكريبت يعدّي.
 */
const EXTRA_PAGES = [
  '/concepts/',
  '/p/bd2ac2b8828a/',
  '/jobs/derm-consultant/',
  '/apply/',
  '/saudi-file/',
  '/404.html',
]

async function allPages() {
  const pages = new Set(EXTRA_PAGES)
  try {
    const res = await fetch(`${BASE}/sitemap.xml`, { headers: { 'user-agent': 'dh-verify' } })
    if (res.ok) {
      const xml = await res.text()
      for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const p = m[1].replace(BASE, '').replace(/^https?:\/\/[^/]+/, '')
        if (p) pages.add(p.endsWith('/') || p.endsWith('.html') ? p : `${p}/`)
      }
    } else {
      console.warn(`sitemap ${res.status} — الفحص ماشي على القائمة اليدوية بس`)
    }
  } catch (e) {
    console.warn('sitemap fetch failed:', String(e.message || e).slice(0, 80))
  }
  return [...pages]
}

const PAGES = await allPages()

const SKIP = /^(?:[a-z]+:|\/\/|#|data:|mailto:|tel:|javascript:)/i

function localRef(ref, pageUrl) {
  const clean = ref.trim().split('#')[0]
  if (!clean || SKIP.test(clean)) return null
  const url = new URL(clean, BASE + pageUrl)
  if (!url.href.startsWith(BASE)) return null
  return url.pathname + url.search
}

function assetsIn(html) {
  const out = []
  const ASSET_REL = /rel\s*=\s*["']?(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest)/i
  for (const m of html.matchAll(/<(script|link|img|source)\b([^>]*)>/gi)) {
    const tag = m[1].toLowerCase()
    const attrs = m[2]
    if (tag === 'link' && !ASSET_REL.test(attrs)) continue
    const a = attrs.match(/\b(?:src|href)\s*=\s*"([^"]*)"/i)
    if (a) out.push(a[1])
  }
  return out
}

const bad = []
let checkedAssets = 0

async function head(url) {
  try {
    const res = await fetch(BASE + url, { method: 'GET', headers: { 'cache-control': 'no-cache' } })
    return res.status
  } catch (e) {
    return 0
  }
}

for (const page of PAGES) {
  let html
  try {
    const res = await fetch(BASE + page + '?v=' + Date.now())
    if (res.status !== 200) {
      bad.push({ page, ref: page, status: res.status })
      continue
    }
    html = await res.text()
  } catch (e) {
    bad.push({ page, ref: page, status: 0 })
    continue
  }
  const refs = [...new Set(assetsIn(html).map((r) => localRef(r, page)).filter(Boolean))]
  for (let i = 0; i < refs.length; i += CONCURRENCY) {
    const batch = refs.slice(i, i + CONCURRENCY)
    const results = await Promise.all(batch.map(async (r) => [r, await head(r)]))
    for (const [r, status] of results) {
      checkedAssets += 1
      if (status !== 200) bad.push({ page, ref: r, status })
    }
  }
}

// اختياري (--compare): نتأكد إن اللي عندنا محليًا هو نفسه اللي على السيرفر.
// مفيد قبل النشر للتأكد إن مفيش بيلد أحدث بأسماء ملفات تانية.
if (process.argv.includes('--compare') && fs.existsSync(DIST)) {
  const files = []
  const walk = (d) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, e.name)
      if (e.isDirectory()) walk(p)
      else files.push(p)
    }
  }
  walk(path.join(DIST, 'static'))
  const names = files.map((f) => '/' + path.relative(DIST, f).split(path.sep).join('/'))
  for (let i = 0; i < names.length; i += CONCURRENCY) {
    const batch = names.slice(i, i + CONCURRENCY)
    const results = await Promise.all(batch.map(async (r) => [r, await head(r)]))
    for (const [r, status] of results) {
      checkedAssets += 1
      if (status !== 200) bad.push({ page: 'dist/static', ref: r, status })
    }
  }
}

if (bad.length) {
  console.error(`\n✗ verify-live-assets: ${bad.length} أصل مش ٢٠٠ من ${checkedAssets} اتفحصوا\n`)
  for (const b of bad.slice(0, 40)) console.error(`  ${b.status}  ${b.ref}   (في ${b.page})`)
  process.exit(1)
}

console.log(`✓ verify-live-assets: ${PAGES.length} صفحة و${checkedAssets} أصل — كلهم ٢٠٠ على ${BASE}`)
