---
title: "Best Private Email Providers: Fastmail, Proton Mail, Tuta and StartMail Compared"
seoTitle: "Best Private Email Providers: Fastmail, Proton & Tuta"
description: "Fastmail, Proton Mail, Tuta and StartMail compared on encryption, what stays readable, IMAP support, jurisdiction, free tiers and prices."
slug: best-private-email-providers
date: 2026-12-25
updated: 2027-01-01
author: "ProofSift Research"
target_query: "best private email providers"
category: "Privacy & Data Removal"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-25
draft: false
---

> This guide is research-based. It compares the official websites, pricing pages, security and encryption documentation, privacy policies, terms and transparency reports of Fastmail, Proton Mail, Tuta and StartMail, plus email standards documents, all read on **December 25, 2026**. We did not sign up for, send mail through, or test any provider ourselves. Every feature, limit and price below is what the provider's own pages say. Prices are shown in the currency each provider displayed; currency and VAT may vary by region, and prices change often, so check the provider's page before you pay.

## TL;DR

- **There is no single best private email provider.** The four services make different trade-offs between encryption, compatibility with standard mail apps, jurisdiction and price. The right choice depends on what you want to protect and from whom.
- **Email has limits no provider can remove.** When you email someone on Gmail or Outlook without PGP or password protection, that provider receives a readable copy. Sender and recipient addresses are needed to deliver every message, subject lines are readable by the provider unless that provider encrypts them end-to-end (Tuta says it does; Proton says subject lines are "encrypted, but not end-to-end encrypted"), and transport encryption between mail servers is opportunistic unless both sides enforce it.
- **Encryption differs more than the marketing suggests.** Proton Mail and Tuta store mail so that only the account holder can decrypt it. Tuta also encrypts subject lines end-to-end. Fastmail encrypts data in transit and on disk but says its systems must process unencrypted data, for example to build search indexes. StartMail stores mail in an encrypted "User Vault" that is opened when you log in, and its technical white paper says its OpenPGP operations "take place server-side".
- **Free options exist.** Proton Free (1 GB, 1 email address) and Tuta Free (1 GB) both include end-to-end encryption between users of the same service. Fastmail and StartMail have no permanent free plan; they offer trials of up to 30 days and 7 days.
- **Entry paid annual prices, read on December 25, 2026:** Tuta Revolutionary €3 a month paid yearly (about €36 a year, including taxes), Proton Mail Plus $47.88 a year, StartMail Personal $59.88 a year (including VAT), and Fastmail Individual $60 for 12 months (tax-exclusive).
- **Standard mail apps:** Fastmail and StartMail support IMAP and SMTP directly. Proton Mail needs the Proton Mail Bridge desktop app, which requires a paid plan. Tuta does not offer IMAP.
- **Deciding between two of them?** Our [Proton Mail vs Fastmail comparison](/articles/proton-mail-vs-fastmail/) looks at encryption, desktop mail apps, search, aliases, jurisdiction and prices for those two.

## What "private email" can and cannot do

Before comparing providers, it helps to separate three different things that "private" can mean:

1. **No ads and no scanning for advertising.** All four providers present themselves as ad-free. Fastmail, for example, says: "we have no split loyalties, no mining of your personal data, no sharing it with third parties, and no ads, ever."
2. **Encryption in transit and at rest.** Connections are encrypted, and stored data sits on encrypted disks. The provider can still read the mail, because it holds the keys or processes the messages.
3. **End-to-end or zero-access encryption.** Messages are encrypted so that only the sender and recipient, or only the account holder, can decrypt them. Proton describes zero-access encryption as protecting stored data "in a way that prevents the service provider and any third parties from accessing its contents."

A paid, ad-free provider gives you the first. Only some designs give you the third, and even then only for some messages.

### Limits that apply to every email provider

- **The other side keeps a copy.** Proton's support page says that mail sent from Proton to non-Proton users is end-to-end encrypted only if the password-protected option is used. Otherwise it is "encrypted with TLS if the non-Proton Mail mail server supports it", and "Gmail, Yahoo, Hotmail, and others will be able to read these messages and hand them over." The same applies in reverse: mail sent to you from Gmail is readable by Gmail, whatever your own provider does.
- **Metadata travels with the message.** Email addresses of senders and recipients are needed to deliver mail. Tuta, which encrypts more of a message than the others, says: "The only data that is not encrypted in a Tuta email are the email addresses and the date of an email sent or received."
- **Transport encryption is opportunistic.** SMTP servers can upgrade a connection to TLS, but RFC 8461 notes that opportunistic encryption alone leaves room for "downgrade or interception attacks" by an attacker who can interfere with the connection. MTA-STS lets a domain require TLS, but only when both sides support it. Fastmail says it encrypts connections to other servers "whenever the other server supports it", and its help page adds that mail "may have to pass over the internet in an unencrypted form".
- **Legal requests still happen.** Each provider publishes figures on requests from authorities. Encryption can limit what content a provider is able to hand over, but account details and metadata may still exist.

### Free options first

- **Proton Free:** $0, 1 GB storage and 1 email address, with a send limit of 150 messages a day. Proton's support page says password-protected emails are "available on all Proton Mail plans, including Proton Free."
- **Tuta Free:** €0, 1 GB storage, one calendar and 3 labels. Tuta's terms say it may terminate a free account that "was not used for at least six months."
- **Free alias services:** If your main goal is to stop giving out your real address, a free alias service can forward mail to whatever inbox you already use. SimpleLogin's pricing page lists a Free plan with 10 aliases, and addy.io lists a Free plan with "Unlimited standard aliases" and "10 active shared domain aliases".
- **Free PGP tools:** GnuPG describes itself as "a complete and free implementation of the OpenPGP standard". PGP can encrypt message content between two people who both use it, whichever providers they use, but it does not hide subject lines, and both people have to manage keys.
- **Trials instead of free plans:** Fastmail offers a trial of "up to 30 days" with no credit card required, and StartMail offers a 7-day trial but asks for payment details at sign-up.

## Encryption architecture compared

*Disclosure: The Fastmail link in this table is an affiliate link; other providers listed are not.*

| | [Fastmail](https://join.fastmail.com/proofsift-home#affiliate) | Proton Mail | Tuta | StartMail |
|---|---|---|---|---|
| End-to-end encryption between its own users | No. Fastmail says: "We don't offer end-to-end encryption in our own apps" | Yes, automatic | Yes, automatic | Only if OpenPGP is set up; OpenPGP operations in webmail run on the server |
| Encrypted mail to outside recipients | Via PGP or S/MIME in third-party apps | Password-protected emails, or PGP | Password-protected emails | OpenPGP, or password-protected messages |
| Storage | Encrypted disk volumes; systems process unencrypted data for search and notifications | Zero-access encryption | End-to-end encrypted mailbox | Encrypted "User Vault"; inbox is encrypted when logged out |
| Subject lines | Not end-to-end encrypted | "encrypted, but not end-to-end encrypted" | Encrypted end-to-end | Not described as end-to-end encrypted |
| Standard mail protocols | IMAP, POP, SMTP, JMAP, CalDAV, CardDAV | IMAP/SMTP through Proton Mail Bridge (paid plans) | No IMAP | IMAP/SMTP |
| PGP support | In third-party apps | Yes | No | Yes, built into webmail |
| Company and servers | Australian company; servers in the USA and the Netherlands | Swiss company | German company; servers in Germany | Dutch company; servers in the Netherlands |
| Free tier | No; trial up to 30 days | Yes, 1 GB | Yes, 1 GB | No; 7-day trial |
| Entry paid annual price | $60 for 12 months (Individual) | $47.88 a year (Mail Plus) | €3 a month paid yearly (Revolutionary) | $59.88 a year (Personal) |
| Custom domains | Included on Individual | Mail Plus: 1; Unlimited: 3 | Revolutionary: 3; Legend: 10 | Personal: one custom domain |
| Published third-party security review | Bug bounty program; no published audit report found | Third-party audits of apps; SOC 2 Type II | SySS GmbH penetration test; TutaCrypt security proof | White paper mentions third-party auditors; no public report found |

The sections below explain each row.

## Fastmail

**Who runs it and where data sits.** Fastmail Pty Ltd is "headquartered in Melbourne, Australia". Its help page on data residency says: "Fastmail is an Australian company, subject to Australian law. Whether your data is stored in the US or EU, we will respond the same way to lawful requests from relevant authorities." Customers can choose US or EU data residency. With the EU option, "the primary copy of your data will be stored on our Amsterdam servers", but a replica stays on US servers, and "Backups, logs, and debug systems are all based in the US." The servers are in Philadelphia, St. Louis and Amsterdam.

**Encryption.** Fastmail advertises "robust encryption of your data both in transit and at rest." Its security help page is candid about the limits: "To provide the services we offer, it is necessary for our computer systems to process unencrypted and unobfuscated data (for example: to build the search indexes which allow fast message retrieval, or to push alarm notifications for calendar events)." Data is stored "on encrypted disk volumes, including backups", although the same page says some system log data is temporarily stored on unencrypted disks. On end-to-end encryption, Fastmail says it does not offer it in its own apps, and that customers who want it "can use PGP or s/mime in many popular 3rd party apps." It also says it is not HIPAA compliant, because HIPAA compliance includes "mandated end-to-end encryption, which we do not provide."

**Staff access.** Fastmail says some employees can access customer data, that access requires a request with a justification, and that "All such access is logged and audited."

**Standard protocols.** Fastmail supports IMAP, POP and SMTP for third-party clients, and its developer page says mail can be accessed via "JMAP, IMAP, or POP" and sent via "JMAP or SMTP." Contacts use CardDAV and calendars use CalDAV. Connections from external clients need an app password.

**Aliases.** Masked Email creates unique generated addresses that forward to your inbox and can be disabled if they start receiving spam. Fastmail documents connecting Masked Email to 1Password and to Bitwarden.

**Price and terms.** On the US pricing page, Individual is $6 a month, or $5 a month paid yearly ($60 for 12 months), with 60 GB total storage. Duo is $96 for 12 months and Family (up to 6 people) is $132 for 12 months. Fastmail says "All prices are tax-exclusive." The trial lasts up to 30 days. On refunds, the terms say Fastmail "may choose to make a refund of prepaid fees for the Services at its sole discretion" and has no obligation to refund.

**Security reviews and transparency.** Fastmail runs a bug bounty program and says it performs "regular internal audits". It says it has "not pursued formal certification" for SOC. We did not find a published third-party security audit report on the Fastmail pages we read. Its transparency report lists 16 valid data access requests in 2025, of which 5 were actioned.

## Proton Mail

**Who runs it and where data sits.** Proton is "incorporated and headquartered in Switzerland". Its transparency report says Proton "may be legally compelled to disclose certain user information to Swiss authorities" and rejects requests from foreign authorities that do not come through Swiss channels. It reports 9,301 legal orders for Proton Mail in 2025, of which 8,313 were complied with. Proton's privacy policy says: "Under no circumstances can Proton decrypt end-to-end encrypted content and disclose decrypted copies."

**Encryption.** Proton says emails between Proton Mail users are always end-to-end encrypted. Mail to non-Proton users is end-to-end encrypted if password-protected emails are used, and Proton supports PGP for receiving end-to-end encrypted mail from outside users. All messages in the mailbox "are stored with zero-access encryption."

**What is not end-to-end encrypted.** Proton's support page says: "Subject lines and recipient/sender email addresses are encrypted, but not end-to-end encrypted." Proton's zero-access page also explains that mail arriving from Gmail can be read briefly by Proton's servers before it is encrypted with the recipient's public key.

**IP logs.** Proton's privacy policy says that by default it does not keep permanent IP logs, but IP logs "may be kept temporarily to combat abuse and fraud".

**Desktop mail apps.** Proton Mail Bridge "lets you add your Proton Mail account to your favorite email client via IMAP/SMTP by creating a local email server on your computer." It "is available only with a paid plan that includes Proton Mail."

**Post-quantum protection.** Proton says post-quantum protection is available "on all plans including free" and must be enabled by the user. It applies to new encrypted emails and "does not retroactively re-encrypt emails that are already in your mailbox, for now." It is being rolled out gradually. For background, see [Quantum Computing and Encryption](/articles/quantum-computing-and-encryption/).

Proton also offers file storage. We compare [Proton Drive with pCloud](/articles/pcloud-vs-proton-drive/) on default encryption, lifetime plans, prices and Linux.

**Price and plans.** Proton Free is $0 with 1 GB. Mail Plus is $4.99 a month, or $3.99 a month billed yearly ("Billed at $47.88 every 12 months"), with 15 GB storage, 10 email addresses and 1 custom domain. Proton Unlimited is $9.99 a month billed yearly ($119.88 every 12 months), with 500 GB and 3 custom domains. Proton lists a 30-day money-back guarantee. Proton's plans support page lists Mail Plus at "€4.99/month or €47.88 for one year", so the currency shown depends on region.

**Security reviews.** Proton says all its apps are open source and have been audited by third-party experts, and its open-source page links audit reports for Proton Mail's web and desktop apps. A 2021 Proton blog post says the new Proton Mail and Proton Calendar were audited by Securitum before release. Proton also says it completed its first SOC 2 Type II audit, carried out by Schellman, in July 2025.

## Tuta

**Who runs it and where data sits.** Tuta says: "All data in Tuta is stored end-to-end encrypted on our own servers in ISO 27001 certified data centers in Germany." Its transparency report, updated July 1, 2026, says: "We only release individual mailboxes if we receive a valid German court order. The encrypted data stored in Tuta mailboxes can not be decrypted by us."

**Encryption.** Tuta says the entire mailbox, including emails, calendar and address book, is stored end-to-end encrypted, and lists what it encrypts end-to-end: "Emails, including subject lines and all attachments", entire calendars, the entire address book, inbox rules and the search index. Mail between Tuta users is encrypted automatically. For outside recipients, a shared password is used, and Tuta says the same password can be reused for later conversations with that contact.

**What is not encrypted.** Tuta says the unencrypted data is "mail addresses of users as well as senders and recipients of emails", and that email addresses and the date of an email are not encrypted. Tuta says emails that arrive unencrypted from other services "are not protected with end-to-end encryption, but are only encrypted once they reach our servers."

**No PGP, no IMAP.** Tuta does not use PGP, partly because "PGP does not encrypt the subject line". It says: "We do not offer IMAP as it would only work if we sent decrypted data to your device." Instead it offers its own desktop clients for Windows, macOS and Linux, plus web and mobile apps.

**Post-quantum encryption.** Tuta says its hybrid protocol TutaCrypt combines CRYSTALS-Kyber with X25519, was first launched on March 11, 2024, and that the roll-out to all users "has now been completed". A security analysis of TutaCrypt by researchers at the University of Wuppertal was published in IACR Communications in Cryptology.

**Price and plans.** Prices on Tuta's pricing page are shown in euros, "Includes taxes." Free is €0 with 1 GB. Revolutionary is €3 a month paid yearly, with 20 GB, 15 extra email addresses and 3 custom domains; the monthly price is €3.60. Legend is €8 a month paid yearly, with 500 GB, 30 extra email addresses and 10 custom domains; its monthly price is €9.60.

**Security reviews.** Tuta's open-source page says that, before its public release, its apps were audited by outside security experts, and that experts from SySS GmbH carried out a penetration test. The page does not give a date. All Tuta clients are published as open source.

## StartMail

**Who runs it and where data sits.** StartMail says its headquarters and servers are in the Netherlands. Its transparency report, dated February 4, 2026, says it processes only requests that come through Dutch judicial authorities, and lists 3 requests in 2025.

**Encryption: read this carefully.** StartMail's marketing emphasizes PGP. Its technical white paper and privacy policy describe how storage works:

- Mail is stored in a "User Vault", "essentially a fully encrypted LUKS volume". Users open it "for the length of their session by providing their account password."
- Mail that arrives while you are logged out is encrypted with a separate "queue key pair" and moved into the inbox when you log in.
- The privacy policy says: "When you are logged out of StartMail, your entire inbox is encrypted. When you are logged in, your unencrypted emails are unencrypted".
- The white paper says: "In StartMail, all OpenPGP operations take place server-side." It explains that StartMail rejected browser-based cryptography and points to desktop PGP tools over IMAP as the way to keep keys off the server.

So StartMail's storage is encrypted and tied to your password, but its webmail design is not the same as client-side, zero-access encryption, where decryption happens only on your device. StartMail also keeps logs for 7 days that "include metadata like remote email server IP addresses, and SMTP sender and recipient addresses".

**Sending encrypted mail.** StartMail supports OpenPGP in webmail and password-protected messages for recipients who do not use PGP. A password-protected message is stored on StartMail's servers, and the recipient gets a link and enters the password. StartMail's support article says only the main address can send encrypted messages, not aliases, and that the PGP passphrase is by default the initial account password.

**Standard protocols and aliases.** StartMail offers "Full IMAP/SMTP access" for clients such as Thunderbird, Outlook or Apple Mail. IMAP is disabled by default, and each device gets its own IMAP credentials. StartMail advertises unlimited email aliases, including one-click burner aliases that disappear after one hour.

**Price and terms.** There is no permanent free plan. Personal is $4.99 a month, "$59.88 billed annually", with 20 GB storage and one custom domain. Business is $83.88 billed annually, with 30 GB. The trial lasts 7 days, and StartMail asks for payment details at sign-up. StartMail says "All prices stated by StartMail are inclusive of applicable turnover tax (VAT)". Its terms say terminating the agreement does not create a right to a refund.

**Security reviews.** The white paper says StartMail chose to keep its own code closed and to hire outside third-party auditors. We did not find a published audit report on the StartMail pages we read.

## Which fits which reader

There is no overall winner. These are the trade-offs, based on the providers' own documentation.

- **You want ad-free email, standard mail apps and custom domains, without changing how you work.** Fastmail fits this: it supports IMAP, SMTP, JMAP, CalDAV and CardDAV directly, includes custom domains on Individual, and offers Masked Email. The caveats: it is not end-to-end or zero-access encrypted, its systems process unencrypted data, and it is an Australian company subject to Australian law, even if you choose EU data residency.
- **You want zero-access storage, PGP compatibility and a free tier.** Proton Mail fits this: it has a free plan, zero-access storage, automatic encryption between Proton users, password-protected emails and PGP support. The caveats: IMAP and SMTP on desktop need Proton Mail Bridge and a paid plan, and subject lines and sender/recipient addresses are not end-to-end encrypted.
- **You want subject lines, calendars and contacts encrypted, post-quantum encryption by default, and German hosting.** Tuta fits this, and its entry paid plan has the lowest listed annual price of the four, though prices are in different currencies. The caveats: no IMAP and no PGP, so you use Tuta's own apps, and encrypted mail to outside recipients needs a shared password.
- **You want Dutch hosting, built-in PGP, unlimited aliases and IMAP.** StartMail fits this. The caveats: there is no free tier, the trial asks for payment details, OpenPGP operations in webmail run on the server, and the inbox is unencrypted on the server while you are logged in.

Whichever provider you choose, protect the account itself with a strong unique password and two-factor authentication or a passkey. See [Passkeys vs Hardware Security Keys](/articles/passkeys-vs-hardware-security-keys/) and [Free vs Paid Password Managers](/articles/free-vs-paid-password-managers/). For what AI can and cannot do to encryption, see [Can AI Break Encryption?](/articles/can-ai-break-encryption/).

## FAQ

### Is there a free private email provider?

Yes. Proton Free and Tuta Free both cost nothing and include encryption between users of the same service. Proton Free has 1 GB and 1 email address; Tuta Free has 1 GB. Fastmail and StartMail offer trials only.

### Does Fastmail offer end-to-end encryption?

Not in its own apps. Fastmail says customers who want end-to-end encryption "can use PGP or s/mime in many popular 3rd party apps."

### Do these providers work with Outlook, Apple Mail or Thunderbird?

Fastmail and StartMail support IMAP and SMTP directly. Proton Mail supports desktop clients through Proton Mail Bridge, which requires a paid plan. Tuta does not offer IMAP and provides its own apps.

### Does switching to private email hide my messages from Gmail?

No. If you send an ordinary email to a Gmail address, Google receives a readable copy. Only PGP or a password-protected message keeps the content encrypted for outside recipients, and metadata such as addresses is still needed for delivery.

### Which provider encrypts subject lines?

Tuta says it encrypts subject lines end-to-end. Proton says subject lines are "encrypted, but not end-to-end encrypted." Fastmail and StartMail do not describe subject lines as end-to-end encrypted.

### Is StartMail zero-access encrypted?

StartMail stores mail in an encrypted User Vault that is opened with your password when you log in, and its privacy policy says that when you are logged in, your unencrypted emails are unencrypted. Its white paper says OpenPGP operations in StartMail take place server-side.

*This article is educational and is not legal, financial, security or purchasing advice.*

*Updated December 31, 2026: we added an affiliate link to Fastmail. Our comparison is unchanged.*

## Sources

Read December 25, 2026.

**Fastmail**
- Fastmail, [Email and calendar made better](https://www.fastmail.com/), [Security with substance](https://www.fastmail.com/features/security/), [Pricing (US)](https://www.fastmail.com/pricing/us/), [About us](https://www.fastmail.com/company/about/), [Privacy policy](https://www.fastmail.com/policies/privacy/), [Terms of service](https://www.fastmail.com/policies/terms-of-service/), [Data Transparency Report](https://www.fastmail.com/policies/transparency-report/) and [API Documentation](https://www.fastmail.com/dev/).
- Fastmail Help, [How Fastmail provides a secure service](https://www.fastmail.com/help/articles/1500000280221/), [Choosing your data residency](https://www.fastmail.com/help/articles/16796454162063/choosing-your-data-residency/), [Fastmail privacy](https://www.fastmail.com/help/articles/6049922252943/fastmail-privacy/), [IMAP, POP, and SMTP](https://www.fastmail.com/help/articles/1500000279921/imap-pop-and-smtp/), [Masked Email](https://www.fastmail.com/help/articles/4406536368911/masked-email/) and [Trial accounts](https://www.fastmail.com/help/articles/1500000277442/trial-accounts/).

**Proton Mail**
- Proton, [Proton Mail](https://proton.me/mail), [Pricing](https://proton.me/pricing), [Proton Mail Bridge](https://proton.me/mail/bridge), [What is zero-access encryption?](https://proton.me/learn/encryption/types-of-encryption/zero-access), [Open source](https://proton.me/community/open-source), [Privacy policy](https://proton.me/legal/privacy) (last modified December 21, 2026), [Transparency report](https://proton.me/legal/transparency) (last modified January 6, 2026), [Proton Mail now supports post-quantum encryption](https://proton.me/blog/introducing-post-quantum-encryption) (published May 5, 2026, updated December 4, 2026), [The new Proton Mail has passed its security audit](https://proton.me/blog/security-audit) (July 5, 2021) and [How Proton keeps your data secure in the age of AI](https://proton.me/blog/how-proton-keeps-your-data-secure) (November 10, 2026).
- Proton Support, [What is encrypted within Proton Mail?](https://proton.me/support/what-is-encrypted-within-protonmail), [How to enable post-quantum protection in Proton Mail](https://proton.me/support/mail-post-quantum-protection), [Proton plans explained](https://proton.me/support/proton-plans) and [Password-protected emails](https://proton.me/support/password-protected-emails).

**Tuta**
- Tuta, [Pricing](https://tuta.com/pricing), [Encryption](https://tuta.com/encryption), [Security](https://tuta.com/security), [Open source](https://tuta.com/open-source), [Tuta Offers Post Quantum Cryptography For Email](https://tuta.com/blog/post-quantum-cryptography) (published August 26, 2026), [Transparency Report & Warrant Canary](https://tuta.com/blog/transparency-report) (updated July 1, 2026) and [Terms](https://tuta.com/terms).
- Christian Holler, Tibor Jager and Tom Neuschulten, [Migrating to Hybrid Cryptography in Practice: The TutaCrypt Protocol and Its Security](https://web.archive.org/web/20260906122050/https://cic.iacr.org/p/3/2/15), IACR Communications in Cryptology.

**StartMail**
- StartMail, [Pricing](https://www.startmail.com/pricing/), [Features](https://www.startmail.com/features), [Encrypted Email](https://www.startmail.com/encrypted-email), [Technical white paper](https://www.startmail.com/whitepaper), [Privacy Policy](https://www.startmail.com/privacy/), [Terms of service](https://www.startmail.com/terms-of-service) and [Transparency Report](https://www.startmail.com/transparency) (February 4, 2026).
- StartMail Support, [Encrypting and decrypting messages](https://support.startmail.com/hc/en-us/articles/360006843058-Encrypting-and-decrypting-messages) (updated December 2, 2025).

**Free options and standards**
- SimpleLogin, [Pricing](https://simplelogin.io/pricing/).
- addy.io, [Pricing](https://addy.io/pricing/).
- GnuPG, [The GNU Privacy Guard](https://gnupg.org/).
- RFC Editor, [RFC 3207: SMTP Service Extension for Secure SMTP over Transport Layer Security](https://www.rfc-editor.org/rfc/rfc3207.html) and [RFC 8461: SMTP MTA Strict Transport Security (MTA-STS)](https://www.rfc-editor.org/rfc/rfc8461.html).
