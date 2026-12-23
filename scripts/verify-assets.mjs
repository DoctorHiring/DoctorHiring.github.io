#!/usr/bin/env node
/**
 * حارس الأصول: يتأكد إن كل ملف بيشاور عليه الـHTML المولّد موجود فعلًا في dist
 * (CSS، JS، خطوط، صور) — وكمان كل ملف بيشاور عليه الـCSS عبر url(...).
 *
 * السبب: نشرنا مرة صفحات بتشاور على حزم JS مش مرفوعة، فالموقع ظهر بجافاسكريبت
 * مكسور من غير ما أي بيلد أو فحص صفحات يشتكي. السكربت ده بيفشل البيلد قبل النشر.
 *
 * التشغيل: node scripts/verify-assets.mjs   (آخر خطوة في npm run build)
 */
import fs from 'node:fs'
import path from 'node:path'

const DIST = path.resolve(process.argv[2] || 'dist')
const SKIP = /^(?:[a-z]+:|\/\/|#|data:|mailto:|tel:|javascript:)/i

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(p, out)
    else out.push(p)
  }
  return out
}

/** مسار مرجع من داخل صفحة/ستايل إلى ملف على القرص داخل dist، أو null لو خارجي. */
function resolveRef(ref, fromFile) {
  const clean = ref.trim().split('#')[0].split('?')[0]
  if (!clean || SKIP.test(clean)) return null
  let decoded = clean
  try {
    decoded = decodeURIComponent(clean)
  } catch {}
  if (decoded.startsWith('/')) return path.join(DIST, decoded)
  return path.resolve(path.dirname(fromFile), decoded)
}

const files = walk(DIST)
const html = files.filter((f) => f.endsWith('.html'))
const css = files.filter((f) => f.endsWith('.css'))

const refs = [] // { from, ref, target }

// ١. مراجع الأصول من الـHTML: script[src], link[href] للأصول, img[src], source[src]
const HTML_TAG = /<(script|link|img|source)\b([^>]*)>/gi
const ATTR = /\b(src|href)\s*=\s*("([^"]*)"|'([^']*)')/i
const ASSET_REL = /rel\s*=\s*["']?(stylesheet|preload|modulepreload|icon|apple-touch-icon|manifest|shortcut icon)/i
for (const page of html) {
  const text = fs.readFileSync(page, 'utf8')
  for (const m of text.matchAll(HTML_TAG)) {
    const tag = m[1].toLowerCase()
    const attrs = m[2]
    const a = attrs.match(ATTR)
    if (!a) continue
    const value = a[3] ?? a[4] ?? ''
    if (tag === 'link' && !ASSET_REL.test(attrs)) continue // روابط التنقّل مش أصول
    refs.push({ from: page, ref: value })
  }
}

// ٢. مراجع الخطوط والصور من داخل الـCSS: url(...)
for (const sheet of css) {
  const text = fs.readFileSync(sheet, 'utf8')
  for (const m of text.matchAll(/url\(\s*(['"]?)([^)'"]+)\1\s*\)/g)) {
    refs.push({ from: sheet, ref: m[2] })
  }
}

const missing = []
let checked = 0
for (const { from, ref } of refs) {
  const target = resolveRef(ref, from)
  if (!target) continue
  checked += 1
  if (!fs.existsSync(target) || !fs.statSync(target).isFile()) {
    missing.push({ from: path.relative(DIST, from), ref })
  }
}

const unique = [...new Map(missing.map((m) => [m.ref + '|' + m.from, m])).values()]

if (unique.length) {
  console.error(`\n✗ verify-assets: ${unique.length} مرجع ناقص من ${checked} مرجع في dist\n`)
  for (const m of unique.slice(0, 40)) console.error(`  ${m.ref}   ← ${m.from}`)
  if (unique.length > 40) console.error(`  … و${unique.length - 40} كمان`)
  console.error('\nالبيلد اتوقف: ارفع الملفات الناقصة أو شيل المرجع قبل النشر.\n')
  process.exit(1)
}

console.log(`✓ verify-assets: ${checked} مرجع أصل في ${html.length} صفحة و${css.length} ستايل — كلهم موجودين`)
