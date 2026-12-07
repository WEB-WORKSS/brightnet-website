# Brightnet website: handoff

Built from *Brightnest: Business Concept and Strategy* (6 Dec 2026), with the company name changed to **Brightnet** on request. These items need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing (`src/config.json`, then `node build.mjs`)

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `brightnet.site` | Not in the concept doc. This is a working value only and must be a domain you own, matching your AWS application email. |
| **Business email** | `fehin@brightnet.top` | Must be a real mailbox. It appears on every page and in the structured data. |
| **Founder** | Fehin Babalola, Founder & CEO | Shown on the home page (Team section and company facts), `/about/#team`, the footer of every page and the structured data. Still missing: a **LinkedIn URL** and a **photo** (put it in `src/assets/img/team/`); until then the card shows initials. |
| **Company LinkedIn page** | `https://www.linkedin.com/company/brigh-tnet/` | Shown as the company page near the founder on Home and About, in Company facts, Contact sidebar, footer, and structured data. |
| **Legal entity and country** | none | Shown when provided. Without a country, the Terms have no governing-law clause. |

## 2. Decisions and checks

- **Children's data: get legal advice before launch.** The concept doc says to take advice on NDPA registration and children's data, and the site says the same. The Child safety page states the design commitments (parent-only accounts, minimal data, audio and photos deleted, no chat, links, ads or purchases) as *commitments, not certifications*.
- **AWS status.** The doc had no AWS plan, so I proposed one: Amazon Bedrock with Guardrails, Polly, Transcribe, DynamoDB, S3, Cognito, API Gateway/Lambda, EventBridge and CloudFront. All are marked *Proposed*, with nothing deployed. Edit `src/pages/technology.mjs` if your plan differs, and keep it consistent with your AWS Activate application.
- **Roadmap.** The doc had no roadmap. The About page shows only what the doc supports (build now, then a pilot with 2 private schools and about 50 families, legal advice and naira pricing before launch), and says the plan may change.
- **Pricing** is shown as *proposed, not confirmed*, as in the doc. Where the doc doesn't say whether Schools includes workbook photos or weekly reports, the site says "not specified".
- **Legal review** of Privacy and Terms is needed, especially for a children's product.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm both certificates are issued.

## 3. Content choices made for accuracy

- **Figures**, each linked to a page checked on 6 Dec 2026:
  - **26–27%** of Nigerian children aged 7–14 have foundational reading skills (AllAfrica, Sep 2026, citing UNICEF Nigeria and World Bank reports).
  - **22.5%** of grade-one pupils show foundational, grade-two-level skills (BusinessDay, Mar 2025, citing a World Bank report). The article doesn't say whether that is reading, numeracy or both, so the site says "foundational skills".
  - **13 minutes a day** average app use in a small randomised trial of 49 four- and five-year-olds in Massachusetts, with significant pre-literacy gains against a comparison group using non-literacy apps (Khan Academy's summary of Arnold et al., 2021). The site names it as small and US-based.
  - **Parental consent:** express consent from a parent or guardian is required before a child's data is processed (G. Elias on GAID 2025, via Legal 500). The doc's "under 18" detail isn't in that source, so it is left out.
- **Not invented:** no testimonials, user numbers, school names or results. The sample day on the site and in the demo is labelled as a sample scenario.
- **The demo** uses four hand-written lessons and simple rules, says so on screen, and uses taps where the product would use voice.

## 4. Cross-page consistency

Every page and the metadata read from `config.json`: Brightnet · www.brightnet.site · fehin@brightnet.top · founded 2026 · building initial product · first families in Lagos and Abuja · ages 3 to 7 · AWS proposed only · pricing proposed. The build fails on broken internal links, missing anchors, more than one `<h1>`, or placeholder text.
