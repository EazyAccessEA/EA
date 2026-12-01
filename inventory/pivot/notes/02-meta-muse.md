# 02 — Meta ad rules and Meta Muse, for ClickBank affiliate ads

Researched 30 Nov 2026 for EAZY ACCESS LTD (UK, one person). All pages accessed 30 Nov 2026 unless stated.
Labels: **[Meta]** = Meta primary source (transparency.meta.com, facebook.com, about.fb.com, ai.meta.com, developer.meta.com). **[Reg]** = UK regulator. **[Press]** = press, blogs or vendors (not authoritative; treat as leads).
Pages were fetched with the Scrapling CLI. Some Meta Help Centre URLs redirected to a different article; where that happened the title actually served is noted. Nothing here needed a login.

---

## 1. Meta Advertising Standards relevant to affiliate marketing

### 1.1 How review works, and the landing page
- Every ad is reviewed against policy, mostly by automated systems, "typically completed within 24 hours". The review may cover "images, video, text and targeting information, as well as an ad's associated landing page or other destinations". Ads "remain subject to review and re-review at all times" and can be rejected after going live. **[Meta]** https://transparency.meta.com/policies/ad-standards/ (Introduction to the Advertising Standards, section 3)
- **Relevance rule (the main rule on ads whose landing page differs from the ad):** "Ads must clearly represent the company, product, service or brand that is being advertised… All ad components… must be relevant to the product or service being offered. The products and services promoted in an ad must match those promoted on the landing page." **[Meta]** same page, "Product- and format-specific policies > Relevance"
- "Lower-quality ads that do not necessarily violate our policies may experience an impact on performance." **[Meta]** same page
- Meta "reserve[s] the right to reject, approve or remove any ad for any reason, at our sole discretion". Advertisers must also follow local law and "where applicable, self-regulatory advertising codes" (for the UK that means the CAP Code). **[Meta]** same page
- **Low-quality or disruptive content:** "Ads must not contain content leading to external landing pages that provide an unexpected or disruptive experience. This includes misleading ad positioning, such as overly sensationalised headlines… It also includes ads that lead people to landing pages that contain minimal original content or ad content that is primarily low quality or irrelevant." **[Meta]** https://www.facebook.com/business/ads/review-policy-guidelines (Ads review policy for businesses)
  - The same page lists "Unrealistic outcomes: Ads must not contain promises or suggestions of unrealistic outcomes for health, weight loss or economic opportunity."
  - The same page says of personal health and appearance: "don't use before-and-after images to display idealised results."
  - Note: the current Advertising Standards index no longer has a standalone "Low quality or disruptive content" policy page. My guessed URL returned 404, and the only "Disruptive Content" entry left is under Video ads (no "flashing screens"). The rule survives in the Relevance clause and on the Business review-policy page above.
- **Quality ranking:** ad quality is measured partly by "assessments of low-quality attributes in the ad, such as withholding information, sensationalised language and engagement bait." **[Meta]** https://www.facebook.com/business/help/303639570334185 (About quality ranking)
- **Post-click customer feedback:** Meta runs a survey of more than 200 million responses a year after people click or view ads. That feedback feeds ad quality and the auction. Best practice includes telling customers about "subscription auto-renewals" and cancellations, and honouring refund policies. **[Meta]** https://en-gb.facebook.com/business/help/108127923199330 (Best practices for positive customer feedback and a high-trust ad ecosystem)

### 1.2 Cloaking, redirects and circumventing systems
- Ads must comply with the Community Standards. The **Spam** Community Standard (last change log entry 27 Jun 2024) bans:
  - **Cloaking:** "any attempt to circumvent our content policies by intentionally presenting different off-platform content, such as URLs or applications, to our integrity systems versus what is shown to users."
  - **Misleading links:** a link "that promises one type of content, but delivers something substantially different".
  - **Deceptive redirect behaviour:** a site that requires an action (captcha, "click here") after which "the domain name of the URL changes", or that "automatically redirects users to a substantially different domain without any user action".
  - **Deceptive landing page functionality:** pop-ups or pop-unders, clickjacking, and "trapping" pop-ups shown when someone tries to leave the page.
  - **Landing page or domain impersonation.**
  **[Meta]** https://transparency.meta.com/policies/community-standards/spam/
  - *Affiliate relevance (my inference, not Meta's wording):* a bridge or presell page whose button sends the visitor on to a ClickBank vendor's hop-link domain is a change of domain after a required action. Whether that counts as "deceptive" depends on whether the onward page is "substantially different" from what the ad and bridge page promised. Meta publishes no affiliate safe harbour.
- **Evasion:** Meta may restrict or disable accounts, Pages and business assets "created or repurposed to evade a previous account or entity removal", or "otherwise used to evade our enforcement actions or review processes", or "owned by the same person or entity as an account that has been disabled". **[Meta]** https://transparency.meta.com/policies/community-standards/account-integrity/ (change log latest 29 May 2026)
- "Helping anyone evade or circumvent our enforcement of our policies or terms of service is also prohibited." **[Meta]** https://transparency.meta.com/policies/ad-standards/ ("Things you should know")

### 1.3 Unacceptable business practices, now "Prohibited Commercial Practices"
- The old ad-standards URL `/ad-standards/fraud-scams/unacceptable-business-practices/` now redirects to `/ad-standards/deceptive-content/prohibited-commercial-practices/`. That page says: "Ads must comply with the Community Standard on Prohibited Commercial Practices." **[Meta]** https://transparency.meta.com/policies/ad-standards/deceptive-content/prohibited-commercial-practices/
- Community Standard, dated **30 Oct 2026**. **[Meta]** https://transparency.meta.com/policies/community-standards/prohibited-commercial-practices/
  - **"Prohibited get rich quick content: Offers of opportunities of unrealistic financial reward for unclear or minimal effort."** This is the rule that hits "make money online" offers.
  - Investment: no guaranteed or risk-free returns, no returns based on recruitment, no "claiming or referencing successful past performance or returns to create an expectation of similar future results", no "quick returns (such as under 24 hours)", no "cash flip".
  - Jobs: no guaranteed jobs, no "advance promises of salary", and no work-from-home offers where the job title implies the work can't be done from home.
  - Celebrity-bait and brand-bait scams; false giveaways; advance-fee offers; debt-relief promises.
  - **User-feedback enforcement** applies even where no rule is broken. Meta acts on persistent negative feedback about "misleading or unreasonable pricing", "non-delivery", "product misrepresentation… materially differ from what was advertised", "unauthorised charges", refunds not honoured, "deceptive subscription practices: enrolling customers in recurring payment plans… without clear disclosure of terms", and "links that appear to lead to legitimate commercial sites, but instead lead to scam sites". Actions run "up to restricting or disabling the responsible accounts".
  - Enforcement actions listed: "removing content and ads, reducing distribution, restricting advertising accounts, limiting features, requiring verification or disabling accounts."

### 1.4 Misleading claims (general)
- The policy principles prohibit "ads promoting products, services, schemes or offers using deceptive or misleading practices". The "Promoting positive user experiences" principle also prohibits "content implying or attempting to generate negative self-perception in order to promote diet, weight loss or other health-related products". **[Meta]** https://transparency.meta.com/policies/ad-standards/
- Ads containing content debunked by third-party fact-checkers are prohibited, and repeat offenders can lose the ability to advertise. **[Meta]** same page, "Misinformation"

### 1.5 Health and wellness (weight loss, before/after)
**[Meta]** https://transparency.meta.com/policies/ad-standards/restricted-goods-services/health-wellness/ (dated 22 Jul 2026)
- Dietary, health, weight-loss/weight-gain and cosmetic ads must be targeted at people aged 18 or over.
- Ads can't:
  - use "statements of inferiority about physical appearance"
  - show a close-up "pinching fat"
  - claim results "solely by using wearable products"
  - claim to cure diabetes, herpes, thyroid conditions, psoriasis, cancer, Alzheimer's or the other diseases on Meta's exhaustive list
  - "employ clickbait tactics in a health, weight loss or weight gain context, such as sensational language with exaggerated or extreme claims, or promises of specific outcomes within a set time frame without disclaimers or qualifiers".
- Allowed for 18+: supplements and pills, "illustrate people using the product… and the impact of using it, and clearly indicate the time taken to achieve noticeable results"; cosmetic procedures "depicting before-and-after transformation".
- **Before/after for weight loss:** the Suicide, Self-injury and Eating Disorders ad policy bans "side-by-side imagery depicting before and after weight loss/gain not related to the use of a product or service". Product-related imagery is referred to the "Personal Health and Appearance policy". **[Meta]** https://transparency.meta.com/policies/ad-standards/objectionable-content/suicide-selfinjury-eating-disorders/ (dated 14 May 2025)
- Meta's business review page still says "don't use before-and-after images to display idealised results". **[Meta]** https://www.facebook.com/business/ads/review-policy-guidelines
- **Net:** the two Meta texts point different ways. In practice, treat weight-loss before/after as high rejection risk.
- Prescription weight-loss drugs fall under the Drugs and Pharmaceuticals policy (written permission and geo-targeting required). **[Meta]** health-wellness page

### 1.6 Personal attributes
**[Meta]** https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/ (dated 26 Jun 2024)
- Ads must not assert or imply a person's race, ethnicity, religion, beliefs, age, sexual orientation, gender identity, disability, "physical or mental health (including medical conditions)", "vulnerable financial status", voting status, union membership, criminal record or name.
- Banned examples: "Do you have diabetes?", "Depression getting you down?", "Are you bankrupt?", "Ready to upgrade your skin to look younger?"
- Allowed examples: "New diabetes treatment available".

### 1.7 Financial products and "make money online"
**[Meta]** https://transparency.meta.com/policies/ad-standards/restricted-goods-services/financial-services/ (latest change 30 Oct 2026)
- Credit, loans and insurance ads must be targeted at 18+.
- Banned outright: payday loans, loans of 90 days or less, binary options, CFDs, ICOs, penny auctions.
- Advertisers may need to show licensing "where this is a requirement". In the US, investment ads are limited to verified brokerages and advisers.
- **UK:** advertisers of financial products or services targeting UK audiences must be FCA-authorised and verified. **[Meta]** https://help.instagram.com/1277459436206293 (seen in search results only; I didn't open the page)
- Reuters reporting from March 2026 found Meta still let through roughly 1,000 illegal UK financial ads in a week. **[Press]** https://www.thestar.com.my/tech/tech-news/2026/03/18/exclusive-meta-vowed-to-stop-illegal-financial-ads-in-britain-it-failed-1000-times-in-a-week
- "Make money online" and business-opportunity offers are mainly caught by the **get-rich-quick** rule (1.3), "Unrealistic outcomes… economic opportunity" (1.1) and the job-offer rules. Crypto trading ads need prior written permission. **[Meta]** ad-standards index

### 1.8 Restrictions, bans and appeals
- **What can be restricted:**
  - business portfolio, ad account, Page and personal profile
  - spending limits or a lower payment threshold
  - loss of payment or ad features
  - loss of the ability to create ad accounts or add admins.
  **[Meta]** Help Centre article "About advertising restrictions", served at https://www.facebook.com/business/help/2895682587380674 (that URL now serves this article, not the old "misleading experiences for eCommerce" page)
- **Six-month rule:** "If your ad account is disabled for a policy violation and remains ineligible for reinstatement for six months, any unused prepaid services may be forfeited where allowed by law. After this time frame, the account can't be reinstated." Meta can also disable permanently earlier. **[Meta]** same
- **Knock-on effect:** if a personal profile is restricted, "any ad accounts where they're the only attached user may also be disabled". **[Meta]** same. This is the single-founder risk: one profile ban can stop all advertising.
- **What Meta looks at before restricting:** severe or repeated violations; "evading or attempting to evade our review process"; inauthentic accounts; assets "connected to other abusive assets". **[Meta]** https://www.facebook.com/business/ads/review-policy-guidelines
- **Appeals:**
  - Request a review in **Account Quality**. **[Meta]** https://transparency.meta.com/policies/ad-standards/
  - The Help Centre also points to **Meta Business Support Home**. **[Meta]** 2895682587380674 page
  - Ad rejection reviews usually take about 24 hours and account reviews typically 48 hours, with an email notice of the decision. **[Meta]** https://www.facebook.com/business/ads/review-policy-guidelines
  - Advertisers may also have to complete identity or business verification when Meta sees "signals of possible misrepresentation". **[Meta]** ad-standards index
- **Anecdote:** forum posts describe appeals being denied without a stated reason. **[Press/forum]** https://developers.facebook.com/community/threads/1438234438064193/ (seen in search results only)

---

## 2. Meta Muse

### 2.1 Muse Spark (large language model)
- Announced **8 April 2026** as "the first in a new series of large language models built by Meta Superintelligence Labs". It is "small and fast by design" and powers Meta AI in the Meta AI app and on meta.ai.
- At launch the new features rolled out "in the US", with more countries "in the coming weeks". The model was offered "in private preview via API to select partners".
- A 12 May 2026 update says Muse Spark is coming to Meta AI across WhatsApp, Instagram, Facebook, Messenger and Threads.
**[Meta]** https://about.fb.com/news/2026/04/introducing-muse-spark-meta-superintelligence-labs/
- **What an advertiser can do with it today:** no Meta source says Muse Spark writes ad copy inside Ads Manager.
  - **Muse for Small Business** (29 Sep 2026) lets the separate Muse agent app connect to "Meta ad accounts" to analyse performance and draft. It is available in the US and Canada. **[Meta]** https://about.fb.com/news/2026/09/introducing-muse-small-business/
  - The Muse agent has since launched in Japan, Singapore (27 Oct) and Australia (17 Nov 2026). **[Meta]** https://about.fb.com/news/2026/11/muse-is-now-available-in-australia/
  - **UK: not found / not launched.** A UK agency guide updated 24 Nov 2026 says it "is not available in the UK or the EU, and Meta has given no date". **[Press]** https://aiwiz.uk/blog/meta-muse/
- Meta AI itself has been live in the UK since 2024. **[Press]** aiwiz.uk, same page; https://www.expressandstar.com/uk-news/meta-ai-tools-come-to-uk-for-first-time-5756787 (seen in search results)
- **Not verified:** whether UK Meta AI now runs on Muse Spark.
- API: the press reports Muse Spark 1.3 on the "Meta Model API". **[Press]** aiwiz.uk. **Not verified** against a Meta page, and UK developer access is not verified.

### 2.2 Muse Image (image model)
- Launched **7 July 2026** in Meta AI (app and meta.ai), Instagram Stories in the US and WhatsApp "in limited countries". **[Meta]** https://about.fb.com/news/2026/07/introducing-muse-image/ and https://ai.meta.com/blog/introducing-muse-image-muse-video-msl/
- Muse Video was previewed only.
- Muse Image images carry **Content Seal**, an invisible watermark. **[Meta]** ai.meta.com blog
- On 10 July Meta withdrew the feature for @-mentioning public Instagram accounts as image references after criticism. **[Meta]** about.fb.com post, update note
- **Advertisers (Meta's wording):** "In the coming weeks, Muse Image… will help power image generation in Meta Advantage+ creative". The features named are new backgrounds, lifestyle variations and still images from video. **[Meta]** https://www.facebook.com/business/news/muse-image-for-businesses (7 Jul 2026)
  - Room Restyle in Meta AI Shopping is described as being for "U.S. businesses".
- **Status by 30 Nov 2026: no Meta confirmation found that the Advantage+ rollout is complete in any country, the UK included.**
  - Meta's current Help Centre article on Advantage+ image generation does not name Muse. **[Meta]** https://www.facebook.com/business/help/1684513971952814 (Generate image variations in Meta Ads Manager)
  - That article says generation "is not available on Advantage+ app campaigns, Advantage+ sales campaigns or Advantage+ catalogue campaigns".
  - It also says: "certain industry verticals such as financial services and pharma/health… along with certain countries, may not have immediate access to all generative AI features". **Relevance:** ClickBank health and money offers may sit in exactly those verticals.
  - Press confirms no UK confirmation as of 24 Nov 2026. **[Press]** https://aiwiz.uk/blog/meta-muse/ ; also https://servola.de/journal/meta-muse-image-ships-us-first-eu-advertisers-wait/ (says the EU is waiting)
- **API:** Muse Image is "available to developers on Meta Model API at $0.01/image" (25 Aug 2026). The endpoints mirror the OpenAI Images API. **[Meta]** https://developer.meta.com/ai/resources/blog/build-with-muse-Image/
  - **Not verified:** UK eligibility for the API, and any API-specific commercial-use terms (I didn't find or read them).
- **What a UK advertiser can actually do today:**
  - Use Meta AI (consumer) for images where available and upload the results as ordinary creative.
  - Use whatever "Image generation (AI)" enhancement Ads Manager shows the account. Ads Manager does not name the model behind it.
  - Possibly use the API, which is unverified for the UK.

### 2.3 Usage terms
- **Meta AI Terms, UK version** (effective 13 May 2026). **[Meta]** https://www.facebook.com/legal/ai-terms
  - Nothing in them bars commercial use of outputs.
  - Banned uses include using AIs to "deceive or mislead others, including… scams", to "deploy subliminal, manipulative, or deceptive techniques to distort behavior", or to "exploit people due to their age, disability, or a specific social or economic situation", and anything that infringes IP or privacy.
  - Anyone who uploads media must have the consent of people depicted.
  - Meta takes no responsibility for outputs: "it is your sole responsibility to verify Outputs".
- **Ads Manager generative features** are covered by the "Ad Creative Generative AI Terms" (since 6 May 2024). **[Meta]** https://www.facebook.com/business/help/1684513971952814
- **Commercial Terms:**
  - The live page says: "We recently shared a preview of updated Commercial Terms. These updates are on hold. The existing Commercial Terms remain in effect until further notice." Effective date 6 March 2024. **[Meta]** https://www.facebook.com/legal/commercial_terms
  - The press had reported that the paused update would make advertisers "solely responsible" for AI edits, including ones Meta switches on itself, from 30 Oct 2026. **[Press]** https://ppc.land/meta-makes-advertisers-solely-responsible-for-its-ai-ad-edits-from-oct-30/ (22 Oct 2026). Per Meta's page, that update is now **on hold**.

### 2.4 AI labelling on ads, and the UK position
- **Meta's own tools:** Meta automatically applies an **"AI info"** label when its generative AI tools (background generation, image generation, add animation) "create or significantly edit an image or video". The label sits under the three-dot menu > "About this ad". **[Meta]** https://www.facebook.com/business/help/539137881899016
- **Third-party tools:** Meta labels ads it detects through "industry-standard detection methods such as C2PA" metadata, with automatic detection rolled out from 1 June 2026. **[Meta]** same; https://about.fb.com/news/2025/02/gen-ai-transparency-metas-ads-products/ (1 Jun 2026 update)
- **Older rule:** a photorealistic AI human made with Meta's tools put the label next to "Sponsored". **[Meta]** about.fb.com Feb 2025 post
- **Self-disclosure** with a visible label is offered only in "the European region, California, New York, India, Taiwan and South Korea". **The UK is not listed.** **[Meta]** help 539137881899016
- SIEP (political) ads must self-disclose photorealistic AI content. **[Meta]** same
- **UK position:**
  - **Not found:** any UK law requiring AI labels on ads.
  - The ASA says the CAP Code is media-neutral and "the advertiser remains responsible for any output used in their ads", including output from automated platform tools (Stripe & Stare ruling). **[Reg]** https://www.asa.org.uk/news/ai-and-deepfakes-four-things-advertisers-need-to-know-before-they-hit-run.html (11 Jun 2026)
  - AI-generated before/after pictures or fake testimonials are therefore misleading claims under CAP whether labelled or not. *(Inference from the ASA's guidance.)*

---

## 3. Policy specific to digital products sold through third-party marketplaces (ClickBank)
- **Not found:** no Meta page mentions ClickBank, affiliate networks or "digital products via third-party marketplaces" as a category.
- The only Meta text naming affiliates is the gambling policy. Ads whose landing pages promote online gambling "even if there is no opportunity to gamble… directly on that page, such as aggregator or affiliate sites" need written permission. **[Meta]** https://transparency.meta.com/policies/ad-standards/restricted-goods-services/gambling-games/
- **Rules that apply by function:**
  - Relevance and landing-page match (1.1)
  - Cloaking, redirect and misleading-link rules (1.2)
  - Get-rich-quick and subscription-disclosure enforcement (1.3)
  - Health claims (1.5)
  - Personal attributes (1.6)
  - Under Commerce Policies, the "shopping solutions" (Shops and catalogues) are not a fit for ClickBank hop links. **[Meta]** review-policy-guidelines page mentions Commerce Policies; I didn't read the Commerce Policies themselves.
- **ClickBank's own rules (not Meta):** creative and landing-page changes made after approval must be resubmitted to ClickBank. **[Press/vendor]** https://intercom.help/clickbank-onboarding/en/articles/10535342 (seen in search results; I didn't open it)
- **Practitioner claims (unverified):** affiliate blogs say direct-linking hop links and "thin" bridge pages get rejected. **[Press]** https://www.digistore24.com/blog/affiliate-marketing-facebook-ads-guide/ , https://leadenforce.com/blog/how-to-run-compliant-affiliate-ads-on-facebook (seen in search results)

---

## Summary (10 lines)
1. No Meta policy names ClickBank or affiliate links. The rules that bite apply by function: the advertised product "must match" the landing page; no cloaking, misleading links, domain-changing redirects or trap pop-ups; no thin or "minimal original content" pages.
2. "Make money online" runs straight into the get-rich-quick ban ("unrealistic financial reward for unclear or minimal effort", Community Standard dated 30 Oct 2026) and the "unrealistic outcomes… economic opportunity" rule.
3. Health offers: 18+ targeting; no clickbait, no timed-outcome promises without qualifiers, no fat-pinching, no cure claims. Weight-loss before/after is high-risk, and Meta's own texts conflict on it.
4. The personal-attributes rule bans "Do you have…/Are you…" hooks. Financial products targeting the UK need FCA authorisation.
5. Meta's user-feedback enforcement punishes hidden subscriptions, non-delivery and misrepresentation. That is the common ClickBank failure mode, and it can escalate to account disablement.
6. Restrictions hit the portfolio, ad account, Page and personal profile. A lone admin's profile ban can disable the ad accounts with them. An account still disabled after six months can't come back, and prepaid funds may be forfeited. Appeals go through Account Quality or Business Support Home (about 24–48 h), and making new accounts to evade a ban is itself a violation.
7. Muse Spark (8 Apr 2026) is Meta's LLM behind Meta AI. Its ad-account features (Muse for Small Business, inside the Muse agent) are US and Canada only, and the agent isn't in the UK.
8. Muse Image (7 Jul 2026) is live in Meta AI and on the Meta Model API ($0.01/image). Its promised Advantage+ creative integration has no Meta confirmation of reaching any country, the UK included, and gen-AI ad features may be held back for health and financial verticals.
9. The Meta AI UK terms (13 May 2026) allow commercial use but ban deceptive or manipulative use and put verifying outputs on the user. The Commercial Terms "AI Features" update is "on hold" (live page).
10. "AI info" labels are applied automatically (Meta tools; third-party tools detected via C2PA) behind "About this ad". UK self-disclosure isn't offered and no UK law requires it. The ASA still holds the advertiser responsible for every AI output.
