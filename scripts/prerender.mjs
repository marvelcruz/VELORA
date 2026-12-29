// Writes one HTML file per page so search engines and link previews see the
// right title and description. Also writes sitemap.xml and robots.txt.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const routes = JSON.parse(readFileSync('src/routes.json', 'utf8'))
const template = readFileSync('dist/index.html', 'utf8')
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || ''
const site = host ? `https://${host.replace(/^https?:\/\//, '').replace(/\/$/, '')}` : ''
const esc = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const [path, { title, description }] of Object.entries(routes)) {
  const tags = [
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Rivaado" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(site ? [
      `<link rel="canonical" href="${site}${path}" />`,
      `<meta property="og:url" content="${site}${path}" />`,
      `<meta property="og:image" content="${site}/video/rivaado-hero-poster.jpg" />`,
    ] : []),
  ]
  const html = template
    .replace(/<title>.*?<\/title>/, () => `<title>${esc(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => `<meta name="description" content="${esc(description)}" />`)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
  if (path !== '/') mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, html)
}

if (site) {
  const urls = Object.keys(routes).map((path) => `  <url><loc>${site}${path}</loc></url>`).join('\n')
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
  writeFileSync('dist/robots.txt', `User-agent: *\nDisallow: /admin\nSitemap: ${site}/sitemap.xml\n`)
}
console.log(`Prerendered ${Object.keys(routes).length} pages`)
