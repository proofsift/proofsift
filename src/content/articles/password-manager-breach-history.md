---
title: "Password Manager Breach History: What LastPass, 1Password, Bitwarden and Others Disclosed (2021 to 2026)"
seoTitle: "Password Manager Breaches: LastPass, 1Password & More"
description: "What each password manager incident exposed, from LastPass 2022 to 1Password 2026, from vendor notices, a UK regulator and third-party security research."
slug: password-manager-breach-history
date: 2026-12-17
author: "ProofSift Research"
target_query: "password manager breach history"
category: "Password Managers"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-17
draft: false
---

> This page is built from primary documents, with one exception: the Norton Password Manager incident of early 2023 rests on news reports of Gen Digital's notice. The documents are vendor incident notices (LastPass, 1Password, Bitwarden), a UK regulator's penalty decision, a CERT/CC vulnerability note, a peer-reviewed paper and a conference talk listing, all read on **December 17, 2026**. It is research-based. We did not install, attack or measure any of these products.
>
> This page has no affiliate links.

## TL;DR

- **Only one disclosed incident on this list involved vault data copied from the vendor's own systems: LastPass in 2022.** LastPass said the attacker copied a backup that held encrypted fields (usernames, passwords, notes) and unencrypted data such as website URLs. The UK Information Commissioner's Office (ICO) later fined LastPass UK Ltd **£1,228,283**.
- **Most other incidents here exposed account or contact data, according to the vendors.** LastPass (June 2026, through a supplier called Klue) and 1Password (November 2026, through an employee's GitHub account) both said names and email addresses or similar contact data were taken and that vaults were not affected.
- **Norton Password Manager, early 2023, was different: attackers signed in to customer accounts.** News reports quoting Gen Digital's notice say its own systems were not compromised, and that for Password Manager users the attackers might have obtained details stored in their vaults. We could not open the original notice.
- **Supply-chain risk is real for password managers.** A malicious Bitwarden CLI package was on npm for about 93 minutes on April 22, 2026.
- **Research found design flaws that no breach notice would show.** A 2026 paper by ETH Zurich and USI researchers described 31 attacks against Bitwarden, LastPass, Dashlane and 1Password under a "malicious server" model. A 2025 study found browser-extension clickjacking issues across 11 password managers.
- **What to take from it:** no disclosed incident here is reported to have broken vault encryption. Data stored outside the encrypted fields was exposed. Your master password strength matters most in the one scenario where vault copies leave the vendor.

## How this page was built

**What counts.** We list security incidents that a password manager vendor disclosed itself between 2021 and 2026, plus three pieces of published security research that named specific products. Every entry links to the vendor's own notice, a regulator or the researchers' own publication, except one: the Norton Password Manager incident of early 2023, whose original notice we could not open, so it rests on news reports of that notice. News articles were otherwise used only to find documents.

**What is not here.** This is not a complete history of every product. We left out a 2021 supply-chain incident at Passwordstate, an on-premises business password manager, because we could not open Click Studios' original advisory or an archived copy of it. Older incidents (before 2021) are also out of scope. If a vendor is missing, that is **not** evidence that it has had no incidents.

**What a vendor notice can and can't tell you.** A notice is the vendor's account of its own incident. Only the LastPass 2022 incident here has been examined by a regulator in a published decision. For the rest, we report what the vendor says, or what news reports say the vendor's notice said, and attribute it.

## Four kinds of "password manager breach"

Headlines use one word for very different events. Sorting them helps you judge risk:

1. **Vault data copied from the vendor.** A serious case for users, because the attacker can try to guess master passwords offline. LastPass 2022 is the example here.
2. **Account data exposed through accounts or vendor systems.** Names, emails, phone numbers or support records leave the company, or attackers sign in to individual accounts. The main risk is targeted phishing, or exposure of what was stored in the account. Examples: LastPass 2026 (Klue), 1Password 2026, Norton Password Manager 2023.
3. **Software supply chain.** A malicious update or package reaches users' or developers' machines. The risk depends on who installed it during the window. Example: Bitwarden CLI 2026.
4. **Published research, no known breach.** Researchers show how a design could fail. The risk depends on whether and when vendors fixed it. Examples: the ETH Zurich and USI paper (2026), DOM-based extension clickjacking (2025), RoboForm's pre-2015 password generator (2024 talk).

## The ledger

| Date disclosed | Vendor / product | Type | What the source says was exposed | What it says was not | Source |
|---|---|---|---|---|---|
| Dec 22, 2022 (update to an August 2022 incident) | LastPass | Vault backup copied | Account data (names, billing addresses, emails, phone numbers, IP addresses) and a vault backup with unencrypted URLs and encrypted credentials | Encrypted fields can only be decrypted with a key derived from each user's master password | LastPass notice; ICO |
| Jan 2023 | Norton Password Manager (Gen Digital) | Credential stuffing of customer accounts | Per news reports of the notice: attackers signed in to customer accounts with credentials from other sources; names, phone numbers and mailing addresses may have been viewed; saved password manager data possibly accessed | Company systems not compromised, per the notice as reported | BleepingComputer, TechCrunch, PCMag (original filing not opened) |
| Oct 23, 2023 | 1Password | Third-party (Okta) | Suspicious activity on its Okta instance for employee apps | No 1Password user data accessed | 1Password blog |
| Feb 16, 2026 | Bitwarden, LastPass, Dashlane, 1Password | Research (malicious server) | 12, 7, 6 and 6 attacks respectively; most allow password recovery if the server is malicious | Not a breach; vendors were notified before publication | ETH Zurich; IACR ePrint 2026/058 |
| Apr 23, 2026 | Bitwarden CLI (npm) | Supply chain | Malicious @bitwarden/cli 2026.4.0 distributed via npm, April 22, 5:57 to 7:30 PM ET | No evidence that vault data or production systems were accessed | Bitwarden statement |
| Jun 22, 2026 | LastPass (via Klue) | Supplier / CRM data | Customer names, phone numbers, emails, physical addresses, support case and sales data in LastPass's Salesforce environment | Products, services and vaults not affected | LastPass notice |
| Nov 25, 2026 | 1Password | Backend / account data | Names, emails, account identifiers, sign-in times, public keys, SRP parameters, tokens in some emailed links, metadata; source code and CI/CD access | Vault contents, vault keys, account passwords, Secret Keys, recovery keys | 1Password blog |

Research on browser-extension clickjacking (2025) and RoboForm's pre-2015 generator (2024) is covered below rather than in the table, because neither is tied to one disclosure date for a vendor incident.

## LastPass, 2022: the incident where vault backups were copied

### What was taken

In its December 22, 2022 notice, LastPass said an attacker used information from an incident disclosed in August 2022 to reach a cloud storage service holding archived backups. From there the attacker copied:

- **Account data:** company names, end-user names, billing addresses, email addresses, telephone numbers and the IP addresses customers used to reach the service.
- **A backup of customer vault data,** stored in a proprietary format that held **unencrypted data, such as website URLs**, alongside encrypted fields: usernames and passwords, secure notes and form-filled data.

LastPass said the encrypted fields use 256-bit AES and can only be decrypted with a key derived from each user's master password, which it says it never knows. It warned that the attacker "may attempt to use brute force to guess your master password." It said it had required a 12-character minimum master password since 2018, and that customers whose master passwords did not meet its default settings should consider changing the passwords stored in their vaults.

### How the attacker got in

LastPass's March 1, 2023 update described two linked incidents. In the first, a software engineer's corporate laptop was compromised and the attacker took source code, technical information and internal system secrets from a development environment. In the second, the attacker targeted a senior DevOps engineer "by exploiting vulnerable third-party software," delivered malware and reached cloud backups.

The ICO's findings add detail. According to the regulator:

- The attacker reached a senior employee's **personal device** through a known vulnerability in a third-party streaming service.
- A **keylogger** captured the employee's master password, and multi-factor authentication was bypassed using a **trusted device cookie**.
- The employee's personal and business LastPass vaults were linked by a single master password. The business vault held the **AWS access key and decryption key** for the backups.

### The regulator's decision

The ICO issued a **£1,228,283** penalty to LastPass UK Ltd on November 20, 2025, announced on December 11, 2025. It cited infringements of Article 5(1)(f) and Article 32(1)(f) of the UK GDPR, and said personal data of about **1.6 million UK customers** was exfiltrated. The ICO also said it found no evidence that the attacker could decrypt the encrypted vault data, because of the "zero knowledge" design.

## LastPass, 2026: a supplier's breach

On June 22, 2026, LastPass said it learned on June 12 of an incident at **Klue**, a market intelligence platform its sales teams used, which integrates with LastPass's Salesforce and Gong systems. An attacker obtained OAuth tokens Klue held for many customers and used them to access LastPass customer data in Salesforce.

LastPass said the data was "standard business contact information" and CRM data: customer names, phone numbers, email addresses, physical addresses, support case data and sales-related data. It said its products, services and infrastructure "were not impacted" and that vaults remained secure. Its advice was to watch for phishing that uses the exposed contact details.

## Norton Password Manager, 2023: credential stuffing

In January 2023, Gen Digital, the company behind Norton, sent breach notices about Norton Password Manager accounts. On December 17, 2026, we could not open the original notice filed with a state attorney general, so this summary relies on news reports that quote it.

- [BleepingComputer (January 13, 2023)](https://www.bleepingcomputer.com/news/security/nortonlifelock-warns-that-hackers-breached-password-manager-accounts/) reported that, according to a letter sample shared with the Office of the Vermont Attorney General, the attacks "did not result from a breach on the company but from account compromise on other platforms." It quotes the notice: "Our own systems were not compromised." It reports that the notice said an attacker used username and password pairs bought from the dark web from around December 1, 2022, and that the company detected an unusually large volume of failed logins on December 12, 2022.
- The same report quotes the notice: in accessing an account, the unauthorized third party "may have viewed your first name, last name, phone number, and mailing address," and for Password Manager users, attackers might have obtained details stored in the vaults.
- [TechCrunch (January 15, 2023)](https://techcrunch.com/2023/01/15/norton-lifelock-password-manager-data/) reported that Gen Digital said it sent notices to about 6,450 customers whose accounts were compromised.
- [PCMag (January 17, 2023)](https://www.pcmag.com/news/hackers-target-norton-password-manager-access-8000-user-accounts) reported that Gen Digital told it the hackers may have accessed about 8,000 user accounts with Norton Password Manager, and that the company said it had secured 925,000 accounts against the attacks.

This is a different kind of incident from a server breach: attackers signed in with passwords that users had reused or that had leaked elsewhere. It is the reason to use a unique master password and two-factor authentication on the password manager account itself.

## 1Password, 2023 and 2026

**October 2023.** 1Password said it detected suspicious activity on September 29, 2023 on the Okta instance it uses for employee-facing apps, and confirmed on October 20 that it came from Okta's Support System breach. It said no 1Password user data was accessed.

**November 2026.** 1Password said that on November 19, 2026 it began investigating signs that an attacker had gained access to an employee's corporate GitHub account. The attacker accessed source code, pushed malicious code to backend services that downloaded administrative customer data, and gained access to its CI/CD system. The records taken for a subset of users included:

- names and email addresses
- account and user identifiers, account creation and last sign-in times
- public keys and Secure Remote Password (SRP) parameters, which 1Password says cannot be used to access an account
- tokens in emailed links for invitations, provisioning and account recovery
- other non-secret internal metadata

1Password said vaults, vault keys, account passwords, Secret Keys and recovery keys were not affected. It said the emailed tokens only work together with an SSO sign-in or a code sent to the user's email, and that it lengthened that code from six numeric digits to ten alphanumeric characters. The post's latest update, dated December 1, 2026, said it had finished notifying affected customers. In an update dated November 26, 2026, 1Password wrote: "We will be providing a Root Cause Analysis (RCA) with details in the coming weeks once our full investigation is complete." As of December 17, 2026, we have not found a published root-cause analysis.

## A supply-chain incident: the Bitwarden CLI

**Bitwarden CLI, April 2026.** Bitwarden said a malicious package was distributed through npm as @bitwarden/cli 2026.4.0 between 5:57 PM and 7:30 PM Eastern Time on April 22, 2026, "in connection with a broader Checkmarx supply chain incident." It said it found no evidence that vault data or production systems were affected, and that only people who installed that version from npm in that window were affected. It issued CVE-2026-42994. Its advice to affected users included uninstalling that version, rotating secrets on the affected system such as API tokens and SSH keys, and installing 2026.4.1.

The lesson: the update path is part of the product. For a password manager, a poisoned update runs where the secrets are decrypted.

## Research, not breaches

### ETH Zurich and USI: what a malicious server could do (2026)

Researchers from ETH Zurich and Università della Svizzera italiana (USI) asked whether "zero knowledge encryption" holds if the vendor's server itself is compromised and behaves maliciously. Their paper, published at USENIX Security 2026 (full version: IACR ePrint 2026/058), presents **12 attacks against Bitwarden, 7 against LastPass, 6 against Dashlane and 6 against 1Password**. The authors write that the attacks "range in severity, from integrity violations of targeted user vaults to the complete compromise of all the vaults associated with an organisation," and that most allow password recovery.

ETH Zurich's announcement (February 16, 2026) says the vendors were given 90 days to fix the issues before publication, and quotes the researchers: features such as account recovery and sharing make the code "more complex" and expand the attack surface. The paper's authors write that "remediation is underway" (IACR ePrint 2026/058, full version of the USENIX Security 2026 paper, last revised August 12, 2026). **We did not confirm which attacks each vendor has fixed.** Ask your vendor for its response to this paper.

Why it matters: the defense most vendors cite after a breach ("we can't read your vault") assumes the server behaves honestly. This research tests the case where it doesn't.

### Clickjacking in browser extensions (2025)

Security researcher Marek Tóth presented "DOM-based extension clickjacking" at DEF CON 33 on August 9, 2025. He reports that he tested **11 password managers' browser extensions** and that all were vulnerable in their default configuration: a hidden autofill prompt on a malicious page could be clicked without the user realizing, exposing card details, personal data or logins. CERT/CC published Vulnerability Note **VU#516608** on October 17, 2025, advising users to update extensions and consider limiting autofill.

His fix table, last updated January 14, 2026, lists fixed versions for several products, including RoboForm (9.7.6, July 25, 2025) and Bitwarden (2025.8.2, August 31, 2025). As of the researcher's January 14, 2026 update, the table listed the 1Password and LastPass extensions as not yet fixed. We could not confirm their current status.

Both vendors describe changes they shipped in 2025:

- **1Password** says that on August 20, 2025 it released browser extension version 8.11.7, which "gives customers the option to be notified and approve or deny autofill actions before they occur" ([1Password blog, August 26, 2025](https://1password.com/blog/clickjacking-what-it-means-for-1password-users)). Its support article says users "can now choose to opt-in to an alert box similar to credit card items" for personal data, starting with 8.11.7.2 ([1Password Support](https://support.1password.com/kb/202508/)). Because the alerts are optional, this is a mitigation users can turn on, not a change the researcher recorded as a fix.
- **LastPass** says its browser extension version 4.146.8, released on September 11, 2025 according to its support page (September 12, 2025 in its release notes), detects the most common clickjacking tactic, "zero opacity," and blocks autofill when it is detected ([LastPass Support](https://support.lastpass.com/s/document-item?bundleId=lastpass&topicId=LastPass%2Fclickjacking_and_lastpass.html&_LANG=enus)). LastPass adds: "Not all variants of clickjacking attacks rely on opacity, so we're continuing to evaluate broader protections as well."

### RoboForm's pre-2015 password generator (2024)

At DEF CON 32 (August 9, 2024), Joe Grand and Bruno Krauss presented how they reverse-engineered RoboForm's password generator. Per the talk's official description, passwords generated by **RoboForm versions before June 2015** had a weakness in randomness that let them recompute all passwords that could have been generated in a given time window. They used it to help recover a Bitcoin wallet worth over $3 million. The description says the problem was fixed in **version 7.9.14**.

Who this affects: anyone still using a password that an old RoboForm version generated before that fix. It is not a breach of RoboForm's systems.

## What the record shows

- **No disclosed incident here is reported to have broken vault encryption.** In LastPass 2022, the regulator found no evidence that encrypted vault data was decrypted. In the Norton 2023 case, news reports say attackers signed in to accounts with passwords obtained elsewhere.
- **Data outside the encrypted fields was exposed.** URLs in the LastPass vault backup, plus contact and account data in the 2022, June 2026 and November 2026 incidents. That data is useful for phishing even without a single password.
- **Attackers went after people, accounts and suppliers, not cryptography.** An employee's personal laptop (LastPass), reused or leaked passwords (Norton), a supplier's OAuth tokens (Klue), an employee's GitHub account (1Password), a CI/CD pipeline (Bitwarden via Checkmarx).
- **Design research found weaknesses that incident notices never would.** Server-side compromise and extension clickjacking are risks you can only judge from research and vendor responses.

## What to do when your password manager discloses an incident

These steps come from the vendors' and CERT/CC's own guidance cited above:

1. **Read the vendor's notice, not just the news.** Note which of the four types it is, and the exact dates and versions.
2. **If vault data left the vendor, judge your master password.** LastPass advised customers whose master passwords did not meet its defaults to change the passwords stored in their vaults. Start with email, banking and anything that resets other accounts.
3. **If only contact or account data left, expect phishing.** LastPass and 1Password both warned about phishing after their 2026 incidents, and both said they will never ask for your master password or Secret Key.
4. **If a malicious version reached you, follow the version-specific steps.** Bitwarden's advice for the CLI included uninstalling, clearing the npm cache and rotating secrets on that machine.
5. **Update browser extensions and consider limiting autofill.** This is CERT/CC's advice for the clickjacking issue.
6. **Add phishing-resistant sign-in where you can.** Passkeys and hardware security keys reduce the value of a stolen password. See [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).

## How to judge a vendor's track record

No vendor is breach-proof, so the useful question is how it handles incidents. These questions are our editorial checklist, built from the documents above:

- **What does it store unencrypted?** URLs and account metadata were exposed in more than one incident here.
- **Does it publish full incident reports with dates and data types?** Compare the detail in LastPass's 2023 update, 1Password's 2026 post and Bitwarden's 2026 statement.
- **How does it protect its build and release path?** One of the incidents here was a supply-chain attack.
- **Has it responded publicly to research such as the 2026 malicious-server paper?**

For a business buying decision that also weighs price and admin features, see our [password manager guide for small businesses](/articles/best-password-manager-for-small-business/).

For family plans and sharing passwords within a household, see our [password manager guide for families](/articles/best-password-manager-for-families/). If you are thinking of leaving Keeper, our guide to [Keeper alternatives](/articles/keeper-alternatives/) compares free and paid password managers for individuals and families, with Keeper export and import notes.

## FAQ

**Has 1Password been hacked?**
1Password disclosed an incident in November 2026 in which an attacker used an employee's GitHub account to take customer names, email addresses and account metadata. 1Password says vault contents, vault keys, account passwords and Secret Keys were not affected. In 2023 it said an Okta-related incident accessed no user data.

**What did the LastPass breach expose?**
In 2022, account data (names, addresses, emails, phone numbers, IP addresses) and a backup of vault data with unencrypted website URLs and encrypted usernames, passwords, notes and form data. The UK ICO fined LastPass UK Ltd £1,228,283 over it.

**Has Bitwarden been breached?**
Bitwarden said a malicious version of its command-line tool was distributed through npm for under two hours on April 22, 2026, tied to a Checkmarx supply-chain incident, and that it found no evidence vault data or production systems were affected. The 2026 ETH Zurich and USI paper also described 12 attacks against Bitwarden under a malicious-server model; that is research, not a breach.

**Has RoboForm had a breach?**
We did not find a RoboForm breach notice for 2021 to 2026 in our searches for this page. Published research found a weak password generator in versions before June 2015 (fixed in 7.9.14) and a clickjacking issue in its browser extension that the researcher lists as fixed in version 9.7.6 (July 2025). That does not prove no other incidents occurred. This page lists only incidents and research from 2021 to 2026 that we could source.

**Are password managers still worth using?**
The UK ICO's commissioner said in the LastPass decision that password managers "are a safe and effective tool" and encouraged their use. The record here shows the main risks are account data exposure, supply-chain attacks and weak master passwords, not broken vault encryption.

*This article is educational and is not legal, security or purchasing advice.*

## Sources

Read December 17, 2026.

- LastPass, [Notice of Security Incident](https://blog.lastpass.com/posts/notice-of-recent-security-incident) (December 22, 2022), [Security Incident Update and Recommended Actions](https://blog.lastpass.com/posts/security-incident-update-recommended-actions) (March 1, 2023) and [Klue Supply Chain Incident & LastPass Response](https://blog.lastpass.com/posts/klue-supply-chain-incident-and-lastpass-response) (June 22, 2026).
- UK Information Commissioner's Office, [Password manager provider fined £1.2m by ICO for data breach](https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2025/12/password-manager-provider-fined/) (December 11, 2025) and [LastPass UK Ltd monetary penalty](https://ico.org.uk/action-weve-taken/enforcement/2025/11/lastpass-uk-ltd/) (November 20, 2025).
- 1Password, [Okta Support System incident and 1Password](https://blog.1password.com/okta-incident/) (October 23, 2023) and [Update on a security incident involving 1Password's backend systems](https://1password.com/blog/update-on-nov-2026-security-incident) (November 25, 2026; updated December 1, 2026).
- Norton Password Manager (Gen Digital), January 2023 notices, as reported by BleepingComputer, [NortonLifeLock warns that hackers breached Password Manager accounts](https://www.bleepingcomputer.com/news/security/nortonlifelock-warns-that-hackers-breached-password-manager-accounts/) (January 13, 2023), TechCrunch, [Norton LifeLock says thousands of customer accounts breached](https://techcrunch.com/2023/01/15/norton-lifelock-password-manager-data/) (January 15, 2023), and PCMag, [Hackers Target Norton Password Manager, Access 8,000 User Accounts](https://www.pcmag.com/news/hackers-target-norton-password-manager-access-8000-user-accounts) (January 17, 2023). The original notice filed with the Vermont Attorney General could not be opened.
- Bitwarden, [Statement on Checkmarx Supply Chain Incident](https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127) (April 23, 2026).
- M. Scarlata, G. Torrisi, M. Backendal and K. G. Paterson, [Zero Knowledge (About) Encryption: A Comparative Security Analysis of Four Cloud-based Password Managers](https://eprint.iacr.org/2026/058), IACR ePrint 2026/058 (full version of the USENIX Security 2026 paper; last revised August 12, 2026), and ETH Zurich, [Password managers less secure than promised](https://ethz.ch/en/news-and-events/eth-news/news/2026/02/password-managers-less-secure-than-promised.html) (February 16, 2026).
- CERT/CC, [VU#516608: Multiple Password Managers Vulnerable to Clickjacking Attacks](https://kb.cert.org/vuls/id/516608) (October 17, 2025), and Marek Tóth, [DOM-based Extension Clickjacking](https://marektoth.com/blog/dom-based-extension-clickjacking/) (August 9, 2025; updated January 14, 2026).
- 1Password, [Clickjacking: What it means for 1Password users](https://1password.com/blog/clickjacking-what-it-means-for-1password-users) (August 26, 2025) and [DOM-based extension clickjacking](https://support.1password.com/kb/202508/) (published August 21, 2025). LastPass, [Clickjacking and LastPass](https://support.lastpass.com/s/document-item?bundleId=lastpass&topicId=LastPass%2Fclickjacking_and_lastpass.html&_LANG=enus) and [release notes](https://lastpass.com/upgrade.php).
- DEF CON 32, [speakers and talk descriptions](https://defcon.org/html/defcon-32/dc-32-speakers.html), "Joe and Bruno's Guide to Hacking Time: Regenerating Passwords from RoboForm's Password Generator" (August 9, 2024).
