---
title: "LastPass Alternatives: Free and Paid Options for Switching, With Import Steps, Prices and Audits"
seoTitle: "LastPass Alternatives: Free and Paid Options for Switching"
description: "Compare free and paid LastPass alternatives on US price, published audits and how each imports a LastPass CSV, plus safe migration steps."
slug: lastpass-alternatives
date: 2026-12-21
author: "ProofSift Research"
target_query: "lastpass alternatives"
category: "Password Managers"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-21
draft: false
---

> This guide is research-based. It compares LastPass's official pricing and export documentation, each alternative's official import documentation, vendor pricing and security pages, and published third-party audit documents, all read on **December 21, 2026**. We did not install, subscribe to or test any password manager, and we did not run a live LastPass export or import ourselves. Every import step below is what the vendor's own documentation says, not something we observed. Prices are in US dollars and change often, so check each vendor's page before you pay.

## TL;DR

- **Free replacements exist for most LastPass Free users.** Bitwarden Free lists unlimited devices and passwords. KeePassXC is free and open source but keeps an offline file that you sync yourself. Apple Passwords and Google Password Manager are built into Apple devices, Chrome and Android.
- **LastPass Free is limited to one device type.** LastPass says Free users "can use LastPass on either your desktop or mobile devices –not both." That limit is one common reason people look elsewhere.
- **Regular annual prices for one person, read on December 21, 2026:** Bitwarden Premium $19.80, RoboForm Premium $29.88 (listed at $19.90 for the first year for new users), Proton Pass Plus $35.88, and 1Password Individual about $47.88. LastPass Premium's US price in LastPass's own pricing data was $36 a year.
- **Most alternatives import a LastPass CSV file.** Bitwarden and 1Password also document a direct import that signs in to your LastPass account, so no export file is needed.
- **A LastPass CSV export is not complete.** LastPass says exporting attachments and TOTP codes for password items is not supported, and that custom item types and custom fields are not supported during export.
- **The export file holds your passwords unprotected.** Bitwarden, KeePassXC, Apple, Google and RoboForm all tell users to delete the exported file after importing. Delete it, and empty your Trash or Recycle Bin, once you have checked the import.
- **Moving old passwords is not the same as changing them.** If your vault was in the 2022 LastPass incident, review the passwords it held — especially if your master password did not meet LastPass's default settings — starting with email and financial accounts. See our [password manager breach history](/articles/password-manager-breach-history/).
- **Leaving Keeper instead?** Our guide to [alternatives to Keeper for individuals and families](/articles/keeper-alternatives/) compares free and paid options and explains which Keeper export format each one imports.
- **Leaving Dashlane instead?** Our guide to [Dashlane alternatives after the end of Dashlane Free](/articles/dashlane-alternatives/) covers Dashlane's CSV, DASH and Credential Exchange exports.

## Why people leave LastPass

Two reasons come up most often, and both can be checked against primary sources.

**The free plan's device limit.** LastPass's pricing page describes its Free plan as "Limited to 1 device type. Simple password management with unlimited password storage, autofill, dark web monitoring, and basic password sharing." It explains: "LastPass has two accessible device types: computer (all browsers running on desktops and laptops) or mobile (mobile phones, smart watches, and tablets)." Its FAQ adds: "With the Free plan, you can use LastPass on either your desktop or mobile devices –not both." LastPass Premium is described as an "Individual plan that ensures secure password management across all your devices" ([LastPass pricing](https://www.lastpass.com/pricing)). Several free alternatives below list use on more than one device type or on unlimited devices.

**The 2022 incident.** In December 2022, LastPass said an attacker copied a backup of customer vault data that held unencrypted data such as website URLs alongside encrypted fields. LastPass warned that the attacker "may attempt to use brute force to guess your master password." The UK Information Commissioner's Office later fined LastPass UK Ltd £1,228,283. We do not repeat the full timeline here; our [password manager breach history](/articles/password-manager-breach-history/) covers the 2022 incident, LastPass's March 2023 update, the ICO decision, and a separate June 2026 supplier incident in which LastPass said vaults were not affected.

Some people also simply prefer a different model, such as an offline file, a built-in manager, or open-source code. The sections below compare the options on price, import method and published audits, not on ease of use.

## Free LastPass alternatives first

### Bitwarden Free

Bitwarden says the core features of its password manager "are 100% free, including unlimited storage of logins, notes, cards, and identities, access to Bitwarden on any device, a secure password generator, and more" ([Bitwarden help](https://bitwarden.com/help/password-manager-plans/)). Its pricing page lists "Unlimited devices, unlimited passwords" and "Free sharing with another user" ([Bitwarden pricing](https://bitwarden.com/pricing/)). For a LastPass Free user who wants one vault on both a computer and a phone, this removes the device-type limit without payment.

Bitwarden's comparison lists what Free does not include: the integrated authenticator, file storage, vault health reports, emergency access, priority support and secure file sharing. Generating TOTP codes is a Premium feature, although "Storing keys in Password Manager integrated authenticator is available to all accounts" ([Bitwarden](https://bitwarden.com/products/personal/), [Bitwarden help](https://bitwarden.com/help/integrated-authenticator/)).

**Import from LastPass.** Bitwarden documents two routes. Its browser extensions and desktop apps "can import individual vault data directly from your LastPass account, without requiring you to upload a file." Otherwise, you import an exported file in the web app ([Bitwarden help](https://bitwarden.com/help/import-from-lastpass/)). Bitwarden notes: "Additional items such as file attachments and trash will need to be manually uploaded to your vault." It also warns: "Importing does not check for duplicates."

### KeePassXC

KeePassXC is a free, open-source desktop password manager. Its site says it is "Free and open source," works "in a no-nonsense, ad-free, tracker-free, and cloud-free manner," and stores passwords "in an offline, encrypted file that can be stored in any location, including private and public cloud solutions." It runs on Windows, macOS and Linux ([KeePassXC](https://keepassxc.org/)). For someone who left LastPass because they do not want their vault stored by a vendor, this is the main difference.

**Import from LastPass.** KeePassXC's documentation lists "Comma Separated Values (.csv)" among its import options and describes a CSV import wizard where you "may need to re-map the column associations to match the data in your CSV file" ([KeePassXC User Guide](https://keepassxc.org/docs/KeePassXC_UserGuide)). The documentation we read does not describe a LastPass-specific importer, so a LastPass export goes through the general CSV import. The trade-off is that syncing, backups and phone access are set up by the user; the FAQ says syncing "can be easily accomplished by simply storing your KeePassXC database inside your shared cloud folder" ([KeePassXC documentation](https://keepassxc.org/docs/)).

### Apple Passwords

Apple says the Passwords app is available "Starting in iOS 18, iPadOS 18, macOS Sequoia, and visionOS 2," and that it stores "passwords, passkeys, and verification codes" ([Apple Support](https://support.apple.com/en-us/120758)). On Windows, Apple says that with iCloud for Windows, "you can set up iCloud Passwords to access your passwords in Google Chrome or Microsoft Edge." The Apple pages we read do not mention Android or Linux.

**Import from LastPass.** Apple documents CSV import on the Mac: "The passwords from the other app must be stored in a CSV file." The steps are to open the Passwords app on the Mac, "Choose File > Import Passwords from File," choose the CSV file and click Import. Apple then says: "To protect the security of your websites and apps, click Delete [ filename ]." It adds that imported passwords "won't replace passwords you already have" and that "You can review any passwords that couldn't be imported" ([Apple Support](https://support.apple.com/guide/passwords/import-passwords-mchl2f1a184c/mac)).

### Google Password Manager

Google says you can use Google Password Manager to "Create strong and unique passwords, and save them to your Google Account so you don’t have to remember them," and to create and save passkeys to your Google Account ([Google Account Help](https://support.google.com/accounts/answer/6208650?hl=en)). Google offers optional on-device encryption; by default, it says the key for saved passwords "is safely stored in your Google Account" ([Google Chrome Help](https://support.google.com/chrome/answer/11350823?hl=en)).

**Import from LastPass.** Google's help page, "Import or export passwords and passkeys with Chrome," says: "You can only import passwords in the .csv file format to Google Password Manager," and lists LastPass among the apps it links to for export instructions. On a computer, the path is Chrome's More menu, then "Passwords and autofill," "Google Password Manager," "Settings," and "Select file" under "Import passwords." Google says the first line of the file should include the column names "url," "username" and "password." It adds: "You can import 3,000 passwords at a time," "You can store up to 10,000 passwords in your Google Account," and "Not all app and site names migrate in the correct field" ([Google Chrome Help](https://support.google.com/chrome/answer/13068232?hl=en)).

### Free options at a glance

| Free option | Cost | Where it works | How a LastPass vault gets in | Documented import limits |
|---|---|---|---|---|
| Bitwarden Free | Free | Browser, mobile and desktop apps; unlimited devices listed | Direct import from the LastPass account (extensions and desktop apps), or exported file | Attachments and trash need manual upload; duplicates are not checked |
| KeePassXC | Free, open source (GPLv3) | Windows, macOS, Linux | General CSV import with column mapping | No LastPass-specific importer described in the docs read; user manages sync |
| Apple Passwords | Free, built in | iPhone, iPad, Mac, Apple Vision Pro; Windows through iCloud Passwords | CSV import in the Passwords app on Mac | Import is documented on Mac; existing passwords are not replaced |
| Google Password Manager | Free, built in | Chrome and Android; passwords.google.com | CSV import in Google Password Manager settings on a computer | 3,000 passwords per import; 10,000 stored per account; some names may land in the wrong field |

For a fuller comparison of what free and paid plans include, see [free vs paid password managers](/articles/free-vs-paid-password-managers/).

## Paid LastPass alternatives compared

All prices below are in USD, read on December 21, 2026. "Regular" means the price listed without a first-year offer.

*Disclosure: The RoboForm link in this table is an affiliate link; other providers listed are not.*

| Option | Regular price (annual billing) | First-year price on Dec 21, 2026 | Renewal | LastPass import method documented | Latest published third-party audit we found |
|---|---|---|---|---|---|
| LastPass Premium (for reference) | $36 a year ($3 a month, "billed annually"), from LastPass's pricing data | None identified in the pricing data | Not stated separately | Not applicable | Certifications listed; no public pentest report found (see the audit ledger) |
| Bitwarden Premium | $19.80 a year ($1.65 a month) | None shown | Not stated separately | Direct import or exported file | 2025 assessments by Cure53, Unit 42 and Fracture Labs; 2025 cryptography report by ETH Zurich |
| [RoboForm Premium](https://www.rsbrjk4ik.com/FHSQB9/KMKS9/#affiliate) | $29.88 a year ($2.49 a month) | $19.90 for the first year, new users | "Then renews at $29.88/yr" | Exported CSV file | Secfault Security summary, dated February 13, 2025, of a test run August to September 2024 |
| Proton Pass Plus | $35.88 a year ($2.99 a month) | Discount shown against $4.99 a month | "Billed at $35.88 for the first 12 months, then renews at $35.88 every 12 months." | Exported CSV file | Recurity Labs assessment (Jan–Apr 2026, final report May 13, 2026); earlier Cure53 audit (May–June 2023) |
| 1Password Individual | $3.99 a month billed yearly (about $47.88 a year) | $2.99 a month billed yearly for the first 12 months, new customers | Regular price after offer | Direct import in the desktop app, or CSV on 1Password.com | Annual pentest reports moved to the 1Password Trust Center from November 3, 2025; SOC 2 Type 2 and ISO certifications listed |

The LastPass pricing page fills in its prices with a script, so the page text we downloaded showed placeholders instead of numbers. The $36 figure comes from the pricing data in LastPass's own script file (`/assets/js/main.js`), which lists the US "UpfrontAnnual" price for LastPass Premium as 36. The page labels Premium prices as "billed annually" and notes "*Applicable taxes will be applied at checkout."

### Bitwarden Premium

Bitwarden's pricing page lists Premium at "$1.65 per month," "Billed annually at $19.80" ([Bitwarden pricing](https://bitwarden.com/pricing/)). Premium adds "advanced 2FA options, the Bitwarden authenticator (TOTP), encrypted file attachments, emergency access and more" ([Bitwarden help](https://bitwarden.com/help/password-manager-plans/)). Attachments matter for switchers, because LastPass attachments do not come out in the CSV export and Bitwarden says attachments must be uploaded manually. The import routes are the same as for Bitwarden Free.

### RoboForm Premium

RoboForm's pricing page lists Premium as "Premium features, unlimited devices," at "$2.49 /mo Billed annually." It says "New users:" get a first-year price, and "Then renews at $29.88/yr" ([RoboForm pricing](https://www.roboform.com/pricing-personal)). RoboForm's pricing data listed the US first-year price as "$19.90" on December 21, 2026 ([RoboForm pricing data](https://www.roboform.com/javascripts/pricing-geo.html)). RoboForm Free is listed as "Unlimited passwords on a single device," so it carries a device limit of its own, though a different one from LastPass Free.

**Import from LastPass.** RoboForm's help article describes importing a LastPass CSV file in the browser extension, in RoboForm Desktop for Windows and in RoboForm Desktop for Mac, choosing "LastPass" in the import dialog. It notes that credit card or similar form fill information "will be added as a Safenote." Its export steps describe the older LastPass web vault ("Advanced Options" then "Export"), so follow LastPass's current export steps below instead ([RoboForm Help Center](https://help.roboform.com/hc/en-us/articles/4421721070861-How-to-Export-from-LastPass-and-Import-into-RoboForm)).

### Proton Pass Plus

Proton's pricing page shows Pass Plus at "$2.99" a month, with "$4.99" struck through, and says: "Billed at $35.88 for the first 12 months, then renews at $35.88 every 12 months" ([Proton Pass pricing](https://proton.me/pass/pricing)). Pass Plus adds a built-in 2FA authenticator, unlimited hide-my-email aliases, Emergency Access and file attachments. Proton Pass Free lists "Unlimited devices," so Proton also has a free tier without a device limit.

**Import from LastPass.** Proton says "Proton Pass has built-in support for importing your passwords and other data from LastPass." The documented route uses the exported CSV: in the Proton Pass browser extension, go to Settings, then the Import tab, select LastPass as the provider, choose the CSV file and click Import ([Proton support](https://proton.me/support/pass-import-lastpass)).

### 1Password Individual

1Password has no free plan and offers a 14-day free trial. Its regular Individual price is $3.99 a month billed yearly, and the page says promotional prices "are available to new 1Password customers for their first year with annual billing" ([1Password pricing](https://1password.com/pricing/personal)).

**Import from LastPass.** 1Password documents a direct import in its desktop app for Mac, Windows and Linux: sign in to 1Password, choose Import, then LastPass, and enter your LastPass account details. It lists what changes: "Private folders will be converted to tags," "Individual items that are shared with you will be imported," "Password history will be imported for shared items, but not private items," and "Passkeys won't be imported." A file or one-time password attached to an item is "Automatically attached to the same item," but one-time passwords saved in LastPass Authenticator are not imported. If you cannot install the desktop app or want to import a CSV file, 1Password says you can "import your data on 1Password.com" ([1Password Support](https://support.1password.com/import-lastpass/)). 1Password's item-type table lists a file attached to a LastPass item as automatically attached to the same item, which matters because LastPass says its CSV export does not include attachments.

## How third-party security audits compare

Audit details below match our [password manager audit ledger](/articles/password-manager-audit-ledger/) and [free vs paid password managers](/articles/free-vs-paid-password-managers/), rechecked on December 21, 2026.

- **Bitwarden:** its compliance page lists 2025 assessments by Cure53 (browser extension, core application, desktop application, RustCrypto libraries and web vault), a 2025 mobile app assessment by Unit 42, a 2025 web app and network assessment by Fracture Labs, and a 2025 cryptography report by the Applied Cryptography Group at ETH Zurich. No 2026-labelled report was listed on December 21, 2026 ([Bitwarden](https://bitwarden.com/help/is-bitwarden-audited/)).
- **Proton Pass:** Proton's [May 12, 2026 blog post](https://proton.me/business/blog/proton-pass-audit-2026) links a full Recurity Labs assessment covering January 19 to February 6, 2026 (retests in April 2026, final version dated May 13, 2026) across the CLI, desktop app, Android and iOS apps and browser extensions ([Recurity Labs report](https://drive.proton.me/urls/T9BGC6B11W)); its table lists eight findings (seven rated, one unrated observation), with one Medium closed after the second retest and the other seven marked Open. Earlier, Proton's [July 19, 2023 post](https://proton.me/blog/pass-open-source-security-audit) reported a May to June 2023 Cure53 audit where all issues were resolved except one medium-severity issue that could not be resolved "due to a platform limitation in Android".
- **KeePassXC:** ANSSI issued a first-level security certification (`ANSSI-CSPN-2025/16`) on November 17, 2025 for KeePassXC 2.7.9 on Windows 10, with a public 167-page technical evaluation report by Synacktiv ([Synacktiv report](https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf)). Earlier, an external source-code review by Zaur Molotnikov was completed on January 19, 2023 ([KeePassXC documentation](https://keepassxc.org/docs/)).
- **1Password:** its security audits page says that "Effective November 3, 2025, all annual pentest reports will be available through the 1Password Trust Center." It lists SOC 2 Type 2 and ISO 27001:2022, 27017, 27018 and 27701 certifications ([1Password Support](https://support.1password.com/security-assessments/)).
- **RoboForm:** the linked Secfault Security document is a three-page "Summary Overview," dated February 13, 2025. It covers penetration tests carried out from August 26 to September 20, 2024, with 20 person days of effort, and says retests in November 2024 and February 2025 "showed that the issues within the scope were fully fixed." No full report with individual findings is linked ([Secfault Security summary](https://www.roboform.com/pdf/SecfaultSecurity_Summary_Pentesting_2025_v1.0.pdf)).
- **LastPass, Apple Passwords and Google Password Manager:** the audit ledger notes that LastPass's Trust Center lists certifications (SOC 2 Type II, SOC 3, ISO/IEC 27001, ISO/IEC 27701, IRAP and BSI C5) and names Bishop Fox for penetration testing, but we found no public LastPass pentest report. It also found no standalone public password manager pentest report for Apple Passwords or Google Password Manager.

An audit is a point-in-time review of a defined scope. It does not prove a product is free of flaws, and a newer summary is not automatically stronger than an older full report.

## How to export from LastPass and migrate safely

### Step 1: Export from LastPass

LastPass's support article "Export vault data from LastPass as a generic CSV file" says the steps "can only be performed using the LastPass browser extension" ([LastPass Support](https://support.lastpass.com/s/document-item?_LANG=enus&bundleId=lastpass&language=enus&topicId=LastPass%2Fexport-generic-csv.html)). Its steps, as written on December 21, 2026:

1. In your web browser toolbar, select the inactive (gray or black) LastPass icon.
2. Enter your email address and master password, then select Log In.
3. If prompted, complete steps for multifactor authentication.
4. Select the LastPass icon in your browser toolbar.
5. Select the Account tab, then go to Fix a problem yourself > Export vault items > Export data for use anywhere.
6. If prompted, enter your master password.
7. Optional: select "Do not re-prompt for" and choose a time interval.
8. Select Continue. A CSV file containing your data is downloaded.

In Safari, LastPass says the CSV opens in a separate tab, which you save with "Save Page As." If no CSV is generated and LastPass says an email was sent for verification, its article points to export through the website or the LastPass for Desktop app. Both export articles are marked "Last updated: May 26, 2026."

### Step 2: Know what the export leaves out

LastPass lists these limits on its export pages:

- "Exporting attachments is not supported when exporting your LastPass vault data."
- "Exporting TOTP codes for password items (that is, one-time passcodes you generate within your vault) is not supported."
- "Custom item types and custom fields are not supported during import or export."
- On Teams or Business accounts, export "may be limited or prohibited due to policies enabled by your LastPass admin."

Shared folders are a LastPass feature for Families, Teams and Business accounts: LastPass says shared folders are "not available for LastPass Free or LastPass Premium accounts" ([LastPass Support](https://support.lastpass.com/help/what-are-shared-folders)). If you share a LastPass Families vault, check with the other members how shared items should move. 1Password documents that shared folders are converted to vaults and "can only be imported by someone who has administrator privileges in the shared folder."

Before you export, list any attachments, authenticator codes and custom fields you rely on, so you can move them by hand or rebuild them in the new manager.

### Step 3: Import, then check

Import the file using the steps for your chosen manager above, or use a direct import where one is documented. Then check that your most important logins work in the new manager: your main email, banking and any account used to reset other accounts. Check the item count against LastPass, and look for attachments, codes and custom fields that did not come across. Only after that should you turn off LastPass autofill, uninstall LastPass or delete the LastPass account. 1Password's guide, for example, lists "Uninstall LastPass" as a next step "to avoid conflicts with 1Password," and says to turn LastPass two-factor authentication back on if you turned it off, unless you plan to delete the account.

### Step 4: Delete the export file

The CSV file holds your vault in readable form. The vendors say so directly:

- Google: "If you don't delete your password file, anyone who uses the device can open the file and access your passwords."
- RoboForm: "It is strongly recommended that you delete the CSV file after this process because it contains unprotected data. Do not send it to anyone, upload it to the Internet, or even leave it in local storage on your computer."
- KeePassXC: "A CSV file is unencrypted and you should securely delete this file after successfully importing it into KeePassXC."
- Bitwarden: "After your data is imported, delete the exported data file from your computer. This will protect you in the event your computer is compromised."
- Apple: "To protect the security of your websites and apps, click Delete [ filename ]." Apple's export page adds: "Passwords you export are not encrypted and are visible to anyone who has access to the file."

As a practical step, after deleting the file, empty your Trash or Recycle Bin, and check any cloud-synced Downloads folder and email attachments, so no copy is left behind. Do not upload the file to online converters or send it by email or chat.

### Step 5: Change passwords that may have been exposed

Moving passwords to a new manager does not change them. In its December 22, 2022 notice, LastPass said that if a master password did not use its default settings, "as an extra security measure, you should consider minimizing risk by changing passwords of websites you have stored" ([LastPass notice](https://blog.lastpass.com/posts/notice-of-recent-security-incident)). 1Password's import guide gives similar advice: "If your LastPass data was part of a breach and you haven't changed your passwords yet, use 1Password to generate and save new passwords for all your accounts. Start with your most important passwords first, like the ones for your email, financial, and social media accounts."

If you used LastPass around the 2022 incident and have not changed those passwords since, treat the move as a chance to replace them, starting with email, financial accounts and anything that resets other accounts. Choose a new, unique master password for the new manager, and turn on multi-factor authentication where it is offered. Our [password manager breach history](/articles/password-manager-breach-history/) explains what was exposed and what LastPass advised.

## Which alternative fits which LastPass user

- **You left LastPass Free because of the device-type limit and want to stay free:** Bitwarden Free lists unlimited devices, and Proton Pass Free lists unlimited devices.
- **You do not want your vault stored by a vendor:** KeePassXC keeps an offline encrypted file, and you handle syncing and backups.
- **You use only Apple devices, or Apple devices plus Windows:** Apple Passwords is built in and imports a CSV on the Mac.
- **You mainly use Chrome and Android:** Google Password Manager imports a CSV in Chrome and syncs through your Google Account.
- **You want paid extras such as a built-in authenticator, emergency access or attachments:** compare Bitwarden Premium, RoboForm Premium, Proton Pass Plus and 1Password Individual on renewal price and the audits above.
- **You have attachments or shared folders in LastPass:** 1Password's direct import attaches a file attached to a LastPass item to the same item, while Bitwarden says attachments need to be uploaded manually. Either way, plan to move anything that does not come across by hand.
- **You are choosing for a household or a team:** see [best password manager for families](/articles/best-password-manager-for-families/) and [best password manager for small business](/articles/best-password-manager-for-small-business/).

We do not rank these products on ease of use, because we did not use them.

*This article is educational and is not security or purchasing advice.*

## Sources

Read December 21, 2026.

**LastPass**
- LastPass, [Plans and pricing](https://www.lastpass.com/pricing), pricing data in [LastPass site script](https://www.lastpass.com/assets/js/main.js) and [LastPass Trust Center](https://www.lastpass.com/trust-center).
- LastPass Support, [Export vault data from LastPass as a generic CSV file](https://support.lastpass.com/s/document-item?_LANG=enus&bundleId=lastpass&language=enus&topicId=LastPass%2Fexport-generic-csv.html), [Export vault data from LastPass](https://support.lastpass.com/s/document-item?_LANG=enus&bundleId=lastpass&language=enus&topicId=LastPass%2Fexport-vault.html) (both "Last updated: May 26, 2026") and [Manage shared folders in LastPass](https://support.lastpass.com/help/what-are-shared-folders).
- LastPass, [Notice of Security Incident](https://blog.lastpass.com/posts/notice-of-recent-security-incident) (December 22, 2022) and [Security Incident Update and Recommended Actions](https://blog.lastpass.com/posts/security-incident-update-recommended-actions) (March 1, 2023).
- UK Information Commissioner's Office, [LastPass UK Ltd monetary penalty](https://ico.org.uk/action-weve-taken/enforcement/2025/11/lastpass-uk-ltd/) (November 20, 2025), as cited on our breach history page.

**Bitwarden**
- Bitwarden, [Import from LastPass](https://bitwarden.com/help/import-from-lastpass/), [Personal pricing](https://bitwarden.com/pricing/), [Personal password manager](https://bitwarden.com/products/personal/), [Password manager plans](https://bitwarden.com/help/password-manager-plans/), [Integrated authenticator](https://bitwarden.com/help/integrated-authenticator/) and [Compliance, Audits, and Certifications](https://bitwarden.com/help/is-bitwarden-audited/).

**KeePassXC**
- KeePassXC, [KeePassXC Password Manager](https://keepassxc.org/), [Documentation and FAQ](https://keepassxc.org/docs/), [KeePassXC User Guide](https://keepassxc.org/docs/KeePassXC_UserGuide) and [Synacktiv, ANSSI CSPN Evaluation Technical Report for KeePassXC 2.7.9 (PDF)](https://keepassxc.org/assets/pdf/Synacktiv-ANSSI-CSPN-KeePassXC-RTE-v1.3.pdf).

**Apple**
- Apple Support, [Import passwords from another app into Passwords on Mac](https://support.apple.com/guide/passwords/import-passwords-mchl2f1a184c/mac), [Export passwords from your Mac to a file](https://support.apple.com/guide/passwords/export-passwords-mchl35b12625/mac) and [Use the Passwords app](https://support.apple.com/en-us/120758).

**Google**
- Google Account Help, [Get started with Google Password Manager](https://support.google.com/accounts/answer/6208650?hl=en); Google Chrome Help, [Import or export passwords and passkeys with Chrome](https://support.google.com/chrome/answer/13068232?hl=en) and [Get started with on-device encryption](https://support.google.com/chrome/answer/11350823?hl=en).

**RoboForm**
- RoboForm Help Center, [How to Export from LastPass and Import into RoboForm](https://help.roboform.com/hc/en-us/articles/4421721070861-How-to-Export-from-LastPass-and-Import-into-RoboForm).
- RoboForm, [Personal plans and pricing](https://www.roboform.com/pricing-personal), [pricing data](https://www.roboform.com/javascripts/pricing-geo.html) and [Secfault Security, RoboForm Security Review, Summary Overview (PDF)](https://www.roboform.com/pdf/SecfaultSecurity_Summary_Pentesting_2025_v1.0.pdf).

**Proton**
- Proton, [How to import from LastPass to Proton Pass](https://proton.me/support/pass-import-lastpass), [Proton Pass pricing](https://proton.me/pass/pricing), [Proton Pass 2026 security audit](https://proton.me/business/blog/proton-pass-audit-2026) (May 12, 2026), [Recurity Labs, Proton Pass Security Assessment & Retests](https://drive.proton.me/urls/T9BGC6B11W) and [Proton Pass is open source and audited for security](https://proton.me/blog/pass-open-source-security-audit) (July 19, 2023).

**1Password**
- 1Password Support, [Move your data from LastPass to 1Password in the desktop app](https://support.1password.com/import-lastpass/) (published August 17, 2026) and [Security audits of 1Password](https://support.1password.com/security-assessments/); 1Password, [Pricing for individuals and families](https://1password.com/pricing/personal).
