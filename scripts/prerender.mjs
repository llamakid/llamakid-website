// Post-build step: renders every route to real static HTML using React's
// server renderer (pure Node, no browser), so crawlers that don't execute
// JavaScript (most AI/answer-engine bots) see actual page content instead
// of an empty <div id="root">.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const SITE_URL = 'https://llamakid.com'

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return { meta: {}, content: raw }
  const meta = {}
  match[1].split('\n').forEach(line => {
    const colonIdx = line.indexOf(':')
    if (colonIdx === -1) return
    meta[line.slice(0, colonIdx).trim()] = line.slice(colonIdx + 1).trim()
  })
  return { meta, content: match[2].trim() }
}

function collectContent() {
  const routes = [{ path: '/', lastmod: null, priority: '1.0', changefreq: 'monthly' }]

  routes.push({ path: '/about', lastmod: null, priority: '0.8', changefreq: 'monthly' })
  routes.push({ path: '/blog', lastmod: null, priority: '0.8', changefreq: 'weekly' })
  const postsDir = path.join(rootDir, 'src/posts')
  const posts = []
  for (const file of fs.readdirSync(postsDir)) {
    if (!file.endsWith('.md')) continue
    const slug = file.replace(/\.md$/, '')
    const { meta } = parseFrontmatter(fs.readFileSync(path.join(postsDir, file), 'utf8'))
    routes.push({ path: `/blog/${slug}`, lastmod: meta.date || null, priority: '0.7', changefreq: 'monthly' })
    posts.push({ slug, title: meta.title, summary: meta.summary, date: meta.date })
  }
  posts.sort((a, b) => new Date(b.date) - new Date(a.date))

  const apps = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/apps.json'), 'utf8'))
  for (const app of apps) {
    routes.push({ path: `/apps/${app.slug}`, lastmod: null, priority: '0.6', changefreq: 'monthly' })
  }

  const policies = JSON.parse(fs.readFileSync(path.join(rootDir, 'src/data/privacy.json'), 'utf8'))
  for (const policy of policies) {
    if (policy.slug === 'example-app') continue // template, not a real page
    routes.push({ path: `/privacy/${policy.slug}`, lastmod: policy.lastUpdated || null, priority: '0.3', changefreq: 'yearly' })
  }

  return { routes, posts, apps }
}

function writeSitemap(routes) {
  const urls = routes.map(r => {
    const loc = `${SITE_URL}${r.path}`
    const lastmodTag = r.lastmod ? `\n    <lastmod>${r.lastmod}</lastmod>` : ''
    return `  <url>\n    <loc>${loc}</loc>${lastmodTag}\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  }).join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml)
}

function writeLlmsTxt(posts, apps) {
  const lines = []
  lines.push('# Nate Guy — llamakid.com')
  lines.push('')
  lines.push('> Product engineer with 14+ years building web and iOS products for pharma, healthcare, and publishing (GE, NFL, Sesame Street). Currently focused on AI-powered React and iOS products, and writing about practical, non-hyped AI use.')
  lines.push('')
  lines.push('[About Nate Guy](https://llamakid.com/about)', '')
  lines.push('## Contact')
  lines.push('')
  lines.push('- Email: itsnateguy@gmail.com')
  lines.push('- LinkedIn: https://www.linkedin.com/in/nathanguy/')
  lines.push('- GitHub: https://github.com/llamakid')
  lines.push('')
  lines.push('## Featured project', '', '- [Scout](https://llamakid-scout.vercel.app/): Compare homeowner feedback with sales presentation page visits and test an interactive estimate.', '')
  lines.push('## Apps')
  lines.push('')
  for (const app of apps) {
    const desc = app.tagline || app.description?.[0] || ''
    lines.push(`- [${app.name}](${SITE_URL}/apps/${app.slug}): ${desc}`)
  }
  lines.push('')
  lines.push('## Blog')
  lines.push('')
  lines.push('Practical, plain-English posts on AI tools (Claude, ChatGPT, Claude Code) and building software.')
  lines.push('')
  for (const post of posts) {
    lines.push(`- [${post.title}](${SITE_URL}/blog/${post.slug}): ${post.summary}`)
  }
  lines.push('')
  fs.writeFileSync(path.join(distDir, 'llms.txt'), lines.join('\n'))
}

function escapeForScriptTag(json) {
  return json.replace(/</g, '\\u003c')
}

function applyHead(template, head) {
  if (!head) return template
  let html = template
  html = html.replace(/<title>.*?<\/title>/, `<title>${head.title}</title>`)
  html = html.replace(
    /<meta name="description" content="[^"]*"\/>/,
    `<meta name="description" content="${head.description}"/>`
  )
  html = html.replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${head.title}" />`)
  html = html.replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${head.description}" />`)
  html = html.replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${head.url}" />`)
  html = html.replace(/<meta property="og:image" content="[^"]*" \/>/, `<meta property="og:image" content="${head.image}" />`)
  html = html.replace(/<meta property="og:type" content="[^"]*" \/>/, `<meta property="og:type" content="${head.type}" />`)
  html = html.replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${head.url}" />`)

  const extraTags = []
  if (head.publishedTime) extraTags.push(`<meta property="article:published_time" content="${head.publishedTime}" />`)
  if (head.robots) extraTags.push(`<meta name="robots" content="${head.robots}" />`)
  if (head.jsonLd) extraTags.push(`<script type="application/ld+json" id="page-jsonld">${escapeForScriptTag(JSON.stringify(head.jsonLd))}</script>`)
  if (extraTags.length) html = html.replace('</head>', `${extraTags.join('\n    ')}\n    </head>`)

  return html
}

async function main() {
  const { routes, posts, apps } = collectContent()
  writeSitemap(routes)
  writeLlmsTxt(posts, apps)

  const { render } = await import(path.join(rootDir, 'dist-server/entry-server.js'))
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')

  for (const route of routes) {
    const { body, head } = render(route.path)
    const html = applyHead(template.replace('<div id="root"></div>', `<div id="root">${body}</div>`), head)

    const outDir = route.path === '/' ? distDir : path.join(distDir, route.path)
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(path.join(outDir, 'index.html'), html)
    console.log(`prerendered ${route.path}`)
  }

  fs.rmSync(path.join(rootDir, 'dist-server'), { recursive: true, force: true })
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
