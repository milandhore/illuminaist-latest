import PageAdLayout from '../components/ads/PageAdLayout'

export default function ContactPage() {
  return (
    <PageAdLayout>
      <h1 className="font-heading text-4xl font-bold text-slate-100 mb-4">Contact IlluminAIst</h1>
      <p className="text-slate-400 mb-10">For editorial feedback, corrections, partnerships, privacy requests, or advertising enquiries, contact the team directly.</p>
      <div className="article-prose">
        <h2>Editorial and corrections</h2>
        <p>Email <a href="mailto:editorial@illuminaist.com">editorial@illuminaist.com</a> with the article URL and the specific correction or source.</p>
        <h2>Privacy and data requests</h2>
        <p>Email <a href="mailto:privacy@illuminaist.com">privacy@illuminaist.com</a> for access, deletion, correction, or advertising-preference requests.</p>
        <h2>Business enquiries</h2>
        <p>Email <a href="mailto:legal@illuminaist.com">legal@illuminaist.com</a> for partnerships, advertising, and legal matters.</p>
        <p>IlluminAIst is an independent AI engineering publication. We do not accept payment in exchange for editorial conclusions or undisclosed endorsements.</p>
      </div>
    </PageAdLayout>
  )
}
