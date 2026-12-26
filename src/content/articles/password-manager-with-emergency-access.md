---
title: "Password Managers With Emergency Access: Which Plans Include It, Wait Times, and Free Alternatives"
seoTitle: "Password Manager Emergency Access: Plans, Wait Times"
description: "Password manager emergency access compared: which plans include it, wait times, what contacts get, and free Apple, Google and KeePassXC options."
slug: password-manager-with-emergency-access
date: 2026-12-24
author: "ProofSift Research"
target_query: "password manager with emergency access"
category: "Password Managers"
affiliateDisclosure: true
testing: research-based
lastChecked: 2026-12-24
draft: false
---

> This guide is research-based. It compares official help-center and support pages, vendor pricing and feature pages, published third-party audit documents, and Apple, Google and KeePassXC documentation, all read on **December 24, 2026**. We did not install, subscribe to, or test any emergency-access handoff ourselves, and we make no claim about how these features work in practice. Every step and limit below is what the vendor's own documentation says. Prices are in US dollars as shown on the vendors' pricing pages; currency and VAT may vary by region, and prices change often, so check each vendor's page before you pay.

## TL;DR

- **The free built-in options do not hand over your saved passwords through their legacy tools.** Apple says a Legacy Contact cannot access "data stored in your iCloud Keychain (payment information, passwords, and passkeys)." Google's Inactive Account Manager help page says "some information can't be shared" and does not list saved passwords among its example data.
- **KeePassXC has no account and no wait timer.** Its data sits in an offline encrypted `.kdbx` file, so access for someone else depends on them having the file and its password (and any key file), arranged through physical or legal custody.
- **Four paid managers document a built-in emergency access feature with a waiting period:** Bitwarden, RoboForm, Proton and Keeper. 1Password does not document an automated wait-timer feature; it relies on a printable Emergency Kit and, on family plans, recovery by a family organizer.
- **Wait times differ.** Bitwarden: minimum one day. RoboForm: "Immediately" to 30 days. Proton: 1, 2, 3, 7, 14 or 30 days. Keeper: immediately up to three months.
- **What a contact gets differs.** Bitwarden offers view or takeover. Keeper says contacts get read-only access. RoboForm opens the data in view-only mode and lets the contact download items. With Proton, the contact gets access to your Proton Account and can switch between their account and yours.
- **Regular prices for one person, read on December 24, 2026:** Bitwarden Premium $19.80 a year, RoboForm Premium $29.88 a year, Proton Pass Plus $35.88 a year, Keeper Unlimited $42.99 a year, and 1Password Individual $3.99 a month billed yearly (about $47.88 a year).
- **Emergency access is a technical handoff, not a will.** Rules on digital assets and executors vary by country and region, so check local estate-planning rules.
- **Sharing logins with a household while everyone is alive is a different question.** See [best password manager for families](/articles/best-password-manager-for-families/).

## What "emergency access" means in a password manager

In the vendor documentation we read, emergency access follows a similar pattern:

1. You add a trusted contact in advance, while you can still sign in.
2. Later, the contact requests access.
3. You are notified and can approve or deny the request.
4. If you do not respond, access is granted automatically after a waiting period you chose.

The details differ in who can set it up (usually a paid plan), whether the contact needs an account, how long the wait can be, and whether the contact can only read your data or take over the account. Those differences are the core of this guide.

**A technical handoff is not a legal one.** A password manager can decide who gets into a vault, but who is entitled to a person's accounts after death or incapacity is a legal question, and digital-legacy and executor rules vary by jurisdiction. Treat emergency access as one part of an estate plan, alongside advice that fits where you live.

## Start with the free built-in options

### Apple Legacy Contact

Apple describes a Legacy Contact as "someone you choose to have access to certain data in your Apple Account after your death." The contact needs "The access key that you generate when you choose them as your Legacy Contact" and "Your death certificate," though "Documentation requirements might vary by country or region" ([Apple Support](https://support.apple.com/en-us/102631)).

The key limit for passwords is stated by Apple itself: "Your Legacy Contact can't access certain information. Inaccessible data includes movies, music, books, or subscriptions you purchased with your Apple Account, and data stored in your iCloud Keychain (payment information, passwords, and passkeys)" ([Apple Support](https://support.apple.com/en-us/102631)). Apple's page on accessible data repeats that a Legacy Contact can't access "Information stored in the account holder's iCloud Keychain, such as user names and passwords entered in Safari" ([Apple Support](https://support.apple.com/en-us/103128)).

So Legacy Contact is useful for photos, files and messages, but by Apple's own wording it is not a way to pass on passwords and passkeys saved in iCloud Keychain or the Passwords app.

### Google Inactive Account Manager

Google says Inactive Account Manager "is a way for users to share parts of their account data or notify someone if they've been inactive for a certain period of time." You can "select up to 10 people to receive this data," and "some information can't be shared" ([Google Account Help](https://support.google.com/accounts/answer/3036546?hl=en)). Contacts receive a download link, and Google uses the contact's phone number "for the sole purpose of ensuring that only the trusted contact can actually download your data."

On saved passwords, Google's public help page does not say directly whether passwords saved in Google Password Manager are included. It does not list them: its example of shared data names "Blogger," "Drive," "Mail" and "YouTube." Google's Chrome export page says that to export saved passwords, you visit "Password Manager Settings," separately from the Chrome data export ([Google Chrome Help](https://support.google.com/chrome/answer/10248834?hl=en)). The list of data types you can share appears when you set up the plan while signed in, which we did not do. Until Google states it on a public page, do not assume your saved passwords will reach your contacts this way.

Google also says it "reserves the right to delete an inactive Google Account and its activity and data if you're inactive across Google for at least two years" ([Google Account Help](https://support.google.com/accounts/answer/3036546?hl=en)).

### KeePassXC (offline file)

KeePassXC has no KeePassXC account and no built-in cloud service. Its site says passwords are stored "in an offline, encrypted file that can be stored in any location, including private and public cloud solutions" ([KeePassXC](https://keepassxc.org/)). Its user guide says KeePassXC "supports adding a randomly generated, static key file and hardware keys such as YubiKey and OnlyKey" as extra database credentials ([KeePassXC User Guide](https://keepassxc.org/docs/KeePassXC_UserGuide)).

Because there is no server, there is no request-and-wait process. Someone can open the database only if they have the file and whatever unlocks it: the database password, plus the key file or hardware key if one is set. In practice, that means arranging physical or legal custody of the file and its unlock secrets, for example with estate documents. The guide also describes an HTML export as a "paper backup," but warns that exporting "will result in all of your passwords and sensitive information being stored in an unencrypted format" and that a paper backup "exposes your passwords to potentially insecure components, like printer drivers." Any printed copy needs the same careful storage.

### Free options at a glance

| Free option | Legacy or emergency feature | Waiting period | Saved passwords passed on? | What it depends on |
|---|---|---|---|---|
| Apple Legacy Contact | Access to certain Apple Account data after death | After death, once Apple verifies the request | No: Apple says Keychain data, including passwords and passkeys, is not accessible | Access key plus death certificate (documents may vary by country or region) |
| Google Inactive Account Manager | Share parts of account data or notify contacts after inactivity | "A certain period of time" of inactivity, set by you | Not stated on the public help page; not in its example list | Google Account inactivity; contact's phone number to download |
| KeePassXC | None built in; offline file | None | Yes, if the person has the file and its unlock secrets | Physical or legal custody of the file, password and any key file |

## Paid password managers with emergency access, compared

All prices below are in USD, read on December 24, 2026. "Regular" means the price listed without a first-year discount.

*Disclosure: The RoboForm link in this table is an affiliate link; other providers listed are not.*

| Password manager | Plan needed to set up emergency access | Regular price (annual billing) | Contacts | Wait time options | What the contact gets | Contact needs an account? |
|---|---|---|---|---|---|---|
| Bitwarden | Premium, including members of Families (and Teams, Enterprise) | Premium $19.80 a year; Families $47.88 a year | "There is no limit to the number of trusted emergency contacts a premium user can have" | Minimum one day; no maximum stated on the pages read | View (read access) or Takeover (new master password) | Yes, free or premium, on the same Bitwarden server |
| [RoboForm](https://www.rsbrjk4ik.com/FHSQB9/KMKS9/#affiliate) | Premium or Family ("Granting Emergency Access is a premium feature") | Premium $29.88 a year; Family $47.75 a year | "More than one Emergency Contact can be selected"; no maximum stated | Immediately, 12 hours, 24 hours, 2, 3, 7, 14 or 30 days | All RoboForm data, opened "in view only mode," with an option to download items | Yes, an existing Free or Premium account |
| Proton Pass | Any paid Proton plan, including Pass Plus | Pass Plus $35.88 a year | Up to five | 30, 14, 7, 3, 2 or 1 day | Access to the Proton Account | Yes, a Proton Mail email address |
| 1Password | No automated emergency access documented | Individual $3.99 a month billed yearly (about $47.88 a year) | Not applicable | Not applicable | Emergency Kit lets someone sign in; family organizer can recover a member's account | Not applicable |
| Keeper | Consumer plans (Keeper Password Manager and Keeper Family) | Keeper Unlimited $42.99 a year; Keeper Family $91.99 a year | Up to five | Immediately up to three months | Read-only access | Yes, a Keeper account and a sharing relationship |

### Bitwarden

Bitwarden says emergency access lets you appoint "trusted emergency contacts who can request access to your Bitwarden vault if needed." Adding a contact "is available to premium users, including members of Families, Teams, and Enterprise plans," while "Anyone with a free or premium Bitwarden account on the same Bitwarden server can be designated as a trusted emergency contact" ([Bitwarden help](https://bitwarden.com/help/emergency-access/)).

- **Access levels:** "View" gives "view/read access to all items in your individual vault, including login items' passwords and attachments." "Takeover" means the contact "must create a master password for permanent read/write access to your vault," which will replace your previous master password and remove any two-step login methods.
- **Wait time:** if you do not respond, "access is automatically approved after the wait time you specified." "The minimum wait time is one day" ([Bitwarden help](https://bitwarden.com/help/add-and-manage-trusted-emergency-contacts/)).
- **Invitations:** "Invitations to become a trusted emergency contact are only valid for five days," and you must confirm the contact after they accept.
- **Rejecting:** rejecting a request "will not remove the grantee from being a trusted emergency contact."

Premium is "$1.65 per month," "Billed annually at $19.80," and Families is "Billed annually at $47.88." The page says "Pricing shown in USD and based on an annual subscription. Taxes not included" ([Bitwarden pricing](https://bitwarden.com/pricing/)).

### RoboForm

RoboForm describes Emergency Access as letting you "select a trusted contact to securely obtain access to your RoboForm Data in the event of death, incapacitation, or simply as a method of account recovery." "Granting Emergency Access is a premium feature," while "all RoboForm users (free and Premium) are able to receive Emergency Access" ([RoboForm Help Center](https://help.roboform.com/hc/en-us/articles/115005664827-What-is-Emergency-Access-and-how-does-it-work)). Its security whitepaper (v1.9, February 2023) says a limited exception for Free users includes the ability to "accept Emergency Access invitations" ([RoboForm Security Whitepaper](https://www.roboform.com/pdf/RoboForm_Security_White_Paper.pdf)).

- **Contact account:** "Emergency Access will not send an invitation to an email that is not already associated with a Free or Premium account."
- **Wait time:** the setup guide lists timeout periods of "Immediately," "12 hours," "24 hours," "2 days," "3 days," "7 days," "14 days" and "30 days." The timer starts when the contact requests access ([RoboForm Help Center](https://help.roboform.com/hc/en-us/articles/115005825828-How-to-set-up-Emergency-Access)).
- **What the contact gets:** the grantor's account data "will open in view only mode with an option for the Emergency Contact to also download specific items or the entire" account data. Downloaded data appears in the contact's own account in a folder named after the grantor's email.
- **Revoking:** "Emergency Access can be revoked by the grantor at any time."

RoboForm's pricing page lists Premium at "$2.49 /mo Billed annually," says "New users:" pay a first-year price, and "Then renews at $29.88/yr." Family says "Then renews at $47.75/yr." The price data the page loads, shown in USD, listed Premium at "$19.90" and Family at "$31.95" for the first year, with a "33%" banner ([RoboForm pricing](https://www.roboform.com/pricing-personal), [RoboForm pricing data](https://www.roboform.com/javascripts/pricing-geo.html)). The pricing page marks Emergency Access as not included for Free. For how free and paid plans differ more broadly, see [free vs paid password managers](/articles/free-vs-paid-password-managers/).

### Proton Pass

Proton says its Emergency Access feature lets you "choose up to five emergency contacts who can gain access to your account in the event of illness, death, or another emergency." "Emergency Access is available on all paid Proton plans," and "Both you and your contact must have a Proton Mail email address" ([Proton support](https://proton.me/support/emergency-access)).

- **Scope:** Proton describes access to "your account," and after approval the contact can switch between their account and yours. It is an account-level feature, not a Pass-only one.
- **Wait time:** "Wait time options: 30 days, 14 days, 7 days, 3 days, 2 days, 1 day." The pages we read do not list an immediate option.
- **Approval:** the request "is automatically granted at the end of the waiting period," or earlier if you approve it manually. Proton says it notifies you whenever a request is made, "so you can deny the request if it's not a real emergency."

Proton's Pass pricing page shows Pass Plus at "$2.99" a month, with "$4.99" struck through, and says "Billed at $35.88 for the first 12 months, then renews at $35.88 every 12 months." Its comparison table marks Emergency Access as not included for the free plan and included for Pass Plus, Pass Family and Proton Unlimited ([Proton Pass pricing](https://proton.me/pass/pricing)).

### 1Password: Emergency Kit instead of a wait timer

We found no 1Password support page describing an automated emergency access feature with a trusted contact and waiting period. Instead, 1Password documents an Emergency Kit: "a PDF document with your account details and a place to write your 1Password account password." It contains the sign-in address, email address, Secret Key, a place for the account password and a setup QR code. 1Password suggests you "Give a copy to someone you trust, like your spouse or someone in your will," and print a copy "to keep in a safe deposit box or with your passport or birth certificate" ([1Password Support](https://support.1password.com/emergency-kit/)).

The difference from a wait-timer feature is practical: whoever holds a completed Emergency Kit, including the written account password, can sign in, and there is no waiting period or notification to you. If two-factor authentication is turned on for the account, 1Password also advises writing down "the 16-character secret next to the QR code" on the Emergency Kit, so someone signing in later may need that secret too.

On family plans, "If you're a family organizer ... you can recover accounts for family or team members if they can't sign in to or unlock 1Password," and 1Password advises: "Make sure at least two family or team members can recover accounts" ([1Password Support](https://support.1password.com/recovery/)). Its family recovery plan page says "You can't recover your own account, so make sure you make at least one other person a family organizer" ([1Password Support](https://support.1password.com/family-recovery-plan/)).

1Password's pricing page lists regular prices of "$3.99 per month for Individual and $5.99 per month for Families," with a first-year promotion for new customers billed yearly ([1Password pricing](https://1password.com/pricing/personal)).

### Keeper

Keeper says Emergency Access lets you "designate up to five emergency contacts and decide how much time should pass before their access is granted," and that it "is only available for non-business accounts" ([Keeper docs](https://docs.keeper.io/user-guides/emergency-access)). Its feature page says it is "Available on personal and family plans" and "available on consumer plans, including Keeper Password Manager and Keeper Family Password Manager" ([Keeper](https://www.keepersecurity.com/features/emergency-access/)).

- **Wait time:** "Choose a waiting period for each contact, from immediately up to three months." The countdown begins when the trusted user attempts to access your vault.
- **Access level:** "Read-only access. Trusted contacts can view what they need, but they can't edit, move, delete or export anything from your vault."
- **Contact account:** the contact needs a Keeper account and an established sharing relationship; non-users receive an invite to sign up.
- **Recent change:** Keeper's docs say: "Beginning December 9, 2026, any pending or granted Emergency Access request will be automatically cancelled when the vault owner logs in to their Keeper account." Contacts remain in place and can submit a new request.

Keeper's pricing page loads prices with a script. As displayed on December 24, 2026, it showed Keeper Unlimited at "$3.58/ month," "$42.99 billed annually," and Keeper Family at "$7.67/ month," "$91.99 billed annually." The FAQ lists "Emergency access" for Keeper Unlimited, and the Family card lists "Emergency access for estate planning" ([Keeper pricing](https://www.keepersecurity.com/pricing/personal-and-family.html)).

### Dashlane (brief note)

Dashlane's support page "Share your data with a trusted person," updated November 18, 2026, says: "The previous emergency contact feature was available only in the desktop app, which we no longer offer." It describes a manual process instead: export an encrypted DASH file, store it safely, and share its password separately with a trusted person ([Dashlane support](https://support.dashlane.com/hc/en-us/articles/4407179219986-Share-your-data-with-a-trusted-person)).

## Questions to ask before you set it up

- **Does the person you trust already have an account?** Bitwarden, RoboForm, Proton and Keeper all require the contact to have an account with the same provider, and RoboForm will not send an invitation to an email without one.
- **Do you want the contact to read or to take over?** Bitwarden lets you choose view or takeover; Keeper says access is read-only.
- **How long a wait fits your situation?** A longer wait gives you more time to deny a mistaken request. RoboForm and Keeper allow immediate access.
- **Is the feature on your plan?** On the pages read, Bitwarden Free, RoboForm Free and Proton Pass Free do not include setting up emergency access.
- **Have you told your contact?** A contact who does not know they were named, or where to find instructions, cannot act when needed.

## Third-party audits

Emergency access features rely on the same encryption as the rest of each product, so published audits are relevant context. Our [password manager audit ledger](/articles/password-manager-audit-ledger/) records them in detail:

- **Bitwarden:** 2025 third-party assessments by Cure53, Unit 42 and Fracture Labs, with full reports public.
- **RoboForm:** a three-page Secfault Security summary, dated February 13, 2025, of tests run August to September 2024; no full report linked.
- **Proton Pass:** a Recurity Labs assessment (final report dated May 13, 2026), with the full report public, alongside a 2023 Cure53 audit.
- **1Password:** annual pentest reports available through the 1Password Trust Center from November 3, 2025.
- **Keeper:** the Keeper Trust Center lists penetration tests dated 2026, behind access requests; no public pentest report found.
- **KeePassXC:** an ANSSI first-level security certification on November 17, 2025, with a public technical report by Synacktiv.

An audit is a point-in-time review of a defined scope.

## Passkeys

Passkeys are stored inside your password manager or platform account, so whoever gains access to that vault or account may also reach them, depending on the product. Apple states that passkeys in iCloud Keychain are not accessible to a Legacy Contact. For how passkeys compare with hardware security keys, see [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).

## FAQ

**Which password managers have emergency access?**
Among the products on this page, Bitwarden, RoboForm, Proton and Keeper document a built-in emergency access feature with trusted contacts and a waiting period. 1Password documents an Emergency Kit and family organizer recovery instead. Dashlane says its previous emergency contact feature was only in the desktop app, which it no longer offers.

**Can a free password manager give someone emergency access?**
On the pages read, setting up emergency access requires a paid plan at Bitwarden, RoboForm and Proton, though a contact can hold a free account at Bitwarden and RoboForm. Apple Legacy Contact and Google Inactive Account Manager are free, but Apple says Keychain passwords and passkeys are not accessible to a Legacy Contact.

**Does Apple Legacy Contact include passwords?**
No. Apple says a Legacy Contact can't access "data stored in your iCloud Keychain (payment information, passwords, and passkeys)."

**Does 1Password have emergency access?**
We found no 1Password support page describing an automated emergency access feature with a waiting period. 1Password documents the Emergency Kit PDF and, on family plans, recovery by a family organizer.

**Is emergency access the same as a will?**
No. It is a technical way to hand over access. Legal rights to a person's accounts depend on local law, which varies by jurisdiction.

*This article is educational and is not legal, estate-planning, security or purchasing advice.*

## Sources

Read December 24, 2026.

- Apple Support, [How to add a Legacy Contact for your Apple Account](https://support.apple.com/en-us/102631) (published September 14, 2026) and [Data that a Legacy Contact can access](https://support.apple.com/en-us/103128) (published April 2, 2026).
- Google, [About Inactive Account Manager](https://support.google.com/accounts/answer/3036546?hl=en), [Inactive Google Account Policy](https://support.google.com/accounts/answer/12418290?hl=en) and [Export your data from Chrome](https://support.google.com/chrome/answer/10248834?hl=en).
- KeePassXC, [KeePassXC Password Manager](https://keepassxc.org/) and [KeePassXC User Guide](https://keepassxc.org/docs/KeePassXC_UserGuide).
- Bitwarden, [Emergency Access](https://bitwarden.com/help/emergency-access/), [Add and manage trusted emergency contacts](https://bitwarden.com/help/add-and-manage-trusted-emergency-contacts/), [Request and grant emergency access](https://bitwarden.com/help/request-and-grant-emergency-access/) and [Personal pricing](https://bitwarden.com/pricing/).
- RoboForm, [What is Emergency Access and how does it work?](https://help.roboform.com/hc/en-us/articles/115005664827-What-is-Emergency-Access-and-how-does-it-work), [How to set up Emergency Access](https://help.roboform.com/hc/en-us/articles/115005825828-How-to-set-up-Emergency-Access), [Personal plans and pricing](https://www.roboform.com/pricing-personal), [pricing data loaded by the pricing page](https://www.roboform.com/javascripts/pricing-geo.html) and [Security Whitepaper (PDF)](https://www.roboform.com/pdf/RoboForm_Security_White_Paper.pdf).
- Proton, [Emergency access](https://proton.me/support/emergency-access) and [Proton Pass pricing](https://proton.me/pass/pricing).
- 1Password, [Get to know your Emergency Kit](https://support.1password.com/emergency-kit/), [Recover accounts for family or team members](https://support.1password.com/recovery/), [Implement a recovery plan for your family](https://support.1password.com/family-recovery-plan/), [The complete guide to digital estate planning](https://1password.com/blog/get-started-digital-estate-planning) (July 31, 2024) and [Pricing for individuals and families](https://1password.com/pricing/personal).
- Keeper, [Emergency Access documentation](https://docs.keeper.io/user-guides/emergency-access), [How do I set up an emergency contact in Keeper?](https://help.keeper.io/article/265-how-do-i-set-up-an-emergency-contact-in-keeper), [Emergency Access feature page](https://www.keepersecurity.com/features/emergency-access/) and [Personal and Family pricing](https://www.keepersecurity.com/pricing/personal-and-family.html).
- Dashlane, [Share your data with a trusted person](https://support.dashlane.com/hc/en-us/articles/4407179219986-Share-your-data-with-a-trusted-person) (updated November 18, 2026).
- ProofSift, [Password manager third-party audit ledger](/articles/password-manager-audit-ledger/).
