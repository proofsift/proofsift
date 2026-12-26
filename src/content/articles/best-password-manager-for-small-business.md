---
title: "Best Password Manager for Small Business? A Decision Guide by Team Size (Prices Checked December 2026)"
seoTitle: "Business Password Manager Guide: Costs & Team Plans"
description: "Compare business password managers for 3, 10 or 30 staff: checked prices for Bitwarden, 1Password & Proton Pass, offboarding rules and audit logs."
slug: best-password-manager-for-small-business
date: 2026-12-10
author: "ProofSift Research"
target_query: "best password manager for small business"
category: "Password Managers"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-10
draft: false
---

> This guide is based on vendor pricing pages, vendor help-center documentation, published audit pages, a vendor security notice, and government and industry reports. Prices and plan details were read on **December 10, 2026**. The products were not tested: we have not set up a trial team, timed an onboarding, or run an offboarding in any of these products. Plans change often, so check each vendor's page before you buy.
>
> This page has no affiliate links.

## TL;DR

- **A password manager fixes one real problem, not all of them.** In Verizon's 2026 data on small and medium-sized businesses, exploited vulnerabilities were the top way in (26%), credential abuse was second (13%) and phishing third (9%). Shared passwords and leavers are a real risk, but patching and multi-factor authentication matter at least as much.
- **Do not choose on list price alone.** The feature that costs extra is often the one you need on the day someone leaves: admin recovery, directory sync or SSO.
- **3 people:** the cheapest plans with an admin panel are enough. Proton lists a free Pass Basic tier (3 to 10 users, one device per user, one secure vault). Among paid plans, Proton Pass Essentials ($1.99 per user per month, billed annually) or Bitwarden Teams ($4) fit; 1Password's Teams Starter Pack ($24.95 a month) is a 10-seat pack, so it costs more than three seats would at Proton or Bitwarden.
- **10 people:** the decision turns on whether you need automatic removal of leavers (SCIM or directory sync) and how much your staff will tolerate a less polished app. We could not measure the second point, so we do not rank on it.
- **30 people:** you are likely to want SSO, an identity-provider link and admin account recovery. That moves you to Bitwarden Enterprise, 1Password Business or Proton Pass Professional. NordPass also documents account recovery for business users: if the recovery code is lost, the organization owner approves the request ([NordPass support](https://support.nordpass.com/hc/en-us/articles/360017323858-Account-Recovery-for-business-users)).
- **Whatever you buy, rotate shared passwords when someone leaves.** 1Password's offboarding guide says to change every password the person could reach, and Bitwarden says removed members' devices may keep a read-only cache for a short time.

## What a small business actually needs from a password manager

A consumer-grade manager protects one person. A business manager has to protect a *process*: who can see which login, who can recover a locked-out colleague, and what happens on the last day of an employee. CISA's guidance for everyday users says a password manager is "one of the easiest ways" to avoid stolen or reused logins ([CISA](https://www.cisa.gov/secure-our-world/use-strong-passwords)). That is the baseline. For a team, five questions matter more than the logo:

1. **Sharing:** can you share a login with a group instead of sending it in chat?
2. **Recovery:** if someone forgets their master password, can an admin help, and what happens if the admin is the one locked out?
3. **Offboarding:** can you cut off a leaver quickly without losing the work logins they created?
4. **Visibility:** is there a log of who used or changed what?
5. **Evidence:** has the vendor published independent audits, and has it had a serious incident?

## The threat picture, with limits

Verizon's 2026 Data Breach Investigations Report analyzed more than 22,000 breaches. For small and medium-sized businesses it lists the initial access methods as **exploitation of vulnerabilities (26%), credential abuse (13%) and phishing (9%)**, and shows credentials among the data compromised in 31% of those breaches. Verizon counts organizations with fewer than 1,000 employees as small, which is broader than most readers' idea of a small business ([Verizon 2026 Data Breach Investigations Report, SMB focused analysis](https://www.verizon.com/business/resources/Td15/reports/2026-dbir-data-breach-investigations-report.pdf)).

Read that carefully. It does **not** say a password manager prevents most small-business breaches. Credential abuse is one entry route, and vulnerable software was more common in this dataset. A password manager helps with reuse, weak passwords and shared-login chaos. It does not patch your firewall.

## What each product publishes (read December 10, 2026)

Prices are US dollars, billed annually, before tax, as shown on each vendor's page on the date above.

| | **Bitwarden Teams** | **Bitwarden Enterprise** | **1Password Teams Starter Pack** | **1Password Business** | **Proton Pass Essentials** | **Proton Pass Professional** |
|---|---|---|---|---|---|---|
| Price | $4 per user/mo | $6 per user/mo | $24.95/mo for 10 users (up to 20 with $4.99 add-on seats) | $8.99 per user/mo | $1.99 per user/mo (3 to 30 users) | $4.99 per user/mo (min. 3 users) |
| Event/audit logs | Yes (event logs) | Yes | Not included (pricing comparison) | Usage and audit reports | Not included (pricing comparison) | Yes (activity logs) |
| Directory sync / SCIM | Yes | Yes | Not included (pricing comparison) | Provisioning with Okta, Entra ID, OneLogin, Duo and others | No | SSO and SCIM |
| SSO | No | Yes | No | Yes | No | Yes |
| Admin account recovery | No (documented as Enterprise-only) | Yes ("available for Enterprise organizations") | Owners and administrators can recover accounts | Yes, plus a custom recovery permission | Admin can reset a user's password | Same |

Sources: [Bitwarden pricing](https://bitwarden.com/pricing/business/), [Bitwarden account recovery](https://bitwarden.com/help/account-recovery/), [1Password plans](https://1password.com/teams/pricing), [1Password recovery plan](https://support.1password.com/team-recovery-plan/), [Proton Pass pricing](https://proton.me/business/pass/pricing), [Proton: regain access](https://proton.me/support/pass-business-change-user-account-passwords). Where a cell says "not included", the vendor's own plan comparison marks the feature as not included.

**NordPass.** NordPass's official pricing page lists feature tiers: Teams (described as for small teams of up to 10 users) has user activity monitoring and SSO with Google Workspace; Business adds group and folder sharing and data-breach monitoring; the top tier adds SSO and automatic user management through Entra ID and Okta ([NordPass business plans](https://nordpass.com/plans/business/)). We could not read dollar prices on NordPass's own pricing pages: the prices load dynamically, and direct requests to the site were refused. We do not quote NordPass prices in this guide. If you already use other Nord products, ask NordPass for a business quote ([NordPass business plans](https://nordpass.com/plans/business/)) and compare it yourself.

Keeper, Dashlane, LastPass and others also sell team plans; we did not read their current pages, so they are not compared.

## Cost by team size (arithmetic from the list prices above)

| Team | Proton Pass Essentials | Bitwarden Teams | Bitwarden Enterprise | 1Password | Proton Pass Professional |
|---|---|---|---|---|---|
| 3 people | $71.64/yr | $144/yr | $216/yr | $299.40/yr (Starter Pack, 10-seat minimum) | $179.64/yr |
| 10 people | $238.80/yr | $480/yr | $720/yr | $299.40/yr (Starter Pack) or $1,078.80/yr (Business) | $598.80/yr |
| 30 people | $716.40/yr | $1,440/yr | $2,160/yr | $3,236.40/yr (Business; Starter Pack tops out at 20 members) | $1,796.40/yr |

At 10 people, Proton Pass Essentials ($238.80 a year) is the cheapest paid line here. 1Password's Starter Pack ($299.40 a year) costs more, but it is a flat 10-seat price that includes account recovery by owners and administrators. If you need an identity-provider link, the page says that is a Business feature, and the cost per user rises sharply.

## Decision by team size

### 3 people

The usual risks are shared logins in a chat thread and one person who "knows the passwords". Any plan with a shared vault, two administrators and a recovery path works. Proton's pricing page also lists a free **Pass Basic** tier for 3 to 10 users (the page lists one device per user and one secure vault), which may be enough to start. Among paid plans, **Proton Pass Essentials** ($71.64 a year for three users) is the cheapest option we found. Bitwarden Teams costs more, and its code is open source, as is Proton Pass's.

What matters most at this size is not the vendor but **a second owner**. 1Password's own recovery guidance says you cannot recover your own account, and tells owners to add at least one other person to the Owners group and to save the Emergency Kit ([1Password](https://support.1password.com/team-recovery-plan/)). Whatever you choose, do the equivalent.

### 10 people

This is where leavers and contractors start to appear. The question is whether you will manually rotate and remove, or want the directory to do it. Bitwarden Teams ($4) includes directory sync and SCIM provisioning per its pricing page. Proton Pass lists SCIM only at Professional. 1Password's page lists identity-provider integrations under Business. If you are on Google Workspace or Microsoft 365 and tired of hand-removing people, that line item is worth more than a $2-a-seat price difference.

If you do not run an identity provider, a simple plan plus a written offboarding checklist (below) is often enough for ten people.

### 30 people

SSO, policies and admin account recovery sit on higher plans: Bitwarden documents account recovery as an Enterprise feature, and Proton lists SSO, SCIM, policies and activity logs under Professional. Keep the admin group small: 1Password's best-practice guidance says to keep Owners and Administrators as small as possible and use custom groups for narrow tasks ([1Password](https://support.1password.com/business-security-practices/)).

## Offboarding: what the vendor documents say

A step that is easy to skip in a password-manager rollout is not setup; it is the last day. These are vendor statements, not our tests.

- **A shared password the leaver has seen is already out.** 1Password's offboarding guide says to change the password for each item in the vaults the person could access, and if they belonged to Owners or Administrators, to "assume they accessed every password in the vaults they can manage" ([1Password](https://support.1password.com/offboarding/)).
- **1Password:** the guide's order is move data, suspend, change shared passwords, then delete. It warns that deleting an account permanently removes items in the person's Employee vault, with no recovery, so work items must be moved to a shared vault first ([1Password](https://support.1password.com/offboarding/)).
- **Bitwarden:** "Revoke" is temporary and does not occupy a seat; "Remove" ends shared access but, in most cases, does not delete the person's own account, so they keep items saved in their personal vault. Bitwarden also says offline devices cache a read-only copy and some clients may keep it for a short time after removal, and recommends updating credentials if you anticipate malicious use ([Bitwarden: revoke](https://bitwarden.com/help/revoke-users/), [Bitwarden: remove](https://bitwarden.com/help/remove-users/)).
- **Proton:** Proton's help page for removing users from a Proton for Business organization says deleting a user permanently deletes their account and all its data, and that this cannot be undone ([Proton](https://proton.me/support/remove-users-organization)). For Proton Pass specifically, Proton's business blog "How to revoke access when a project ends" says that when removing a team member from Proton Pass, an administrator can revoke their active sessions and remove them from the organization, and that "for shared vaults they own, transfer ownership to another team member first." It adds that removing someone "doesn't prevent them from using passwords they've already saved," so shared passwords they knew should be changed ([Proton blog](https://proton.me/business/blog/revoke-access)).

A vendor-neutral checklist that follows from those documents:

1. Before the last day: have the person move any work logins into shared vaults or collections.
2. On the last day: suspend or revoke (reversible) before you delete.
3. Rotate the shared passwords that matter most (email, banking, domain registrar, cloud admin) first.
4. Check recovery and 2FA: remove the person from any account that still uses their phone number.
5. Only then delete or remove the account.

## Audit and breach records

Evidence is uneven across vendors, so it helps to know what each publishes.

- **Bitwarden** lists third-party audits and penetration tests on its compliance page, including 2025 assessments of its browser extension, core application, desktop app and web vault by Cure53, and states that it is ISO 27001 certified ([Bitwarden](https://bitwarden.com/help/is-bitwarden-audited/)).
- **1Password** says it is SOC 2 Type 2 certified, holds ISO 27001, 27017, 27018 and 27701 certifications, and publishes some independent assessments; it says it may not publish every report ([1Password](https://support.1password.com/security-assessments/)).
- **Proton Pass** says it has been audited by independent third parties with public reports and runs a public bug bounty ([Proton](https://proton.me/pass/security)). We did not read the individual reports for this guide.
- **LastPass** is the case study for why history matters. In a December 22, 2022 notice, the company said an unknown actor used information from an earlier incident to access cloud storage and copy a backup of customer vault data that contained both unencrypted data, such as website URLs, and encrypted fields such as usernames and passwords. It said the encrypted fields can only be decrypted with a key derived from each user's master password ([LastPass](https://blog.lastpass.com/posts/notice-of-recent-security-incident)). (Later LastPass updates add detail; this summary covers the December 22, 2022 notice only.) The lesson for a buyer is to ask what a vendor stores unencrypted and how it protects its own backups, not to assume any product is breach-proof.

We did **not** search every vendor's full incident history for this guide, so the absence of an incident here is not evidence that none occurred.

For what LastPass, 1Password, Bitwarden and others have disclosed about past incidents, see [our password manager breach history, 2021 to 2026](/articles/password-manager-breach-history/).

For family plans, free built-in sharing options and household recovery, see our [password manager guide for families](/articles/best-password-manager-for-families/).

## A five-day rollout (suggested, not tested)

- **Day 1:** list the shared accounts the business depends on (email, domain registrar, payments, cloud, vendor portals) and who knows each password.
- **Day 2:** create the organization, add two owners, store recovery materials offline, and turn on 2FA for admins.
- **Day 3:** move shared logins into group vaults and rotate any that lived in a spreadsheet or chat.
- **Day 4:** invite staff with one rule: work logins live in the manager.
- **Day 5:** write the offboarding checklist above and name who runs it.

## Which should you pick?

We do not rank products here because we have not tested them. Based on documentation alone:

- **Smallest budget, 3 to 30 people, you want an admin panel:** Proton Pass Essentials has the lowest list price we found among the paid plans we could price (we could not read NordPass prices). [Proton Pass for Business](https://proton.me/business/pass/pricing). Bitwarden Teams is a close alternative with directory sync included.
- **You want SCIM and open source without paying for Enterprise:** Bitwarden Teams, per its pricing page.
- **About 10 people, flat price, and an admin recovery path:** 1Password's Teams Starter Pack, if you do not need identity-provider integration.
- **You run Microsoft 365 or Google Workspace and want SSO and automatic user removal:** compare Bitwarden Enterprise, 1Password Business, Proton Pass Professional and NordPass's higher tiers.

## FAQ

**How much does a business password manager cost?**
From the list prices checked on December 10, 2026 (billed annually), a 3-person team pays $71.64 a year (Proton Pass Essentials) up to $299.40 a year (1Password Starter Pack, 10-seat minimum), with Bitwarden Teams at $144 a year. A 10-person team pays $238.80 a year (Proton Pass Essentials) up to $1,078.80 a year (1Password Business), with Bitwarden Teams at $480 a year. Prices change often, so check each vendor's pricing page before you buy.

**Is the browser's built-in password manager enough for a small business?**
For one person, it can be better than reuse. For a team, the gaps are in sharing and offboarding. CISA notes that some password managers are free and built into browsers ([CISA](https://www.cisa.gov/secure-our-world/use-strong-passwords)), but shared vaults, admin recovery and logs are what the business plans above add.

**What happens to our passwords if the admin forgets their master password?**
It depends on the vendor. 1Password says it cannot reset or recover owners' passwords or Secret Keys, so you need a second owner or Emergency Kits ([1Password](https://support.1password.com/team-recovery-plan/)). Bitwarden describes admin-led account recovery as an Enterprise feature ([Bitwarden](https://bitwarden.com/help/account-recovery/)). Proton says a Pass for Business user can ask an admin to reset their password, or use a recovery phrase, email or phone ([Proton](https://proton.me/support/pass-business-change-user-account-passwords)). Test your recovery path before you rely on it.

**Do we need to change passwords when someone leaves, even if we remove them?**
1Password says to change the password for each item in the vaults the person could access. Removal stops future access to the vault; it does not change a password the person already saw.

**Is NordPass cheaper than Bitwarden or 1Password?**
We cannot say. We could not read NordPass's prices on its own pricing pages, so we do not compare them.

*This article is educational and is not security, legal or purchasing advice.*

## Sources

Prices and plan details read December 10, 2026.

- Verizon, [2026 Data Breach Investigations Report](https://www.verizon.com/business/resources/Td15/reports/2026-dbir-data-breach-investigations-report.pdf) ("Focused analysis" section on small and medium-sized businesses).
- CISA, [Secure Our World: Use Strong Passwords](https://www.cisa.gov/secure-our-world/use-strong-passwords).
- Bitwarden, [Business pricing](https://bitwarden.com/pricing/business/); [About Account Recovery](https://bitwarden.com/help/account-recovery/); [Temporarily Revoke Access](https://bitwarden.com/help/revoke-users/); [Permanently Remove Access](https://bitwarden.com/help/remove-users/); [Compliance, Audits, and Certifications](https://bitwarden.com/help/is-bitwarden-audited/).
- 1Password, [Teams and Business pricing](https://1password.com/teams/pricing); [Offboard a team member](https://support.1password.com/offboarding/); [Implement a recovery plan](https://support.1password.com/team-recovery-plan/); [Best practices for securing your 1Password Business account](https://support.1password.com/business-security-practices/); [Security audits of 1Password](https://support.1password.com/security-assessments/).
- Proton, [Pass for Business pricing](https://proton.me/business/pass/pricing); [How to regain access to your Proton Pass for Business account](https://proton.me/support/pass-business-change-user-account-passwords); [How to remove users from your organization](https://proton.me/support/remove-users-organization); [Proton Pass security](https://proton.me/pass/security).
- NordPass, [Business plans](https://nordpass.com/plans/business/) (feature tiers; dollar prices not readable on the page).
- NordPass, [Account Recovery for business users](https://support.nordpass.com/hc/en-us/articles/360017323858-Account-Recovery-for-business-users) (read December 10, 2026).
- Proton, [How to revoke access when a project ends](https://proton.me/business/blog/revoke-access) (business blog).
- LastPass, [Notice of Security Incident (December 22, 2022)](https://blog.lastpass.com/posts/notice-of-recent-security-incident).
