import fs from 'node:fs'
import path from 'node:path'
import { render, headFor, routes } from '../dist-ssr/entry-server.js'

const dist = path.resolve('dist')
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

let count = 0
for (const route of routes) {
  const { html } = render(route.page, route.slug)
  const head = headFor(route)

  let out = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>`)
    .replace(
      /<meta name="description" content="[\s\S]*?">/,
      `<meta name="description" content="${esc(head.description)}">`,
    )
    .replace(
      /<link rel="canonical" href="[\s\S]*?">/,
      `<link rel="canonical" href="${head.canonical}">\n<meta property="og:url" content="${head.canonical}">\n<meta property="og:title" content="${esc(head.title)}">\n<meta property="og:description" content="${esc(head.description)}">\n${head.extra}`,
    )
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-page="${route.page}"${route.slug ? ` data-slug="${route.slug}"` : ''}>${html}</div>`,
    )

  if (out === template) {
    throw new Error(`prerender: no injection happened for ${route.path}`)
  }

  const file =
    route.path === '/'
      ? path.join(dist, 'index.html')
      : path.join(dist, route.path.replace(/^\//, ''), 'index.html')

  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, out)
  count += 1
}

// sitemap
const today = '2026-12-02'
const urls = routes
  .filter((r) => r.page !== 'concepts' && !r.sitemapExclude)
  .map(
    (r) =>
      `  <url><loc>https://doctorhiring.github.io${r.path}</loc><lastmod>${today}</lastmod><changefreq>daily</changefreq><priority>${r.path === '/' ? '1.0' : '0.8'}</priority></url>`,
  )
  .join('\n')
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
)

console.log(`prerendered ${count} routes`)
