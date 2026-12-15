const fs = require('node:fs')
const path = require('node:path')

const dist = path.resolve('dist')
const root = path.resolve('.')
const baseHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const sitemapUrls = [...sitemap.matchAll(/<loc>https?:\/\/[^<]+?(\/[^<]*)<\/loc>/g)].map(match => match[1])

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function stripAdSense(html) {
  return html
    .replace(/<!--\s*Google AdSense\s*-->\s*/gi, '')
    .replace(/<script[^>]*pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js[^>]*><\/script>\s*/gi, '')
}

function loadArticlesMap() {
  const articlesRaw = fs.readFileSync(path.join(root, 'src', 'data', 'articles.js'), 'utf8')
  const match = articlesRaw.match(/export const articles\s*=\s*(\[[\s\S]*?\])\s*\n(?=import|export)/)
  if (!match) return new Map()
  const items = JSON.parse(match[1])
  return new Map(items.map(item => [item.slug, item]))
}

function loadReviewReadyNews() {
  const cqRaw = fs.readFileSync(path.join(root, 'src', 'data', 'contentQuality.js'), 'utf8')
  const cqMatch = cqRaw.match(/new Set\((\[[\s\S]*?\])\)/)
  const thinSet = new Set(cqMatch ? JSON.parse(cqMatch[1]) : [])
  const newsRaw = fs.readFileSync(path.join(root, 'src', 'data', 'news.js'), 'utf8')
  const newsMatch = newsRaw.match(/export const newsItems\s*=\s*(\[[\s\S]*\])\s*;?\s*$/)
  if (!newsMatch) return []
  const items = JSON.parse(newsMatch[1])
  const seenUrls = new Set()
  return items.filter(item => {
    if (!item || !item.slug || thinSet.has(item.slug)) return false
    if (item.sourceUrl) {
      if (seenUrls.has(item.sourceUrl)) return false
      seenUrls.add(item.sourceUrl)
    }
    return true
  })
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
  news: {
    title: 'AI & Technology News Briefing | IlluminAIst',
    description: 'Daily AI engineering news, analysis, and explainers on the systems, companies, and ideas reshaping technology.',
    robots: 'noindex, follow',
    includeAdSense: false,
  },
  ebooks: {
    title: 'Engineering Guides & Tutorials | IlluminAIst',
    description: 'Open-access AI engineering tutorials, production RAG architectures, and step-by-step developer guides.',
    robots: 'noindex, follow',
    includeAdSense: false,
  },
  subscribe: {
    title: 'Subscribe to IlluminAIst — AI Engineering Briefings',
    description: 'Subscribe for notifications on new AI engineering articles, practical tutorials, and daily briefings.',
    robots: 'noindex, follow',
    includeAdSense: false,
  },
  topics: {
    title: 'Topics — Browse AI Engineering Articles | IlluminAIst',
    description: 'Explore AI engineering topics across LLMs, RAG & Agents, Cloud & DevOps, MLOps, and Emerging Tech.',
    robots: 'noindex, follow',
    includeAdSense: false,
  },
}

function applyRouteMetadata(html, { title, description, url, type = 'website', robots = 'index, follow', includeAdSense = true, article }) {
  const safeTitle = escapeHtml(title)
  const safeDesc = escapeHtml(description)
  let out = includeAdSense ? html : stripAdSense(html)
  out = out
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(/(<meta name="description"\s+content=")[^"]*(")/s, `$1${safeDesc}$2`)
    .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${robots}" />`)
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

function writeRoutePage(cleanPath, meta) {
  const target = path.join(dist, cleanPath, 'index.html')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const routeUrl = `https://www.illuminaist.in/${cleanPath}/`
  const html = applyRouteMetadata(baseHtml, { ...meta, url: routeUrl })
  fs.writeFileSync(target, html)
}

const articlesMap = loadArticlesMap()
const reviewReadyNews = loadReviewReadyNews()
let generatedCount = 0

// 1. Sitemap routes (indexable)
for (const urlPath of sitemapUrls) {
  if (!urlPath || urlPath === '/') continue
  const cleanPath = urlPath.replace(/^\/+|\/+$/g, '')
  if (!cleanPath) continue

  let meta = STATIC_ROUTE_META[cleanPath]
  if (!meta && cleanPath.startsWith('articles/')) {
    const slug = cleanPath.slice('articles/'.length)
    const article = articlesMap.get(slug) || null
    if (article) {
      meta = {
        title: `${article.title} | IlluminAIst`,
        description: article.excerpt || STATIC_ROUTE_META.articles.description,
        type: 'article',
        article,
      }
    }
  }

  writeRoutePage(cleanPath, meta || {
    title: 'IlluminAIst — AI Engineering Articles, News & Practical Guides',
    description: 'IlluminAIst is an independent AI engineering publication covering AI news, LLMs, RAG, agentic AI, MLOps, and practical guides.',
  })
  generatedCount += 1
}

// 2. Non-sitemap SPA routes (HTTP 200 entry points with noindex, follow and no AdSense script)
for (const cleanPath of ['news', 'ebooks', 'subscribe', 'topics']) {
  writeRoutePage(cleanPath, STATIC_ROUTE_META[cleanPath])
  generatedCount += 1
}

for (const item of reviewReadyNews) {
  writeRoutePage(`news/${item.slug}`, {
    title: `${item.title} | IlluminAIst News`,
    description: item.excerpt || STATIC_ROUTE_META.news.description,
    type: 'article',
    robots: 'noindex, follow',
    includeAdSense: false,
  })
  generatedCount += 1
}

// 3. GitHub Pages 404.html for unknown URLs (HTTP 404, noindex, nofollow, ad-free)
const notFoundHtml = stripAdSense(baseHtml)
  .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, nofollow" />')
  .replace(/<title>[\s\S]*?<\/title>/, '<title>Page Not Found | IlluminAIst</title>')
fs.writeFileSync(path.join(dist, '404.html'), notFoundHtml)

console.log(`Generated ${generatedCount} clean-route Pages entry points with route metadata and ad-free 404.html.`)
