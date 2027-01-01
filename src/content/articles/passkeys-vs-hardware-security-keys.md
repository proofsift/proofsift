---
title: "Passkeys vs Hardware Security Keys: How They Work and Which to Use"
seoTitle: "Passkeys vs Hardware Security Keys: Synced vs Physical"
description: "Passkeys are credentials; hardware security keys store them. Compare synced passkeys vs YubiKey-style device-bound keys on phishing, recovery & cost."
slug: passkeys-vs-hardware-security-keys
date: 2026-12-10
updated: 2027-01-01
author: "ProofSift Research"
target_query: "passkeys vs security keys"
category: "Security Keys"
affiliateDisclosure: false
draft: false
testing: research-based
lastChecked: 2026-12-10
---

> This guide is based on standards documents and vendor documentation (FIDO Alliance, W3C, NIST, Yubico, Google, Apple, Microsoft, Proton). It is **not** based on our own lab testing, and we have not tested any specific key, phone or password manager. Setup steps and limits change, so check each vendor's current help pages.
>
> This page has no affiliate links.

## TL;DR

- **They're not rivals.** Both are built on the same FIDO2 / WebAuthn standards. A passkey is the *credential*; a hardware security key is one *place to keep* it.
- **Synced passkeys** live in a cloud-backed manager (iCloud Keychain, Google Password Manager, a password manager) and follow you across devices. **Device-bound passkeys**, including those on a hardware key, stay on one device.
- **Phishing resistance is the big win in both cases.** A passkey only works for the website it was created for, so a look-alike site gets nothing.
- **The real differences are recovery and assurance.** Synced passkeys are easier to recover and use. Hardware keys give a non-copyable credential, which is why standards and enterprise guidance point to device-bound, hardware-protected authenticators for the highest-assurance cases.
- **A reasonable default** for most people is synced passkeys on key accounts. People at higher risk should add at least two hardware keys. Many sites still don't support either, so you'll keep some passwords for now.

## What a passkey actually is

A passkey is a FIDO credential used to sign in without a password. The FIDO Alliance describes it as a credential "that can be stored on your phone or computer, or in a hardware security key" and approved with "biometrics, PIN, or pattern" ([FIDO Alliance](https://fidoalliance.org/passkeys/)).

Under the hood:

1. **Registration.** Your device creates a unique key pair for that account. The **public key** goes to the website; the **private key** stays with you. Apple describes this as keys generated "by the device, securely and uniquely, for every account" ([Apple](https://support.apple.com/en-us/102195)).
2. **Sign-in.** The site sends a challenge; your authenticator unlocks the private key (after fingerprint, face or PIN) and signs it; the site checks the signature with the public key ([Microsoft](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)).
3. **No shared secret.** The server never learns the private key, so a breached site database doesn't leak your login. FIDO notes there are "no passwords to steal" ([FIDO Alliance](https://fidoalliance.org/passkeys/)).

The standards behind this are **WebAuthn**, the browser API (W3C, Level 3 is now a [W3C Recommendation dated August 25, 2026](https://www.w3.org/TR/webauthn-3/)), and **CTAP**, which lets a browser or device talk to an authenticator. FIDO says passkeys use "the same standards, commonly known as FIDO2 (WebAuthn and CTAP)" ([FIDO FAQ](https://fidoalliance.org/passkeys/)).

## Two flavors: synced and device-bound

FIDO's terms: passkeys synced between devices via a cloud service are "synced passkeys", and those that never leave a single device, including ones on FIDO security keys, are "device-bound passkeys" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). The WebAuthn spec has matching terms: a *multi-device credential* is "backup eligible", and a *single-device credential* is not. Backup eligibility is set at creation and is permanent for that credential, and it's signaled to the website in flags ([W3C WebAuthn Level 3](https://www.w3.org/TR/webauthn-3/)).

| | **Synced passkey** | **Device-bound passkey** |
|---|---|---|
| Where it lives | A passkey provider such as iCloud Keychain, Google Password Manager or a third-party manager | One device (a phone, a computer, or a hardware key) |
| New device | Available after you sign in to the provider | You need that specific device or a separately registered one |
| Copyable? | Yes, encrypted, via the provider | Not under normal circumstances (Yubico) |
| Examples (Microsoft's list) | Apple iCloud Keychain, Google Password Manager | Microsoft Authenticator, FIDO2 security keys |

Microsoft adds that synced passkeys "do not support attestation", and that if an administrator enforces attestation in Microsoft Entra, only device-bound passkeys are allowed ([Microsoft](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)). Attestation is how a site can verify what kind of authenticator made a credential.

## How hardware security keys work

A hardware security key is a small device, typically connecting by USB or NFC, that holds cryptographic keys and signs challenges. Two ways to use one matter here:

- **As a second factor** with a password, using a *non-discoverable* (server-side) credential. In that case the authenticator's credential data is encrypted and stored on the website's server, and sent back to the key at sign-in ([Yubico developer guide](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/Resident_Keys.html)).
- **As a passkey holder** using *discoverable credentials*. Yubico explains that the private key and metadata are "stored in persistent memory on the authenticator", so you can sign in without even typing a username ([Yubico developer guide](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/Resident_Keys.html)).

On capacity, Yubico's documentation says YubiKeys can store a maximum of 100 passkeys ([Yubico FAQ](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html)), and its 5.7 firmware table lists "supports 100 passkeys" for the YubiKey 5 Series and Security Key Series ([Yubico manual](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html)). Yubico lists this under "Enhanced Credential Storage" for 5.7 firmware, so older keys may hold fewer; check your model. Keys from other makers differ.

Where passkeys are generally concerned, FIDO says security keys "contain device-bound passkeys" and that "all the client platforms and browsers have native support to exercise security keys already" ([FIDO Alliance](https://fidoalliance.org/passkeys/)).

## Phishing resistance: where both shine

NIST defines phishing resistance as the ability of the authentication protocol to prevent disclosure of authentication secrets and valid authenticator outputs "to an impostor verifier ... without relying on the vigilance of the claimant". It names WebAuthn as an example that achieves this by choosing the secret "based on the authenticated domain name of the verifier" ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)). In plain terms: the credential is tied to the real site, so a fake site gets nothing to replay. Microsoft says a passkey "only works on the website or the app you created it for" ([Microsoft](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)).

By contrast NIST states that passwords, look-up secrets, out-of-band codes and one-time passwords are **not** phishing-resistant ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)). That's why a text-message code can be tricked out of you on a fake page and a passkey can't.

FIDO states that phishing resistance "is achieved at sign-in whether or not the cryptographic keys are bound to hardware" ([FIDO Alliance](https://fidoalliance.org/passkeys/)). So a synced passkey and a hardware-key passkey are equally phishing-resistant *at the moment of sign-in*. The differences come from elsewhere.

**Caveats worth knowing:**

- **Fallbacks weaken it.** Microsoft notes attackers use "downgrade techniques" to bypass stronger protections like passkeys ([Microsoft](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)). If your account still accepts an SMS code or a password, that is the door to attack. FIDO makes a related point: if a credential is bound to one device, a new device often means falling back to other methods, so the first sign-in "will be inconvenient and phishable".
- **Device unlock matters.** Google warns that once you create a passkey, "anyone who can unlock your device can access your Google Account" ([Google](https://support.google.com/accounts/answer/13548313)). Use a strong screen lock and don't create passkeys on shared devices.
- **A passkey replaces the second step.** Google says that with a passkey, the second authentication step is bypassed, "since this verifies that you own the device" ([Google](https://support.google.com/accounts/answer/13548313)). Yubico notes passkeys combine "something you have" with a PIN or biometric ([Yubico FAQ](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html)).

## What the standards say: NIST SP 800-63B-4

NIST finalized the latest revision, **SP 800-63B-4**, on July 31, 2025, superseding the 2020 edition ([NIST CSRC](https://csrc.nist.gov/pubs/sp/800/63/b/4/final)). It is written for US government systems, but is a useful benchmark. Key points:

- At **AAL2**, verifiers must offer at least one phishing-resistant option, and federal agencies must require phishing-resistant authentication for staff, contractors and partners.
- At **AAL3**, the highest level, the authenticator must have a **non-exportable private key** and provide phishing resistance.
- Because syncable authenticators need an exportable key, NIST says "syncable authenticators SHALL NOT be used at AAL3" ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html)).
- For syncable authenticators, Appendix B says AAL2 "may be supported" if the sync service meets requirements: keys stored only in encrypted form, access limited to the authenticated user, and access to the sync service protected by AAL2-equivalent multi-factor authentication. It adds that syncing "violates the non-exportability requirements of AAL3".

This is the cleanest way to put the difference: **synced passkeys can meet the middle assurance tier (AAL2) when the sync service is properly protected. AAL3, the highest tier, needs a non-exportable key. That can be a hardware security key or a secure element built into a phone or computer, and it must be combined with a second factor such as a PIN or biometric.** Whether you need that tier is a separate question.

## Account recovery: the real trade-off

**Synced passkeys** lean on a cloud account for recovery:

- Apple says iCloud Keychain is end-to-end encrypted and that passkeys "are recoverable even if the user loses all their devices", using escrow. Recovery requires the iCloud account and password, an SMS to the registered phone number, and the device passcode, with 10 attempts allowed. The documentation also mentions an optional account recovery contact ([Apple](https://support.apple.com/en-us/102195), published Sept 2024).
- FIDO says that when a user gets a new device and sets it up with their passkey provider, their passkeys are synced to it, and that providers weigh "multiple signals beyond the user's password" when restoring passkeys ([FIDO FAQ](https://fidoalliance.org/passkeys/)).
- **The counterpoint:** Yubico, which sells hardware keys, says copyable passkeys offer "roughly the same security as 'Sign-in with Google/Apple,' plus an additional key sync password" ([Yubico FAQ](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html)). Weigh that with the knowledge that Yubico has a commercial interest. Either way, the cloud account that protects your passkeys becomes a crown jewel, so protect it with strong two-step verification.

**Hardware keys** shift recovery to you:

- No key, no access, unless you registered a backup. Google recommends "a primary key and at least one backup key" for its Advanced Protection Program. If you lose access entirely, Google's recovery request "takes a few days" ([Google](https://support.google.com/accounts/answer/7539956)).
- Yubico acknowledges that for consumers registering many sites, "managing multiple authenticators so you have an up-to-date backup can present challenges" ([Yubico FAQ](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html)).
- Microsoft says security keys "can increase costs for equipment, training, and helpdesk support—especially when users lose their physical keys" ([Microsoft](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)).

A subtle point from Google: iOS backups to iCloud can include passkeys, so if an Advanced Protection user's iCloud account were compromised, "an attacker may be able to use the backup to gain access to your Google Account." Google recommends such users set up security keys on their iCloud account ([Google](https://support.google.com/accounts/answer/7539956)). Recovery paths interact, so map yours.

## Which should you use?

These are our reading of the sources, not test results.

| Situation | Suggested approach | Why (source) |
|---|---|---|
| **Most individuals** | Synced passkeys on email, your phone/computer ecosystem account, banking and shopping where offered; strong two-step verification on the cloud account | Microsoft: synced passkeys are "a convenient, low-cost alternative" for most users; Apple and Google "have implemented advanced protections" |
| **Higher-risk individuals** (journalists, activists, people with admin access) | Two or more hardware keys, registered on key accounts; consider Google's Advanced Protection Program | Google requires a passkey or security key under Advanced Protection and recommends a backup key; Microsoft recommends FIDO2 keys for "users with elevated privileges" |
| **Organizations with strict compliance** | Device-bound credentials with attestation | NIST AAL3 needs a non-exportable key; Microsoft says attestation limits you to device-bound passkeys; FIDO says device-bound passkeys suit "compliance needs" requiring one copy of the key |
| **Everyone, as insurance** | A hardware key as a recovery credential alongside synced passkeys | FIDO: security keys "can act as a recovery credential" if you lose all other devices |

**Practical notes:**

- Many services support neither yet. Keep a password manager for those, with the strongest second factor the site offers. For a household choosing one, see our [password manager guide for families](/articles/best-password-manager-for-families/).
- If you decide to buy hardware keys, our [hardware security key buyer guide](/articles/best-hardware-security-keys/) compares models on connectors, passkey storage, FIPS validation and price.
- Remove the weak fallbacks (SMS, security questions) on important accounts once your passkeys work, where the site allows.
- Check your phone, browser and operating system support. Google's passkey page lists minimum versions, such as Android 9, iOS 16, Windows 10, macOS Ventura, ChromeOS 109 and Chrome 109 ([Google](https://support.google.com/accounts/answer/13548313)).

## Where the two overlap

- **A hardware key can hold passkeys**, and Google lets you create a passkey on a FIDO2 hardware security key ([Google](https://support.google.com/accounts/answer/13548313)).
- **Your phone can act like a key for your computer.** You sign in on a computer by scanning a QR code with a phone that holds the passkey, and the devices check proximity over Bluetooth ([Google](https://support.google.com/accounts/answer/13548313); [FIDO FAQ](https://fidoalliance.org/passkeys/)).
- **Password managers can store passkeys.** FIDO lists third-party providers such as 1Password and Dashlane; Proton says Proton Pass supports passkeys in its browser extension and on Android and iOS ([Proton](https://proton.me/support/pass-use-passkeys)). If you want a manager that is separate from your phone maker's cloud, third-party password managers such as 1Password, Dashlane and Proton Pass are options. We haven't tested them. If you are moving away from Dashlane, our guide to [Dashlane alternatives](/articles/dashlane-alternatives/) compares free and paid replacements and explains which Dashlane export to use.
- **They coexist on one account.** Google, for example, lets you keep passkeys and security keys together and says adding a passkey doesn't change other authentication or recovery factors.

## FAQ

**Are hardware security keys safer than synced passkeys?**
Both use the same phishing-resistant FIDO2/WebAuthn standard. A device-bound passkey on a hardware security key cannot normally be copied off the key or exposed if your Apple, Google, or password-manager cloud account is compromised, which makes physical keys stronger against cloud-account takeover—at the cost of buying and managing at least two physical keys.

**Is a passkey the same thing as a hardware security key?**
No. A passkey is a credential. It can live on a phone, a computer, in a password manager, or on a hardware key. A hardware key is a device that can store passkeys and other credentials.

**What happens if I lose my phone?**
With synced passkeys, you can restore them by signing in to your provider on a new device. Apple's docs describe an escrow-based recovery that needs your account, a text code and your passcode. With device-bound passkeys, you need a backup key or another sign-in method you set up in advance.

**Can passkeys be phished?**
The passkey itself is tied to the genuine website, so a fake site can't use it. The practical risk is account fallbacks: if a service still lets you in with a password or SMS code, attackers target those instead.

**Should I use passkeys or a hardware security key for business banking or payment accounts?**
Start with what the bank or payment provider supports, because a passkey or security key only helps on an account that offers FIDO2 sign-in. Where it does, synced passkeys and hardware security keys are equally phishing-resistant at sign-in: FIDO says that protection "is achieved at sign-in whether or not the cryptographic keys are bound to hardware." A hardware security key is the stronger choice if you want a credential that stays on one device, which NIST requires at its highest assurance level, AAL3, where syncable authenticators "SHALL NOT be used." Either way, remove weaker fallbacks such as SMS codes where the provider allows it, because attackers target those instead.

**Do I need both?**
Not necessarily. Many people will do fine with synced passkeys. People at higher risk, or who want a recovery path that doesn't depend on a cloud account, should add hardware keys. Buy at least two so you have a backup.

**Is a passkey really two-factor?**
Yes, when it's unlocked with a PIN, device passcode or biometric. Yubico describes the passkey itself as "something you have", combined with a PIN or biometric, and Google skips its extra second step when you use one. NIST's categories also include multi-factor cryptographic authenticators, which activate the key with a second factor.

*This article is educational and is not security or purchasing advice.*

## Sources

- FIDO Alliance, [Passkeys: Passwordless Authentication and FAQ](https://fidoalliance.org/passkeys/).
- W3C, [Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/) (Recommendation, Aug 25, 2026).
- NIST, [SP 800-63B-4, Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html) and [publication record](https://csrc.nist.gov/pubs/sp/800/63/b/4/final) (final July 31, 2025).
- Yubico, [Passkey Frequently Asked Questions](https://docs.yubico.com/hardware/yubikey-guidance/best-practices/all-faq-passkeys.html); [Discoverable Credentials / Resident Keys](https://developers.yubico.com/WebAuthn/WebAuthn_Developer_Guide/Resident_Keys.html); [5.7 Firmware Specifics](https://docs.yubico.com/hardware/yubikey/yk-tech-manual/yk5-firmware-5.7.html).
- Google, [Sign in with a passkey instead of a password](https://support.google.com/accounts/answer/13548313) and [Advanced Protection Program FAQ](https://support.google.com/accounts/answer/7539956).
- Apple, [About the security of passkeys](https://support.apple.com/en-us/102195) (Sept 16, 2024).
- Microsoft, [Passkeys (FIDO2) authentication method in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2).
- Proton, [How to use Proton Pass passkeys](https://proton.me/support/pass-use-passkeys).
