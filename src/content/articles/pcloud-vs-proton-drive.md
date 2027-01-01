---
title: "pCloud vs Proton Drive: Encryption, Lifetime Plans, Prices and Linux Compared"
seoTitle: "pCloud vs Proton Drive: Encryption, Price, Linux"
description: "pCloud vs Proton Drive: default encryption vs the paid Crypto folder, lifetime break-even math, Linux apps, Swiss jurisdiction and the ETH Zurich study."
slug: pcloud-vs-proton-drive
date: 2026-12-26
author: "ProofSift Research"
target_query: "pcloud vs proton drive"
category: "Privacy & Data Removal"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-26
draft: false
---

> This guide is research-based. It compares pCloud's and Proton Drive's own pricing, security, terms, download and roadmap pages, read on **December 25–26, 2026**, with the documentation for Cryptomator and rclone and a peer-reviewed 2024 academic cryptography study. We did not install, subscribe to, or test pCloud or Proton Drive; this comparison is based on published vendor documentation, pricing pages, security whitepapers, and peer-reviewed cryptographic research. Every feature, price and policy below is what the provider's own pages or the cited study say, not something we observed. Prices are in US dollars as displayed on those dates, before taxes; currency and VAT may vary by region, and prices change often, so check each provider's page before you pay.

## TL;DR

- **The core difference is what is encrypted by default.** Proton Drive encrypts every file and its name on your device before upload, on every plan including the free 5 GB plan. Standard pCloud storage is encrypted in transit and on pCloud's servers, with keys held by pCloud. Client-side ("zero-knowledge") encryption on pCloud requires the paid **pCloud Encryption** add-on ($49.99/year or $150 lifetime), and it protects **only files placed in the Crypto folder**.
- **Try free options first if privacy is the goal.** Proton Drive Free (5 GB) includes end-to-end encryption. If you already pay for iCloud, Google Drive, OneDrive or standard pCloud, Cryptomator (free on desktop) or rclone's `crypt` remote can encrypt files before they are uploaded, at no extra cost on desktop.
- **Lifetime plans are a long prepayment, not forever.** pCloud's terms say a lifetime plan lasts "for the duration of the lifetime of the account owner or 99 years, whichever is shorter", and that accounts end if pCloud ceases operation. Proton Drive has no lifetime option.
- **Break-even, before taxes:** pCloud Premium 500 GB lifetime ($219) costs the same as about 4.4 years of the annual plan ($49.99). Adding lifetime Encryption ($150) brings the total to $369, about 3.7 years of the $99.98 annual cost of both. Against Proton Unlimited (500 GB, $119.88/year), $369 equals about 3.1 years.
- **Linux:** pCloud offers a Linux desktop app. Proton Drive offers a command-line interface (launched June 9, 2026) and its web app; as of December 26, 2026, we found no official Proton Drive desktop sync app for Linux.
- **Research findings:** a 2024 ETH Zurich study presented at ACM CCS 2024 found that a malicious server could attack pCloud's client-side encryption design, including injecting files into a user's storage. pCloud told BleepingComputer the findings concerned "theoretical attack scenarios". Proton Drive was not among the five services studied.
- **Neither is the right fit for everyone.** Proton Drive suits readers who want end-to-end encryption everywhere by default and open-source apps. pCloud suits readers who mainly want low-cost storage or a one-time payment, a Linux desktop app, or a choice of EU or US data region, and who will pay for and use the Crypto folder for sensitive files.

## Quick comparison

*Disclosure: The pCloud link in this table is an affiliate link; Proton Drive is not.*

| | pCloud | Proton Drive |
|---|---|---|
| Official site | [pCloud](https://partner.pcloud.com/r/160320#affiliate) | [Proton Drive](https://proton.me/drive) |
| End-to-end (client-side) encryption by default? | No. Standard folders use TLS in transit and server-side AES-256 | Yes, on all plans including Free |
| Client-side encryption coverage | Only files in the Crypto folder, with the paid pCloud Encryption add-on | All files, plus file and folder names, per Proton |
| Free tier | Up to 10 GB (2 GB at sign-up), no client-side encryption | 5 GB, end-to-end encrypted |
| Entry paid price (annual billing) | Premium 500 GB: $49.99/year; Encryption add-on: $49.99/year | Drive Plus 200 GB: $47.88/year |
| Lifetime option | Yes, for storage and for the add-on | No |
| Company jurisdiction | Switzerland (pCloud International AG, Baar) | Switzerland (Proton AG, Geneva) |
| Choice of server region | Yes: EU (Luxembourg) or US (Dallas, Texas) | Not advertised as a user choice on the pages we read |
| Linux | Linux desktop app | CLI and web app; no official desktop sync app found |
| Open-source clients | Not stated on the pages we read | Yes, Proton says all its apps and encryption libraries are open source |
| Published third-party security review | ISO 27001:2013 listed; public hacking challenge; no published crypto audit found | Securitum audit, published by Proton |
| In the 2024 ETH Zurich study? | Yes; design flaws reported | No |

Prices are USD as displayed on December 25–26, 2026, before taxes.

For a wider comparison that also covers Tresorit and Sync.com, see our guide to the [best encrypted cloud storage](/articles/best-encrypted-cloud-storage/).

## Encryption and threat model: default end-to-end encryption vs a paid Crypto folder

### What "encrypted" means in each service

Cloud storage can be encrypted in two different ways. With **server-side encryption**, files travel over an encrypted connection and are stored encrypted, but the provider holds the keys. With **client-side (end-to-end) encryption**, files are encrypted on your device with a key the provider says it never receives.

**pCloud by default: server-side.** pCloud's pricing page says it uses "TLS/SSL channel protection and 256-bit AES encryption" ([pCloud pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html)). Its data regions page says pCloud "employs 256-bit AES encryption during and after file transfers" and that "you can enable client-side encryption for enhanced security" ([pCloud data regions](https://www.pcloud.com/data-regions)). pCloud's security page lists "End-to-end encryption" with "4096-bit RSA & 256-bit AES encryption", but the same site describes client-side encryption as something you enable through pCloud Encryption, so readers should not assume standard folders are end-to-end encrypted ([pCloud security](https://www.pcloud.com/features/security)).

**pCloud Encryption: client-side, Crypto folder only.** pCloud describes the add-on as client-side encryption: "your data is encrypted before it is uploaded". Enabling it "adds a Crypto folder to your account, so you have the freedom to store both client-side and server-side encrypted files". Its own instructions say: "Drop files into the Crypto folder and they're instantly client-side encrypted" ([pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage.html)). Files outside the Crypto folder stay server-side encrypted. The terms, which use the older name "pCloud Crypto", say that for content in the Crypto folder pCloud has "absolutely no information about the content users store in their accounts, such as file names or file types", and that "pCloud has no access to user's Passphrase, and once lost, it can never be restored" ([pCloud terms](https://www.pcloud.com/terms_and_conditions.html)).

**Proton Drive: end-to-end by default.** Proton says: "We encrypt your files, their names, and more right on your device before they're uploaded to the cloud." Its security page says no one, "not even Proton, can access your files and folders or see their names without your permission". Proton Drive uses the OpenPGP standard and elliptic-curve cryptography (Curve25519), splits large files into 4 MB chunks where "Each chunk is signed with a hash to prevent removal or reordering", and uses digital signatures "to verify the authenticity of your files and folders" ([Proton Drive security](https://proton.me/drive/security)). There is no separate encryption add-on and no special folder to remember.

### What the provider can still do

Because pCloud holds the keys to standard folders, it can technically read files stored there. Its terms say pCloud "has no obligation to monitor your access to or use of the Site or Services or to review or edit any User Content, but has the right to do so for the purpose of operating the Site or Services, to ensure your compliance with these Terms, or to comply with the applicable law", and that it may remove or disable access to content it considers objectionable. The terms also say pCloud may "terminate any user's right to access the Site or Services at any time, in our discretion", and that if an account is terminated under that section, "you will not receive any refund of any fees paid" ([pCloud terms](https://www.pcloud.com/terms_and_conditions.html)). Files in the Crypto folder are different, because pCloud says it cannot decrypt them.

Proton's Drive page describes its storage as having "no ads, no AI training, no scanning" ([Proton Drive](https://proton.me/drive)). End-to-end encryption limits what any provider can see, but it does not protect files on a device that is already unlocked or infected, and it does not protect an account whose password is stolen and that has no second factor.

### Threat models compared

| Threat | Standard pCloud folders | pCloud Crypto folder | Proton Drive |
|---|---|---|---|
| Stolen server disk | Protected by server-side encryption | Protected by client-side encryption | Protected by client-side encryption |
| Provider staff, or a legal demand for file contents | pCloud holds the keys | pCloud says it cannot decrypt | Proton says it cannot decrypt |
| Provider reviewing content under its terms | Possible, since pCloud holds the keys | pCloud says it has no information about contents | Proton says it cannot see files or names |
| Malicious or compromised server tampering with files | Not a zero-knowledge design | ETH Zurich (2024) reported attacks; see below | Not studied by ETH Zurich; Proton describes signed chunks and signatures |

## Pricing and lifetime break-even math

### pCloud prices

| pCloud plan | Monthly | Annual | Lifetime (one-time) |
|---|---|---|---|
| Premium 500 GB | $4.99 | $49.99 | $219 |
| Premium Plus 2 TB | $9.99 | $99.99 | $499 |
| Ultra 10 TB | $29.99 | $299.99 | $1,499 |
| pCloud Encryption add-on | $4.99 | $49.99 | $150 |

Sources: [pCloud pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html), [pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage.html). pCloud also sells Family lifetime plans for up to 5 users. As of January 1, 2027, the [pCloud Family](https://www.pcloud.com/family) page lists Family 2 TB for $749 and Family 10 TB for $1,849, and does not say whether pCloud Encryption is included. *Updated January 1, 2027: this page previously listed older Family prices and a "3in1 Bundle" that pCloud no longer shows.* pCloud's terms say fees are exclusive of VAT and similar taxes.

### Proton Drive prices

| Plan | Storage | Price (annual billing) |
|---|---|---|
| Proton Free | 5 GB | $0 |
| Drive Plus | 200 GB | $47.88 billed every 12 months (shown as $3.99/month) |
| Proton Unlimited | 500 GB, plus other Proton services | $119.88 billed every 12 months (shown as $9.99/month) |
| Proton Duo | 2 TB, up to 2 users | $179.88 billed every 12 months |
| Proton Family | 3 TB, up to 6 users | $299.88 billed every 12 months |

Source: [Proton Drive pricing](https://proton.me/drive/pricing). Proton's pricing page lists no lifetime plan. Drive Plus and Unlimited showed a discount against a higher crossed-out monthly figure; the billing line gives the annual amount.

### What "lifetime" means in pCloud's terms

pCloud's terms define it precisely: "A lifetime plan is in effect for the duration of the lifetime of the account owner or 99 years, whichever is shorter." The same terms say pCloud may change or discontinue services, and that "If pCloud ceases operation, your account will be terminated", with no refund of fees paid if an account is terminated under that section ([pCloud terms](https://www.pcloud.com/terms_and_conditions.html)). A lifetime plan is therefore a long-term prepayment that depends on the company continuing to operate and on the account staying in good standing under the terms.

### Break-even calculations

Break-even is the one-time price divided by the yearly price. It assumes prices stay the same, ignores taxes, and ignores the time value of money.

| Comparison | One-time cost | Yearly cost | Break-even |
|---|---|---|---|
| pCloud Premium 500 GB lifetime vs annual | $219 | $49.99 | 4.4 years |
| pCloud Premium Plus 2 TB lifetime vs annual | $499 | $99.99 | 5.0 years |
| pCloud Ultra 10 TB lifetime vs annual | $1,499 | $299.99 | 5.0 years |
| pCloud Encryption lifetime vs annual | $150 | $49.99 | 3.0 years |
| pCloud Premium 500 GB + Encryption, lifetime vs annual | $369 | $99.98 | 3.7 years |
| pCloud Premium Plus 2 TB + Encryption, lifetime vs annual | $649 | $149.98 | 4.3 years |
| pCloud Premium 500 GB + Encryption lifetime vs Proton Unlimited (500 GB) | $369 | $119.88 | 3.1 years |
| pCloud Premium 500 GB + Encryption lifetime vs Proton Drive Plus (200 GB) | $369 | $47.88 | 7.7 years |

How to read this:

- **Storage is not the same across rows.** Drive Plus gives 200 GB, so comparing it with 500 GB of pCloud flatters pCloud on capacity. Unlimited gives 500 GB but also includes Proton VPN, Mail, Calendar and Pass, so part of its price pays for services pCloud does not bundle.
- **Without the add-on, pCloud is not end-to-end encrypted.** A pCloud lifetime plan alone is cheaper, but it does not give you the client-side encryption Proton Drive includes by default.
- **Cost over time, client-side encryption included.** Over 5 years, pCloud Premium 500 GB plus Encryption costs $369 lifetime, or $499.90 if paid annually. Proton Unlimited costs $599.40 and Drive Plus $239.40. Over 10 years, the same pCloud lifetime bundle is still $369, the annual pCloud combination is $999.80, Unlimited is $1,198.80 and Drive Plus is $478.80. These figures only hold if pCloud keeps operating and prices do not change.

## Platforms, sync, Linux and collaboration

**Desktop and mobile.** pCloud's download page lists apps for Windows, macOS, Linux, iOS and Android ([pCloud downloads](https://www.pcloud.com/download-free-online-cloud-file-storage)). Proton's download page lists desktop apps for Windows and macOS, mobile apps for iOS and Android, a web app, and the command-line interface: "Download the Proton Drive CLI (command-line interface) for Linux, macOS, or Windows" ([Proton Drive download](https://proton.me/drive/download)).

**Linux.** Proton's roadmap records the CLI launch on June 9, 2026, and says it lets users "upload and download files, manage folders, handle sharing and invitations, and automate Drive workflows from scripts, backup jobs, or cron" ([Proton Drive roadmap](https://proton.me/drive/roadmap)). Proton's autumn and winter 2026 roadmap, published October 15, 2026, says: "We are working towards releasing a beta of the official Proton Drive app for Linux. The initial launch will likely consist of our headless daemon mode only" ([Proton roadmap blog](https://proton.me/blog/2026-autumn-winter-roadmaps)). As of December 26, 2026, Proton's download page still lists desktop apps only for Windows and macOS, so Linux users of Proton Drive have the CLI and the web app. Unofficial community clients exist, but they are not made by Proton. pCloud offers a Linux desktop app.

**Sync.** pCloud's pricing page says you can "Automatically keep your files in sync across all your devices" and "Work on files without taking up local storage space". Proton's download page says that in its Windows app, "files sync automatically". We did not test either sync client.

**Collaboration and sharing.** pCloud advertises password-protected links, shared folders, file requests and built-in editors (pCloud Docs) ([pCloud pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html)). Its help center says users can "only directly collaborate on shared folders stored in the same data region" ([pCloud data regions help](https://help.pcloud.com/article/data-region-commitments)). For the Crypto folder, pCloud's help FAQ, as captured by the Wayback Machine on December 15, 2025 and shown in search results dated 2026, says: "Sharing files from the Crypto folder is an option that's currently available for only for members of pCloud Business." The live help URL redirected to the help center home page when we checked on December 26, 2026, so confirm this before relying on it. The 2024 ETH Zurich paper also noted that "pCloud does not support sharing encrypted files" at the time of the study.

Proton says it supports "end-to-end encrypted file sharing", with password protection and expiry dates for links, and its plans include Proton Docs and Sheets for collaborative documents and spreadsheets ([Proton Drive security](https://proton.me/drive/security), [Proton Drive pricing](https://proton.me/drive/pricing)). Drive Plus lists "10 years to recover previous file versions"; pCloud's pricing page says you can "Recover your data from up to 30 days ago".

**Jurisdiction and data location.** Both companies are Swiss. pCloud's terms say it is operated by pCloud International AG, "a company registered in Switzerland", with its registered office in Baar, and that disputes are governed by Swiss law, except for EU users located outside Switzerland ([pCloud terms](https://www.pcloud.com/terms_and_conditions.html)). pCloud lets you choose where data is stored: "European Union, Luxembourg" or "United States, Dallas, Texas", and changing region later costs a one-time fee of $19.99 ([pCloud data regions](https://www.pcloud.com/data-regions)). Proton says it is "based in Switzerland, so your files benefit from some of the world's strictest privacy laws, keeping out of US and UK jurisdiction" ([Proton Drive](https://proton.me/drive)). The European Commission lists Switzerland among the countries it has recognised as providing adequate data protection, which allows personal data to flow from the EU to Switzerland without extra safeguards ([European Commission adequacy decisions](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)). Choosing the US region on pCloud places data under US jurisdiction for storage location purposes, which some readers may weigh differently.

## The ETH Zurich CCS 2024 study and other security evidence

In October 2024, researchers from ETH Zurich published "End-to-End Encrypted Cloud Storage in the Wild: A Broken Ecosystem" at ACM CCS 2024. They analyzed five services, "namely Sync, pCloud, Icedrive, Seafile, and Tresorit", in "the setting of a malicious server", and reported "severe cryptographic vulnerabilities in four of them" ([paper](https://eprint.iacr.org/2024/1616)).

**What it found about pCloud.** The paper describes unauthenticated key material: in Sync and pCloud, "the adversary can exploit the absent authentication of public-key encrypted ciphertexts to inject adversary-controlled keys, which the client will use to encrypt their data". It adds that "in pCloud, the adversary can abuse the unauthenticated symmetric encryption scheme to overwrite parts of the private key", so that an attacker-controlled key "will be used to encrypt all files uploaded from that point onwards". On integrity, the researchers wrote that "a malicious server is able to insert arbitrary files into the user's storage", and that the server "can substitute an existing file's contents with arbitrary data". They also found that file names were not cryptographically bound to file contents: "None of the providers, except for Tresorit, have mechanisms to cryptographically bind file locations and file names to the contents". These attacks assume a server that actively misbehaves, for example one controlled by an attacker.

**Vendor responses.** The paper records that the researchers notified pCloud on April 23, 2024, and that "As of 04.09.24, Sync and pCloud have yet to respond". After publication, pCloud told BleepingComputer (October 20, 2024) that it was "aware of recent research discussing theoretical attack scenarios", that "these findings do not compromise the actual security of your files", and that "some aspects of the report contain inaccuracies or are based on highly unrealistic conditions that do not reflect real-world threats" ([BleepingComputer](https://www.bleepingcomputer.com/news/security/severe-flaws-in-e2ee-cloud-storage-platforms-used-by-millions/)). The study examined the services as they were in 2024. As in our [encrypted cloud storage guide](/articles/best-encrypted-cloud-storage/), we did not find a later public statement from pCloud confirming whether the reported issues have since been fixed.

**Proton Drive** was not among the five services examined, so the study says nothing about its design, good or bad. Proton says it has "made all our apps and encryption libraries open source" and that "Proton Drive has been audited by Securitum, a leading European security auditor. We always publish these audit reports" ([Proton Drive security](https://proton.me/drive/security), [Proton open source](https://proton.me/community/open-source)).

**pCloud's own evidence.** pCloud's security page lists ISO 27001:2013 certifications. For its client-side encryption, pCloud points to "The pCloud Encryption challenge": a hacking challenge with a "$100,000" award, "2860" participants, "180" days and "0" hacks ([pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage.html)). A public challenge is not the same as a published third-party audit report. We did not find a published third-party audit report of pCloud Encryption's cryptographic design on pCloud's site.

**Post-quantum notes.** A pCloud blog post dated December 7, 2026 says pCloud Encryption "Uses RSA 4096 and is likely not affected" by recent concerns, and that pCloud aims "to migrate it by the end of 2027" ([pCloud blog](https://blog.pcloud.com/pcloud-post-quantum-cryptography/)). Proton's roadmap records a June 2026 cryptography update to an "updated OpenPGP encryption scheme". For background, see [quantum computing and encryption](/articles/quantum-computing-and-encryption/) and [whether AI can break encryption](/articles/can-ai-break-encryption/).

## Free alternatives first: add encryption to storage you already have

If your goal is that your cloud provider cannot read your files, you may not need to buy either service.

- **Cryptomator** creates an encrypted vault inside a folder that your existing cloud app syncs, and says it "encrypts both files and filenames with AES and 256 bit key length" ([Cryptomator](https://cryptomator.org/)). Its pricing page says it is "free to use on Windows, macOS, Linux, iOS, and Android", but "the free versions on iOS and Android are read-only". Full mobile access is a one-time purchase per platform, listed at €29.99 ([Cryptomator pricing](https://cryptomator.org/pricing/)). This works over iCloud, Google Drive, OneDrive or standard pCloud. For pCloud, Cryptomator's documentation notes: "WebDAV access is disabled when 2FA is enabled. Requires a paid plan" ([Cryptomator docs](https://docs.cryptomator.org/misc/supported-cloud-services/)).
- **rclone crypt** is a free, open-source command-line option. Its `crypt` remote "wraps another remote" and adds encryption that rclone says "makes it safe to keep your data in a location you do not trust"; file and directory names "are also encrypted by default" ([rclone crypt](https://rclone.org/crypt/)).
- **Proton Drive Free** gives 5 GB with end-to-end encryption at no cost. pCloud's free plan gives up to 10 GB but no client-side encryption ([pCloud plan details](https://help.pcloud.com/article/plan-details)).

The trade-off is convenience: a separate encryption layer adds setup and can limit previews, search and sharing compared with a service that encrypts natively.

## Who should pick which

There is no single winner. These are trade-offs, not rankings.

- **You want end-to-end encryption on every file without extra steps or cost.** Proton Drive encrypts all files and names by default, including on the free plan.
- **You mainly want cheap storage or a one-time payment, and only some files are sensitive.** pCloud's lifetime plans can cost less over several years, and the Crypto folder can protect selected files if you buy pCloud Encryption and use it consistently.
- **You use Linux and want a desktop sync app.** pCloud offers a Linux desktop app. Proton Drive offers a CLI and web app, with a Linux beta planned but not released as of December 26, 2026.
- **You want open-source apps and a published audit.** Proton says its apps are open source and publishes a Securitum audit. pCloud points to ISO certification and its hacking challenge.
- **You want to choose EU or US storage.** pCloud offers that choice. Proton does not advertise a user choice of region on the pages we read.
- **You share encrypted files with other people.** Check current sharing limits for pCloud's Crypto folder; Proton supports end-to-end encrypted sharing links.
- **You already pay for cloud storage.** Cryptomator or rclone crypt may meet the privacy goal without a new subscription.

If you also want a private email provider, see our comparison of the [best private email providers](/articles/best-private-email-providers/). For a direct comparison of Proton's email with Fastmail, covering encryption, mail apps, aliases, jurisdiction and prices, see [Proton Mail vs Fastmail](/articles/proton-mail-vs-fastmail/). Whatever you choose, protect the account with a strong, unique password and two-factor authentication, and keep your own backup: if you lose a client-side encryption passphrase, the provider generally cannot recover it.

## FAQ

### Is pCloud end-to-end encrypted?

Not by default. Standard pCloud storage uses TLS in transit and server-side AES-256 encryption. Client-side encryption requires the paid pCloud Encryption add-on ($49.99/year or $150 lifetime), and only files in the Crypto folder are encrypted that way.

### Is Proton Drive end-to-end encrypted by default?

Yes. Proton says files, their names and more are encrypted on your device before upload, on all plans including the free 5 GB plan.

### Are pCloud lifetime plans really lifetime?

pCloud's terms say a lifetime plan lasts "for the duration of the lifetime of the account owner or 99 years, whichever is shorter", and that accounts end if pCloud ceases operation. It is a long prepayment, not a guarantee.

### Does Proton Drive have a Linux app?

As of December 26, 2026, Proton offers a command-line interface for Linux, macOS and Windows, launched June 9, 2026, plus the web app. Its October 2026 roadmap describes a planned Linux beta, likely a headless sync daemon first; we found no official Linux desktop sync app.

### What did the ETH Zurich study find about pCloud?

The 2024 ACM CCS paper found that a malicious server could exploit unauthenticated key material in pCloud's client-side encryption and "insert arbitrary files into the user's storage". pCloud responded that the findings concerned "theoretical attack scenarios". Proton Drive was not studied.

*This article is educational and is not legal, financial, security or purchasing advice.*

## Sources

All sources read December 25–26, 2026.

- pCloud, [Pricing](https://www.pcloud.com/cloud-storage-pricing-plans.html)
- pCloud, [pCloud Encryption](https://www.pcloud.com/encrypted-cloud-storage.html)
- pCloud, [Data regions](https://www.pcloud.com/data-regions)
- pCloud, [Security](https://www.pcloud.com/features/security)
- pCloud, [Terms and conditions](https://www.pcloud.com/terms_and_conditions.html)
- pCloud, [Download apps](https://www.pcloud.com/download-free-online-cloud-file-storage)
- pCloud, [Post-quantum cryptography blog post](https://blog.pcloud.com/pcloud-post-quantum-cryptography/) (December 7, 2026)
- pCloud Help center, [Plan Details](https://help.pcloud.com/article/plan-details) and [Data regions](https://help.pcloud.com/article/data-region-commitments)
- pCloud Help center, "Can encrypted files be shared with other users?" ([Wayback Machine capture, December 15, 2025](https://web.archive.org/web/20251215082753/https://www.pcloud.com/help/how-to-encrypt-files-and-data/can-encrypted-files-be-shared-with-other-users))
- Proton, [Proton Drive](https://proton.me/drive)
- Proton, [Proton Drive pricing](https://proton.me/drive/pricing)
- Proton, [Proton Drive security](https://proton.me/drive/security)
- Proton, [Download Proton Drive](https://proton.me/drive/download)
- Proton, [Proton Drive roadmap](https://proton.me/drive/roadmap)
- Proton, [Product roadmaps for autumn and winter 2026](https://proton.me/blog/2026-autumn-winter-roadmaps) (October 15, 2026)
- Proton, [Open source](https://proton.me/community/open-source)
- European Commission, [Adequacy decisions](https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en)
- Cryptomator, [Home](https://cryptomator.org/), [Pricing](https://cryptomator.org/pricing/) and [Supported cloud services](https://docs.cryptomator.org/misc/supported-cloud-services/)
- rclone, [Crypt](https://rclone.org/crypt/)
- Jonas Hofmann and Kien Tuong Truong, [End-to-End Encrypted Cloud Storage in the Wild: A Broken Ecosystem](https://eprint.iacr.org/2024/1616), ACM CCS 2024
- BleepingComputer, [Severe flaws in E2EE cloud storage platforms used by millions](https://www.bleepingcomputer.com/news/security/severe-flaws-in-e2ee-cloud-storage-platforms-used-by-millions/) (October 20, 2024; vendor statements)
