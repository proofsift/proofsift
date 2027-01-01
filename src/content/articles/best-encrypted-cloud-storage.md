---
title: "Best Encrypted Cloud Storage: pCloud, Proton Drive, Tresorit and Sync.com Compared"
seoTitle: "Best Encrypted Cloud Storage: pCloud, Proton & More"
description: "Compare pCloud, Proton Drive, Tresorit and Sync.com on zero-knowledge encryption, free plans, prices, audits and Linux, plus free encryption tools."
slug: best-encrypted-cloud-storage
date: 2026-12-25
author: "ProofSift Research"
target_query: "best encrypted cloud storage"
category: "Privacy & Data Removal"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-25
draft: false
---

> This guide is research-based. It compares the official pricing, security, terms and support pages of pCloud, Proton Drive, Tresorit and Sync.com, the documentation for Cryptomator and rclone, and a 2024 academic cryptography study, all read on **December 25, 2026**. We did not upload files to, subscribe to, or test any cloud storage service ourselves, and we did not install Cryptomator or rclone. Every feature, price and policy below is what the provider's own pages or the cited study say, not something we observed. Prices are in US dollars unless marked otherwise; currency and VAT may vary by region, and prices and promotions change often, so check each provider's page before you pay.

## TL;DR

- **"Encrypted" does not always mean the provider cannot read your files.** Most cloud storage encrypts files in transit and on its servers, but the provider holds the keys. Zero-knowledge (client-side, end-to-end) encryption means files are encrypted on your device before upload, so the provider says it cannot read them.
- **Proton Drive, Tresorit and Sync.com encrypt files client-side by default on every plan, including their free plans.** pCloud does not. Standard pCloud storage uses TLS in transit and server-side AES-256 encryption. Client-side encryption is a separate paid add-on, pCloud Encryption, and it protects only files placed in the Crypto folder.
- **Free tiers with client-side encryption exist:** Proton Drive Free (5 GB), Sync.com Free (5 GB) and Tresorit Basic (3 GB). pCloud's free plan (up to 10 GB) does not include pCloud Encryption.
- **You can add client-side encryption to storage you already use.** Cryptomator is free and open source on desktop, and rclone's `crypt` remote is a free command-line option. Both encrypt files before they reach Google Drive, OneDrive, Dropbox or another cloud.
- **Zero-knowledge claims deserve scrutiny.** A 2024 study by ETH Zurich researchers found serious cryptographic design flaws in Sync and pCloud under a "malicious server" model, while concluding that Tresorit's design was "mostly unaffected" by their attacks. Proton Drive was not part of that study.
- **There is no single best choice.** The right fit depends on whether you need default client-side encryption, Linux support, open-source apps, published audits, a particular jurisdiction, or a one-time payment.

## What "encrypted cloud storage" actually means

Cloud storage providers use the word "encrypted" for two very different designs.

**Server-side encryption.** Your files travel over an encrypted connection (TLS) and are stored encrypted on the provider's servers. The provider holds the keys, so it can technically decrypt your files, for example to generate previews, scan for abuse, or respond to a legal request. This protects against someone stealing a disk, but not against the provider, a compromised provider account system, or anyone who gains the provider's keys.

**Client-side (end-to-end, "zero-knowledge") encryption.** Your files are encrypted on your own device with a key derived from a password or passphrase that the provider says it never receives. The server stores only encrypted data. If the design is sound, a breach of the provider's servers exposes encrypted files rather than readable ones.

Client-side encryption has limits worth knowing:

- **It protects files at rest in the cloud, not your unlocked devices.** If malware or someone with access to your computer can read files after you unlock them, cloud encryption does not help.
- **Metadata may or may not be encrypted.** File names, folder names, file sizes and timestamps can reveal a lot. Providers differ in what they encrypt.
- **Design quality matters.** "Zero-knowledge" is a marketing term, not a certification. How keys are generated, authenticated and shared determines whether a malicious or compromised server could tamper with or read files.
- **Sharing and recovery features can weaken the model.** Link sharing, previews and password recovery sometimes require the provider to handle keys or content differently.

For background on how strong modern encryption is against newer threats, see our explainers on [whether AI can break encryption](/articles/can-ai-break-encryption/) and [quantum computing and encryption](/articles/quantum-computing-and-encryption/).

## Free options first: client-side encryption without paying

If your goal is that your cloud provider cannot read your files, you do not necessarily need to pay for a new service.

### Cryptomator (free on desktop, open source)

Cryptomator creates an encrypted "vault" inside a folder that your existing cloud app already syncs. Its site describes it as open-source software and says it "encrypts both files and filenames with AES and 256 bit key length" ([Cryptomator](https://cryptomator.org/)).

- **Price:** The pricing page says Cryptomator is "free to use on Windows, macOS, Linux, iOS, and Android", but "the free versions on iOS and Android are read-only". Full mobile access is a separate one-time purchase per platform, listed at €29.99 for Android and €29.99 for iOS, with lower figures shown during a December sale that the page says runs until December 31. The page notes that base prices are in euros for Germany and "may vary by region". A supporter certificate unlocks dark mode on desktop; Cryptomator says "a supporter certificate is not a license key that can be used to unlock mobile apps" ([Cryptomator pricing](https://cryptomator.org/pricing/)).
- **Supported clouds:** Cryptomator's documentation lists Dropbox, Google Drive, OneDrive and pCloud among natively supported services on Android and iOS, and iCloud on iOS. For pCloud it notes: "WebDAV access is disabled when 2FA is enabled. Requires a paid plan" ([Cryptomator docs](https://docs.cryptomator.org/misc/supported-cloud-services/)).
- **Audits:** Cryptomator says it has undergone security audits. A Cure53 report dated 2017 that Cryptomator links from its community forum covers the cryptographic implementation of a related product built on its technology ([Cure53 report, 2017](https://cryptomator.org/audits/2017-11-27%20crypto%20cure53.pdf)).

### rclone crypt (free, command line)

rclone is a free, open-source command-line tool under the MIT license ([rclone licence](https://rclone.org/licence/)). Its `crypt` remote "wraps another remote" and adds an encryption layer, which rclone says "makes it safe to keep your data in a location you do not trust". File contents are encrypted with NaCl SecretBox, "based on XSalsa20 cipher and Poly1305 for integrity", and file and directory names "are also encrypted by default". rclone notes that the password is stored in its configuration file "in a lightly obscured form" unless you enable configuration encryption ([rclone crypt](https://rclone.org/crypt/)). It suits people comfortable with the terminal.

### Free tiers of the services compared

| Free option | Free storage | Client-side encryption on the free tier? |
|---|---|---|
| Proton Drive Free | 5 GB | Yes, by default |
| Sync.com Free | 5 GB | Yes, by default (see the caveats in the Sync.com section) |
| Tresorit Basic | 3 GB | Yes, by default |
| pCloud Basic (Free) | Up to 10 GB | No. pCloud Encryption is a paid add-on |
| Cryptomator on desktop + your current cloud | Whatever your cloud gives you | Yes, for files inside a vault |
| rclone crypt + your current cloud | Whatever your cloud gives you | Yes, for files stored through the crypt remote |

Sources: [Proton Drive](https://proton.me/drive), [Sync.com free storage](https://www.sync.com/free-cloud-storage/), [Tresorit Basic](https://tresorit.com/pricing/basic), [pCloud plan details](https://help.pcloud.com/article/plan-details). pCloud's help center says new accounts "receive 2 GB of free storage space" and can unlock up to 10 GB through a beginner's tutorial and invitations.

## pCloud: server-side encryption by default, client-side encryption as a paid add-on

**Company and jurisdiction.** pCloud's terms say the site is operated by pCloud International AG, "a company registered in Switzerland", with its registered office in Baar, Switzerland, and that disputes are governed by Swiss law, with exceptions for EU users ([pCloud terms](https://www.pcloud.com/terms_and_conditions)).

**Data region choice.** pCloud lets you choose where your data is stored. Its data regions page says: "Just before sign up, you choose where to store your data and personal information." The two options are "European Union, Luxembourg" and "United States, Dallas, Texas". All files, account metadata and backups "are stored exclusively in the data region you select", and changing region later costs a one-time fee of $19.99 ([pCloud data regions](https://www.pcloud.com/data-regions)).

**Encryption by default.** pCloud's pricing page says it uses "TLS/SSL channel protection and 256-bit AES encryption". The data regions page says pCloud "employs 256-bit AES encryption during and after file transfers" and adds that "you can enable client-side encryption for enhanced security". In other words, standard pCloud storage is encrypted in transit and on the server, with keys held by pCloud. The security page lists "End-to-end encryption" with "4096-bit RSA & 256-bit AES encryption", but the same site describes client-side encryption as something you enable through pCloud Encryption, so readers should not assume standard folders are end-to-end encrypted ([pCloud security](https://www.pcloud.com/features/security)).

**pCloud Encryption (Crypto folder).** pCloud describes this as client-side encryption: "your data is encrypted before it is uploaded". Enabling it "adds a Crypto folder to your account, so you have the freedom to store both client-side and server-side encrypted files" ([pCloud downloads](https://www.pcloud.com/download-free-online-cloud-file-storage)). Only files placed in the Crypto folder get client-side encryption. The terms, which still use the older name "pCloud Crypto", say pCloud has no access to the passphrase, and "once lost, it can never be restored".

**Prices (USD as displayed on December 25, 2026).** pCloud shows prices in the visitor's local currency. The figures below are the US-dollar prices displayed on December 25, 2026; the same numeric amounts were also displayed in pounds sterling.

| pCloud plan | Monthly | Annual | Lifetime (one-time) |
|---|---|---|---|
| Premium 500 GB | $4.99 | $49.99 | $219 |
| Premium Plus 2 TB | $9.99 | $99.99 | $499 |
| Ultra 10 TB | $29.99 | $299.99 | $1,499 |
| pCloud Encryption add-on | $4.99 | $49.99 | $150 |

Sources: [pCloud pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html), [pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage). pCloud also sells Family lifetime plans for up to 5 users. As of January 1, 2027, the [pCloud Family](https://www.pcloud.com/family) page lists Family 2 TB for $749 and Family 10 TB for $1,849, and does not say whether pCloud Encryption is included. *Updated January 1, 2027: this page previously said pCloud marked Encryption as "Not included" on Family plans and mentioned a "3in1 Bundle" that pCloud no longer shows.* pCloud's terms say fees are exclusive of VAT and similar taxes. A paid pCloud plan plus the Encryption add-on therefore costs more than the storage plan alone: for example, Premium 500 GB annual ($49.99) plus Encryption annual ($49.99) comes to $99.98 per year before taxes.

**Lifetime plans.** pCloud's terms define the term precisely: "A lifetime plan is in effect for the duration of the lifetime of the account owner or 99 years, whichever is shorter." The same terms say pCloud may change or discontinue services, and that "If pCloud ceases operation, your account will be terminated", with no refund of fees paid if an account is terminated under that section. A lifetime plan is therefore a long-term prepayment that depends on the company continuing to operate, not a guarantee of storage forever.

**Audits and the hacking challenge.** pCloud's security page lists ISO 27001:2013 certifications. For its client-side encryption, pCloud points to "The pCloud Encryption challenge": a hacking challenge with a "$100,000" award, "2860" participants, "180" days and "0" hacks. A public challenge is not the same as a published third-party audit report. We did not find a published third-party audit report of pCloud Encryption's cryptographic design on pCloud's site on December 25, 2026.

**Apps.** pCloud's download page lists apps for Windows, macOS, Linux, iOS and Android.

## Proton Drive: client-side encryption by default, including on the free plan

**Company and jurisdiction.** Proton Drive is run by Proton AG, based in Geneva, Switzerland. Proton says it is "based in Switzerland, so your files benefit from some of the world's strictest privacy laws, keeping out of US and UK jurisdiction" ([Proton Drive](https://proton.me/drive)). For Proton's email service compared with Fastmail, see [Proton Mail vs Fastmail](/articles/proton-mail-vs-fastmail/).

**Encryption.** Proton says: "We encrypt your files, their names, and more right on your device before they're uploaded to the cloud." Its security page says no one, "not even Proton, can access your files and folders or see their names without your permission". Proton Drive uses OpenPGP and elliptic-curve cryptography (Curve25519), splits large files into 4 MB chunks where "Each chunk is signed with a hash to prevent removal or reordering", and uses digital signatures "to verify the authenticity of your files and folders" ([Proton Drive security](https://proton.me/drive/security)).

**Prices (USD).**

| Plan | Storage | Price |
|---|---|---|
| Proton Free | 5 GB | $0 |
| Drive Plus | 200 GB | $47.88 billed every 12 months (shown as $3.99/month) |
| Proton Unlimited | 500 GB, plus other Proton services | $119.88 billed every 12 months (shown as $9.99/month) |
| Proton Duo | 2 TB, up to 2 users | $179.88 billed every 12 months |
| Proton Family | 3 TB, plus other Proton services | $299.88 billed every 12 months |

Source: [Proton Drive pricing](https://proton.me/drive/pricing). The Drive Plus and Unlimited cards showed a discount against a higher crossed-out monthly figure, while the billing line said the plan is billed every 12 months at that amount.

**Open source and audits.** Proton says it has "made all our apps and encryption libraries open source" and that "Proton Drive has been audited by Securitum, a leading European security auditor. We always publish these audit reports". The Drive security page links to the audit report from Proton's open-source page ([Proton open source](https://proton.me/community/open-source)). Proton Drive was not among the five services examined in the 2024 ETH Zurich study discussed below.

**Apps and Linux.** Proton's download page lists desktop apps for Windows and macOS, mobile apps for iOS and Android, a web app, and a command-line interface: "Download the Proton Drive CLI (command-line interface) for Linux, macOS, or Windows". Proton's roadmap records the CLI launch on June 9, 2026, and a January 26, 2026 entry says the road ahead includes "ultimately a Linux client" ([Proton Drive download](https://proton.me/drive/download), [Proton Drive roadmap](https://proton.me/drive/roadmap)). As of December 25, 2026, we found no official Proton Drive desktop sync app for Linux; Linux users have the CLI and the web app.

For a direct comparison of pCloud and Proton Drive, including lifetime-plan break-even math and Linux support, see [pCloud vs Proton Drive](/articles/pcloud-vs-proton-drive/).

## Tresorit: client-side encryption by default, business focus

**Company and ownership.** Tresorit describes itself as "part of Swiss Post" and says it has "offices in Switzerland, Germany, and Hungary" ([Tresorit about](https://tresorit.com/about-us)). Its security page says Tresorit "handles data under Swiss privacy laws".

**Encryption.** Tresorit says it "encrypts every file and relevant file metadata on your devices with unique randomly generated encryption keys. These keys are never sent to our servers in an unencrypted format" ([Tresorit security](https://tresorit.com/security)). Tresorit Basic says all plans, "free or paid", use "the exact same zero-knowledge end-to-end encryption".

**Free tier and prices.** Tresorit Basic is free and includes "3 GB of encrypted storage", uploads up to 500 MB and syncing across 2 devices. The personal pricing page loads prices with JavaScript; the figures below come from the price data in that page's script, read on December 25, 2026.

| Plan | Storage | Monthly billing | Yearly billing |
|---|---|---|---|
| Tresorit Basic | 3 GB | Free | Free |
| Personal Lite | 50 GB | $6.99/month | $67.10/year |
| Personal Essential | 1 TB | $16.99/month | $163.10/year |
| Personal Pro | 4 TB | $39.99/month | $383.90/year |
| Professional (business, 1 user) | 4 TB | $40/month | $384/year |
| Business | From 6 TB, at least 3 users | $29/user/month | $278.40/user/year |
| Business Pro | From 15 TB, at least 5 users | $36/user/month | $345.60/user/year |

Sources: [Tresorit personal pricing](https://tresorit.com/pricing/personal), [Tresorit business pricing](https://tresorit.com/pricing/business), [Tresorit Basic](https://tresorit.com/pricing/basic). Paid plans offer free trials ("Try for free").

**Data residency.** Tresorit lists data centers in Brazil, Canada, France, Germany, Ireland, the Netherlands, Singapore, Switzerland, the United Arab Emirates, the United Kingdom, and the west and east of the United States. "Data Residency Options are available for Business and Enterprise customers. Customers without Data Residency Options are automatically assigned to Ireland" ([Tresorit data residency](https://tresorit.com/features/data-residency-options)).

**Audits and certifications.** Tresorit says it "has certification for compliance with ISO 27001:2022" and was certified by TÜV Rheinland. It publishes summaries of yearly penetration tests. Its December 18, 2026 post says the 2026 test was performed by Swiss Post Cybersecurity, which, "Like Tresorit, ... is a wholly owned subsidiary of Swiss Post", though the two "operate as separate businesses"; the testers found "no critical and no high-severity vulnerabilities" and "a few findings of medium and low severity" ([Tresorit 2026 pentest](https://tresorit.com/blog/tresorit-s-security-put-to-the-test-again-2026-pentest-results)). Because the tester belongs to the same parent group, readers who want an external check may weigh this differently from a test by an unrelated firm.

**Apps and Linux.** Tresorit's personal plans list supported platforms as "Windows, Mac, Linux, Android, iOS, Web", and its download page offers a Linux download.

## Sync.com: client-side encryption by default, Canadian company

**Company and jurisdiction.** Sync.com is based in Toronto, Ontario. Its terms say that if you reside in the United States, you contract with "Sync.com Corp., a corporation incorporated under the laws of the State of Delaware, U.S.A", and otherwise with "Sync.com Inc., a corporation incorporated under the laws of the Province of Ontario, Canada" ([Sync.com terms](https://www.sync.com/terms/)). Its SOC 3 report says encrypted file data is stored in data centers "located in Canada".

**Encryption.** Sync.com's terms say: "Sync's core storage service is end-to-end encrypted ("E2EE") by default." Its GDPR privacy notice says Sync "never collects or stores your file, file meta data, encryption keys or passwords ... in an unencrypted format, unless you request us to do so" ([Sync.com GDPR privacy notice](https://www.sync.com/privacy-policy-gdpr/)).

Two caveats in the terms matter:

- **Optional features and server-side processing.** The terms say "certain optional features may require that certain specific selected content be temporarily subject to a different encryption level", that "Some of these features may be enabled by default", and advise: "If you wish to maximize client-side encryption protections for eligible content, You should disable any features that require server-side processing."
- **Email-based password reset.** When enabled, "Sync will store an encrypted copy of your private encryption key in escrow", and the account "is not configured on a strictly zero-knowledge basis". The terms add that "Certain Service plans may require email-based password reset or may not permit this feature to be disabled."

**Free tier and prices (USD).** Sync.com offers 5 GB free. Its individual plans are named Personal 2TB, Personal 6TB and Personal Unlimited.

| Plan | Regular monthly billing | Regular annual billing | First-year offer shown on December 25, 2026 |
|---|---|---|---|
| Free | $0 (5 GB) | $0 | n/a |
| Personal 2TB | $10/month | $8/month, billed annually ($96/year) | 25% off first year: $72 for the first year on annual billing |
| Personal 6TB | $24/month | $20/month, billed annually ($240/year) | 25% off first year: $180 for the first year on annual billing |
| Personal Unlimited | $54/month | $45/month, billed annually ($540/year) | 50% off first 12 months |
| Teams 1TB (3 user minimum) | $8/user/month | $6/user/month, billed annually | n/a |

Sources: [Sync.com individual pricing](https://www.sync.com/pricing-individual/), [Sync.com teams pricing](https://www.sync.com/pricing/), [Sync.com free storage](https://www.sync.com/free-cloud-storage/). Sync.com offers both monthly and annual billing. Annual prices are shown on the page as monthly equivalents.

**Audits.** Sync.com publishes a SOC 3 report and says a SOC 2 report "can be made available on request" ([Sync.com SOC reports](https://www.sync.com/soc-report/)). The SOC 3 report we downloaded covers "the period January 1, 2024 to December 31, 2024" and was prepared by Sensiba. Sync.com's pricing pages describe "SOC 2 Type 1" compliance, while its Trust Center lists "SOC 2 Type 2" and "SOC 3" and says "We may provide security-related reports upon request". SOC reports examine organizational controls; they are not the same as a published cryptographic review of the encryption design. We did not find a published third-party audit of Sync.com's cryptographic design.

**Apps and Linux.** Sync.com's install page lists desktop apps for Windows and Mac. For Linux, Sync.com announced the "first stable release" of Sync WebDAV for Linux on October 27, 2026, a local server that lets you mount Sync in file managers or use it with rclone, and says it is "available on every Sync plan, including free" ([Sync.com Linux blog](https://www.sync.com/blog/introducing-sync-for-linux-your-files-your-tools)).

## The 2024 ETH Zurich study: what it found

In October 2024, researchers from ETH Zurich published "End-to-End Encrypted Cloud Storage in the Wild: A Broken Ecosystem" at ACM CCS 2024. They analyzed five services, "namely Sync, pCloud, Icedrive, Seafile, and Tresorit", in "the setting of a malicious server", and reported "severe cryptographic vulnerabilities in four of them" ([paper abstract](https://eprint.iacr.org/2024/1616)).

Findings relevant to this comparison, as described in the paper:

- **Sync and pCloud:** the researchers described unauthenticated key material that could let a malicious server inject keys under its control. They wrote that in pCloud, "a malicious server is able to insert arbitrary files into the user's storage", and that in Sync, shared links carried the share password in a way that sent it to the server.
- **Sync and Tresorit:** public keys used for sharing were not authenticated in a way that fully protects against a malicious server. For Tresorit, the paper notes that certificates are signed by Tresorit's own certification authority, so "an adversary with access to Tresorit's servers will be able to sign arbitrary certificates".
- **File names:** "None of the providers, except for Tresorit, have mechanisms to cryptographically bind file locations and file names to the contents".
- **Overall on Tresorit:** "Tresorit's design is mostly unaffected by our attacks due to a comparably more thoughtful design and an appropriate choice of cryptographic primitives." The researchers also pointed to "the absence of formal security analyses, the lack of freely-available source code, and the complex nature of the cryptographic design" as barriers to outside evaluation.

The paper records that the researchers notified Sync and pCloud on April 23, 2024, and that "As of 04.09.24, Sync and pCloud have yet to respond". After publication, both companies commented to BleepingComputer (October 20, 2024). Sync said the link-sharing issue "has already been fixed" and that it was "fast-tracking fixes for the remaining potential issues". pCloud said the findings concerned "theoretical attack scenarios" and that "some aspects of the report contain inaccuracies or are based on highly unrealistic conditions". The study examined the services as they were in 2024. We did not find a later public statement from Sync.com or pCloud, including on their own sites as read on December 25, 2026, confirming whether the remaining reported issues have since been fixed. Treat the findings as a reason to look for published audits and open-source code, not as proof that any current app is broken.

## Side-by-side comparison

*Disclosure: The pCloud link in this table is an affiliate link; other providers listed are not.*

| | [pCloud](https://partner.pcloud.com/r/160320#affiliate) | Proton Drive | Tresorit | Sync.com |
|---|---|---|---|---|
| Client-side (zero-knowledge) encryption by default? | No. Paid add-on (pCloud Encryption), Crypto folder only | Yes, all plans | Yes, all plans | Yes, by default, with caveats for some optional features and email password reset |
| File names encrypted client-side? | Only in the Crypto folder (terms say pCloud has no information "such as file names or file types" for encrypted content) | Yes, Proton says file and folder names are encrypted | Yes, "relevant file metadata" | Yes, "file meta data" per its GDPR privacy notice |
| Company jurisdiction | Switzerland (pCloud International AG) | Switzerland (Proton AG) | Swiss Post group; offices in Switzerland, Germany and Hungary | Canada (Ontario); US residents contract with a Delaware corporation |
| Choice of server region | Yes: EU (Luxembourg) or US (Dallas, Texas) | Not advertised as a user choice on the pages we read | Data residency options for Business and Enterprise; others assigned to Ireland | Data centers in Canada |
| Free tier | Up to 10 GB, no client-side encryption | 5 GB, client-side encrypted | 3 GB, client-side encrypted | 5 GB, client-side encrypted |
| Entry paid price (annual) | $49.99/year for 500 GB; add-on $49.99/year or $150 lifetime | $47.88/year for 200 GB (Drive Plus) | $67.10/year for 50 GB (Personal Lite) | $96/year for 2 TB (Personal 2TB), before first-year discount |
| Lifetime option | Yes, storage and add-on | No | No | No |
| Linux | Linux desktop app | CLI and web app; no desktop sync app found | Linux desktop app | WebDAV server for Linux |
| Open-source clients | Not stated on the pages we read | Yes, Proton says all its apps are open source | ETH Zurich researchers noted a lack of freely available source code | Not stated on the pages we read |
| Published third-party security review | ISO 27001:2013 listed; hacking challenge; no published crypto audit found | Securitum audit, published by Proton | ISO 27001:2022; yearly pentest summaries; ETH Zurich study | SOC 3 report published; SOC 2 on request; ETH Zurich study |

Prices are USD as displayed on December 25, 2026, before taxes.

## Which fits which reader

There is no single winner. These are trade-offs, not rankings.

- **You want client-side encryption without thinking about it.** Proton Drive, Tresorit and Sync.com encrypt by default on all plans. With pCloud, you must buy the add-on and remember to put sensitive files in the Crypto folder.
- **You want to spend nothing.** Proton Drive Free, Sync.com Free and Tresorit Basic include client-side encryption with 3 to 5 GB. Cryptomator on desktop or rclone crypt can add client-side encryption to a larger free tier you already have, including pCloud Free.
- **You already pay for Google Drive, OneDrive, Dropbox or iCloud.** Cryptomator or rclone crypt can protect selected folders there without moving providers. Check the mobile limits: Cryptomator's free mobile apps are read-only.
- **You use Linux.** pCloud and Tresorit offer Linux desktop apps. Sync.com offers a WebDAV server. Proton Drive offers a CLI and web app but, as of December 25, 2026, no official desktop sync client for Linux.
- **You care about open-source code and published audits.** Proton says its apps are open source and publishes a Securitum audit. Tresorit publishes pentest summaries and ISO certification, and the ETH Zurich study rated its cryptographic design well, while noting its code is not freely available.
- **You prefer a one-time payment.** pCloud sells lifetime plans, but its terms define lifetime as the account owner's lifetime or 99 years, whichever is shorter, and the service depends on the company continuing to operate. Adding client-side encryption means also buying pCloud Encryption.
- **Jurisdiction matters to you.** pCloud and Proton are Swiss companies; pCloud also lets you pick EU or US storage. Tresorit is part of Swiss Post, with customer data assigned to Ireland unless data residency options apply. Sync.com stores data in Canada, and US customers contract with its Delaware corporation.

Whatever service you choose, protect the account itself with a strong, unique password and two-factor authentication or a passkey. See [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/) and [free vs paid password managers](/articles/free-vs-paid-password-managers/). If you lose the passphrase for a client-side encrypted folder, the provider generally cannot recover it, as pCloud's terms state for its Crypto folder. If you are also choosing an email provider, our comparison of the [best private email providers](/articles/best-private-email-providers/) covers Fastmail, Proton Mail, Tuta and StartMail.

## FAQ

### Is pCloud zero-knowledge encrypted?

Not by default. Standard pCloud storage uses TLS in transit and server-side AES-256 encryption. Client-side, zero-knowledge encryption requires the paid pCloud Encryption add-on, and only files in the Crypto folder are encrypted that way.

### Which encrypted cloud storage services are free?

Proton Drive Free (5 GB), Sync.com Free (5 GB) and Tresorit Basic (3 GB) include client-side encryption. pCloud's free plan offers up to 10 GB but not client-side encryption. Cryptomator is free on desktop and can encrypt files stored in other clouds.

### Does Proton Drive have a Linux app?

As of December 25, 2026, Proton offers a command-line interface for Linux, macOS and Windows, plus the web app. Its roadmap mentions "ultimately a Linux client", but we found no official Linux desktop sync app.

### Is Sync.com zero-knowledge?

Sync.com says its core storage is end-to-end encrypted by default. Its terms say some optional features may involve server-side processing, and that an account with email-based password reset enabled "is not configured on a strictly zero-knowledge basis".

### Are lifetime cloud storage plans really lifetime?

pCloud's terms say a lifetime plan lasts "for the duration of the lifetime of the account owner or 99 years, whichever is shorter", and that accounts end if pCloud ceases operation. It is a long prepayment, not a guarantee.

### Does zero-knowledge encryption protect against a malicious provider?

Only if the design is sound. The 2024 ETH Zurich study found that a malicious server could attack the designs of several services that advertise end-to-end encryption, which is why published audits and open-source code matter.

*This article is educational and is not legal, financial, security or purchasing advice.*

## Sources

All sources accessed December 25, 2026.

- pCloud, [Pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html)
- pCloud, [pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage)
- pCloud, [Data regions](https://www.pcloud.com/data-regions)
- pCloud, [Security](https://www.pcloud.com/features/security)
- pCloud, [Terms and conditions](https://www.pcloud.com/terms_and_conditions)
- pCloud, [Download apps](https://www.pcloud.com/download-free-online-cloud-file-storage)
- pCloud Help center, [Plan Details](https://help.pcloud.com/article/plan-details)
- Proton, [Proton Drive](https://proton.me/drive)
- Proton, [Proton Drive pricing](https://proton.me/drive/pricing)
- Proton, [Proton Drive security](https://proton.me/drive/security)
- Proton, [Download Proton Drive](https://proton.me/drive/download)
- Proton, [Proton Drive roadmap](https://proton.me/drive/roadmap)
- Proton, [Open source](https://proton.me/community/open-source)
- Tresorit, [Personal pricing](https://tresorit.com/pricing/personal) (prices from the page's script data)
- Tresorit, [Business pricing](https://tresorit.com/pricing/business)
- Tresorit, [Tresorit Basic](https://tresorit.com/pricing/basic)
- Tresorit, [About us](https://tresorit.com/about-us)
- Tresorit, [Security](https://tresorit.com/security)
- Tresorit, [Data residency options](https://tresorit.com/features/data-residency-options)
- Tresorit, [Download](https://tresorit.com/download)
- Tresorit, [2026 pentest results](https://tresorit.com/blog/tresorit-s-security-put-to-the-test-again-2026-pentest-results) (December 18, 2026)
- Sync.com, [Pricing for individuals](https://www.sync.com/pricing-individual/)
- Sync.com, [Pricing for teams](https://www.sync.com/pricing/)
- Sync.com, [Free cloud storage](https://www.sync.com/free-cloud-storage/)
- Sync.com, [Terms of service](https://www.sync.com/terms/)
- Sync.com, [GDPR privacy notice](https://www.sync.com/privacy-policy-gdpr/)
- Sync.com, [SOC reports](https://www.sync.com/soc-report/) and [SOC 3 report (PDF)](https://www.sync.com/pdf/sync-privacy-whitepaper.pdf)
- Sync.com, [Trust Center](https://trust.sync.com/)
- Sync.com, [Introducing Sync on Linux](https://www.sync.com/blog/introducing-sync-for-linux-your-files-your-tools) (October 27, 2026)
- Sync.com, [Install](https://www.sync.com/install/)
- Cryptomator, [Home](https://cryptomator.org/), [Pricing](https://cryptomator.org/pricing/) and [Supported cloud services](https://docs.cryptomator.org/misc/supported-cloud-services/)
- Cure53, [Pentest report on the cryptographic implementation (PDF)](https://cryptomator.org/audits/2017-11-27%20crypto%20cure53.pdf) (2017)
- rclone, [Crypt](https://rclone.org/crypt/) and [Licence](https://rclone.org/licence/)
- Jonas Hofmann and Kien Tuong Truong, [End-to-End Encrypted Cloud Storage in the Wild: A Broken Ecosystem](https://eprint.iacr.org/2024/1616), ACM CCS 2024
- BleepingComputer, [Severe flaws in E2EE cloud storage platforms used by millions](https://www.bleepingcomputer.com/news/security/severe-flaws-in-e2ee-cloud-storage-platforms-used-by-millions/) (October 20, 2024; vendor statements)
