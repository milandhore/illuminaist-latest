import { Link } from 'react-router-dom'
import PageAdLayout from '../components/ads/PageAdLayout'

export default function ContactPage() {
  return (
    <PageAdLayout showAds={false}>
      <h1 className="font-heading text-4xl font-bold text-slate-100 mb-4">Contact IlluminAIst</h1>
      <p className="text-slate-400 mb-10">
        For editorial feedback, corrections, privacy inquiries, partnerships, or legal matters, contact IlluminAIst directly using the channels below.
      </p>
      <div className="article-prose">
        <h2>Editorial &amp; Corrections</h2>
        <p>
          To report a factual error, broken reference, or source concern, email{' '}
          <a href="mailto:editorial@illuminaist.com">editorial@illuminaist.com</a> with the article URL and supporting details.
        </p>

        <h2>Privacy &amp; Advertising Preferences</h2>
        <p>
          For data access, deletion, or advertising-cookie inquiries, email{' '}
          <a href="mailto:privacy@illuminaist.com">privacy@illuminaist.com</a>. You can also review our{' '}
          <Link to="/privacy">Privacy Policy</Link> for direct opt-out links.
        </p>

        <h2>Legal &amp; Business Inquiries</h2>
        <p>
          For legal notices, copyright requests, or partnership discussions, email{' '}
          <a href="mailto:legal@illuminaist.com">legal@illuminaist.com</a>.
        </p>

        <h2>Publisher Information</h2>
        <p>
          IlluminAIst (<a href="https://www.illuminaist.in">https://www.illuminaist.in</a>) is an independent AI engineering publication founded, written, and edited by{' '}
          <Link to="/author/milan-dhore">Milan Dhore</Link>. You can also connect via{' '}
          <a href="https://www.linkedin.com/in/milan-dhore/" target="_blank" rel="noreferrer">LinkedIn</a> or review our{' '}
          <Link to="/about">Editorial Standards</Link>. We do not accept payment in exchange for editorial conclusions or undisclosed endorsements.
        </p>
      </div>
    </PageAdLayout>
  )
}
