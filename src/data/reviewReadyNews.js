import { newsItems } from './news'
import { thinContentSlugs } from './contentQuality'

const seenSourceUrls = new Set()

export const reviewReadyNewsItems = newsItems.filter(item => {
  if (!item || thinContentSlugs.has(item.slug)) return false
  if (item.sourceUrl) {
    if (seenSourceUrls.has(item.sourceUrl)) return false
    seenSourceUrls.add(item.sourceUrl)
  }
  return true
})
