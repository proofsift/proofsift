---
title: "Can AI Break Encryption? What AI Can and Can't Crack Today"
seoTitle: "Can AI Break Encryption? What AI Can and Can't Crack"
description: "AI does not break AES-256, ChaCha20-Poly1305 or Argon2id. It does help guess weak passwords, scale phishing and find bugs in software implementations."
slug: can-ai-break-encryption
date: 2026-12-25
author: "ProofSift Research"
target_query: "can ai break encryption"
category: "Privacy & Data Removal"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-25
draft: false
---

> This article is research-based. It is built from primary documents: NIST standards and guidelines, IETF/IRTF specifications, peer-reviewed and preprint research papers, and assessments from the UK National Cyber Security Centre (NCSC), the FBI and Google, all read on **December 25, 2026**. We did not run password-cracking benchmarks, side-channel experiments or any other hands-on tests. Where we explain why something is hard, that is our reading of the published standards and research, not a measurement.
>
> This page has no affiliate links.

## TL;DR

- **AI does not break modern encryption algorithms such as AES-256 or ChaCha20-Poly1305.** These ciphers are designed so that, without the key, their output gives an attacker nothing useful to learn from. The best general attack is still to try keys, and a 128-bit or 256-bit key space is far too large for that, whatever classical hardware or AI model is used.
- **AI does not break memory-hard password hashing such as Argon2id either.** What AI can do is guess *human-chosen* passwords better, because people pick predictable passwords. A model like PassGAN learns patterns from leaked password lists. It does not attack the encryption.
- **The real AI risk sits around the encryption, not inside it.** AI makes phishing and voice-impersonation scams cheaper and more convincing, helps guess weak or reused passwords, and helps researchers (and potentially attackers) find bugs in software that implements cryptography.
- **A December 2026 headline about "AI and encryption" concerned lattice problems behind post-quantum cryptography, not AES.** The UK NCSC said the work was theoretical and "does not represent a threat" to the deployed ML-KEM and ML-DSA standards.
- **What helps:** randomly generated passwords or diceware passphrases stored in a password manager, phishing-resistant sign-in (passkeys or FIDO2 security keys), and prompt software updates.

## What "breaking encryption" would actually mean

Cryptographers measure how hard an algorithm is to break in **bits of security**. NIST SP 800-57 Part 1 defines security strength as "a number associated with the amount of work (i.e., the number of operations) that is required to break a cryptographic algorithm or system." It adds that the strength of a symmetric algorithm is "traditionally described in terms of the amount of work it takes to try all keys for a symmetric-key algorithm with a key size of 'X' that has no shortcut attacks (i.e., the most efficient attack is to try all possible keys)."

That gives a clear test for any claimed AI break: does it recover keys or plaintexts with meaningfully less work than trying keys, or exploiting some other known weakness? Guessing a weak password, tricking someone into typing it, or exploiting a bug in an app are all serious attacks, but none of them breaks the encryption algorithm.

## Why AI does not break AES-256 or ChaCha20-Poly1305

### What the standards specify

- **AES** is specified in NIST FIPS 197 (published November 26, 2001; updated May 9, 2023). It is "a symmetric block cipher" that "is capable of using cryptographic keys of 128, 192, and 256 bits to encrypt and decrypt data in blocks of 128 bits." AES-256 uses 14 rounds.
- **ChaCha20-Poly1305** is specified in RFC 8439 (June 2018). It combines the ChaCha20 stream cipher and the Poly1305 authenticator into an authenticated encryption (AEAD) algorithm that takes "a 256-bit key." RFC 8439 states: "The ChaCha20 cipher is designed to provide 256-bit security."
- **Security strength:** NIST SP 800-57 Part 1 Rev. 5 (May 2020) lists AES-128 at 128 bits, AES-192 at 192 bits and AES-256 at 256 bits of estimated maximum security strength. NIST SP 800-131A Rev. 2 (March 2019) says that, for the US Federal Government, "a security strength of at least 112 bits is required at this time for applying cryptographic protection."

### Why a learning model has nothing to learn from

A machine-learning model finds patterns: regularities that link its inputs to the answer it is trying to predict. A well-designed cipher is built to deny it those regularities. Each round of AES mixes and substitutes the data, so that the relationship between key, plaintext and ciphertext is thoroughly scrambled. The practical result is that ciphertext produced under an unknown key looks unrelated to the plaintext, and ciphertexts produced under different keys look unrelated to each other. Without a pattern that ties outputs back to the key, training a model on intercepted ciphertext does not give it a shortcut.

That leaves guessing the key. SP 800-57 notes that an algorithm with X bits of security would, on average, take about 2^(X−1) trial encryptions to attack. For a 256-bit key, the key space has 2^256 possible values. Making each guess faster, or running guesses on more machines, does not change the fact that the number of candidates grows exponentially with each added bit. No published result we found shows a machine-learning model recovering keys of full AES or ChaCha20 from ciphertext faster than this.

### Where encryption does fail: misuse and implementation

The standards themselves point to the weak spots, and none of them is the cipher math:

- **Nonce reuse.** RFC 8439 calls nonce uniqueness "the most important security consideration in implementing this document." If a nonce is repeated with ChaCha20-Poly1305, "both the one-time Poly1305 key and the keystream are identical between the messages," which "reveals the XOR of the plaintexts."
- **Timing leaks.** RFC 8439 says the algorithms "were designed to be easy to implement in constant time to avoid side-channel vulnerabilities," and warns that a naive Poly1305 implementation "will not be constant time."
- **Weak passwords protecting keys.** When a key is derived from a password, the password becomes the target. That is the subject of the next section.

## Password hashing: Argon2id versus fast hashes

Passwords are usually not stored or used directly. They are run through a password hashing or key-derivation function. NIST SP 800-63B (the July 2025 revision) requires verifiers to store passwords "salted and hashed using a suitable password hashing scheme," and explains that such schemes "make each password guess more expensive for an attacker who has obtained a hashed password file."

Not all schemes make guessing equally expensive:

- **PBKDF2** (RFC 8018, January 2017) slows attackers with an iteration count. RFC 8018 says "an iteration count of c will increase the security strength of a password by log2(c) bits against trial-based attacks," and quotes NIST SP 800-132: "A minimum iteration count of 1,000 is recommended." Its cost comes from repeating a computation, not from requiring a large amount of memory.
- **Argon2** (RFC 9106, September 2021) is "a memory-hard function." RFC 9106 names **Argon2id** as its "one primary variant" and says Argon2id "MUST be supported by any implementation of this document." Its recommended options use 2 GiB of RAM (first option) or 64 MiB (second option). Because each guess needs a large block of memory, packing many guesses onto parallel hardware becomes much more costly.

AI does not change this arithmetic. A guessing model can suggest *which* passwords to try first, but each guess still has to be hashed, and a memory-hard function keeps each guess expensive. The model's advantage only exists when the password is one that people are likely to choose.

## Where AI actually weakens security today

### 1. Guessing weak, human-chosen passwords

**PassGAN** (Hitaj, Gasti, Ateniese and Perez-Cruz) is the best-known example. The paper was posted to arXiv in September 2017 and published in *Applied Cryptography and Network Security* in 2019. It uses a generative adversarial network (GAN) "to autonomously learn the distribution of real passwords from actual password leaks, and to generate high-quality password guesses."

What the paper actually reports:

- The model was "trained on a portion of the RockYou dataset," a leak of real user passwords, and tested on other leaked passwords (from RockYou and LinkedIn).
- In its experiments, PassGAN matched "1,350,178 (43.6%) unique passwords out of 3,094,199 passwords from the RockYou dataset, and 10,478,322 (24.2%) unique passwords out of 43,354,871 passwords from the LinkedIn dataset."
- Combined with the output of the rule-based tool HashCat, it matched "51%-73% more passwords than with HashCat alone."
- The authors note a cost: "PassGAN must output a more significant number of passwords" than rule-based tools to reach the same result.

The limits matter. PassGAN learns how *people* choose passwords. It works on passwords that resemble those in leaked lists, and it is aimed at offline guessing against stolen password hashes. It says nothing about recovering encryption keys, and a password generated uniformly at random does not follow the human patterns the model learns.

**The 2023 "PassGAN cracks passwords in under a minute" claim.** In April 2023, a page from Home Security Heroes (the site now brands itself "Security Hero") published a table called "Time It Takes Using AI to Crack Your Password [2023]" and stated that "51% of common passwords can be cracked in less than a min" and that it takes PassGAN "< 6 minutes to crack any kind of 7 character password." The table is organized by password length and character types, and its times rise steeply with both. The page's methodology says the authors "used PassGAN to run through the list and record the results in terms of accuracy percentage and estimated prediction time," but it does not describe the hardware, the hash algorithm or how the times were estimated. Treat those times as the site's own estimates, not as a finding of the PassGAN paper, which measured how many leaked passwords the model matched, not how long cracking takes. The same page advises readers to "change your password every 3 to 6 months," which conflicts with NIST SP 800-63B: verifiers "SHALL NOT require subscribers to change passwords periodically" unless there is evidence of compromise.

NIST's password guidance also explains why human choices are the problem: "Humans have a limited ability to memorize complex, arbitrary secrets, so they often choose passwords that can be easily guessed." It lists "machine-generated random passwords" among mitigations that "are more effective at preventing modern brute-force attacks."

### 2. AI-driven phishing, vishing and credential theft

An attacker who gets your password or persuades you to approve a sign-in does not need to break any encryption. Government agencies say AI makes this easier.

- **UK NCSC, January 24, 2024.** In *The near-term impact of AI on the cyber threat*, the NCSC assessed that AI provides "capability uplift in reconnaissance and social engineering, almost certainly making both more effective, efficient, and harder to detect." It wrote that generative AI "can already be used to enable convincing interaction with victims, including the creation of lure documents, without the translation, spelling and grammatical mistakes that often reveal phishing," and that phishing is "typically aimed either at delivering malware or stealing password information."
- **FBI Internet Crime Complaint Center, December 3, 2024.** The FBI warned that "Generative AI reduces the time and effort criminals must expend to deceive their targets" and can "correct for human errors that might otherwise serve as warning signs of fraud." On voice cloning, it said criminals "generate short audio clips containing a loved one's voice to impersonate a close relative" and "obtain access to bank accounts using AI-generated audio clips of individuals and impersonating them."
- **UK NCSC, November 3, 2026.** A later NCSC assessment, *Artificial intelligence and cyber intrusion*, projects that "by 2028, it is almost certain that many systems will remain vulnerable to attack from AI-cyber tools which identify and exploit system weaknesses."

Codes sent by text message or generated by an authenticator app do not fully solve this. NIST SP 800-63B states that "passwords are not phishing-resistant," that "out-of-band authentication is not phishing-resistant" and that "OTP authentication is not phishing-resistant," because manual entry "does not bind the authenticator output to the specific session being authenticated." A convincing fake page or caller can relay a code you type in. Phishing-resistant methods, such as passkeys and FIDO2 security keys, are designed to prevent that. The FIDO Alliance describes passkeys as "always strong and phishing-resistant" and says they can replace "legacy multi-factor authentication flows, such as password plus SMS OTP."

### 3. Finding bugs and physical leaks in implementations

There is an important difference between breaking the **math** of a cipher and exploiting a **bug or physical leak** in software or hardware that uses it.

**Software bugs.** In November 2024, Google's Project Zero and Google DeepMind reported that their Big Sleep AI agent found "an exploitable stack buffer underflow in SQLite," a widely used database engine. They reported it to the developers in early October 2024, it was fixed the same day, and it was found "before it appeared in an official release, so SQLite users were not impacted." In July 2025, Google said Big Sleep had helped identify "a critical SQLite vulnerability known only to threat actors that was imminently going to be used." These are memory-safety bugs in software, found by an AI agent doing variant analysis. They show that AI can speed up vulnerability discovery. They are not attacks on cryptographic algorithms, and so far they have been disclosed as defensive finds.

**Physical side channels.** Devices leak information through timing, power consumption and electromagnetic emanations while they compute. A 2023 survey in *ACM Computing Surveys*, "SoK: Deep Learning-based Physical Side-channel Analysis" (Picek, Perin, Mariot, Wu and Batina; preprint 2021), explains that by combining such physical observations "with a hypothesis on the data being manipulated, it is possible to recover the intermediate state processed by the device." Deep-learning attacks often use **profiling**: the attacker "has a clone device identical (or at least similar) to the device to be attacked" and uses it to build a model. These attacks need physical measurements from the hardware, often physical access or close proximity. They target the implementation, not the cipher's mathematics, and they are mainly a concern for embedded devices, smart cards and hardware tokens rather than for encrypted data sitting on a server.

## What about the December 2026 "AI and encryption" headlines?

On December 1, 2026, the UK NCSC published a statement on research that Anthropic said was discovered by frontier AI. The NCSC said Anthropic "published four papers referring to discoveries made by frontier AI, related to cryptography, including a theoretical advance in the analysis of one of the mathematical problems underpinning standardised post-quantum cryptography."

The NCSC's conclusion: "While this is significant theoretical work, it does not represent a threat to the standardised and deployed lattice-based post-quantum cryptography algorithms ML-KEM and ML-DSA." It added that "the resources needed to turn this into a practical cryptographic attack are enormous and far beyond the capabilities of any realistic future computer."

The papers, dated November 2026 and published on Anthropic's GitHub, concern lattice problems and lattice-based cryptography; the main attack results are quantum algorithms. The first paper says: "The algorithms are galactic: the bounds on their running times are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA." This is research about the mathematical problems behind certain *public-key* schemes. It is not a break of AES, ChaCha20 or password hashing, and it does not show an AI model decrypting data.

## How to protect yourself

1. **Stop inventing passwords.** Use passwords generated randomly by a password manager, or a diceware passphrase. The EFF recommends "selecting a minimum of six words from our long wordlist," chosen with dice, and notes that password managers are "a great way to avoid the pitfall of reusing passwords." Our guides compare options: [best password managers for families](/articles/best-password-manager-for-families/), [free vs paid password managers](/articles/free-vs-paid-password-managers/) and [LastPass alternatives](/articles/lastpass-alternatives/).
2. **Use a different password for every account.** NIST notes that distinct passwords matter "to avoid 'password stuffing' attacks in which an attacker uses a compromised password from one site to access the user's account on other sites." If a password manager has disclosed an incident, see our [password manager breach history](/articles/password-manager-breach-history/).
3. **Make your master password a long, random passphrase.** It protects everything else in the vault, including if an encrypted vault copy is ever stolen.
4. **Turn on phishing-resistant sign-in where available.** Use passkeys or FIDO2 hardware security keys for important accounts, and remove weaker fallbacks such as SMS codes where the service allows it. See [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).
5. **Verify unexpected requests through a channel you choose.** If a caller claims to be a relative, your bank or a company, hang up and contact them using a number you already know. The FBI gives the same advice.
6. **Keep software and devices updated.** AI-assisted bug finding shortens the time between a fix and attempts to exploit unpatched systems. The NCSC noted in 2024 that this gap "is already reducing" and that AI "is highly likely to accelerate this challenge."
7. **Be sceptical of "AI-proof" marketing.** Modern encryption such as AES-256 is not being broken by AI. A product that sells protection against AI breaking encryption is addressing a threat that the published standards and research do not show.

*This article is educational and is not legal, financial, security or purchasing advice.*

## FAQ

### Can ChatGPT or another AI chatbot decrypt AES-256?

No published result we found shows an AI model recovering AES-256 keys or plaintexts from ciphertext faster than trying keys. AES-256 has 256 bits of security strength according to NIST SP 800-57, which means the best general attack is to try keys in a space of 2^256 possibilities.

### Can AI crack my password?

It depends on the password. AI password-guessing models such as PassGAN learn patterns from leaked, human-chosen passwords, so short, common or reused passwords are at risk if their hashes are stolen. A long password or passphrase generated randomly does not follow those patterns.

### Does AI make password managers unsafe?

No evidence we reviewed shows AI breaking the encryption used by password managers. The realistic risks are a weak or reused master password, phishing that steals it, and malware or bugs on your device.

### Is AI phishing different from ordinary phishing?

The goal is the same, but agencies say AI makes phishing cheaper and more convincing. The NCSC said generative AI can create lures "without the translation, spelling and grammatical mistakes that often reveal phishing," and the FBI warned about AI voice cloning used to impersonate people.

### Did AI break post-quantum encryption in 2026?

No. The December 2026 research concerned theoretical quantum algorithms for lattice problems. The UK NCSC said it "does not represent a threat" to ML-KEM and ML-DSA, and the paper describes its algorithms as not practical for those standards' parameter sets.

### What is the single best step against AI-assisted attacks?

Use unique, randomly generated passwords in a password manager, and turn on phishing-resistant sign-in such as passkeys or a FIDO2 security key for your most important accounts.

## Sources

Read December 25, 2026.

- NIST, [FIPS 197, Advanced Encryption Standard (AES)](https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.197-upd1.pdf) (November 26, 2001; updated May 9, 2023).
- NIST, [SP 800-57 Part 1 Rev. 5, Recommendation for Key Management: Part 1 – General](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf) (May 2020).
- NIST, [SP 800-131A Rev. 2, Transitioning the Use of Cryptographic Algorithms and Key Lengths](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-131Ar2.pdf) (March 2019).
- NIST, [SP 800-63B, Digital Identity Guidelines: Authentication and Authenticator Management](https://pages.nist.gov/800-63-4/sp800-63b.html) (July 2025 revision).
- Y. Nir and A. Langley, [RFC 8439: ChaCha20 and Poly1305 for IETF Protocols](https://www.rfc-editor.org/rfc/rfc8439.html) (June 2018).
- A. Biryukov, D. Dinu, D. Khovratovich and S. Josefsson, [RFC 9106: Argon2 Memory-Hard Function for Password Hashing and Proof-of-Work Applications](https://www.rfc-editor.org/rfc/rfc9106.html) (September 2021).
- K. Moriarty (ed.), [RFC 8018: PKCS #5: Password-Based Cryptography Specification Version 2.1](https://www.rfc-editor.org/rfc/rfc8018.txt) (January 2017).
- B. Hitaj, P. Gasti, G. Ateniese and F. Perez-Cruz, [PassGAN: A Deep Learning Approach for Password Guessing](https://arxiv.org/abs/1709.00440), arXiv:1709.00440 (v3, February 14, 2019); published in Applied Cryptography and Network Security, LNCS, pp. 217–237 ([doi:10.1007/978-3-030-21568-2_11](https://doi.org/10.1007/978-3-030-21568-2_11), 2019).
- Home Security Heroes (now Security Hero), [AI Password Cracking: How Fast Can AI Crack Your Password?](https://www.securityhero.io/ai-password-cracking/), and the [April 14, 2023 archived copy](https://web.archive.org/web/20230414160606/https://www.homesecurityheroes.com/ai-password-cracking/).
- UK NCSC, [The near-term impact of AI on the cyber threat](https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat) (January 24, 2024).
- UK NCSC, [Artificial intelligence and cyber intrusion](https://www.ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion) (November 3, 2026).
- UK NCSC, [NCSC statement on recent post-quantum cryptography research](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research) (December 1, 2026).
- Anthropic, [Four papers on lattices](https://github.com/anthropics/formal-math/tree/main/lattices/papers), including [Galactic quasi-polynomial quantum algorithms for integral and module lattices](https://github.com/anthropics/formal-math/raw/main/lattices/papers/01-quasi-polynomial-quantum-algorithms.pdf) (November 2026).
- FBI Internet Crime Complaint Center, [Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud](https://www.ic3.gov/PSA/2024/PSA241203), PSA I-120324-PSA (December 3, 2024).
- Google Project Zero and Google DeepMind, [From Naptime to Big Sleep: Using Large Language Models To Catch Vulnerabilities In Real-World Code](https://projectzero.google/2024/10/from-naptime-to-big-sleep.html) (November 1, 2024).
- Google Cloud, [Cloud CISO Perspectives: Our Big Sleep agent makes a big leap, and other AI news](https://cloud.google.com/blog/products/identity-security/cloud-ciso-perspectives-our-big-sleep-agent-makes-big-leap) (July 18, 2025).
- S. Picek, G. Perin, L. Mariot, L. Wu and L. Batina, [SoK: Deep Learning-based Physical Side-channel Analysis](https://eprint.iacr.org/2021/1092), IACR ePrint 2021/1092; ACM Computing Surveys 55(11), 2023.
- Electronic Frontier Foundation, [EFF Dice-Generated Passphrases](https://www.eff.org/dice) and [long wordlist](https://www.eff.org/files/2016/07/18/eff_large_wordlist.txt).
- FIDO Alliance, [Passkeys](https://fidoalliance.org/passkeys/).
