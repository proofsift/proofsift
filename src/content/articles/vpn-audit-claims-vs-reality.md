---
title: "VPN Audit Claims vs Reality: What NordVPN, Proton VPN and Surfshark Audits Actually Cover"
seoTitle: "VPN Audit Claims vs Reality: What NordVPN, Proton and Surfshark Audits Cover"
description: "Third-party VPN audits are real, but narrow. We read the published scope of NordVPN, Proton VPN and Surfshark audits and list what each one left out."
slug: vpn-audit-claims-vs-reality
date: 2026-12-10
author: "ProofSift Research"
target_query: "vpn no-logs audit"
category: "VPN"
affiliateDisclosure: false
draft: false
testing: research-based
lastChecked: 2026-12-10
---

> This guide is based on published audit reports, auditor notices and vendor documentation. It is **not** based on our own lab testing, and we did not test any VPN's speed, leaks or logging ourselves. Where a report is behind a login, we say so and rely only on what the vendor or auditor published.
>
> This page has no affiliate links.

## TL;DR

- "Third-party audited" is true for NordVPN, Proton VPN and Surfshark. But it describes **three different kinds of work**: no-logs *assurance* engagements (accounting-firm assurance work), *penetration tests* of apps and servers, and *infrastructure* reviews.
- A no-logs audit checks the VPN's systems against **what the VPN says it does**, on **specific dates**, on **a sample or defined set of servers**. It does not prove what happens before, after, or on systems outside the scope.
- Proton VPN says it publishes its full no-logs reports. Its 2025 report is hosted publicly by the auditor and we could read it; the newer 2026 file is hosted on Proton Drive, and our tools could not open it. NordVPN's and Surfshark's latest no-logs reports are only available after you log in to their service (or, for Surfshark's 2026 KPMG report, accept the auditor's terms), so outsiders can only read the vendor's summary.
- Use audits as one signal among several: who the auditor is, what exactly was tested, when, and whether you can read the report.

## What kinds of "VPN audit" exist?

Marketing pages often use one word, "audit", for very different things. It helps to separate them.

| Type | What it asks | Typical auditor | Can it tell you whether the VPN keeps logs? |
|---|---|---|---|
| **No-logs assurance engagement** | "Do the VPN's systems match the company's written no-logs description?" | Accounting/assurance firm (Deloitte, KPMG) or a security firm (Securitum) | Partly, within its scope and date |
| **Penetration test / security assessment** | "Can an attacker break the apps, accounts or servers?" | Security consultancy (Cure53, SecuRing, and others) | No. It looks for vulnerabilities, not logging policy |
| **Infrastructure review** | "Are the servers hardened and deployed the way the company describes?" | Security consultancy | Sometimes, if privacy is in scope |

The accounting-firm engagements are usually done under **ISAE 3000 (Revised)**, an international standard for assurance work that isn't a financial audit. It allows two levels. In a *reasonable assurance* engagement the practitioner gives a positive opinion; in a *limited assurance* engagement they collect less evidence and use a negative form ("nothing came to our attention"). Neither is absolute: [ICAEW explains](https://www.icaew.com/technical/audit-and-assurance/assurance/process/scoping/assurance-decision/limited-assurance-vs-reasonable-assurance) that the residual risk is never reduced to nil.

## What each provider published

The table below summarizes the **latest published audits we could verify as of December 10, 2026**. "Not covered" lists exclusions the report itself states, or says plainly when the report isn't public.

| Provider | Auditor and type | Dates | Stated scope | Out of scope or limits | Report access |
|---|---|---|---|---|---|
| **NordVPN** | Deloitte Lithuania; ISAE 3000 (Revised) no-logs assurance, described by NordVPN as "reasonable assurance" | Access Nov 10 – Dec 12, 2025; report issued Dec 12, 2025 | Interviews and inspection of server infrastructure and privacy-relevant configuration on standard VPN, Double VPN, obfuscated and Onion Over VPN servers ([NordVPN](https://nordvpn.com/blog/nordvpn-no-logs-assurance-engagement-2025/)) | Point-in-time. The exclusions list is not public; for reference, the public 2022 report excluded dedicated-IP servers, SmartDNS, and data-transfer security ([2022 report](https://sb.nordcdn.com/m/561d02143e32b15/original/ISAE_3000-NordVPN_report_20dec2022.pdf)) | Full 2025 report: Nord Account login only |
| **NordVPN** (security) | Cure53; white-box and gray-box pentests plus source-code review | May, June and Oct 2025 | Android, iOS, Windows, macOS, Linux apps; browser extensions; NordAccount auth and MFA; core APIs; VPN servers and supporting infrastructure ([NordVPN](https://nordvpn.com/blog/cure53-latest-security-assessment/)) | A pentest, not a no-logs test. NordVPN says no critical vulnerabilities were found and that all of the high-severity items were fixed | Reports linked from NordVPN's post / account |
| **Proton VPN** (2025 report) | Securitum; no-logs verification, on-site | On-site Aug 18–20, 2025; report covers Aug 18 – Sep 19, 2025 ([report](https://www.securitum.com/public-reports/securitum-protonvpn-nologs-2025.pdf)) | Production VPN server environment; six person-days; random sample of production servers; change-management review | **Explicitly excluded:** the CI/CD pipeline, a formal source-code review, ancillary systems such as accounting and account management, and binary analysis of the client or server software. Sample only, not every server; a "guided review" of live systems shown by Proton's engineers | Public, no account needed |
| **Surfshark** | Deloitte; ISAE 3000 no-logs assurance (Surfshark lists Deloitte reports for 2023 and 2025) | Announced June 2025 ([Surfshark](https://surfshark.com/blog/deloitte-nologs-policy-verified-again)) | Interviews, review of standard, static and multiport servers, configuration and deployment processes, privacy settings | Surfshark's page doesn't say whether the opinion is reasonable or limited, or whether it covers a point in time or a period | Surfshark account |
| **Surfshark** (newer) | KPMG Baltics and KPMG AB; ISAE 3000 (Revised) reasonable assurance | "As at 30 October 2026", dated Nov 9, 2026 ([KPMG notice](https://surfshark.com/audits/kpmg-report-2026)) | Per Surfshark: no activity logs after login, brief storage of temporary login data, analytics collection, protections around third-party services, change management, privileged access ([Surfshark](https://surfshark.com/blog/nologs-policy-verified-again-by-kpmg)) | KPMG's notice says the report "relates to the position as at 30 October 2026" and that KPMG does not have to update readers on later events | Page requires accepting KPMG's terms, or via Surfshark account |

**Context from two other providers**

- **ExpressVPN:** KPMG LLP examined its TrustedServer system "as of 28 February 2025" under ISAE (UK) 3000 **Type 1**, giving reasonable assurance that the systems functioned as designed ([ExpressVPN](https://www.expressvpn.com/news-pr/kpmg-2025-no-logs-policy-audit)). "Type 1" and "as of" a date signal a point-in-time look. The report is available after accepting KPMG's terms.
- **Mullvad:** Mullvad's own infrastructure audit by Cure53 in June 2024 was deliberately narrow: Cure53 was asked "to focus solely on one OpenVPN and one WireGuard server" in a **staging** environment that Mullvad says is configured identically to production ([Mullvad](https://mullvad.net/en/blog/fourth-infrastructure-audit-completed-by-cure53)). It is a security audit with privacy in scope, not a no-logs assurance report. Mullvad lists a series of other security audits on its [audits page](https://mullvad.net/en/blog/tag/audits).

Also worth knowing: Proton's blog, last updated June 16, 2026, describes a newer no-logs audit, its fifth, by Securitum. Proton quotes the 2026 report as concluding that the examined server infrastructure did not appear to log browsing activity, DNS queries, destinations, traffic contents or user-identifiable connection metadata ([Proton](https://protonvpn.com/blog/no-logs-audit)). The 2026 report is linked from that post, but the file is on Proton Drive and our tools could not open it. The Proton row above therefore shows the 2025 report, which Securitum hosts publicly, and its scope and exclusions. Check the 2026 report's own scope section before assuming it is identical.

## What a no-logs audit can prove

Read carefully, these reports do show some useful things:

1. **At the audit date, the inspected servers were not configured to log user activity.** Proton's auditors report inspecting live configuration files and finding no logging directives enabled on the sampled servers ([Securitum 2025](https://www.securitum.com/public-reports/securitum-protonvpn-nologs-2025.pdf)).
2. **Processes exist to keep it that way.** The Proton report describes an automated alert if a logging setting is changed and a "four-eyes" change process. Surfshark's KPMG scope also lists change-management and privileged-access review.
3. **The company's description of its design is internally consistent.** A positive reasonable-assurance opinion means the practitioner concluded that the systems they examined were prepared, in all material respects, in accordance with management's description.
4. **A pattern over time.** NordVPN says its engagements date back to 2018 with a sixth in 2025 ([NordVPN press](https://nordvpn.com/press-area/deloitte-confirms-nordvpn-no-log-policy/)). Proton reports five annual audits. Repetition makes a one-off stunt less likely, though each audit still stands alone.

## What a no-logs audit can't prove

This is where "audited" often gets stretched.

**1. It tests the company's own description.** In the public 2022 NordVPN report, the opinion is that the configuration is properly prepared "in accordance with the Nordvpn's description set out in the Appendix". That description itself says session information containing a username and timestamp is sent to the authentication server while a session is active and deleted within 15 minutes after it ends. So even "no logs" had a defined, disclosed exception. The audit checks that the *stated* design holds, not that the *stated* design is the one you would want.

**2. It covers a moment, not the future.** The 2022 NordVPN report says the procedures "do not provide any assurance for any other point in time or period of time". Proton's report calls its work "a point-in-time validation". KPMG's Surfshark notice says it relates to the position at a date. Software gets updated and staff change the day after the auditors leave.

**3. It looks at a defined set of systems.** Proton's auditors checked a representative sample of servers, not every server. NordVPN's 2022 Deloitte report excluded dedicated-IP servers and SmartDNS. Mullvad's Cure53 audit examined two staging servers. Whatever sits outside the scope is simply untested.

**4. It may not touch the systems that hold your identity.** Proton's report excluded account-management and accounting systems. Your email address, payment details and subscription status live somewhere. A no-logs audit of the *VPN servers* says little about what the *company* stores about you.

**5. It isn't an unsupervised forensic investigation.** Proton's report says the review was guided: auditors observed live systems "as demonstrated by Proton's senior engineers", which it calls distinct from "an unsupervised, direct forensic investigation".

**6. It isn't a security test, and a security test isn't a logging test.** Cure53's pentests find vulnerabilities in apps and servers. They don't tell you whether a VPN stores connection timestamps. Likewise a Deloitte or KPMG assurance report won't tell you whether the apps leak your IP address.

**7. It doesn't remove legal or jurisdictional risk.** None of the reports we read addresses what a court could compel a company to do.

**8. The definition of "logs" still matters.** In 2017, court documents in a US cyberstalking case showed that PureVPN had been able to tell investigators that the same customer connected from two originating IP addresses. PureVPN responded that it did not log browsing activity but did log the IP addresses people connected from ([TorrentFreak](https://torrentfreak.com/purevpn-explains-how-it-helped-the-fbi-catch-a-cyberstalker-171016/)). That is a reminder to read what a provider counts as a log: browsing history, connection timestamps and source IPs are different things.

**9. It is commissioned by the provider.** The reports name the VPN company as the party that engaged the auditor. That doesn't make the findings false, but the vendor chooses the auditor and the scope.

**10. If you can't read the report, you're reading marketing.** When the full report is behind a login, you are relying on the vendor's summary. Proton says it "openly publishes the full no-logs report", and points out that other providers may require an NDA or only share with paying customers ([Proton](https://protonvpn.com/blog/no-logs-audit)). That is a competitor's framing, but it matches the access terms we found: Proton's 2025 report is public (we could not open its 2026 file), while NordVPN's 2025 report and Surfshark's reports require a login or acceptance of the auditor's terms.

## How to read a VPN audit claim in five minutes

1. **Who audited, and under what standard?** A named firm and a standard (ISAE 3000 Revised) is better than "audited by third-party experts".
2. **Assurance level and type.** Reasonable or limited? Type 1 (design at a date) or a review over a period? If the vendor doesn't say, treat it as unknown.
3. **Dates.** How recent is the fieldwork? The older it is, the less it tells you about the service today, so compare the dates across providers rather than relying on a fixed cut-off.
4. **Scope list.** Which server types, which products (dedicated IP, DNS, apps)? Look for the "out of scope" section.
5. **The criteria.** What exactly does the vendor claim it doesn't log? Read the vendor's own no-logs statement.
6. **Access.** Can you read the full report? If not, the headline is all you have.
7. **Separate no-logs from security.** Look for *both* a no-logs assurance and a recent pentest of the apps and infrastructure.

## So which should you pick?

We can't rank these three on audit quality alone, because the evidence is uneven:

- **Proton VPN** has the most *readable* evidence: public reports with an explicit exclusions list. Its audit scope, though, leaves out account systems and the build pipeline.
- **NordVPN** has the longest run of repeat engagements of the three (since 2018, per its own press page) and a broad 2025 Cure53 security assessment. The latest no-logs report is behind a login, so you have to take the summary on trust unless you are a customer.
- **Surfshark** now has both Deloitte (2023, 2025) and a newer KPMG report, plus Cure53 and SecuRing security work listed on its [trust center](https://surfshark.com/trust-center). The reports are behind a login and the earlier Deloitte pages leave the assurance type unstated.

One more thing to know before you compare: NordVPN and Surfshark are under the same holding company. Nord Security and Surfshark [announced a merger on February 2, 2022](https://www.prnewswire.com/news-releases/nord-security-and-surfshark-join-forces-to-strengthen-positions-in-the-cybersecurity-industry-301473286.html), and [Surfshark's about page](https://surfshark.com/about-us) says the two "merged under one holding company to form a cybersecurity powerhouse while operating independently". For who owns which VPN, see [Who owns your VPN?](/articles/who-owns-your-vpn/).

Audits shouldn't be your only criterion. Price, device support and speed matter too, and this article doesn't test them.

## FAQ

**Does a "no-logs audit" mean a VPN can never be forced to hand over data?**
No. An audit can show that the audited servers weren't set up to record activity on a given date. It cannot show what a provider could be compelled to do later, or what systems outside scope store. If logs genuinely don't exist, there is less to hand over, which is the point of the design, but that is a technical claim, not a legal guarantee.

**Is a Big Four audit better than one by a security firm?**
Not automatically. They test different things. Deloitte and KPMG perform assurance engagements against a management description. Securitum's no-logs work for Proton involved direct inspection of production systems by Securitum's own consultants, and Cure53's work is about breaking software. What matters is scope, date and whether you can read the report.

**Why do VPNs repeat audits every year or two?**
Because each audit is a snapshot. Proton's 2025 report calls itself point-in-time, and NordVPN describes its own engagements the same way. Regular repetition is how a vendor shows the setup persists.

**Should I avoid a VPN with no published audit?**
Not necessarily, but you have fewer ways to check its claims. An unaudited VPN asks you to rely only on its word and its track record. An audited one gives you evidence, with the limits above.

*This article is educational and is not security, legal or purchasing advice.*

## Sources

- NordVPN, [NordVPN passes sixth no-logs assurance engagement](https://nordvpn.com/blog/nordvpn-no-logs-assurance-engagement-2025/) (Feb 3, 2026).
- NordVPN, [NordVPN has confirmed its no-log policy for the sixth time](https://nordvpn.com/press-area/deloitte-confirms-nordvpn-no-log-policy/) (Feb 3, 2026).
- Deloitte Lithuania / NordVPN, [Independent Reasonable Assurance Report, 21 December 2022](https://sb.nordcdn.com/m/561d02143e32b15/original/ISAE_3000-NordVPN_report_20dec2022.pdf).
- NordVPN, [Cure53 audited NordVPN apps and systems in 2025](https://nordvpn.com/blog/cure53-latest-security-assessment/) (Dec 10, 2025).
- Securitum, [Verification of Proton VPN's No-Log policy](https://www.securitum.com/public-reports/securitum-protonvpn-nologs-2025.pdf) (2025).
- Proton VPN, [Proton VPN passes 5th annual external audit of no-logs policy](https://protonvpn.com/blog/no-logs-audit) (updated June 16, 2026).
- Surfshark, [Our no-logs policy was verified again](https://surfshark.com/blog/deloitte-nologs-policy-verified-again) (June 16, 2025).
- Surfshark, [KPMG verifies our no-logs policy](https://surfshark.com/blog/nologs-policy-verified-again-by-kpmg) (Nov 12, 2026).
- KPMG, [2026 independent assurance report notice on Surfshark's no-logs VPN service](https://surfshark.com/audits/kpmg-report-2026).
- Surfshark, [Trust center](https://surfshark.com/trust-center).
- Nord Security and Surfshark, [joint press release: Nord Security and Surfshark join forces to strengthen positions in the cybersecurity industry](https://www.prnewswire.com/news-releases/nord-security-and-surfshark-join-forces-to-strengthen-positions-in-the-cybersecurity-industry-301473286.html) (Feb 2, 2022, PR Newswire).
- Surfshark, [About us](https://surfshark.com/about-us).
- ExpressVPN, [3rd KPMG audit supports ExpressVPN's privacy commitments](https://www.expressvpn.com/news-pr/kpmg-2025-no-logs-policy-audit) (June 25, 2025).
- Mullvad, [Fourth infrastructure audit completed by Cure53](https://mullvad.net/en/blog/fourth-infrastructure-audit-completed-by-cure53) (June 27, 2024) and [audits archive](https://mullvad.net/en/blog/tag/audits).
- ICAEW, [Limited assurance vs reasonable assurance](https://www.icaew.com/technical/audit-and-assurance/assurance/process/scoping/assurance-decision/limited-assurance-vs-reasonable-assurance).
- TorrentFreak, [PureVPN Explains How it Helped the FBI Catch a Cyberstalker](https://torrentfreak.com/purevpn-explains-how-it-helped-the-fbi-catch-a-cyberstalker-171016/) (Oct 16, 2017).
