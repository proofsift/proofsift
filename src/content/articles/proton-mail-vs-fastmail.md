---
title: "Proton Mail vs Fastmail: Encryption, Apps, Aliases, Jurisdiction and Prices Compared"
seoTitle: "Proton Mail vs Fastmail: Encryption, Apps, Prices"
description: "Proton Mail vs Fastmail compared on zero-access encryption, metadata, Bridge vs IMAP and JMAP, search, aliases, domains, jurisdiction and prices."
slug: proton-mail-vs-fastmail
date: 2026-12-26
updated: 2027-01-01
author: "ProofSift Research"
target_query: "proton mail vs fastmail"
category: "Privacy & Data Removal"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-26
draft: false
---

> This guide is research-based. It compares Proton Mail's and Fastmail's own pricing, plan, security, privacy, support and transparency pages, plus Australian government guidance on industry assistance laws, read on **December 25–26, 2026**. We did not subscribe to, install, or test Proton Mail or Fastmail; this comparison is based on published vendor documentation, pricing pages, transparency reports, and security documentation. Prices are shown in the currency each provider displayed; currency and tax may vary by region, and prices change often, so check each provider's page before you pay.
>
> ProofSift may earn a commission if you sign up for Fastmail through the link on this page. We have no affiliate relationship with Proton and earn nothing from it.

## TL;DR

- **The core difference is who can read your stored mail.** Proton Mail stores every message in your mailbox with zero-access encryption, so Proton says it "cannot read any of your messages or hand them over to third parties." Fastmail encrypts data in transit and on encrypted disks, but says its systems must "process unencrypted and unobfuscated data (for example: to build the search indexes which allow fast message retrieval, or to push alarm notifications for calendar events)". Fastmail does not offer end-to-end encryption in its own apps.
- **Neither service makes ordinary email to Gmail or Outlook end-to-end encrypted.** Proton says mail to non-Proton users is end-to-end encrypted only with its password-protected option or PGP; otherwise it travels over TLS "if the non-Proton Mail mail server supports it", and outside providers "will be able to read these messages". Proton also says subject lines and sender/recipient addresses are "encrypted, but not end-to-end encrypted."
- **Fastmail is easier to plug into standard mail apps.** It supports IMAP, POP, SMTP, JMAP, CalDAV and CardDAV directly. Proton Mail works with desktop clients such as Outlook, Apple Mail and Thunderbird only through Proton Mail Bridge, which "is available only with a paid plan that includes Proton Mail."
- **Search is a real trade-off.** Fastmail builds server-side search indexes. Because Proton cannot read message bodies, Proton Mail's content search builds its index on your own device, and you have to turn it on.
- **Jurisdiction differs, but neither provider is outside the law.** Proton AG is a Swiss company and says it only complies with binding requests from competent Swiss authorities. Fastmail Pty Ltd is an Australian company subject to Australian law; customers can choose US or EU data residency, with the EU option available since August 2026, and it says it responds the same way to lawful requests wherever data is stored.
- **Prices for one person, read on December 26, 2026:** Proton Free is $0 (1 GB, 1 address). Proton Mail Plus is $47.88 billed every 12 months. Fastmail has no permanent free plan, only a trial of up to 30 days; Individual is $60 for 12 months, tax-exclusive.
- **We do not name a winner.** Choose Proton Mail if keeping stored mail unreadable to the provider matters most. Choose Fastmail if native mail-app support, server-side search and built-in aliases matter more than zero-access storage.

## Quick comparison

All details were read on the providers' official pages on **December 25–26, 2026**.

*Disclosure: The Fastmail link in this table is an affiliate link; Proton Mail is not.*

| | [Proton Mail](https://proton.me/mail) | [Fastmail](https://join.fastmail.com/proofsift-home#affiliate) |
|---|---|---|
| Company and jurisdiction | Proton AG, Geneva, Switzerland | Fastmail Pty Ltd, Melbourne, Australia; subject to Australian law |
| Where data is stored | Proton says it is incorporated and headquartered in Switzerland | US or EU (Amsterdam) data residency, EU option since August 2026; with the EU option, a replica, backups, logs and debug systems stay in the US |
| Stored mail | Zero-access encryption | Encrypted disk volumes; systems process unencrypted data for search and notifications |
| End-to-end encryption between its own users | Yes, automatic | No. Fastmail says: "We don't offer end-to-end encryption in our own apps" |
| Encrypted mail to outside recipients | Password-protected emails, or PGP | Via PGP or S/MIME in third-party apps |
| Subject lines | "encrypted, but not end-to-end encrypted" | Not described as end-to-end encrypted |
| Desktop mail apps | IMAP/SMTP through Proton Mail Bridge (paid plans) | Native IMAP, POP, SMTP; JMAP for developers |
| Calendars and contacts | Proton Calendar; contacts in Proton apps | CalDAV and CardDAV |
| Full-text search | Content search index built on your device, off by default | Server-side search indexes |
| Aliases | Hide-my-email aliases via Proton Pass / SimpleLogin: 10 on Free and Mail Plus, unlimited on Unlimited | Masked Email, plus up to 600 aliases per account (plus 15 per user); 1Password and Bitwarden integrations |
| Custom domains | Paid plans only: Mail Plus 1; Unlimited, Duo and Family 3 | Included on Individual, Duo and Family; up to 100 domains per account |
| Catch-all | Any paid plan, on a custom domain | Catch-all (wildcard) aliases on a custom domain |
| Free option | Proton Free: 1 GB, 1 address | No permanent free plan; trial up to 30 days, no credit card required |
| Entry paid annual price | Mail Plus: $47.88 billed every 12 months | Individual: $60 for 12 months (tax-exclusive) |
| Legal requests reported for 2025 | Proton Mail: 9,301 legal orders, 8,313 complied with | 16 valid data access requests, 5 actioned |
| Published third-party security review | Third-party audits of apps; SOC 2 Type II | Bug bounty program; no published audit report found |

For a wider comparison that also covers Tuta and StartMail, see [Best Private Email Providers](/articles/best-private-email-providers/).

## Encryption and the metadata reality check

### How Proton Mail encrypts mail

Proton describes zero-access encryption as protecting stored data "in a way that prevents the service provider and any third parties from accessing its contents." It relies on public-key cryptography: data is encrypted with your public key and can only be decrypted with your private key, and "the encrypted content is retrieved and decrypted locally on your device."

What that means for each kind of message, according to Proton's support page:

- **Between Proton Mail users:** emails are "Always end-to-end encrypted".
- **From Proton to non-Proton users:** end-to-end encrypted only if the password-protected option is selected. Otherwise the message is "encrypted with TLS if the non-Proton Mail mail server supports it", and "Gmail, Yahoo, Hotmail, and others will be able to read these messages and hand them over."
- **From non-Proton users to Proton:** unless PGP is used, the message is encrypted in transit with TLS and stored with zero-access encryption, but "It is not end-to-end encrypted". Proton's zero-access page adds that when mail arrives from Gmail, "Proton's servers can briefly read the message" before it is encrypted with the recipient's public key.
- **Storage:** "All messages in your Proton Mail mailbox are stored with zero-access encryption."

Password-protected emails are available "on all Proton Mail plans, including Proton Free." By default they expire after 28 days.

### How Fastmail handles mail

Fastmail advertises "robust encryption of your data both in transit and at rest." Its security help page explains the limits plainly: "To provide the services we offer, it is necessary for our computer systems to process unencrypted and unobfuscated data (for example: to build the search indexes which allow fast message retrieval, or to push alarm notifications for calendar events)." Data is stored "on encrypted disk volumes, including backups", although the same page says some system log data "is temporarily stored on unencrypted disks".

On end-to-end encryption, Fastmail says customers who want it "can use PGP or s/mime in many popular 3rd party apps." It explains its position by pointing to the trade-offs: "if the server can't access the contents of the email it can't offer fast, full text search." It also says it is not HIPAA compliant, because HIPAA compliance includes "mandated end-to-end encryption, which we do not provide."

**Staff access.** Fastmail says operations staff need access to systems where customer data is processed, and that "only access that data where it's required either to provide customer support or for operational necessity." It asks for explicit consent where possible, often by asking users to move messages into a folder named "forwebmaster".

### What stays readable either way

- **The other side keeps a copy.** If you email a Gmail address, Google receives a readable copy unless you use PGP or a password-protected message, whichever provider you use.
- **Metadata.** Sender and recipient addresses are needed to deliver mail. Proton says subject lines and recipient/sender email addresses "are encrypted, but not end-to-end encrypted." Fastmail does not describe subject lines as end-to-end encrypted.
- **IP addresses.** Proton's privacy policy says that by default it does not keep permanent IP logs, but IP logs "may be kept temporarily to combat abuse and fraud". Fastmail's privacy policy says it logs "technical data (like IP addresses and client identifiers) for security, troubleshooting, and auditing", and that IP logs are "Retained for up to one year to monitor for fraud."
- **Transport encryption is opportunistic.** SMTP servers upgrade to TLS only when the other side supports it. Fastmail says it encrypts connections to other servers "whenever the other server supports it".

For background on what future computing could mean for encryption, see [Quantum Computing and Encryption](/articles/quantum-computing-and-encryption/) and [Can AI Break Encryption?](/articles/can-ai-break-encryption/).

## Daily usability: apps, protocols and search

### Desktop mail apps

**Proton Mail Bridge** "is a desktop application that runs in the background, encrypting and decrypting messages as they enter and leave your computer." It "lets you add your Proton Mail account to your favorite email client via IMAP/SMTP by creating a local email server on your computer." Proton lists Outlook, Apple Mail and Thunderbird, and desktop apps for macOS, Windows and Linux. Bridge "is available only with a paid plan that includes Proton Mail", so Proton Free users cannot use it. Because Bridge runs on your computer, it only works while that computer is on.

**Fastmail** supports IMAP, POP and SMTP directly. Its help page says IMAP offers "two-way sync between the client and the server", and that connections from external clients "need their own app password". Fastmail's developer page says mail can be accessed via "JMAP, IMAP, or POP" and sent via "JMAP or SMTP." Contacts use CardDAV and calendars use CalDAV. Fastmail also offers regional server names for US and EU residency, such as `eu-imap.fastmail.com`.

### Search

Fastmail says it builds "search indexes which allow fast message retrieval" on its servers, which requires processing unencrypted data.

Proton explains why it cannot do the same: "It would not be possible for Proton to build server-side email indices, with each keyword in each user's email, because we cannot index what we cannot see." Instead, Proton Mail's content search builds the index on your device. Proton's support page says content search on mobile "is off by default", that "You need to create a separate index on each device", and that the index is deleted if you sign out of the mobile app. Without content search, Proton's advanced search covers subject, sender or recipient address, folder and date. With Bridge, you can search message contents locally in your desktop client's own search.

### Calendars and contacts

Both providers include calendars. Proton's plans page lists Proton Calendar with up to 25 personal calendars on Mail Plus, and says calendar events are protected with zero-access encryption, "including titles, descriptions, locations, and guest lists." Fastmail lists personal and work calendars, and shared family calendars on its Family plan, and lets third-party apps sync calendars and contacts over CalDAV and CardDAV.

## Aliases and custom domains

### Aliases

**Proton** offers hide-my-email aliases through Proton Pass and SimpleLogin. Proton's support page says aliases let you "receive emails from websites without them knowing your primary email address", and that when you reply, "Proton hides your real address and sends the reply from your alias." You can create "up to 10 aliases with Proton Free and Mail Plus"; unlimited aliases need Pass Plus or Proton Unlimited. SimpleLogin's own pricing page lists a Free plan with 10 aliases and a Premium plan with unlimited aliases and custom domains.

**Fastmail** offers Masked Email: "a unique, automatically generated email address that can be used in place of your real email address." If a masked address "starts receiving unwanted mail, you can simply disable that address." Masked addresses can use `fastmail.com` or a custom domain set up in your account. Fastmail documents connecting Masked Email to 1Password and to Bitwarden; the Bitwarden connection uses API tokens, which "are not available to users on Basic subscription plans." Separately, Fastmail says accounts "can have up to 600 aliases, plus 15 for every user in the account."

### Custom domains and catch-all

- **Proton:** custom domains require a paid plan. Mail Plus supports 1 custom email domain; Unlimited, Duo and Family support 3. A catch-all address can be set up "with any Proton paid plan".
- **Fastmail:** custom domains are included on Individual, Duo and Family. Fastmail's domains page says: "You can add up to 100 domains in one account". Fastmail supports catch-all (wildcard) aliases, created by entering an asterisk as the alias on a custom domain.

A custom domain also makes switching providers easier later, because you keep the address and change where it is hosted. For encrypted file storage from the same companies, see [Best Encrypted Cloud Storage](/articles/best-encrypted-cloud-storage/). For a direct comparison of pCloud and Proton Drive on encryption, lifetime plans, prices and Linux, see [pCloud vs Proton Drive](/articles/pcloud-vs-proton-drive/).

## Jurisdiction and legal requests

### Proton Mail: Switzerland

Proton is "incorporated and headquartered in Switzerland". Its privacy policy says: "We will only disclose the limited user data we possess if we are legally obligated to do so by a binding request coming from the competent Swiss authorities." It adds: "Under no circumstances can Proton decrypt end-to-end encrypted content and disclose decrypted copies." The transparency report says that under Article 271 of the Swiss Criminal Code, "Proton may not transmit any data to foreign authorities directly", and that Swiss authorities may assist foreign authorities through international legal assistance procedures.

For 2025, Proton reports 9,301 legal orders for Proton Mail, 988 contested and 8,313 complied with. Zero-access encryption limits what content Proton can hand over, but account data and metadata that Proton holds can still be subject to a valid Swiss order.

### Fastmail: Australia, with servers in the US and the Netherlands

Fastmail Pty Ltd is "headquartered in Melbourne, Australia". Its law enforcement page says: "Fastmail Pty Ltd is an Australian company and is subject to Australian law. We are required to cooperate with law enforcement agencies to assist with investigations, where that request for assistance falls under the framework of Australian regulations." Its privacy help page says: "We comply with all valid law enforcement requests."

**Where data sits.** Customers can choose US or EU data residency; the EU option has been available since August 2026. With the EU option, "the primary copy of your data will be stored on our Amsterdam servers", but a replica stays on US servers, and "Backups, logs, and debug systems are all based in the US." Fastmail says: "Whether your data is stored in the US or EU, we will respond the same way to lawful requests from relevant authorities."

**Foreign requests.** Fastmail's transparency report says that, as required by the Australian Privacy Principles, it only complies with requests made through Australian law enforcement, and that the Cloud Act agreement between Australia and the USA came into force in January 2024. For 2025, it lists 16 valid data access requests, of which 5 were actioned.

**Notification.** Fastmail says it "notifies a user if an authority has made a legal request for their information", unless it is prohibited by Australian law or believes notifying would create further harm.

**Australian industry assistance laws.** Australia's Telecommunications and Other Legislation Amendment (Assistance and Access) Act 2018 added Part 15 to the Telecommunications Act 1997. The Australian Department of Home Affairs says this framework lets agencies seek assistance from "designated communications providers", and that assistance measures "cannot be used to introduce a systemic weakness or systemic vulnerability into a form of electronic protection." The Fastmail pages we read do not mention this Act, and we found no public statement from Fastmail about requests under it. The practical difference for readers is about capability: because Fastmail's systems process unencrypted mail, stored message content is technically accessible to Fastmail, whereas Proton says it cannot decrypt stored message content.

## Pricing and free options

### Free steps first

- **Proton Free:** $0, 1 GB storage and 1 email address, with a send limit of 150 messages a day. It includes zero-access storage and encryption between Proton users, but not Bridge or custom domains.
- **Free alias services:** SimpleLogin's Free plan lists 10 aliases, which can forward to an inbox you already use.
- **Free PGP tools:** PGP in a desktop client such as Thunderbird can encrypt message content between two people who both use it, whichever providers they use, but both people have to manage keys, and it does not hide subject lines.
- **Custom domain:** owning your domain keeps your address portable if you later switch providers.
- **Fastmail trial:** up to 30 days, and "No credit card is required to sign up for a trial account." Fastmail may ask for a mobile phone number for SMS verification.

### Proton Mail plans

Prices below are from Proton's pricing page in US dollars, read on December 26, 2026. Proton's plans support page shows the same amounts in euros, so the currency depends on region.

| Plan | Annual price | Users | Storage | Custom domains | Hide-my-email aliases |
|---|---|---|---|---|---|
| Proton Free | $0 | 1 | 1 GB | None | 10 |
| Mail Plus | $47.88 billed every 12 months ($3.99 a month) | 1 | 15 GB | 1 | 10 |
| Proton Unlimited | $119.88 billed every 12 months ($9.99 a month) | 1 | 500 GB | 3 | Unlimited |
| Proton Duo | $179.88 billed every 12 months | 2 | 2 TB | 3 | Unlimited |
| Proton Family | €299.88 for one year on the plans page | Up to 6 | 3 TB | 3 | Unlimited |

Proton lists a 30-day money-back guarantee. Mail Plus is $4.99 a month when billed monthly.

### Fastmail plans

Prices below are from Fastmail's US pricing page, read on December 26, 2026. Fastmail says "All prices are tax-exclusive."

| Plan | Monthly billing | Annual price | Storage |
|---|---|---|---|
| Individual | $6 a month | $60 for 12 months ($5 a month) | 60 GB total (50 GB mail, 10 GB files) |
| Duo | $10 a month | $96 for 12 months | 120 GB total (60 GB per person) |
| Family (up to 6) | $14 a month | $132 for 12 months | Up to 360 GB total (60 GB per person) |

Fastmail also lists a Basic plan at $36 for 12 months with 6 GB total storage per user. On refunds, Fastmail's terms say it "may choose to make a refund of prepaid fees for the Services at its sole discretion" and has no obligation to refund.

### Price comparison for one person

On annual billing, Proton Mail Plus ($47.88) costs less than Fastmail Individual ($60 before tax), and Proton adds zero-access storage and Bridge. Fastmail Individual includes custom domains and native IMAP, JMAP, CalDAV and CardDAV. For two people, Fastmail Duo is $96 for 12 months and Proton Duo is $179.88, but Proton Duo is a bundle that also includes other Proton services.

## Who should pick which

There is no overall winner. These are the trade-offs, based on the providers' own documentation.

- **Pick Proton Mail if you want stored mail that the provider cannot read.** Proton stores your mailbox with zero-access encryption, encrypts mail between Proton users end-to-end, and offers a free plan. The caveats: desktop IMAP needs Bridge and a paid plan, content search has to be turned on and indexed on each device, and subject lines and addresses are not end-to-end encrypted.
- **Pick Fastmail if you want standard mail apps, fast server-side search and built-in aliases.** Fastmail supports IMAP, SMTP, JMAP, CalDAV and CardDAV directly, includes custom domains and Masked Email, and integrates with 1Password and Bitwarden. The caveats: it has no zero-access or end-to-end encryption in its own apps, its systems process unencrypted data, there is no permanent free plan, and it is an Australian company subject to Australian law.
- **If most of your mail goes to Gmail or Outlook users,** remember that the recipient's provider gets a readable copy either way. Zero-access storage mainly protects what sits in your own mailbox.
- **If you only need to hide your real address,** a free alias service may be enough before paying for either provider.

## FAQ

### Is Proton Mail more private than Fastmail?

For stored mail, Proton Mail offers stronger technical protection: it uses zero-access encryption, so Proton says it cannot read stored messages. Fastmail encrypts data in transit and on disk, but its systems process unencrypted data. For ordinary mail to Gmail or Outlook users, neither service provides end-to-end encryption unless PGP or a password-protected message is used.

### Does Fastmail work with Outlook, Apple Mail and Thunderbird?

Yes. Fastmail supports IMAP, POP and SMTP directly, using an app password. Proton Mail supports these desktop clients through Proton Mail Bridge, which requires a paid plan.

### Is there a free version of Fastmail?

No. Fastmail has no permanent free plan, but offers a trial of up to 30 days with no credit card required. Proton Free is free, with 1 GB storage and 1 email address.

### Can Proton Mail or Fastmail read my subject lines?

Proton says subject lines and recipient/sender email addresses are "encrypted, but not end-to-end encrypted." Fastmail does not describe subject lines as end-to-end encrypted, and says its systems process unencrypted data.

### Where is Fastmail data stored?

Fastmail's servers are in the USA (Philadelphia and St. Louis) and the Netherlands (Amsterdam). Customers can choose US or EU data residency; with the EU option, a replica, backups, logs and debug systems remain in the US. Fastmail is an Australian company subject to Australian law.

*This article is educational and is not legal, security or purchasing advice.*

*Updated December 31, 2026: we added an affiliate link to Fastmail. Our comparison is unchanged.*

## Sources

Read December 25–26, 2026.

**Proton Mail**
- Proton, [Pricing](https://proton.me/pricing), [Proton Mail Bridge](https://proton.me/mail/bridge), [What is zero-access encryption?](https://proton.me/learn/encryption/types-of-encryption/zero-access), [Privacy policy](https://proton.me/legal/privacy) (last modified December 21, 2026) and [Transparency report](https://proton.me/legal/transparency) (last modified January 6, 2026).
- Proton Support, [Proton plans explained](https://proton.me/support/proton-plans), [What is encrypted within Proton Mail?](https://proton.me/support/what-is-encrypted-within-protonmail), [Password-protected emails](https://proton.me/support/password-protected-emails), [How to search your Proton Mail messages](https://proton.me/support/search-message-content), [Hide-my-email aliases](https://proton.me/support/pass-email-alias), [How to use a custom domain with Proton Mail](https://proton.me/support/custom-domain) and [What is a catch-all email address?](https://proton.me/support/catch-all).
- Proton, [Proton Mail's Email Content Search comes to iOS and Android](https://proton.me/blog/introducing-mobile-email-content-search).
- SimpleLogin, [Pricing](https://simplelogin.io/pricing/).

**Fastmail**
- Fastmail, [Pricing (US)](https://www.fastmail.com/pricing/us/), [Security with substance](https://www.fastmail.com/features/security/), [Domains](https://www.fastmail.com/features/domains/), [About us](https://www.fastmail.com/company/about/), [Privacy policy](https://www.fastmail.com/policies/privacy/), [Terms of service](https://www.fastmail.com/policies/terms-of-service/), [Data Transparency Report](https://www.fastmail.com/policies/transparency-report/) and [API Documentation](https://www.fastmail.com/dev/).
- Fastmail Help, [How Fastmail provides a secure service](https://www.fastmail.com/help/articles/1500000280221/), [Choosing your data residency](https://www.fastmail.com/help/articles/16796454162063/choosing-your-data-residency/), [Fastmail privacy](https://www.fastmail.com/help/articles/6049922252943/fastmail-privacy/), [Information for law enforcement](https://www.fastmail.com/help/articles/1500000277902/information-for-law-enforcement/), [IMAP, POP, and SMTP](https://www.fastmail.com/help/articles/1500000279921/imap-pop-and-smtp/), [Masked Email](https://www.fastmail.com/help/articles/4406536368911/masked-email/), [Using Bitwarden with Fastmail](https://www.fastmail.com/help/articles/5469165600655/using-bitwarden-with-fastmail/), [Using 1Password on Fastmail web interface](https://www.fastmail.com/help/articles/360060590513/using-1password-on-fastmail-web-interface/), [How to set up aliases](https://www.fastmail.com/help/articles/360060591073/), [Catch-all/wildcard aliases](https://www.fastmail.com/help/articles/1500000277942/), [Account limits](https://www.fastmail.com/help/articles/1500000277382/) and [Trial accounts](https://www.fastmail.com/help/articles/1500000277442/trial-accounts/).

**Australian law**
- Australian Department of Home Affairs, [Industry assistance under Part 15 of the Telecommunications Act 1997 – Frequently Asked Questions](https://www.homeaffairs.gov.au/nat-security/files/assistance-access-act-faq.pdf).
