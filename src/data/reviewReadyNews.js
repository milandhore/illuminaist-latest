import { newsItems } from './news'
import { thinContentSlugs } from './contentQuality'

export const reviewReadyNewsItems = newsItems.filter(item => !thinContentSlugs.has(item.slug))
