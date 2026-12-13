import { Link } from 'react-router-dom'
import PageAdLayout from '../components/ads/PageAdLayout'

export default function TermsPage() {
  return (
    <PageAdLayout showAds={false}>
      <h1 className="font-heading text-4xl font-bold text-slate-100 mb-4">Terms of Service</h1>
      <p className="text-slate-500 text-sm mb-12">
        Effective Date: <time dateTime="2026-09-08">September 8, 2026</time> · Last Updated: <time dateTime="2026-12-13">December 13, 2026</time>
      </p>
      <div className="article-prose">
        <p>Welcome to IlluminAIst (<a href="https://www.illuminaist.in">https://www.illuminaist.in</a>). By accessing or using our website, articles, technical guides, or alert subscriptions (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree, please do not use our Services.</p>

        <h2>1. Open Access &amp; Eligibility</h2>
        <ul>
          <li>IlluminAIst is a free, open-access independent publication covering AI engineering, systems architecture, and emerging technology.</li>
          <li>You must comply with all applicable laws when using the Services. If you submit an email address for alerts, you represent that it is yours and that you are permitted to receive updates at that address.</li>
        </ul>

        <h2>2. Intellectual Property &amp; License</h2>
        <ul>
          <li><strong>Editorial Content:</strong> All original articles, architectural diagrams, editorial analyses, and brand assets on IlluminAIst are owned by IlluminAIst or published with source attribution, and are protected by applicable copyright laws.</li>
          <li><strong>Limited License:</strong> You may read, view, and share links or brief excerpts of our editorial content for personal, non-commercial, or educational use, provided clear attribution and a link back to <a href="https://www.illuminaist.in">www.illuminaist.in</a> are included.</li>
          <li><strong>Code Samples:</strong> Unless stated otherwise, code snippets published within technical tutorials on IlluminAIst are provided for educational demonstration and may be reused under the MIT License without warranty.</li>
        </ul>

        <h2>3. Acceptable Use &amp; Site Integrity</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Use automated scrapers or bots to bulk-harvest content, bypass rate limits, or republish articles without prior written permission.</li>
          <li>Attempt denial-of-service attacks, unauthorized access, or tampering with our site infrastructure or advertising tags.</li>
          <li>Generate invalid ad impressions or clicks, or misrepresent affiliation with IlluminAIst.</li>
        </ul>

        <h2 id="disclaimer">4. Editorial, Educational &amp; Technical Disclaimer</h2>
        <ul>
          <li><strong>Informational Purposes Only:</strong> All articles, news summaries, architecture patterns, and code examples published by IlluminAIst are provided strictly for informational and educational purposes. Nothing on this site constitutes formal legal, financial, investment, security-compliance, or medical advice.</li>
          <li><strong>Production Responsibility:</strong> AI models, APIs, and cloud frameworks evolve rapidly. You are solely responsible for testing, security-reviewing, and validating any architectural pattern or code snippet before using it in production systems.</li>
          <li><strong>External Links &amp; Sources:</strong> Articles may reference or link to third-party documentation, research papers, or news reports. We are not responsible for the content, availability, or privacy practices of external websites.</li>
        </ul>

        <h2>5. Advertising &amp; Editorial Independence</h2>
        <p>IlluminAIst displays third-party advertisements (such as Google AdSense) to support hosting and publishing costs. Advertisers do not influence our editorial topics, technical conclusions, or source reporting. For details on advertising cookies and opt-out options, see our <Link to="/privacy#cookies">Privacy Policy</Link>.</p>

        <h2>6. Disclaimer of Warranties &amp; Limitation of Liability</h2>
        <ul>
          <li><strong>"As-Is" Basis:</strong> The Services are provided on an "AS IS" and "AS AVAILABLE" basis without warranties of any kind, express or implied, including accuracy, completeness, or fitness for a particular purpose.</li>
          <li><strong>Limitation of Liability:</strong> To the maximum extent permitted by applicable law, IlluminAIst and its founder/contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of your use of or reliance on the Services.</li>
        </ul>

        <h2>7. Governing Law</h2>
        <p>These Terms are governed by the applicable laws of India, without regard to conflict-of-law principles, while respecting mandatory consumer-protection laws in your jurisdiction.</p>

        <h2>8. Changes to Terms</h2>
        <p>We may update these Terms periodically by updating the "Last Updated" date at the top of this page. Continued use of the website after updates are posted constitutes acceptance of the revised Terms.</p>

        <h2>9. Contact Information</h2>
        <p>For questions regarding these Terms of Service or corrections, please contact:</p>
        <p>
          <strong>IlluminAIst Editorial &amp; Legal Desk</strong><br />
          Email: <a href="mailto:legal@illuminaist.com">legal@illuminaist.com</a><br />
          Editorial: <a href="mailto:editorial@illuminaist.com">editorial@illuminaist.com</a><br />
          Website: <a href="https://www.illuminaist.in">https://www.illuminaist.in</a>
        </p>
      </div>
    </PageAdLayout>
  )
}
