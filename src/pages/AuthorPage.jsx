import PageAdLayout from '../components/ads/PageAdLayout'

export default function AuthorPage() {
  return (
    <PageAdLayout showAds={false}>
      <article className="article-prose">
        <p className="text-sm font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400">Author profile</p>
        <h1>Milan Dhore</h1>
        <p className="text-xl">Founder and author at IlluminAIst</p>
        <p>Milan Dhore is the founder and author of IlluminAIst, an independent, non-profit publication offering news, articles, and practical guides on emerging technology and AI engineering.</p>
        <p>IlluminAIst is a personal project run independently of any employer. Milan writes and edits the publication’s technical explainers, analysis, and practical engineering guides.</p>
        <h2>Author links</h2>
        <ul>
          <li><a href="https://milanoutlook.com" target="_blank" rel="noreferrer">Portfolio: milanoutlook.com</a></li>
          <li><a href="https://www.linkedin.com/in/milan-dhore/" target="_blank" rel="noreferrer">LinkedIn: Milan Dhore</a></li>
        </ul>
        <h2>Editorial independence</h2>
        <p>IlluminAIst is not operated on behalf of an employer. Articles distinguish reporting, analysis, and opinion where relevant. Corrections and source concerns can be sent to <a href="mailto:editorial@illuminaist.com">editorial@illuminaist.com</a>.</p>
      </article>
    </PageAdLayout>
  )
}
