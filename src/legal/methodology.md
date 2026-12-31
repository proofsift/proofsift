---
title: "How ProofSift Researches Products"
description: "How ProofSift researches products: how we choose sources, check claims, date and update articles, handle affiliate links, and what research cannot show."
kind: content
draft: false
draftNotice: "Draft — under review."
---

*By ProofSift Research · Version 1.1 · December 10, 2026*

This page explains how we produce what we publish, so you can judge it. It also lists what we cannot do. If an article ever does something this page doesn't describe, that is a mistake we want to hear about (see [Corrections](#corrections)).

## Contents

1. [How we research](#how-we-research)
2. [How we choose sources](#how-we-choose-sources)
3. [How we check claims](#how-we-check-claims)
4. [Dating and updates](#dating-and-updates)
5. [Affiliate links](#affiliate-links)
6. [Research by category](#research-by-category)
7. [Limits of research](#limits-of-research)
8. [Corrections](#corrections)
9. [Tools and standards we cite](#tools-and-standards-we-cite)
10. [Change log](#change-log)

## How we research

ProofSift articles are research-based. They are built from published sources: standards, audit reports, regulatory documents, vendor documentation and independent lab results. A research-based article may say "According to [source]…", "The vendor states…" or "The audit report covers…". It does not claim first-hand testing or experience. Every article states the method used. All current articles are research-based.

We don't give stars, scores or "best" badges based on our own judgment of performance. Research-based pieces may still say which option fits which need, with reasons. Articles carry no `Review` markup.

## How we choose sources

We rank sources by how close they are to the facts, and by whether the source has a reason to bend them. When sources disagree, the higher tier wins unless we explain otherwise.

1. **Primary, independent, binding or authoritative.** Laws and regulations, regulator guidance, court filings, government and standards-body documents (for example [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html), [FIDO Alliance](https://fidoalliance.org/) specifications, the [W3C WebAuthn standard](https://www.w3.org/TR/webauthn-3/)).
2. **Primary, from the vendor.** The product's own documentation, privacy policy, terms, pricing page, changelog and incident reports; audit reports published by the vendor or auditor. These are primary for *what the vendor says it does*. They are not independent proof that it does it. We attribute them ("NordVPN says…"), and when we read an audit we report its **scope, date, auditor and what was excluded**, not just the headline.
3. **Independent measurement.** Test-lab results (for example [AV-TEST](https://www.av-test.org/en/) and [AV-Comparatives](https://www.av-comparatives.org/)), peer-reviewed or well-documented research, and studies with published methods (for example Consumer Reports' [people-search removal study](https://innovation.consumerreports.org/wp-content/uploads/2024/08/Data-Defense_-Evaluating-People-Search-Site-Removal-Services-.pdf)). We report sample sizes, dates and limits.
4. **Journalism with named sources and documents.** Useful for events and context. We trace claims back to the document where we can.
5. **Everything else** (other review sites, forum posts, social media, video reviews). We use these only to find leads and questions. **We never rely on them alone for a factual claim**, and we don't copy their tables.

Rules that apply at every tier:

- We open the source ourselves. We don't cite a page that we've only seen quoted elsewhere.
- Where the source can change (pricing, features, terms), we save a dated copy for our records where the site allows it, and we show the date we checked.
- We prefer a source's original document over its summary. If a report is behind a login and we cannot read it, we say so and rely only on what is public.
- A vendor-sponsored or vendor-commissioned source is labelled as such.

## How we check claims

Before an article is published, every factual claim goes through these checks.

1. **Trace it.** Each claim, number and date has a source in our notes. If it has none, it comes out or is marked as unverified.
2. **Classify it.** Is it a fact, a vendor claim, an estimate, or our opinion? Each is worded differently. Vendor claims are attributed. Opinions are labelled as ours, with reasons.
3. **Re-read the scope.** A security audit proves only what it covered, on the dates it covered. "Audited" is never repeated without scope and date.
4. **Recompute.** Where we calculate something (a price per month, a percentage), we redo the arithmetic from the source numbers.
5. **Second source for anything contested or high-stakes.** For safety claims, ownership claims and incident histories, we want two independent sources, or one primary document.
6. **Challenge it.** We ask: *what would make this wrong, and have we looked?* We look for the strongest counter-evidence, not just agreeing sources.
7. **Mark what remains uncertain.** Anything we could not confirm is flagged in the text as unverified, or removed.

## Dating and updates

- Every article shows a **published** date and, when we change it, an **updated** date. We update the date only when the content changed in a way that matters, never to look fresh.
- Prices, plan features, refund terms and similar facts carry a **"checked on"** date, because they change often. Where prices can vary by country, we say which country's page we looked at, or that prices are in US dollars. Prices are shown as seen on that date and may differ at checkout (tax, currency, promotions).
- **Keeping facts current:** Prices and policies change. Each article shows the date we last checked them, and we re-verify before any update.
- Material changes get a short **change note** at the bottom of the article.

## Affiliate links

Some links on ProofSift are affiliate links. Every page with affiliate links is clearly labeled, and we don't accept payment for placement or recommendations. These rules apply:

- **Commissions never buy placement or recommendations.** We don't give vendors pre-publication review of our articles, and we don't change them in exchange for payment. Commission rates play no part in any ranking, rating or recommendation.
- **We recommend non-affiliate products when they are better**, and we say when a recommendation has no affiliate link.
- **Ownership is disclosed.** When we cover several products from the same parent company, we say so.
- Our approach follows the principle in the FTC's [Endorsement Guides](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255) (16 CFR Part 255) that material connections must be disclosed clearly.

## Research by category

The items below are what we check from published sources in each category.

### VPNs

- **Research (always):** read the **privacy policy and terms**; read each **audit report's scope** (auditor, dates, what was in and out of scope, whether the report is public); check **ownership and jurisdiction** against company registries; read **incident history** from primary notices. We never say a VPN "doesn't keep logs" as a fact. We say what the vendor states and what an audit covered.

### Password managers

- **Research (always):** encryption design and key derivation as documented by the vendor (compared with the principles in [NIST SP 800-63B](https://pages.nist.gov/800-63-4/sp800-63b.html) and the [OWASP Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)); third-party audits and their scope; breach and incident history from vendor notices and court filings; pricing and plan limits.
- We cannot verify a vendor's encryption claims ourselves; we report what's documented and audited.

### Passkeys and security keys

- **Research (always):** whether the product appears in the [FIDO Alliance certified products list](https://fidoalliance.org/certification/fido-certified-products/); standards compliance ([WebAuthn](https://www.w3.org/TR/webauthn-3/), [FIDO Alliance passkeys overview](https://fidoalliance.org/passkeys/), [passkeys.dev](https://passkeys.dev/)); how the options map onto the authenticator assurance levels in NIST SP 800-63B.

### Data-broker removal services

- **Research (always):** which sites and brokers each service claims to cover, how often it says it re-checks, pricing and cancellation terms, privacy policy.

### Antivirus

- **We do not run a malware lab and don't claim to.** We rely on independent labs such as [AV-TEST](https://www.av-test.org/en/about-the-institute-2025/test-procedures/) and [AV-Comparatives](https://www.av-comparatives.org/test-methods/). We cite only a product's award or certification status from those labs, and link the lab's own page. We do not publish lab figures or scores, and we note where a product was not covered.
- **Research (always):** vendor ownership, privacy policy and data collection, pricing and renewal terms.

## Limits of research

- **We can't audit code or servers.** We can't verify a "no-logs" policy, how data is stored on a vendor's servers, or what happens inside a vendor's company. We can report what a vendor says and what independent auditors have published, within their scope and dates.
- **Research is a snapshot.** Sources such as prices, policies and plans change, so an article describes what the sources said on the date shown.
- **Absence of evidence isn't proof.** That we found no public incident or audit for a product does not mean none exists.
- **We can't measure malware protection** ourselves. We rely on the independent labs above.
- **We can't verify marketing numbers** such as server counts, user counts and "fastest" or "most secure" claims. We attribute them to the vendor.
- **Small samples.** Where a published study relies on a single person or only a few participants, we say it is an anecdote, not a statistic.
- **We are not a substitute for professional advice.** If you face a specific threat (for example, you are a journalist or activist, or you have been targeted), seek help from a qualified professional.

## Corrections

If you find an error, an outdated fact or something you can't verify, email **hello@proofsift.com** with the link and, if you can, a source. We read every correction report and fix confirmed errors. We fix what's wrong, update the date, and note the change at the bottom of the article. If a vendor disputes a fact, we ask for a primary source and follow the evidence, not the vendor's request. We don't remove criticism because of a commission or a complaint.

## Tools and standards we cite

| Name | What we use it for | Link |
|---|---|---|
| NIST SP 800-63B | Authentication and authenticator assurance guidance | [pages.nist.gov/800-63-4](https://pages.nist.gov/800-63-4/sp800-63b.html) · [NIST record](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) |
| FIDO Alliance | Passkey and FIDO2 specifications, certified products | [fidoalliance.org](https://fidoalliance.org/) · [certified products](https://fidoalliance.org/certification/fido-certified-products/) |
| W3C Web Authentication | The WebAuthn standard | [w3.org/TR/webauthn-3](https://www.w3.org/TR/webauthn-3/) |
| passkeys.dev | Community passkey documentation | [passkeys.dev](https://passkeys.dev/) |
| OWASP Password Storage Cheat Sheet | What good password storage and key derivation look like | [owasp.org](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) |
| AV-TEST | Independent antivirus test results and methods | [av-test.org](https://www.av-test.org/en/) · [test procedures](https://www.av-test.org/en/about-the-institute-2025/test-procedures/) |
| AV-Comparatives | Independent antivirus test results and methods | [av-comparatives.org](https://www.av-comparatives.org/) · [test methods](https://www.av-comparatives.org/test-methods/) |
| Consumer Reports | 2024 study of people-search removal services | [report (PDF)](https://innovation.consumerreports.org/wp-content/uploads/2024/08/Data-Defense_-Evaluating-People-Search-Site-Removal-Services-.pdf) · [press release](https://advocacy.consumerreports.org/press_release/consumer-reports-evaluation-of-people-search-site-removal-services-finds-that-they-are-largely-ineffective/) |
| ICAEW on assurance levels | Reading audits: limited vs reasonable assurance | [icaew.com](https://www.icaew.com/technical/audit-and-assurance/assurance/process/scoping/assurance-decision/limited-assurance-vs-reasonable-assurance) |
| FTC Endorsement Guides | Affiliate and endorsement disclosure | [16 CFR Part 255 (eCFR)](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-255) |

## Change log

- **v1.1, December 10, 2026:** Page now describes research method only.
- **v1.0, December 10, 2026:** first version.
