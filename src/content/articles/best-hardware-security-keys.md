---
title: "Best Hardware Security Keys: Buyer Guide for Individuals and Small Teams"
seoTitle: "Best Hardware Security Keys: Buyer Guide and Setup"
description: "What a hardware security key is, which models fit your devices, current list prices, and how to set up a primary and backup key safely."
slug: best-hardware-security-keys
date: 2026-12-31
author: "ProofSift Research"
target_query: "hardware security key"
category: "Security Keys"
affiliateDisclosure: false
draft: false
testing: research-based
lastChecked: 2026-12-31
checkedScope: prices
---

> This page has no affiliate links. We did not buy, install, or test any key. This guide is based on vendor documentation, standards documents, and service help pages, all read on December 31, 2026. Prices are the vendors' own list prices on that date and can change.

## TL;DR

- **A hardware security key** is a small USB or NFC device that proves it's you when you sign in. Used with FIDO2/WebAuthn, it checks the website's real domain, so a look-alike phishing site gets nothing it can reuse.
- **Buy two.** Register a primary key and a backup key on every important account, and keep the backup somewhere safe and separate. Google recommends "a primary key and at least one backup key", and Apple requires at least two keys for Security Keys for Apple Account.
- **For most people, a FIDO-only key is enough.** Yubico's Security Key Series costs $29, and Google's Titan Security Key costs $30. Choose a multi-protocol key such as the YubiKey 5 Series (from $58) only if you need one-time codes, smart card (PIV) or OpenPGP.
- **Match the connector to your devices.** USB-C plus NFC covers most current phones and laptops. Older computers may need USB-A, and older iPhones with a Lightning port need NFC or a Lightning key.
- **If you lose your only key,** recovery depends on the service. It can take days, and Apple warns you "could be locked out of your account permanently" if you lose all your trusted devices and security keys.
- **Deciding between a synced passkey and a physical key?** See [Passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).

## What a hardware security key is

A hardware security key is a small physical device, usually shaped like a USB stick or a tag, that you plug in or tap to sign in. Google describes it as "a small device that connects to your devices either through USB ports or wirelessly via NFC" ([Google](https://support.google.com/accounts/answer/7539956)). It can act as a second factor after your password, or, on services that support it, as a passkey that replaces the password.

Most keys today use the FIDO standards: FIDO2/WebAuthn for passkeys and passwordless sign-in, and the older FIDO U2F for second-factor use. When a key is registered, it creates a key pair for that account. The private key stays on the key. At sign-in, the key signs a challenge only for the website it was registered with. NIST defines phishing resistance as preventing disclosure of authentication secrets and valid authenticator outputs "to an impostor verifier ... without relying on the vigilance of the claimant", and says passwords, one-time passwords and out-of-band codes are not phishing-resistant ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)). CISA calls phishing-resistant MFA "the gold standard" and says FIDO/WebAuthn is "the only widely available phishing-resistant authentication" ([CISA](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf)).

Some keys do more than FIDO. Multi-protocol keys can also store one-time password (OTP) codes, smart card certificates (PIV) and OpenPGP keys. Those extra protocols matter for some workplaces and developers, but they are not what makes a key phishing-resistant. NIST says OTP authentication is not phishing-resistant, because a code can be typed into a fake site.

## Quick comparison of models

List prices are from each vendor's own store, read on December 31, 2026. "Passkey storage" means discoverable credentials (passkeys) stored on the key. Non-discoverable second-factor credentials usually don't count against that limit.

| Model | Protocols | Connectors | FIDO2 passkey storage | FIPS | List price |
|---|---|---|---|---|---|
| **Security Key Series by Yubico** | FIDO2/WebAuthn, FIDO U2F | USB-A + NFC, or USB-C + NFC | 100 (firmware 5.7 and later; 25 on older firmware) | No | $29 |
| **YubiKey 5 Series** | FIDO2/WebAuthn, FIDO U2F, Yubico OTP, OATH-TOTP/HOTP, PIV, OpenPGP | USB-A, USB-C, NFC, Lightning (5Ci) | 100 (firmware 5.7 and later; 25 on older firmware) | No | $58 (5 NFC, 5C NFC); $65 (5C); $68 (Nano, 5C Nano); $85 (5Ci) |
| **YubiKey Bio Series, FIDO Edition** | FIDO2/WebAuthn, FIDO U2F; fingerprint with PIN fallback | USB-A or USB-C; no NFC | 100 | No | $98 |
| **YubiKey 5 FIPS Series** | FIDO2/WebAuthn, Yubico OTP, OATH-TOTP/HOTP, PIV, OpenPGP (see note on U2F) | USB-A, USB-C, NFC, Lightning (5Ci FIPS) | 100 on FIPS 140-3 (firmware 5.7.4); 25 on FIPS 140-2 (firmware 5.4) | FIPS 140-3 or FIPS 140-2 validated | $88 (NFC models); $95 (5C); $98 (Nano); $115 (5Ci) |
| **Google Titan Security Key** | Built on "FIDO open standards" (Google) | USB-A + NFC, or USB-C + NFC | Not stated | Not stated | $30 |
| **Feitian ePass FIDO / ePass FIDO-NFC** | FIDO2, FIDO U2F, OATH HOTP/TOTP | USB-A or USB-C; NFC on NFC models | Not stated (Feitian says there is "no limit" to registered accounts) | Not stated | $32 (USB); $35 (NFC) |
| **Feitian ePass FIDO Plus / NFC Plus** | Adds PIV and OpenPGP | USB-C (Plus); USB-A or USB-C + NFC (NFC Plus) | Not stated | Not stated | $43 (Plus); $54 (NFC Plus) |
| **Token2 PIN+ Release 3.4** | FIDO2.1, FIDO U2F, TOTP/HOTP, PIV, OpenPGP | USB-C + NFC (TypeC); USB-A + USB-C + NFC (Dual Ace) | Up to 300 | Not FIPS certified (Token2 says it does not pursue FIPS) | $24.35 (TypeC); $29.11 (Dual Ace) |
| **Nitrokey 3** | FIDO2, FIDO U2F, HOTP/TOTP, OpenPGP, PIV | USB-A + NFC (3A NFC); USB-C + NFC (3C NFC); USB-A (3A Mini) | About 30 (3A NFC, 3C NFC); about 100 (3A Mini) | Not stated | €60 (3A NFC); €65 (3C NFC); €54 (3A Mini) |
| **Nitrokey Passkey** | FIDO2/WebAuthn, FIDO U2F | USB-A | 50 | Not stated | €32 |

Sources for the table: [Yubico store](https://www.yubico.com/us/store/) and product pages for the [YubiKey 5C NFC](https://www.yubico.com/us/product/yubikey-5-series/yubikey-5c-nfc/), [Security Key NFC](https://www.yubico.com/us/product/security-key-series/security-key-nfc-by-yubico-black/), [YubiKey C Bio](https://www.yubico.com/us/product/yubikey-bio-series/yubikey-c-bio/) and [YubiKey 5 FIPS](https://www.yubico.com/us/product/yubikey-5-fips-140-3-series/yubikey-5c-nfc-fips-140-3/); [Yubico firmware overview](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html); [Google Store](https://store.google.com/us/product/titan_security_key?hl=en-US); [Feitian store](https://www.ftsafe.com/store/product-category/fido-security-key/); [Token2 PIN+ TypeC](https://www.token2.com/products/t2f2-pin-release3-4-typec) and [Dual Ace](https://www.token2.com/products/token2-pinplus-dual-ace-fido2-1-security-key-metal-frame); [Nitrokey shop](https://shop.nitrokey.com/shop/category/nitrokeys-7) and Nitrokey fact sheets.

A few notes on the table:

- **Firmware sets Yubico's passkey limit.** Yubico says that once a key is programmed, it "cannot be updated to another version". Keys sold now ship with firmware 5.8 (5.7.4 for FIPS 140-3), which holds 100 passkeys. Older keys on firmware before 5.7 hold 25.
- **U2F on the FIPS 140-3 keys is unclear.** Yubico's FIPS 140-3 product spec table lists "FIDO U2F: No", but its firmware overview lists FIDO U2F support for the FIPS series. We don't state U2F support for those keys.
- **Nitrokey's figures are approximate.** Its fact sheet (version 11/2026) lists "about 30" passkeys for the 3A NFC and 3C NFC.
- **Feitian's "no limit"** refers to accounts registered on the key. Feitian doesn't publish a separate discoverable-credential figure on the pages we read, so we don't list one.
- **Some models were out of stock** on Token2's store on December 31, 2026, including the PIN+ Release3.4 TypeC, the Dual Ace and the PIN+ Bio3.

## How to choose a hardware security key

### By phone and computer ports

Start with the devices you sign in on most.

- **USB-C laptop or desktop, and a recent phone:** a USB-C + NFC key works plugged in and by tapping the phone. Apple says keys "with both near-field communication (NFC) and a USB-C connector work with most Apple devices", and that USB-C works with iPhone 15 or later ([Apple](https://support.apple.com/en-us/102637)).
- **Older computer with only USB-A ports:** choose a USB-A + NFC key, or use a USB-C key with an adapter. Apple notes USB-A keys work with older Macs and with newer Macs through a USB-C-to-USB-A adapter.
- **iPhone with Lightning (iPhone 14 and earlier):** Apple says NFC keys work with iPhone, and Lightning connectors work with iPhone 14 and most earlier models. The YubiKey 5Ci (USB-C + Lightning, $85) and Feitian's iePass FIDO (Lightning + USB-C, $78) have built-in Lightning connectors.
- **iPad:** Google's Titan help page says Titan keys connect to iPads on iPadOS 13.3 or later over USB, but not over NFC ([Google](https://support.google.com/titansecuritykey/answer/9115487?hl=en)).

If your primary and backup keys have different connectors, make sure each one works with at least one device you can reach.

### By protocol: do you need OTP, PIV or OpenPGP?

- **FIDO only** (Security Key Series, Titan, Nitrokey Passkey, YubiKey Bio FIDO Edition): fine if you only use keys for website and app sign-in with FIDO2 or U2F. Yubico describes the Security Key Series as supporting "only FIDO2/WebAuthn ... and FIDO U2F".
- **One-time codes (OATH-TOTP/HOTP):** multi-protocol keys such as the YubiKey 5 Series, Token2 PIN+ and Nitrokey 3 can store authenticator-app-style codes for sites that don't support FIDO. Remember that codes can still be phished.
- **PIV smart card:** used for Windows smart card logon and certificate-based sign-in, mostly in organizations.
- **OpenPGP:** used for signing and encrypting email or files, and for SSH keys, with tools such as GnuPG.

If none of the last three applies to you, paying more for multi-protocol support buys features you won't use.

### By budget

Buying two keys doubles the cost, so compare pairs.

- **Lower cost:** Token2's PIN+ NFC card is listed at $15.88, Token2 PIN+ Mini keys at $22.23, Yubico's Security Key Series at $29, Google Titan at $30, Feitian ePass FIDO at $32 and Nitrokey Passkey at €32.
- **Middle:** Feitian ePass FIDO Plus ($43) or NFC Plus ($54), and the YubiKey 5 NFC or 5C NFC ($58).
- **Higher:** fingerprint keys such as the Token2 PIN+ Bio3 ($40.22) and YubiKey Bio ($98), and FIPS keys from $88.

Prices exclude shipping and local taxes, and Nitrokey lists prices in euros.

### Fingerprint keys

Fingerprint keys unlock with your fingerprint instead of, or in addition to, a PIN. The YubiKey Bio uses "a fingerprint, with a PIN as a fallback". Token2 says its Bio3 fingerprint sensor works over USB only, and that over NFC the key "always asks for the PIN". Check how a biometric key behaves on the connection you use most.

## Which services support hardware security keys

Support and setup screens change, so check each service's current help page.

| Service | What its help pages say |
|---|---|
| **Google (Advanced Protection Program)** | Advanced Protection requires you to "sign in with a passkey or security key". Google recommends a primary key and at least one backup key, and accepts Titan keys or "any FIDO-compliant key". |
| **Apple Account** | Security Keys for Apple Account needs "at least two FIDO Certified security keys", and you can add up to six. Child accounts and Managed Apple Accounts aren't supported. |
| **Microsoft** | Personal Microsoft accounts can save a passkey to a "Security key". For work or school accounts, an administrator must enable security keys, and Microsoft says you may register up to 10 keys. |
| **GitHub** | GitHub says security keys used this way "only count as a second factor and must be used in conjunction with your password". A key registered as a passkey can satisfy both password and 2FA. GitHub requires 2FA by app or text message before you register a security key. |
| **Bitwarden** | FIDO2 WebAuthn two-step login is "available for free to all Bitwarden users". Free accounts can add up to five keys or passkeys, and Premium accounts up to ten. |
| **1Password** | 1Password says you can use a security key "like YubiKey or Titan" as a second factor. |
| **X** | X lists a security key as a two-factor method and lets you add additional security keys. |

Sources: [Google Advanced Protection FAQ](https://support.google.com/accounts/answer/7539956), [Apple](https://support.apple.com/en-us/102637), [Microsoft passkeys](https://support.microsoft.com/en-us/accounts-billing/security/create-save-passkey), [Microsoft work or school security keys](https://support.microsoft.com/en-us/account-billing/set-up-a-security-key-as-your-verification-method-2911cacd-efa5-4593-ae22-e09ae14c6698), [GitHub](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication), [Bitwarden](https://bitwarden.com/help/setup-two-step-login-fido/), [1Password](https://support.1password.com/two-factor-authentication/), [X help (archived copy, December 23, 2026)](https://web.archive.org/web/20261223153238/https://help.x.com/en/managing-your-account/two-factor-authentication). X's help site refused our direct request, so we read an archived copy.

Keys protect the accounts they're registered on. For the many sites that still rely on passwords, a password manager helps; see our guides to [free vs paid password managers](/articles/free-vs-paid-password-managers/) and [password managers with emergency access](/articles/password-manager-with-emergency-access/).

## Why you need two keys, and what happens if you lose one

A hardware key can't be copied, which is the point, but it also means a lost key can't be restored from a backup file. The practical answer is a second registered key.

- **Google:** if you still have account access, add replacement keys and remove the lost one. If you don't, Google says to submit a recovery request, and "it takes a few days for Google to verify it's you".
- **Apple:** "If you lose all of your trusted devices and security keys, you could be locked out of your account permanently." Apple suggests keeping keys in more than one place, such as one at home and one at work.
- **Bitwarden:** losing access to your two-step login device "can permanently lock you out of your vault" unless you saved the recovery code or enabled another method.
- **1Password:** if you lose access to your security key, "you won't be able to sign in to 1Password on new devices until you turn off two-factor authentication".
- **GitHub:** because a security key can be registered only after 2FA by app or text message is on, GitHub says that if you lose your security key, "you'll still be able to use your phone's code to sign in". That fallback is convenient, but a text-message or app code is not phishing-resistant.

If a key is stolen rather than lost, the thief still needs your key PIN or fingerprint to use passkeys that require user verification. Remove the missing key from every account as soon as you can, using your backup key to sign in.

## Setup checklist

1. **Check support first.** Confirm that your key accounts accept security keys, and note any rules, such as Apple's two-key minimum.
2. **Pick connectors** that fit your computer and phone, as described above.
3. **Buy two keys** (or more). They don't have to be the same model, as long as both work with your devices and the services you use.
4. **Set a PIN on each key** when prompted. Choose one that isn't easy to guess, and don't reuse a PIN from elsewhere.
5. **Register the primary key** on each important account: your email, your Apple, Google or Microsoft account, your password manager, and financial or work accounts that support keys.
6. **Register the backup key on the same accounts** straight away. A backup that isn't registered doesn't help.
7. **Save each service's recovery codes** offline, somewhere separate from the keys.
8. **Store the backup key safely,** away from the primary key, and label both so you know which is which.
9. **Name your keys in each account's security settings** so you can tell later which key is missing.
10. **Review fallback methods.** Where the service allows, remove weaker options such as text-message codes, but only after both keys work.
11. **Test the backup key** by signing in with it once, then put it back in its safe place.
12. **If a key is lost,** sign in with the backup, remove the lost key from every account, and register a replacement.

## For enterprise buyers

- **FIPS validation.** NIST SP 800-63B-4 says single-factor and multi-factor authenticators used at AAL3 "SHALL be validated to meet the requirements of [FIPS 140] Level 1 or higher overall", and that AAL3 requires a non-exportable key. Yubico sells the YubiKey 5 FIPS Series in FIPS 140-3 and FIPS 140-2 versions, both validated at overall Level 2 with Physical Security Level 3. Yubico says the FIPS 140-2 validation "has sunset", and that after May 2 organizations may keep buying those keys for "current, previously approved, or self-certification projects". Yubico's documentation says the FIPS series stays on firmware 5.7.4 "while FIPS certification for firmware 5.8 is processing".
- **FIDO certification levels.** FIDO's authenticator levels run from L1 to L3+. L1 evaluates protection "against basic, at-scale attacks", L2 requires a restricted operating environment and attestation, and L3 evaluates protection "against enhanced-basic effort software and hardware attacks" ([FIDO Alliance](https://fidoalliance.org/certification/authenticator-certification-levels/)). Yubico's spec tables mark "FIDO2 L2: Yes" for its current series, and Token2 says its PIN+ series is "FIDO L2 certified".
- **Bulk ordering.** Yubico sells trays of 50 keys, listed at $2,900 for the YubiKey 5C NFC and $1,450 for the Security Key NFC, and lists volume discounts for orders of 50 or more. It also offers YubiKey as a Service, a subscription with enrollment and delivery services, and says organizations with 500 or more employees can contact it about that option. Token2 lists volume pricing and says larger orders can request a quote at checkout. Feitian offers customization and asks bulk buyers to contact it.
- **Plan for loss.** Microsoft notes that security keys "can increase costs for equipment, training, and helpdesk support—especially when users lose their physical keys". Budget for backup keys per user and a recovery process.
- **Small teams** often start with the identity provider or password manager they already use. See our [password manager guide for small businesses](/articles/best-password-manager-for-small-business/).

## What hardware security keys don't protect against

- **Weaker fallback methods.** If an account still accepts a text-message code, an app code or a password reset by email, an attacker can target those instead. Microsoft warns that attackers use "downgrade techniques" to bypass stronger protections.
- **One-time codes stored on the key.** A multi-protocol key can hold TOTP codes, but NIST says OTP authentication is not phishing-resistant.
- **Malware and stolen sessions.** A key protects the sign-in. It doesn't stop malware on an already signed-in device, or theft of a session after you sign in. On a Mac, our guide to [Mac antivirus options and what macOS protects on its own](/articles/best-antivirus-for-mac/) covers built-in protection and the 2026 lab results.
- **Someone who has your key and its PIN.** A key is "something you have". Keep the PIN private and the key with you or stored safely.
- **Accounts that don't support keys.** Many sites still don't offer security keys or passkeys.
- **Lockout from poor planning.** Without a backup key or saved recovery codes, losing a key can lock you out, as Apple and Bitwarden warn.

## FAQ

**What is a hardware security key?**
It's a small physical device that you plug in over USB or tap over NFC to sign in. With FIDO2/WebAuthn, it proves you hold the key and checks the website's domain, which makes the sign-in phishing-resistant.

**How many hardware security keys does one person need?**
At least two: a primary key and a backup key registered on the same accounts. Apple requires at least two keys for Security Keys for Apple Account, and Google recommends a primary key and at least one backup key.

**What is the difference between a security key and a hardware 2FA token that shows codes?**
A FIDO security key signs in by checking the website's domain, so it is phishing-resistant. A token or app that displays a one-time code relies on you typing the code, and NIST says OTP authentication is not phishing-resistant.

**Is a YubiKey 5 necessary, or is a cheaper FIDO-only key enough?**
If you only sign in to websites and apps with FIDO2 or U2F, a FIDO-only key such as the Security Key Series ($29) or Titan ($30) covers that. Choose a multi-protocol key if you need one-time codes, PIV smart card or OpenPGP.

**What happens if a hardware security key is lost?**
Use your backup key to sign in, remove the lost key from each account, and register a replacement. Without a backup, recovery depends on the service: Google says recovery takes a few days, and Apple warns you could be locked out permanently if you lose all trusted devices and keys.

*This article is educational and is not security or purchasing advice.*

## Sources

All sources were read on December 31, 2026.

- Yubico, [US store](https://www.yubico.com/us/store/); [YubiKey 5C NFC](https://www.yubico.com/us/product/yubikey-5-series/yubikey-5c-nfc/); [YubiKey 5 NFC](https://www.yubico.com/us/product/yubikey-5-series/yubikey-5-nfc/); [Security Key NFC by Yubico](https://www.yubico.com/us/product/security-key-series/security-key-nfc-by-yubico-black/); [YubiKey C Bio, FIDO Edition](https://www.yubico.com/us/product/yubikey-bio-series/yubikey-c-bio/); [YubiKey Bio, FIDO Edition](https://www.yubico.com/us/product/yubikey-bio-series/yubikey-bio/); [YubiKey 5C NFC FIPS 140-3](https://www.yubico.com/us/product/yubikey-5-fips-140-3-series/yubikey-5c-nfc-fips-140-3/); [YubiKey 5C NFC FIPS 140-2](https://www.yubico.com/us/product/yubikey-5-fips-series/yubikey-5c-nfc-fips-140-2/); [YubiKey as a Service](https://www.yubico.com/products/yubikey-as-a-service/).
- Yubico documentation, [Firmware Overview](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-overview.html); [5.8 Firmware Specifics](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.8.html); [5.7 Firmware Specifics](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html); [Passkey FAQ](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html).
- Google, [Titan Security Key, Google Store](https://store.google.com/us/product/titan_security_key?hl=en-US); [About Titan Security Keys](https://support.google.com/titansecuritykey/answer/9115487?hl=en); [Advanced Protection Program FAQ](https://support.google.com/accounts/answer/7539956).
- Feitian, [FIDO security key store category](https://www.ftsafe.com/store/product-category/fido-security-key/); [ePass FIDO](https://www.ftsafe.com/Products/FIDO/Single_Button_FIDO); [ePass FIDO-NFC](https://www.ftsafe.com/Products/FIDO/NFC); [iePass FIDO](https://www.ftsafe.com/Products/FIDO/iOS); store pages for [ePass FIDO Plus](https://www.ftsafe.com/store/product/epass-fido-plus-security-key/) and [ePass FIDO-NFC Plus](https://www.ftsafe.com/store/product/epass-fido-nfc-plus-security-key/).
- Token2, [PIN+ Release 3.4 TypeC](https://www.token2.com/products/t2f2-pin-release3-4-typec); [PIN+ Dual Ace R3.4](https://www.token2.com/products/token2-pinplus-dual-ace-fido2-1-security-key-metal-frame); [PIN+ Bio3](https://www.token2.com/products/token2-pin-bio3-fido2-security-key-with-biometric-authentication-nfc); [FIDO2 security keys FAQ](https://www.token2.com/pages/fido2-security-keys-faq); [all products](https://www.token2.com/products).
- Nitrokey, [shop: Nitrokeys](https://shop.nitrokey.com/shop/category/nitrokeys-7); [Nitrokey 3 fact sheet](https://www.nitrokey.com/files/doc/Nitrokey_3_factsheet.pdf) (version 11/2026); [Nitrokey Passkey fact sheet](https://www.nitrokey.com/files/doc/Nitrokey_Passkey_factsheet.pdf) (version 09/2026).
- FIDO Alliance, [Authenticator Certification Levels](https://fidoalliance.org/certification/authenticator-certification-levels/), with the pages for [Level 1](https://fidoalliance.org/certification/authenticator-certification-levels/authenticator-level-1/), [Level 2](https://fidoalliance.org/certification/authenticator-certification-levels/authenticator-level-2/) and [Level 3](https://fidoalliance.org/certification/authenticator-certification-levels/authenticator-level-3/).
- NIST, [SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html); [publication record](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) (July 2025).
- CISA, [Implementing Phishing-Resistant MFA](https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) (fact sheet, October 2022).
- Apple, [About Security Keys for Apple Account](https://support.apple.com/en-us/102637) (published November 4, 2026).
- Microsoft, [Create and save a passkey](https://support.microsoft.com/en-us/accounts-billing/security/create-save-passkey); [Set up a security key as your verification method](https://support.microsoft.com/en-us/account-billing/set-up-a-security-key-as-your-verification-method-2911cacd-efa5-4593-ae22-e09ae14c6698); [Passkeys (FIDO2) authentication method in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2).
- GitHub, [Configuring two-factor authentication](https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication).
- Bitwarden, [Two-step Login via FIDO2 WebAuthn](https://bitwarden.com/help/setup-two-step-login-fido/).
- 1Password, [Two-factor authentication for your 1Password account](https://support.1password.com/two-factor-authentication/).
- X, Two-factor authentication (help.x.com/en/managing-your-account/two-factor-authentication), read via the [Wayback Machine copy of December 23, 2026](https://web.archive.org/web/20261223153238/https://help.x.com/en/managing-your-account/two-factor-authentication), because the live page returned HTTP 403.
