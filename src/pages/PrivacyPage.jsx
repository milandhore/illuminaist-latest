import { Link } from 'react-router-dom'
import PageAdLayout from '../components/ads/PageAdLayout'

export default function PrivacyPage() {
  return (
    <PageAdLayout showAds={false}>
      <h1 className="font-heading text-4xl font-bold text-slate-100 mb-4">Privacy Policy</h1>
      <p className="text-slate-500 text-sm mb-12">
        Effective Date: <time dateTime="2026-09-08">September 8, 2026</time> · Last Updated: <time dateTime="2026-12-13">December 13, 2026</time>
      </p>
      <div className="article-prose">
        <p>IlluminAIst ("we," "our," or "us"), accessible at <a href="https://www.illuminaist.in">https://www.illuminaist.in</a>, respects your personal privacy. This Privacy Policy explains how information is collected, used, stored, and safeguarded when you browse our articles and guides, adjust site preferences, or subscribe to alerts.</p>

        <h2>1. Information We Collect</h2>
        <h3>Information You Provide Directly</h3>
        <ul>
          <li><strong>Newsletter &amp; Alert Preferences:</strong> If you choose to subscribe to IlluminAIst updates, you provide your email address. On our static web application, your subscription status is stored locally in your browser unless an external subscription endpoint is explicitly configured.</li>
          <li><strong>Communications:</strong> If you email our editorial, privacy, or legal contacts directly, we receive the message and contact details you send.</li>
        </ul>
        <h3>Information Collected Automatically &amp; Local Storage</h3>
        <ul>
          <li><strong>Hosting &amp; Server Logs:</strong> Our hosting infrastructure (GitHub Pages) and CDN may process standard request metadata such as IP address, browser user agent, referring URL, and timestamps to deliver pages reliably and prevent abuse.</li>
          <li><strong>Browser Storage &amp; Preferences:</strong> We store non-tracking preferences in browser <code>localStorage</code> (such as light/dark theme selection and local subscription status).</li>
          <li><strong>Advertising Cookies:</strong> Third-party advertising partners, including Google AdSense, may use cookies or similar technologies as described in Section 6 below.</li>
        </ul>

        <h2>2. AI &amp; Automated Processing Disclosures</h2>
        <ul>
          <li><strong>No Selling of Personal Data:</strong> We do not sell, rent, or trade your personal data to third parties or data brokers.</li>
          <li><strong>No Model Training on Private Data:</strong> Any email address or direct correspondence you share with us is <strong>never</strong> used to train public generative AI foundation models.</li>
        </ul>

        <h2>3. How We Use Information</h2>
        <p>We process limited information only to:</p>
        <ul>
          <li>Deliver technical articles, news summaries, and requested subscription alerts.</li>
          <li>Preserve user interface preferences such as light or dark display mode.</li>
          <li>Respond to editorial feedback, corrections, and privacy requests.</li>
          <li>Support advertising through Google AdSense in accordance with applicable consent rules.</li>
          <li>Protect site reliability, prevent spam or abuse, and comply with applicable law.</li>
        </ul>

        <h2>4. Legal Bases for Processing (GDPR, UK GDPR, DPDP &amp; CCPA)</h2>
        <p>Depending on your jurisdiction, including the European Economic Area (EEA), the United Kingdom, India (under the Digital Personal Data Protection Act, 2023), or California (CCPA/CPRA), we rely on:</p>
        <ul>
          <li><strong>Consent:</strong> For non-essential advertising cookies, personalized ads where required, and optional email subscriptions.</li>
          <li><strong>Legitimate Interests:</strong> To serve static content securely, maintain site reliability, and respond to direct inquiries.</li>
          <li><strong>Legal Obligation:</strong> Where disclosure or retention is required by applicable law.</li>
        </ul>

        <h2>5. Third-Party Service Providers</h2>
        <p>IlluminAIst operates as an open-access publication and uses only the third-party services needed to host the site and serve advertising:</p>
        <ul>
          <li><strong>Static Hosting &amp; DNS/CDN:</strong> GitHub Pages and supporting network delivery infrastructure.</li>
          <li><strong>Typography:</strong> Google Fonts (for web font delivery).</li>
          <li><strong>Advertising:</strong> Google AdSense (see Section 6).</li>
        </ul>

        <h2 id="cookies">6. Advertising, Cookies &amp; Google AdSense</h2>
        <p>We use <strong>Google AdSense</strong> to display advertisements on editorial pages. Please note the following required disclosures:</p>
        <ul>
          <li>Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to <strong>www.illuminaist.in</strong> or other websites.</li>
          <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.</li>
          <li>Users may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Google Ads Settings</a>. Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noreferrer">www.aboutads.info/choices</a>.</li>
          <li>You can also review how Google uses information from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">Google Partner Sites Policy</a> and Google&apos;s full privacy policy at <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">policies.google.com/privacy</a>.</li>
        </ul>
        <p>Where required by law (including in the EEA, UK, and Switzerland), consent is requested before using non-essential cookies or personalized advertising. Refusing or withdrawing consent does not restrict access to IlluminAIst articles.</p>

        <h2>7. Data Retention &amp; Security</h2>
        <p>All traffic to <a href="https://www.illuminaist.in">https://www.illuminaist.in</a> is served over HTTPS (TLS encryption in transit). We do not maintain on-site payment profiles, credit card databases, or user-generated account vaults. Direct emails sent to our editorial or privacy mailboxes are retained only as long as needed to resolve your request.</p>

        <h2>8. Your Data Rights</h2>
        <p>Depending on your location, you have the right to:</p>
        <ul>
          <li>Request access to or deletion of any personal information you have sent us.</li>
          <li>Withdraw consent for email updates or personalized advertising at any time.</li>
          <li>Disable cookies through your browser settings or manage ad preferences via <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Google Ads Settings</a>.</li>
        </ul>
        <p>To exercise any of these rights, email <a href="mailto:privacy@illuminaist.com">privacy@illuminaist.com</a> or visit our <Link to="/contact">Contact page</Link>.</p>

        <h2>9. Contact Us</h2>
        <p>If you have questions regarding this Privacy Policy or our cookie disclosures, please contact:</p>
        <p>
          <strong>IlluminAIst Privacy &amp; Editorial Desk</strong><br />
          Founder &amp; Editor: <Link to="/author/milan-dhore">Milan Dhore</Link><br />
          Email: <a href="mailto:privacy@illuminaist.com">privacy@illuminaist.com</a><br />
          Website: <a href="https://www.illuminaist.in">https://www.illuminaist.in</a>
        </p>
      </div>
    </PageAdLayout>
  )
}
