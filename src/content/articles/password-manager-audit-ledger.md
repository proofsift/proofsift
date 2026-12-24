---
title: "Password Manager Third-Party Audit Ledger (2023 to 2026)"
seoTitle: "Password Manager Audit Ledger (2023 to 2026)"
description: "A dated ledger of published password manager security audits from 2023 to 2026: auditor, scope, and whether the full report is public."
slug: password-manager-audit-ledger
date: 2026-12-21
author: "ProofSift Research"
target_query: "password manager security audit"
category: "Password Managers"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-21
draft: false
---

> This ledger is research-based. It was compiled from published vendor security and audit pages, vendor Trust Centers and auditor documents, all read on **December 21, 2026**. We did not audit, install or test any of the software listed here, and we do not score or rank the products. It records which audit documents exist, who wrote them, what they covered and how much of each document is public.
>
> This page has no affiliate links.

## TL;DR

- **Public full reports are concentrated in a few products.** Of the 11 products in this ledger, four publish full third-party audit or evaluation reports from 2023 to 2026 that anyone can download: Bitwarden (19 documents; Bitwarden-written summaries with the auditor's findings attached), Proton Pass (two), KeePassXC (two) and 1Password (one, covering a business developer feature rather than the consumer apps).
- **RoboForm publishes a summary only.** Its linked Secfault Security document is a three-page summary dated February 13, 2025, covering tests from August to September 2024 and retests in November 2024 and February 2025.
- **Four vendors keep audit reports behind a Trust Center or request form.** 1Password says that effective November 3, 2025, all annual pentest reports are available through its Trust Center. Dashlane's Trust Center lists a "2026 Penetration Test Summary", Keeper's lists dated 2026 penetration tests, and NordPass says its Cure53 audit reports can be requested through its Trust Center.
- **LastPass lists certifications and names a penetration testing firm, but we found no public pentest report.** Apple Passwords and Google Password Manager are built into their platforms, and we found no standalone public password manager pentest report for either.
- **Newer audits exist that older comparisons may miss.** Proton Pass has a Recurity Labs assessment from January to April 2026, published in May 2026, and KeePassXC received an ANSSI first-level security certification on November 17, 2025, with a public technical report by Synacktiv.
- **What an audit proves:** that a named party reviewed a defined scope, at a defined time, and recorded what it found. **What it does not prove:** that the product is free of flaws, that later versions are covered, or that the vendor's servers, build process or staff cannot be compromised. For incident records, see [password manager breach history](/articles/password-manager-breach-history/).

## How we classified audit access

**What counts.** We list third-party security audits, reviews and product security evaluations of each password manager that were carried out, completed or published from 2023 to 2026, as documented by the vendor or the auditor. Where a vendor has no such public document, we add one status row so the gap is visible. We did not count bug bounty programs as audits.

**How we read dates.** "Test period" is the period the source says the work took place. "Report date" is a date printed on the document itself or in its document history. Most Bitwarden documents give only the month Bitwarden engaged the auditor and no publication date, so their report date is "Not stated". We did not use PDF file metadata as a publication date.

**Access levels.**

| Access level | Meaning |
|---|---|
| Full report public | The auditor's report, or a vendor report with the auditor's findings attached, can be downloaded without a request |
| Summary only | A short summary is public, but no full report with individual findings is linked |
| Blog post / attestation only | The vendor describes an audit in a post or statement, without a report or summary document |
| Trust Center / NDA-gated | The report is listed but requires a request, approval or confidentiality terms |
| Certification only (no public pentest) | Certifications or attestations are listed, but no public penetration test report was found |
| No standalone report found | No standalone public audit report for the password manager was found |

No row in this edition falls under "Blog post / attestation only".

**Why access matters, and why it is not a score.** A public full report lets readers check the scope, the findings and the fixes. A gated report may be just as thorough, but readers cannot check it without access. A summary gives the outcome in the auditor's words but not the individual findings. This ledger records access; it does not rank products.

**A clean audit is a snapshot.** KeePassXC's FAQ puts it plainly: an audit "is not 100% proof that software is safe and secure", and it "is valid only for a 'snapshot' of the code."

## The 2023–2026 audit ledger

Download the ledger as a CSV file: [password-manager-audit-ledger-2023-2026.csv](/data/password-manager-audit-ledger-2023-2026.csv). The CSV has the same rows and values as the table below.

| Vendor | Audit firm | Test period | Report date | Scope | Public access | Source | Verified | Notes |
|---|---|---|---|---|---|---|---|---|
| Bitwarden | Cure53 | May 2023 (9 days of testing) | Not stated | Network: Bitwarden IPs, servers and web applications | Full report public | [link](https://bitwarden.com/assets/6E4JwsHCseBSHlTsXc8ecR/b39a63ebcd7f51683463c4e4d9838d37/bitwarden-2023-network-security-assessment-report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Bitwarden says one issue was found and resolved. |
| Bitwarden | Cure53 | August 2023 (two days) | Not stated | Web application; source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/5AyZwIfhKkwuQjXGvJ2e3l/488c8a8466deead9c306d4df9db08cdc/2023_Bitwarden_Web_App_Security_Assessment_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Two issues; one fixed, one accepted as low business risk. |
| Bitwarden | Cure53 | August 2023 (two days) | Not stated | Desktop application (Electron); source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/6m0rD5aBvmE7LtOGJrpYdP/199f548d2dd29fd120099cf0c64d5bd1/2023_Bitwarden_Electron_Desktop_App_Security_Assessment_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Two issues, including one rated Critical; both fixed. |
| Bitwarden | Cure53 | August 2023 (two days) | Not stated | Core application and library; source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/3OA3ul8mM744GI2Ap0OhgW/564008ab586c81f76d1e5560be942bd9/2023_Bitwarden_Core_App___Library_Security_Assessment_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Thirteen issues, including one rated Critical; eleven fixed. |
| Bitwarden | Cure53 | August 2023 (two days) | Not stated | Browser extension; source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/4X0rKCkFkWcPg86PUV3cRn/7277e4651464e0a8efd21d9fcf83d296/2023_Bitwarden_Browser_Extension_Security_Assessment_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Three issues; two fixed. |
| Bitwarden | Cure53 | March 2024 (two weeks) | Not stated | Mobile apps and SDK; source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/bEfNZ6r3BJ9ehwNfAqw6C/4020b6eb762e0b6051a40638f45269d9/2024_Bitwarden_Mobile_Apps_and_SDK_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Eight issues; four fixed. |
| Bitwarden | Fracture Labs | July 2024 | Not stated | Web application and related network components; source code audit and penetration test | Full report public | [link](https://bitwarden.com/assets/7MlQ3dJr20zEwA2FIDlPET/6d7cf890c21a75d5e8246df1b79b8d2f/2024_Bitwarden_Web_App_and_Network_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. |
| Bitwarden | IOActive | November 2024 (four weeks) | Not stated | Client applications and SDKs | Full report public | [link](https://bitwarden.com/assets/3EW7bMcth1sZEDpKseMk7l/d676d703b5a181d0590d69ed2b480ce0/Bitwarden_-_Security_Assessment_2024_-_Technical_Report_v1.0-combined.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Ten issues, including one rated Critical; five fixed. |
| Bitwarden | Mandiant | December 2024 (three weeks) | Not stated | Mobile and mobile authenticator applications | Full report public | [link](https://bitwarden.com/assets/5xEFYurTu7zhrlKg8dM9Wr/943d125e789b1c4eebc7b29ad6fb9b1a/2024_Bitwarden_Mobile_App_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Eight issues; one resolved. The summary text says the attached findings came from Fracture Labs, which conflicts with the Mandiant attribution. |
| Bitwarden | Paragon Initiative Enterprises (PIE) | December 2024 (three business days) | Not stated | Marketing website | Full report public | [link](https://bitwarden.com/assets/3alBclinYuMVZ9erf1tuhM/59d4a7a3e5f3268fa59747bd86f8cba7/2024_Bitwarden_Marketing_Website_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Six issues; four fixed. |
| Bitwarden | Applied Cryptography Group, ETH Zurich (with USI researchers) | Not stated (Bitwarden says it engaged the group in January 2025) | Not stated | Core cryptography operations under a fully malicious server model | Full report public | [link](https://bitwarden.com/assets/Kki4W785JIPOdFj6EeWB5/dbf51066c1041aa90dc503ca0c911194/2025_Bitwarden_Cryptography_Report.pdf) | 2026-12-21 | Academic research rather than a commissioned pentest. Bitwarden says ten issues were listed. The attached paper is a comparative study of cloud-based password managers. |
| Bitwarden | Fracture Labs | July 2025 (one month) | Not stated | Web application and related network components | Full report public | [link](https://bitwarden.com/assets/5dtxzUUYxM1DGUXS9lcTHb/f2fb3a45cc5dd26666cb57e8011b0f2b/2025_Bitwarden_Web_App_and_Network_Security_Assessment.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Eleven issues; six resolved. |
| Bitwarden | Unit 42 by Palo Alto Networks | September 2 to September 16, 2025 | October 23, 2025 (date on the attached Unit 42 report) | Mobile and mobile authenticator applications | Full report public | [link](https://bitwarden.com/assets/718YF2IWeVNARWs6nBgYzS/796a7e97eedc6d569773a1892284d034/2025_Mobile_App_Security_Assessment.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Two issues, both resolved. |
| Bitwarden | Cure53 | November 2025 (sixteen days) | Not stated | Core application | Full report public | [link](https://bitwarden.com/assets/5yO7sKgjdwGYg7SXVqD2Vc/4a7ef3cce23d8e929ef3cd8238d3d392/2025_Bitwarden_Core_Application_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Twelve issues; seven resolved. |
| Bitwarden | Cure53 | November 2025 (seven days) | Not stated | Browser extension and autofill overlay | Full report public | [link](https://bitwarden.com/assets/6GHvHsKwB7SSjDzPZ9x1zz/d1716eabff2be06b369411379794040e/2025_Bitwarden_Browser_Extension___Autofill_Overlay_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Six issues; five resolved. |
| Bitwarden | Cure53 | November 2025 (four days; review window CW46 to CW47) | Not stated | Desktop application | Full report public | [link](https://bitwarden.com/assets/6ObEe7l5ONZ9DFCm3bGKLE/ff88f8eb3c0b6542d566a5d08cb7131c/2025_Bitwarden_Desktop_Application_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Six issues, including one rated High. |
| Bitwarden | Cure53 | November 2025 (six days) | Not stated | RustCrypto crate | Full report public | [link](https://bitwarden.com/assets/3KvUkoivXeqcjhwhkUkuya/a497abd09e0f707e1d7581db24ffbe2c/2025_Bitwarden_RustCrypto_Crate_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. One issue, partially resolved. |
| Bitwarden | Cure53 | November 2025 (seven days) | Not stated | Client applications and libraries, including the RustCrypto library | Full report public | [link](https://bitwarden.com/assets/5YGFfe5sU4Op1aWvFnSi6b/1f059c111445194bce1c185c8a3fdbaf/2025_Bitwarden_RustCrypto_Library_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Two issues, both resolved. |
| Bitwarden | Cure53 | November 2025 (five days) | Not stated | Web vault | Full report public | [link](https://bitwarden.com/assets/5JAVBZPt2HZ0oPWm40pRx6/6801e051726f2ad1dd85870d71d3a54a/2025_Bitwarden_Web_Vault_Security_Report.pdf) | 2026-12-21 | Bitwarden-written summary of issues and their status, with auditor material attached. Six issues; three resolved. |
| 1Password | Recurity Labs | May 15 to May 26, 2023 | July 6, 2023 (final version 1.0 in document history) | Secrets Automation: Connect Server (op-connect, op-sync), op command line tool, B5 test environment | Full report public | [link](https://bucket.agilebits.com/security/378.2208-Recurity_Labs-2023-1Password_Secrets_Automation-Pentest.pdf) | 2026-12-21 | Business developer feature, not the consumer apps. Publicly downloadable but not linked from 1Password's security audits page. One issue found. |
| 1Password | Not named publicly | Not stated | Not stated | Annual penetration tests (scope not public) | Trust Center / NDA-gated | [link](https://support.1password.com/security-assessments/) | 2026-12-21 | 1Password says that effective November 3, 2025, all annual pentest reports are available through the 1Password Trust Center. The Trust Center lists a Pen Test Report. Last public consumer-product reports linked from the audits page: ISE (April to June 2020) and Onica (undated). |
| Proton Pass | Cure53 | May to early June 2023 (CW22) | July 17, 2023 (date on report footer) | Android and iOS apps, browser addon, web application and backend API; white-box | Full report public | [link](https://res.cloudinary.com/dbulfrlrz/images/v1707561557/wp-pme/Cure53-proton-pass-20230717/Cure53-proton-pass-20230717.pdf) | 2026-12-21 | Proton's blog (July 19, 2023) says all issues were resolved except one medium-severity Android issue that could not be resolved because of a platform limitation. |
| Proton Pass | Recurity Labs | January 19 to February 6, 2026; retests April 6 to 10 and April 29, 2026 | May 13, 2026 (final version 2.0 in document history) | CLI, desktop app, Android and iOS apps, browser extensions (Chrome, Safari, Firefox); backend reviewed briefly in black-box | Full report public | [link](https://drive.proton.me/urls/T9BGC6B11W) | 2026-12-21 | Linked from Proton's blog post of May 12, 2026, as a Proton Drive share. Eight findings listed in the table of findings (seven rated, one unrated observation); one Medium, closed after the second retest; the other seven marked Open. |
| RoboForm | Secfault Security | August 26 to September 20, 2024; retests November 25 to 28, 2024 and February 10 to 12, 2025 | February 13, 2025 | Windows and macOS desktop clients, Safari extension, Android and iOS apps, browser extensions (Chrome, Edge, Firefox), online portal, password generator source; grey-box | Summary only | [link](https://www.roboform.com/pdf/SecfaultSecurity_Summary_Pentesting_2025_v1.0.pdf) | 2026-12-21 | Three-page summary. Says several vulnerabilities of varying criticality were found and that retests showed issues within scope fully fixed. No full report linked. |
| KeePassXC | Zaur Molotnikov (security consultant) | December 2022 to January 2023 (document versions dated December 5, 2022 to January 19, 2023) | January 19, 2023 (version 1.1); announced by KeePassXC on April 15, 2023 | KeePassXC 2.7.4 source; core features, database reading and writing, cryptography use | Full report public | [link](https://keepassxc.org/assets/pdf/KeePassXC-Review-V1-Molotnikov.pdf) | 2026-12-21 | Individual review done free of charge to the KeePassXC team, per KeePassXC. |
| KeePassXC | Synacktiv (evaluation centre); certified by ANSSI | Not stated (technical report versions dated December 2024 to October 28, 2025) | November 17, 2025 (ANSSI certificate ANSSI-CSPN-2025/16) | KeePassXC 2.7.9 on Windows 10; first-level security certification (CSPN) | Full report public | [link](https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf) | 2026-12-21 | Certification sponsored by ANSSI, valid three years. Technical report says experts found no vulnerability within the security target; one issue outside it (master password lingering in memory). |
| Dashlane | Not named publicly | Not stated | Not stated | Not stated | Trust Center / NDA-gated | [link](https://trust.dashlane.com/) | 2026-12-21 | Trust Center lists a 2026 Penetration Test Summary, a 2026 SOC 2 Type 2 report and an ISO 27001 certificate, all behind Request access. No public pentest report found. |
| NordPass | Cure53 | Not stated (NordPass says in 2026) | Not stated | NordPass desktop and mobile apps, browser extensions, APIs, user and admin interfaces, cryptographic implementations | Trust Center / NDA-gated | [link](https://nordpass.com/blog/nordpass-business-independent-security-audit/) | 2026-12-21 | Described in a NordPass blog post. Reports are requested through the NordPass Trust Center; support says non-customers may be asked to sign an NDA. Last publicly described Cure53 audits date from 2020 and 2021. |
| Keeper | Not named on the Trust Center (security page names NCC Group, CyberTest and other researchers) | Not stated | Not stated (Trust Center lists tests dated January, March 27 and April 6, 2026) | Listed tests include admin tool, Android app, iOS app and browser extension | Trust Center / NDA-gated | [link](https://trust.keeper.io/) | 2026-12-21 | Security page says Keeper partners with third-party experts to perform quarterly pen testing. Trust Center says nonpublic information is subject to confidentiality terms. No public pentest report found. |
| LastPass | Bishop Fox (named on LastPass Trust Center) | Not stated | Not stated | Cloud environment after LastPass rebuilt on AWS (per Bishop Fox customer story) | Certification only (no public pentest) | [link](https://www.lastpass.com/trust-center) | 2026-12-21 | Trust Center lists SOC 2 Type II, SOC 3, ISO/IEC 27001, ISO/IEC 27701, IRAP and BSI C5, and names Bishop Fox for penetration testing. No public pentest report found. See the breach history page for incidents. |
| Apple Passwords | None publicly linked | Not applicable | Not applicable | Built into Apple operating systems; documented in Apple Platform Security guide | No standalone report found | [link](https://support.apple.com/guide/security/icloud-keychain-security-overview-sec1c89c6f3b/web) | 2026-12-21 | Covered by broader platform security documentation and Apple's platform certifications, not a standalone password manager pentest. |
| Google Password Manager | None publicly linked | Not applicable | Not applicable | Built into Chrome and Android; Google documents encryption options | No standalone report found | [link](https://support.google.com/chrome/answer/11350823?hl=en) | 2026-12-21 | No standalone public password manager pentest report found on Google's documentation. |

In the table, source links for downloadable reports point to the report. For gated or absent reports, they point to the vendor page that describes the audit or lists the documents.

## Vendor-by-vendor notes

Each note follows the same order: what is public, what the documents say, and what is not public.

### Bitwarden

- **What is public:** 19 documents from 2023 to 2025, all linked from Bitwarden's [compliance, audits and certifications page](https://bitwarden.com/help/is-bitwarden-audited/). No 2026-labelled report was listed on December 21, 2026.
- **What the documents say:** each is a report prepared by the Bitwarden team that summarizes the issues and their status, with the auditor's report or findings section attached. The auditors are Cure53 (2023, 2024 and 2025), Fracture Labs (2024 and 2025), IOActive (2024), Mandiant (2024), Paragon Initiative Enterprises (2024), Unit 42 by Palo Alto Networks (2025) and the Applied Cryptography Group at ETH Zurich (labelled 2025). Several documents report issues rated Critical or High, which Bitwarden says were fixed or resolved after the assessment.
- **Caveats:** the 2024 mobile app report names Mandiant as the auditor, but its summary says the attached findings came from "the report delivered by Fracture Labs". The ETH Zurich cryptography report is academic research under a malicious-server model, not a commissioned penetration test.
- **What is not public:** nothing we could identify; every listed 2023 to 2025 report is downloadable.

### 1Password

- **What is public:** a Recurity Labs report on 1Password Secrets Automation, a business developer feature, tested May 15 to 26, 2023, with a final version dated July 6, 2023 ([report](https://bucket.agilebits.com/security/378.2208-Recurity_Labs-2023-1Password_Secrets_Automation-Pentest.pdf)). It is publicly downloadable but not linked from 1Password's audits page. The audits page still links two older reports: ISE (April to June 2020) and Onica (undated).
- **What the documents say:** the [security audits page](https://support.1password.com/security-assessments/), marked published July 28, 2026, says: "Effective November 3, 2025, all annual pentest reports will be available through the 1Password Trust Center." It also says 1Password might not publish every report.
- **What is not public:** the annual pentest reports. The Trust Center lists a "Pen Test Report" among documents that can be requested, plus SOC 2 Type 2 and ISO certifications.

### Proton Pass

- **What is public:** two reports, one by Cure53 and one by Recurity Labs. Cure53's report is dated July 17, 2023 and covers the Android and iOS apps, the browser addon, and the web application and backend API ([report](https://res.cloudinary.com/dbulfrlrz/images/v1707561557/wp-pme/Cure53-proton-pass-20230717/Cure53-proton-pass-20230717.pdf)). Recurity Labs' "Proton Pass Security Assessment & Retests" covers January 19 to February 6, 2026, with retests in April 2026, and its final version is dated May 13, 2026 ([report](https://drive.proton.me/urls/T9BGC6B11W)).
- **What the documents say:** Proton's [July 19, 2023 post](https://proton.me/blog/pass-open-source-security-audit) says all issues from the Cure53 audit were resolved except one medium-severity issue that could not be resolved "due to a platform limitation in Android". The Recurity Labs report's table of findings lists eight findings (seven rated, one unrated observation), one of them Medium, which was closed after a second retest; the other seven are marked Open. Recurity Labs rated the overall security posture "well above par".
- **What is not public:** nothing we could identify; Proton links the 2026 report from its [May 12, 2026 blog post](https://proton.me/business/blog/proton-pass-audit-2026).

### RoboForm

- **What is public:** a three-page Secfault Security "Summary Overview", version 1.0 dated February 13, 2025, linked from the [RoboForm security page](https://www.roboform.com/security) ([summary](https://www.roboform.com/pdf/SecfaultSecurity_Summary_Pentesting_2025_v1.0.pdf)).
- **What the document says:** grey-box penetration tests of the desktop clients, mobile apps, browser extensions, online portal and password generator source, from August 26 to September 20, 2024, with 20 person days of effort. It says several vulnerabilities "of varying criticality" were found, and that retests in November 2024 and February 2025 "showed that the issues within the scope were fully fixed."
- **What is not public:** a full report with individual findings is not linked.

### KeePassXC

- **What is public:** two documents listed on KeePassXC's [security audits page](https://keepassxc.org/audits/). A review by Zaur Molotnikov, completed January 19, 2023, of KeePassXC 2.7.4 source code ([report](https://keepassxc.org/assets/pdf/KeePassXC-Review-V1-Molotnikov.pdf)). And an ANSSI first-level security certification (CSPN), certificate ANSSI-CSPN-2025/16 dated November 17, 2025, for KeePassXC 2.7.9 on Windows 10, with a 167-page technical report by Synacktiv ([report](https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf)).
- **What the documents say:** KeePassXC says the 2023 review was done free of charge to the KeePassXC team. The Synacktiv report says the experts "did not find any vulnerability nor inconsistency with the security target", and describes one issue that required an attacker with administration privileges on the host.
- **What is not public:** nothing we could identify. KeePassXC notes that reviews "are bound to specific KeePassXC versions and platform builds".

### Dashlane

- **What is public:** Dashlane's [security page](https://www.dashlane.com/security) points to its Trust Center for compliance documents.
- **What the documents say:** the [Dashlane Trust Center](https://trust.dashlane.com/) lists ISO 27001:2022 and SOC 2 Type II compliance, and documents including a "2026 Penetration Test Summary", a 2026 SOC 2 Type 2 report and an ISO 27001 certificate.
- **What is not public:** the penetration test summary is behind a "Request access" step, and no auditor is named on the listing. We found no public Dashlane penetration test report.

### NordPass

- **What is public:** a NordPass blog post, shown with the date December 21, 2026, says that "In 2026, Cure53" ran a penetration test and source code audit of NordPass covering desktop and mobile apps, browser extensions, APIs, user and admin interfaces, and cryptographic implementations ([NordPass blog](https://nordpass.com/blog/nordpass-business-independent-security-audit/)).
- **What the documents say:** the same post says the audit reports can be requested through the NordPass Trust Center, and describes SOC 2 Type 2 and ISO/IEC 27001 certifications. NordPass support says that if you are not an existing customer, you may be prompted to sign an NDA.
- **What is not public:** the Cure53 report. The last publicly described Cure53 audits we found date from 2020 and 2021, before this ledger's window. NordPass pages returned HTTP 403 to our automated checks, so we read them through a web fetch tool.

### Keeper

- **What is public:** Keeper's [security page](https://www.keepersecurity.com/security.html) says it partners with third-party experts, such as NCC Group, CyberTest and outside security researchers, to perform quarterly penetration testing against all solutions and systems.
- **What the documents say:** the [Keeper Trust Center](https://trust.keeper.io/) lists penetration tests including "Keeper Admin Tool - Jan 2026", Android and iOS mobile penetration tests dated March 27, 2026, and a browser extension test dated April 6, 2026, plus more under "View 11 more". It lists SOC 2, ISO 27001:2022 and FedRAMP High among its compliance items.
- **What is not public:** the penetration test reports. The Trust Center says access to nonpublic information is subject to confidentiality terms. We found no public Keeper penetration test report.

### LastPass

- **What is public:** the [LastPass Trust Center](https://www.lastpass.com/trust-center) lists SOC 2 Type II, SOC 3, ISO/IEC 27001, ISO/IEC 27701, IRAP and BSI C5, and says "expert researchers conduct penetration testing." A timeline on that page lists "Penetration testing with Bishop Fox" under 2025.
- **What the documents say:** the linked Bishop Fox page is a customer story about a cloud penetration test of LastPass's AWS environment, not an audit report ([Bishop Fox](https://bishopfox.com/resources/lastpass-cloud-security-customer-story/)).
- **What is not public:** we found no public LastPass penetration test report. For LastPass incidents, including the 2022 breach, see [password manager breach history](/articles/password-manager-breach-history/).

### Apple Passwords

- **What is public:** Apple documents how passwords and the iCloud Keychain are protected in its Platform Security guide, for example [iCloud Keychain security overview](https://support.apple.com/guide/security/icloud-keychain-security-overview-sec1c89c6f3b/web).
- **What the documents say:** Apple also publishes [Common Criteria certification status information](https://support.apple.com/guide/certifications/common-criteria-cc-certification-status-apc3eff7b4ca/web) for its operating systems.
- **What is not public:** we found no standalone public third-party pentest report for the Passwords app. It is part of the operating system, so platform-level evaluations are the closest public record.

### Google Password Manager

- **What is public:** Google's help page on [on-device encryption](https://support.google.com/chrome/answer/11350823?hl=en) explains how saved passwords and passkeys are encrypted, and that on-device encryption means "only you can see your data."
- **What the documents say:** the page describes encryption design, not an audit.
- **What is not public:** we found no standalone public third-party pentest report for Google Password Manager.

## What a security audit does and does not prove

- **Scope limits.** An audit covers the components and versions in its scope. The Recurity Labs report on Proton Pass, for example, reviewed the backend only briefly and without source code. A clean result for one app says nothing about parts that were not tested.
- **Code drift.** Code changes after the test date. KeePassXC says reviews are bound to specific versions, and its 2025 certification covers version 2.7.9.
- **Threat model.** Findings depend on what the auditors were asked to consider. Bitwarden's ETH Zurich report uses a fully malicious server model, which Bitwarden describes as an extreme scenario. Recurity Labs notes that some Proton Pass issues were outside Proton's threat model.
- **Open and closed source.** Open-source code can be inspected by anyone, but that is not an audit. Closed-source products can still publish full audit reports, and open-source products can have none.
- **Summary vs full report.** A summary gives the auditor's overall conclusion. A full report lists individual findings, their severity and their status, which readers can check.
- **Gated reports.** A Trust Center report may be detailed, but the public cannot check it. This ledger records that difference without treating it as a verdict.
- **Audits and breaches.** An audit does not prevent supply-chain attacks or account data exposure. See [password manager breach history](/articles/password-manager-breach-history/) for disclosed incidents.

Choosing a password manager also depends on price, sharing and recovery. See our guides to [password managers for families](/articles/best-password-manager-for-families/) and [password managers for small business](/articles/best-password-manager-for-small-business/). For sign-in methods that can replace passwords, see [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).

## Change log

- 2026-12-21: Initial ledger compiled and verified against vendor security pages and published auditor documents.

*This article is educational and is not security or purchasing advice.*

## Sources

Read December 21, 2026.

- Bitwarden, [Compliance, Audits, and Certifications](https://bitwarden.com/help/is-bitwarden-audited/), and the 19 linked reports listed in the ledger table.
- 1Password, [Security audits of 1Password](https://support.1password.com/security-assessments/), [1Password Trust Center](https://trust.1password.io/) and [Recurity Labs, Secrets Automation Security Assessment (PDF)](https://bucket.agilebits.com/security/378.2208-Recurity_Labs-2023-1Password_Secrets_Automation-Pentest.pdf).
- Proton, [Proton Pass is open source and audited for security](https://proton.me/blog/pass-open-source-security-audit) (July 19, 2023), [Cure53, Pentest-Report Proton Pass (PDF)](https://res.cloudinary.com/dbulfrlrz/images/v1707561557/wp-pme/Cure53-proton-pass-20230717/Cure53-proton-pass-20230717.pdf), [Proton's password manager passes audit by top security firm](https://proton.me/business/blog/proton-pass-audit-2026) (May 12, 2026) and [Recurity Labs, Proton Pass Security Assessment & Retests (PDF, Proton Drive share)](https://drive.proton.me/urls/T9BGC6B11W).
- RoboForm, [Security](https://www.roboform.com/security) and [Secfault Security, RoboForm Security Review, Summary Overview (PDF)](https://www.roboform.com/pdf/SecfaultSecurity_Summary_Pentesting_2025_v1.0.pdf).
- KeePassXC, [Security Audits and Certifications](https://keepassxc.org/audits/), [audit announcement](https://keepassxc.org/blog/2023-04-15-audit-report/) (April 15, 2023), [Zaur Molotnikov, KeePassXC Application Security Review (PDF)](https://keepassxc.org/assets/pdf/KeePassXC-Review-V1-Molotnikov.pdf), [ANSSI Security Visa announcement](https://keepassxc.org/blog/2025-11-23-2.7.11-released/) (November 23, 2025), [Synacktiv, ANSSI CSPN technical evaluation report (PDF)](https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf) and [ANSSI certificate ANSSI-CSPN-2025/16 (PDF)](https://messervices.cyber.gouv.fr/visas/ANSSI-CSPN-2025-16-certificat.pdf).
- Dashlane, [Security](https://www.dashlane.com/security) and [Dashlane Trust Center](https://trust.dashlane.com/).
- NordPass, [Business security audits and compliance overview](https://nordpass.com/blog/nordpass-business-independent-security-audit/) and [How to get NordPass security and compliance documents](https://support.nordpass.com/hc/en-us/articles/46689590333329-How-to-get-NordPass-security-and-compliance-documents).
- Keeper, [Security](https://www.keepersecurity.com/security.html) and [Keeper Security Trust Center](https://trust.keeper.io/).
- LastPass, [Trust Center](https://www.lastpass.com/trust-center), [Security](https://www.lastpass.com/security) and [Bishop Fox, How LastPass Validated Cloud Security After Moving to AWS](https://bishopfox.com/resources/lastpass-cloud-security-customer-story/).
- Apple, [iCloud Keychain security overview](https://support.apple.com/guide/security/icloud-keychain-security-overview-sec1c89c6f3b/web) and [Common Criteria (CC) certification status information](https://support.apple.com/guide/certifications/common-criteria-cc-certification-status-apc3eff7b4ca/web).
- Google, [Get started with on-device encryption](https://support.google.com/chrome/answer/11350823?hl=en).
