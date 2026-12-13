const fs = require('node:fs')
const path = require('node:path')

const dist = path.resolve('dist')
const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8')
const urls = [...sitemap.matchAll(/<loc>https?:\/\/[^<]+?(\/[^<]*)<\/loc>/g)].map(match => match[1])

for (const urlPath of urls) {
  if (!urlPath || urlPath === '/') continue
  const cleanPath = urlPath.replace(/^\/+|\/+$/g, '')
  if (!cleanPath) continue
  const target = path.join(dist, cleanPath, 'index.html')
  fs.mkdirSync(path.dirname(target), { recursive: true })
  const routeUrl = `https://www.illuminaist.in/${cleanPath}`
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
    .replace('https://www.illuminaist.in/" />', `${routeUrl}/" />`)
    .replace('https://www.illuminaist.in/",', `${routeUrl}/",`)
  fs.writeFileSync(target, html)
}

// GitHub Pages uses this only for unknown URLs. Keep it a normal 404 so bad
// links are not silently converted into indexable application routes.
fs.copyFileSync(path.join(dist, 'index.html'), path.join(dist, '404.html'))
console.log(`Generated ${urls.length - 1} clean-route Pages entry points.`)
