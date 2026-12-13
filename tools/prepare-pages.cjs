const fs = require('node:fs')
const path = require('node:path')

const dist = path.resolve('dist')
const root = path.resolve('.')
const baseHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>https?:\/\/[^<]+?(\/[^<]*)<\/loc>/g)].map(match => match[1])

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function loadArticlesMap() {
  const articlesRaw = fs.readFileSync(path.join(root, 'src', 'data', 'articles.js'), 'utf8')
  const match = articlesRaw.match(/export const articles\s*=\s*(\[[\s\S]*?\])\s*\n(?=import|export)/)
  if (!match) return new Map()
  const items = JSON.parse(match[1])
  return new Map(items.map(item => [item.slug, item]))
}

const STATIC_ROUTE_META = {
  articles: {
    title: 'Articles — AI Engineering Guides & Analysis | IlluminAIst',
    description: 'Browse deep technical articles on AI engineering, LLMs, RAG, agentic AI, MLOps, and emerging technologies.',
  },
  about: {
    title: 'About IlluminAIst — Mission & Editorial Standards',
    description: 'Learn about IlluminAIst, our mission, editorial standards, corrections policy, and independent AI engineering coverage.',
  },
  'author/milan-dhore': {
    title: 'Milan Dhore — Founder & Author | IlluminAIst',
    description: 'Author profile for Milan Dhore, founder and editor of IlluminAIst.',
  },
  contact: {
    title: 'Contact IlluminAIst — Editorial, Privacy & Legal Inquiries',
    description: 'Contact the IlluminAIst editorial desk for corrections, privacy preferences, partnerships, or legal inquiries.',
  },
  privacy: {
    title: 'Privacy Policy & Cookie Disclosures | IlluminAIst',
    description: 'Privacy policy, browser storage details, and Google AdSense advertising cookie disclosures for IlluminAIst.',
  },
  terms: {
    title: 'Terms of Service & Disclaimer | IlluminAIst',
    description: 'Terms of service, content licensing, and editorial/educational disclaimer for IlluminAIst.',
  },
}

function applyRouteMetadata(html, { title, description, url, type = 'website', article }) {
  const safeTitle = escapeHtml(title)
  const safeDesc = escapeHtml(description)
  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/(<meta name="description"\s+content=")[^"]*(")/s, `$1${safeDesc}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${type}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${safeTitle}$2`)
    .replace(/(<meta property="og:description"\s+content=")[^"]*(")/s, `$1${safeDesc}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${safeTitle}$2`)
    .replace(/(<meta name="twitter:description"\s+content=")[^"]*(")/s, `$1${safeDesc}$2`)

  if (article) {
    const ldJson = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      author: {
        '@type': 'Person',
        name: 'Milan Dhore',
        url: 'https://www.illuminaist.in/author/milan-dhore/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'IlluminAIst',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.illuminaist.in/logo.jpg',
        },
      },
      mainEntityOfPage: url,
    })
    out = out.replace('</head>', `  <script type="application/ld+json">${ldJson}</script>\n</head>`)
  }
  return out
}

const articlesMap = loadArticlesMap()

for (const urlPath of urls) {
  if (!urlPath || urlPath === '/') continue
  const cleanPath = urlPath.replace(/^\/+|\/+$/g, '')
  if (!cleanPath) continue
  const target = path.join(dist, cleanPath, 'index.html')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const routeUrl = `https://www.illuminaist.in/${cleanPath}/`

  let meta = STATIC_ROUTE_META[cleanPath]
  let article = null
  if (!meta && cleanPath.startsWith('articles/')) {
    const slug = cleanPath.slice('articles/'.length)
    article = articlesMap.get(slug) || null
    if (article) {
      meta = {
        title: `${article.title} | IlluminAIst`,
        description: article.excerpt || STATIC_ROUTE_META.articles.description,
        type: 'article',
      }
    }
  }

  const html = meta
    ? applyRouteMetadata(baseHtml, { ...meta, url: routeUrl, article })
    : applyRouteMetadata(baseHtml, {
        title: 'IlluminAIst — AI Engineering Articles, News & Practical Guides',
        description: 'IlluminAIst is an independent AI engineering publication covering AI news, LLMs, RAG, agentic AI, MLOps, and practical guides.',
        url: routeUrl,
      })
  fs.writeFileSync(target, html)
}

// GitHub Pages serves 404.html for unknown URLs with HTTP 404.
// Strip the AdSense script and mark noindex so ads never load on 404 pages.
const notFoundHtml = baseHtml
  .replace(/<!--\s*Google AdSense\s*-->\s*/gi, '')
  .replace(/<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\s*/gi, '')
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, nofollow" />')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | IlluminAIst</title>')
fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml)

console.log(`Generated ${urls.length - 1} clean-route Pages entry points with route metadata and ad-free 404.html.`)
