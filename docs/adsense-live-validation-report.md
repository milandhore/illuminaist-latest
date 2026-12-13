# IlluminAIst live AdSense validation report

**Site checked:** https://www.illuminaist.in  
**Checked:** 13 December 2026  
**Method:** Direct HTTPS requests to the production site plus a crawl of every URL in the live sitemap.

Google’s official guidance says AdSense reviews the entire site for content quality, originality, policy compliance, navigation, traffic sources, supported language, and reachability. See [Your AdSense account wasn’t approved](https://support.google.com/adsense/answer/81904?hl=en) and [Connect your site to AdSense](https://support.google.com/adsense/answer/7584263).

## Result summary

| Check | Result | Evidence |
| --- | --- | --- |
| Live availability | Pass | Homepage returned HTTP 200 |
| HTTPS | Pass | Production URL served over HTTPS |
| Crawlability | Pass | `robots.txt` allows crawling; no login barrier detected |
| Robots.txt | Pass | HTTP 200; points to the live sitemap |
| Sitemap | Pass | HTTP 200; 93 URLs listed |
| Sitemap URL health | Pass | 93/93 sitemap URLs returned successful responses |
| AdSense code | Pass | Homepage contains `ca-pub-6576684115524771` script |
| Ads.txt | Pass | Exact publisher record served at `/ads.txt` |
| Navigation routes | Pass | Articles, About, Privacy, Terms, Contact, and Author routes returned HTTP 200 |
| Legal/contact pages | Pass | Privacy, Terms, Contact, and Author pages are publicly reachable |
| Consent management | Not verified / likely incomplete | No Google Funding Choices or consent-management signal detected in homepage HTML |
| Author transparency | Pass at site level | Founder author page, named byline, portfolio, LinkedIn, independence statement, and corrections contact are live |
| Original content quality | Requires editorial review | Technical crawl cannot determine whether every article is sufficiently original or adds enough value beyond its sources |
| Account approval conditions | Cannot verify | Duplicate accounts, payment profile, tax details, identity, traffic history, and review status require AdSense access |
| Guaranteed approval | Not possible | Google makes the final site-wide and account-level decision |

## Live endpoints checked

- `https://www.illuminaist.in/`
- `https://www.illuminaist.in/robots.txt`
- `https://www.illuminaist.in/ads.txt`
- `https://www.illuminaist.in/sitemap.xml`
- `https://www.illuminaist.in/articles/`
- `https://www.illuminaist.in/about/`
- `https://www.illuminaist.in/privacy/`
- `https://www.illuminaist.in/terms/`
- `https://www.illuminaist.in/contact/`
- `https://www.illuminaist.in/author/milan-dhore/`

## Remaining actions before requesting review

1. Configure and publish Google’s certified CMP under AdSense **Privacy & messaging**. Google documents CMP selection as part of the site connection/review flow.
2. Confirm the AdSense payment profile uses truthful, matching identity, address, tax, phone, and bank information.
3. Manually review every public long-form article for original analysis, accurate sourcing, complete paragraphs, and practical value.
4. Confirm there is only one AdSense account for the publisher.
5. In AdSense, verify the site and click **Request review** only after the CMP and account information are complete.

## Important limitation

HTTP success, `ads.txt`, the sitemap, and the AdSense script confirm technical readiness only. They do not establish compliance with Google’s content policies or guarantee approval.
