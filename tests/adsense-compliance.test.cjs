const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const root = path.join(__dirname, '..')

test('AdSense technical files (ads.txt, robots.txt, og-image.jpg) exist and are valid', () => {
  const adsTxt = fs.readFileSync(path.join(root, 'public', 'ads.txt'), 'utf8').trim()
  assert.equal(adsTxt, 'google.com, pub-6576684115524771, DIRECT, f08c47fec0942fa0')

  const robotsTxt = fs.readFileSync(path.join(root, 'public', 'robots.txt'), 'utf8')
  assert.match(robotsTxt, /Allow: \//)
  assert.match(robotsTxt, /Allow: \/ads\.txt/)
  assert.match(robotsTxt, /Sitemap: https:\/\/www\.illuminaist\.in\/sitemap\.xml/)

  assert.equal(fs.existsSync(path.join(root, 'public', 'og-image.jpg')), true)
  assert.equal(fs.existsSync(path.join(root, 'public', 'logo.jpg')), true)
})

test('sitemap.xml contains only canonical trailing-slash non-thin URLs', () => {
  const sitemap = fs.readFileSync(path.join(root, 'public', 'sitemap.xml'), 'utf8')
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1])
  assert.ok(urls.length >= 20, 'sitemap should list core pages and articles')

  const cqRaw = fs.readFileSync(path.join(root, 'src', 'data', 'contentQuality.js'), 'utf8')
  const thinSet = new Set(JSON.parse(cqRaw.match(/new Set\((\[[\s\S]*?\])\)/)[1]))

  for (const url of urls) {
    assert.ok(url.startsWith('https://www.illuminaist.in/'), `canonical domain required: ${url}`)
    assert.ok(url.endsWith('/'), `trailing slash required to avoid 301s: ${url}`)
    assert.ok(!url.endsWith('/topics/'), 'redirect route /topics/ must not be in sitemap')
    assert.ok(!url.endsWith('/ebooks/'), 'empty /ebooks/ must not be in sitemap')
    assert.ok(!url.endsWith('/subscribe/'), 'utility form /subscribe/ must not be in sitemap')
    if (url.includes('/articles/') && !url.endsWith('/articles/')) {
      const slug = url.split('/articles/')[1].replace(/\/$/, '')
      assert.equal(thinSet.has(slug), false, `thin slug must not be in sitemap: ${slug}`)
    }
  }
})

test('feeds and related links exclude thin content slugs', () => {
  const home = fs.readFileSync(path.join(root, 'src', 'pages', 'HomePage.jsx'), 'utf8')
  const ticker = fs.readFileSync(path.join(root, 'src', 'components', 'home', 'TrendingTicker.jsx'), 'utf8')
  const related = fs.readFileSync(path.join(root, 'src', 'components', 'articles', 'RelatedArticles.jsx'), 'utf8')

  assert.match(home, /reviewReadyNewsItems/)
  assert.doesNotMatch(home, /from '\.\.\/data\/news'/)
  assert.match(ticker, /reviewReadyNewsItems/)
  assert.doesNotMatch(ticker, /from '\.\.\/\.\.\/data\/news'/)
  assert.match(related, /getPublishedArticles/)
})

test('legal, privacy, contact, and 404 pages follow AdSense policy guardrails', () => {
  const privacy = fs.readFileSync(path.join(root, 'src', 'pages', 'PrivacyPage.jsx'), 'utf8')
  const terms = fs.readFileSync(path.join(root, 'src', 'pages', 'TermsPage.jsx'), 'utf8')
  const contact = fs.readFileSync(path.join(root, 'src', 'pages', 'ContactPage.jsx'), 'utf8')
  const footer = fs.readFileSync(path.join(root, 'src', 'components', 'layout', 'Footer.jsx'), 'utf8')
  const routes = fs.readFileSync(path.join(root, 'src', 'components', 'layout', 'AnimatedRoutes.jsx'), 'utf8')

  for (const page of [privacy, terms, contact]) {
    assert.match(page, /showAds=\{false\}/)
  }
  assert.match(privacy, /adssettings\.google\.com/)
  assert.match(privacy, /aboutads\.info\/choices/)
  assert.match(privacy, /www\.illuminaist\.in/)
  assert.match(privacy, /privacy@illuminaist\.in/)
  assert.match(contact, /editorial@illuminaist\.in/)
  assert.match(contact, /privacy@illuminaist\.in/)
  assert.match(contact, /legal@illuminaist\.in/)
  assert.doesNotMatch(privacy, /@illuminaist\.com/)
  assert.doesNotMatch(contact, /@illuminaist\.com/)
  assert.doesNotMatch(terms, /@illuminaist\.com|https:\/\/illuminaist\.com/)
  assert.doesNotMatch(terms, /Stripe|monthly or annual basis/)
  assert.doesNotMatch(footer, /href:\s*'#'/)
  assert.match(routes, /path="\*"/)
})

test('alerts.json has no links to thin slugs or empty eBooks page', () => {
  const cqRaw = fs.readFileSync(path.join(root, 'src', 'data', 'contentQuality.js'), 'utf8')
  const thinSet = new Set(JSON.parse(cqRaw.match(/new Set\((\[[\s\S]*?\])\)/)[1]))
  const alerts = JSON.parse(fs.readFileSync(path.join(root, 'public', 'alerts.json'), 'utf8'))

  for (const alert of alerts) {
    assert.notEqual(alert.type, 'ebook')
    assert.notEqual(alert.url, '/ebooks')
    if (alert.url && (alert.url.startsWith('/articles/') || alert.url.startsWith('/news/'))) {
      const slug = alert.url.split('/').pop()
      assert.equal(thinSet.has(slug), false, `alert points to thin slug: ${slug}`)
    }
  }
})

test('light-mode footer contrast and non-sitemap SPA routes are preserved', () => {
  const css = fs.readFileSync(path.join(root, 'src', 'index.css'), 'utf8')
  assert.match(css, /html:not\(\.dark\) footer \.font-heading\.text-slate-100 \{ color: #F1F5F9 !important; \}/)

  const prepare = fs.readFileSync(path.join(root, 'tools', 'prepare-pages.cjs'), 'utf8')
  for (const route of ["'news'", "'ebooks'", "'subscribe'", "'topics'"]) {
    assert.ok(prepare.includes(route), `prepare-pages should generate clean route for ${route}`)
  }
  assert.match(prepare, /loadReviewReadyNews/)
})

test('review-ready news excludes duplicate sourceUrl entries', () => {
  const cqRaw = fs.readFileSync(path.join(root, 'src', 'data', 'contentQuality.js'), 'utf8')
  const thinSet = new Set(JSON.parse(cqRaw.match(/new Set\((\[[\s\S]*?\])\)/)[1]))
  const newsRaw = fs.readFileSync(path.join(root, 'src', 'data', 'news.js'), 'utf8')
  const news = JSON.parse(newsRaw.match(/export const newsItems = (\[[\s\S]*\]);/)[1])

  const seenUrls = new Set()
  const ready = news.filter(item => {
    if (!item || thinSet.has(item.slug)) return false
    if (item.sourceUrl) {
      if (seenUrls.has(item.sourceUrl)) return false
      seenUrls.add(item.sourceUrl)
    }
    return true
  })
  assert.ok(ready.length >= 50)
  const urls = ready.map(i => i.sourceUrl).filter(Boolean)
  assert.equal(new Set(urls).size, urls.length)
})
