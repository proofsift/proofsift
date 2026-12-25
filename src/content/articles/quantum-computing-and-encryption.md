---
title: "Quantum Computing and Encryption: What Breaks, What Survives, and How to Prepare"
seoTitle: "Quantum Computing and Encryption: What Breaks"
description: "Which encryption quantum computers threaten, which holds up, what harvest now, decrypt later means, and what NIST, the UK and the EU advise."
slug: quantum-computing-and-encryption
date: 2026-12-25
author: "ProofSift Research"
target_query: "quantum computing and encryption"
category: "Privacy & Data Removal"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-25
draft: false
---

> This article is research-based. It draws on standards, guidance and engineering posts published by NIST, the NSA, the UK NCSC, the EU NIS Cooperation Group, Apple, Signal, Google and Cloudflare, as displayed on **December 25, 2026**. We did not run cryptographic benchmarks, build or test any quantum hardware, or test any protocol or product ourselves.
>
> This page has no affiliate links.

## TL;DR

- **No quantum computer that can break today's encryption exists yet.** NIST, the NSA and Cloudflare all describe a "cryptographically relevant" (NIST's transition report says "cryptanalytically relevant") quantum computer as a future machine. Nobody can say when, or whether, one will be built.
- **Public-key cryptography is the part at risk.** RSA, elliptic-curve cryptography (ECDSA, ECDH, Ed25519, X25519) and finite-field Diffie-Hellman would be broken by Shor's algorithm on such a machine. These are the algorithms behind most key exchange, certificates and digital signatures.
- **Symmetric encryption and hashes hold up far better.** Grover's algorithm gives only a quadratic speedup for brute-force search. NIST says applications "can continue to use AES with key sizes 128, 192, or 256 bits", and it does not expect to move away from its symmetric standards as part of the post-quantum migration.
- **The risk starts before the machine exists.** Encrypted traffic recorded today can be stored and decrypted later ("harvest now, decrypt later"). That is why browsers, messaging apps and websites are already switching to post-quantum key exchange.
- **Standards exist.** NIST published FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA) on August 13, 2024. Its final transition report, IR 8547 (October 27, 2026), deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them after 2035.
- **For most people the practical step is simple:** keep devices, browsers and apps updated, and be skeptical of products sold as "quantum-proof".

## What a quantum computer changes, and what it doesn't

Quantum computers use quantum bits (qubits), which can be in a superposition of states. For a few specific mathematical problems, that allows algorithms that are dramatically faster than anything known for ordinary computers. Two of those algorithms matter for cryptography, and they behave very differently.

- **Shor's algorithm** solves the problems that public-key cryptography relies on: factoring large numbers (RSA) and discrete logarithms (Diffie-Hellman, including elliptic-curve variants). NIST's transition report, [IR 8547](https://csrc.nist.gov/pubs/ir/8547/final), states that ECDSA, EdDSA and RSA signatures, and the Diffie-Hellman, MQV and RSA key-establishment schemes in its standards, "are vulnerable to Shor's Algorithm on a cryptanalytically relevant quantum computer."
- **Grover's algorithm** speeds up unstructured search, such as trying every possible key of a symmetric cipher. The speedup is quadratic, not exponential, so it weakens symmetric algorithms without breaking them.

A quantum computer is not a faster version of a normal computer for every task. Signal's explainer puts it plainly: quantum computers "are not 'better' computers but rather different types of computers" ([Signal](https://signal.org/blog/pqxdh/)).

### Does a cryptographically relevant quantum computer exist today?

No. NIST IR 8547 (October 2026) says "there are no existing cryptanalytically relevant quantum computers that currently threaten levels of security." Cloudflare wrote in April 2026 that "Cryptographically relevant quantum computers (CRQCs) don't exist yet" ([Cloudflare](https://blog.cloudflare.com/post-quantum-roadmap/)).

The gap is large, but published estimates of what a future machine would need have shrunk over time:

- In May 2025, Craig Gidney estimated that a 2048-bit RSA integer "could be factored in less than a week by a quantum computer with less than a million noisy qubits", down from the 20 million noisy qubits in his 2019 estimate with Martin Ekerå ([arXiv:2505.15917](https://arxiv.org/abs/2505.15917)). These are estimates for a machine that has not been built.
- In March 2026, Google Quantum AI published resource estimates for breaking the 256-bit elliptic-curve problem, and estimated the circuits could run "on a superconducting qubit CRQC with fewer than 500,000 physical qubits in a few minutes", under stated hardware assumptions ([Google Research](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/)).
- In December 2026, Cloudflare wrote that "today's quantum computers have of the order of thousands of qubits" ([Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)).

NIST's own summary is that "No one knows" when a machine powerful enough to threaten current encryption will appear, and that "Experts' estimates range from a few years to a few decades" ([NIST](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)). The honest position is uncertainty about timing, combined with agreement that the migration takes years, which is why standards bodies are not waiting.

## What breaks, what survives: algorithm by algorithm

| Algorithm | What it is used for | Classical status | Quantum algorithm that applies | Post-quantum outlook |
|---|---|---|---|---|
| **RSA-2048** (and larger RSA keys) | Signatures, key transport, certificates | Secure against classical attacks at recommended sizes | Shor's algorithm | Broken by a future CRQC. NIST: deprecated after 2030, disallowed after 2035 |
| **Elliptic-curve cryptography**: ECDSA, ECDH, Ed25519, X25519 | Signatures (ECDSA, Ed25519), key agreement (ECDH, X25519) | Secure against classical attacks | Shor's algorithm | Broken by a future CRQC. NIST: ECDSA and EdDSA deprecated after 2030, disallowed after 2035 |
| **Finite-field Diffie-Hellman** | Key agreement | Secure against classical attacks at recommended sizes | Shor's algorithm | Broken by a future CRQC. NIST: deprecated after 2030, disallowed after 2035 |
| **AES-128** | Symmetric encryption | 128-bit security | Grover's algorithm (quadratic speedup) | NIST security category 1. NIST: applications "can continue to use" it |
| **AES-256** | Symmetric encryption | 256-bit security | Grover's algorithm | NIST security category 5. CNSA 2.0 requires 256-bit AES keys |
| **ChaCha20** | Symmetric stream cipher, 256-bit key ([RFC 8439](https://www.rfc-editor.org/rfc/rfc8439.html)) | 256-bit key | Grover's algorithm | A 256-bit symmetric key, like AES-256. Not separately listed in NIST IR 8547's tables |
| **SHA-256** | Hashing, integrity | 128-bit classical collision resistance | Grover-type search | NIST collision security category 2; preimage category 5 |
| **Argon2id** | Password hashing, key derivation from passwords ([RFC 9106](https://www.rfc-editor.org/rfc/rfc9106.html)) | Memory-hard by design | Not a public-key algorithm, so Shor's algorithm does not apply | Security still depends on password strength and cost settings. None of the sources we read assign it a post-quantum category |

The NIST deprecation and disallowance dates in the table come from Tables 2 and 4 of [IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf). X25519 is the Diffie-Hellman function on Curve25519 ([RFC 7748](https://www.rfc-editor.org/rfc/rfc7748.html)), and Ed25519 is the Edwards-curve signature scheme ([RFC 8032](https://www.rfc-editor.org/rfc/rfc8032.html)). Both rest on elliptic-curve discrete logarithms, the family Shor's algorithm targets.

### Symmetric encryption and Grover's algorithm

The common shorthand is that Grover's algorithm "halves" the security of a symmetric key, so AES-256 would keep about 128 bits of security. NIST's own FAQ is more cautious, and more reassuring. It says Grover's algorithm "allows a quantum computer to perform a brute force key search using quadratically fewer steps than would be required classically", but lists mitigating factors: quantum hardware "will likely be more expensive to build and use than classical hardware", and "in order to obtain the full quadratic speedup, all the steps of Grover's algorithm must be performed in series", while real attacks "use massively parallel processing".

NIST's conclusion: "it is quite likely that Grover's algorithm will provide little or no advantage in attacking AES, and AES 128 will remain secure for decades to come", and "both AES 192 and AES 256 will still be safe for a very long time." It adds that "current applications can continue to use AES with key sizes 128, 192, or 256 bits" ([NIST PQC FAQ](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)).

IR 8547 says the same in standards language: NIST-approved symmetric primitives "that provide at least 128 bits of classical security are believed to meet the requirements of at least Category 1", and "NIST does not expect to need to transition away from these standards as part of the PQC migration." It places AES-128 in category 1, AES-192 in category 3 and AES-256 in category 5, and SHA-256 in collision category 2. The EU roadmap FAQ (April 2026) likewise says attacking algorithms "like AES currently does not seem practical in the foreseeable future (even with 128 bit keys)".

For US national security systems, the NSA's CNSA 2.0 suite is stricter and specifies AES "Use 256-bit keys for all classification levels" and SHA-384 or SHA-512 ([NSA CNSA 2.0 advisory](https://media.defense.gov/2025/May/30/2003728741/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS.PDF)).

### Passwords and password hashing

Quantum algorithms do not change the basic weakness of a short or reused password: it can be guessed. A memory-hard function such as Argon2id is designed to make each guess expensive in memory and time ([RFC 9106](https://www.rfc-editor.org/rfc/rfc9106.html)), and it is not public-key cryptography, so Shor's algorithm does not apply to it. Long, random, unique passwords remain the sensible choice, with or without quantum computers. Our guide to [free vs paid password managers](/articles/free-vs-paid-password-managers/) covers what to look for in a manager that generates and stores them.

## Harvest now, decrypt later: why the threat starts before the machine exists

"Harvest now, decrypt later" (HNDL), also called "store now, decrypt later", is the reason migration is urgent even though no CRQC exists. NIST describes it as a threat "in which adversaries collect encrypted data now with the goal of decrypting it once quantum technology matures", and notes that "sensitive data often retains its value for many years" (IR 8547).

The exposure depends on how the data was protected:

- **Key exchange is the main HNDL target.** If a session key was agreed using RSA, Diffie-Hellman or elliptic-curve key agreement, a future CRQC could recover that key from the recorded handshake and decrypt the recorded traffic. IR 8547 calls TLS "a primary target for 'harvest now, decrypt later' collection".
- **Data encrypted with strong symmetric keys is not the weak point.** The symmetric cipher protecting the data is not what Shor's algorithm breaks. The risk is the public-key step that delivered the symmetric key.
- **Signatures are different.** IR 8547 states: "While signatures are not vulnerable to HNDL attacks, transitioning to post-quantum signatures is also urgent due to the longer duration and greater complexity of the transition process." A signature that was valid when it was made is not retroactively exposed in the way recorded ciphertext is. But signatures still need to be migrated before a CRQC exists, because a future attacker could forge them. IR 8547 highlights code signing: when the verification code on a device cannot be updated after manufacture, "it is important for the devices to be designed to require quantum-resistant signatures on the executable code if there is a risk that the devices will still be in use after cryptanalytically relevant quantum computers become available."
- **Authentication can become urgent too.** Cloudflare explained in December 2026 that it upgraded encryption first because "Breaking it in the future doesn't expose conversations that have already happened", and that it is now accelerating post-quantum authentication ([Cloudflare](https://blog.cloudflare.com/project-quantum-leap/)).

IR 8547 also describes Mosca's rule of thumb: if data must stay secure for X years and migration takes Y years, migration must start before X + Y exceeds the time Z until a CRQC exists.

## NIST's post-quantum standards, and what is still in progress

NIST published three post-quantum standards on **August 13, 2024** ([NIST PQC standardization](https://csrc.nist.gov/pqc-standardization)):

| Standard | Algorithm | Type | Derived from | Status on December 25, 2026 |
|---|---|---|---|---|
| **FIPS 203** | ML-KEM (Module-Lattice-Based Key-Encapsulation Mechanism) | Key establishment | CRYSTALS-Kyber | Final, August 13, 2024 |
| **FIPS 204** | ML-DSA (Module-Lattice-Based Digital Signature Algorithm) | Digital signatures | CRYSTALS-Dilithium | Final, August 13, 2024 |
| **FIPS 205** | SLH-DSA (Stateless Hash-Based Digital Signature Algorithm) | Digital signatures | SPHINCS+ | Final, August 13, 2024 |
| **FIPS 206** (planned) | FN-DSA | Digital signatures | FALCON | Not published. NIST: "FIPS 206 (in development)" |
| Not yet numbered on NIST's pages | HQC | Key establishment (backup to ML-KEM) | HQC | Selected March 11, 2025. IR 8547: "A FIPS that specifies HQC-KEM is under development." |

Details worth knowing:

- **ML-KEM** comes in three parameter sets: ML-KEM-512, ML-KEM-768 and ML-KEM-1024 ([FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)). IR 8547 says "NIST recommends using ML-KEM-768 as the default parameter set". ML-KEM is currently "the only approved post-quantum key-establishment scheme based on public-key cryptography".
- **SLH-DSA** relies only on hash functions, which gives a different security basis from the lattice schemes. NIST also approved the stateful hash-based schemes LMS and XMSS in SP 800-208, which IR 8547 says "are not intended for general use but may be useful for applications like software and firmware signing."
- **FN-DSA and HQC:** as of December 25, 2026, NIST's standardization page still lists FIPS 206 as "in development", and IR 8547 (October 2026) says the HQC FIPS "is under development". Neither appears on NIST's list of current draft publications. A separate NIST process for additional digital signatures advanced nine candidates to its third round on May 14, 2026 ([NIST IR 8610](https://csrc.nist.gov/pubs/ir/8610/final)).
- **Errata:** the FIPS 203 page carries a planning note (November 17, 2025) about an issue to be corrected in a future update, and the FIPS 204 page lists "several minor issues" (July 31, 2026). These are noted on the publication pages, not withdrawals.
- **Hybrids are allowed.** NIST accommodates hybrid key establishment in FIPS 140 validation when suitably combined with an approved scheme, and IR 8547 says a composite can be validated "as long as at least one of the inputs" comes from an approved scheme.

### Why deployments combine classical and post-quantum algorithms

Many early deployments are **hybrids**: they combine a classical algorithm such as X25519 with ML-KEM, so the result stays secure as long as either one holds. Cloudflare explains the reasoning: there is "always a remote chance that a breakthrough renders all variants of ML-KEM insecure", and including X25519 also protects against implementation mistakes in the newer algorithm ([Cloudflare](https://blog.cloudflare.com/pq-2025/)). Signal made the same choice for PQXDH, combining X25519 and CRYSTALS-Kyber "such that an attacker must break both systems". Apple's PQ3 "can never be less safe than the existing classical protocol" by design.

## Migration timelines: US, UK and EU

| Authority | Document and date | Key milestones |
|---|---|---|
| **NIST (US)** | IR 8547, final, October 27, 2026 | Quantum-vulnerable public-key algorithms deprecated after 2030 and disallowed after 2035. Federal high value assets and high impact systems: post-quantum key establishment by December 31, 2030, digital signatures by December 31, 2031 |
| **NSA (US)** | CNSA 2.0 | Transition for National Security Systems expected to be complete by 2035. Exclusive CNSA 2.0 use from 2030 to 2033 depending on equipment type |
| **NCSC (UK)** | Timelines for migration to post-quantum cryptography, March 20, 2025 | By 2028: define goals, full discovery, initial plan. By 2031: highest-priority migration, refined roadmap. By 2035: complete migration of all systems, services and products |
| **EU NIS Cooperation Group** | Coordinated Implementation Roadmap, version 1.1, June 11, 2025 | By December 31, 2026: first steps and initial national roadmaps. By December 31, 2030: high-risk use cases transitioned, quantum-safe software and firmware upgrades enabled by default. By December 31, 2035: medium-risk use cases transitioned, low-risk as much as feasible |

Notes on these timelines:

- **NIST IR 8547 is now final.** The draft dates from November 12, 2024, and the final version was published on October 27, 2026. The final version sets the 2030 deprecation and 2035 disallowance, alongside earlier deadlines for the most sensitive federal systems under Executive Order 14412 and OMB Memorandum M-26-15.
- **UK NCSC:** the guidance is aimed mainly at large organizations and critical infrastructure. It says that for smaller organizations using "mainly commodity IT, such as standard browsers, operating systems and mobile devices", migration "will be more straightforward and should happen seamlessly, as services are updated by their vendors" ([NCSC](https://www.ncsc.gov.uk/sites/default/files/2026-08/Timelines-for-migration-to-post-quantum-cryptography.pdf)).
- **EU:** the roadmap recommends "standardised and tested hybrid solutions, whenever feasible and suitable", and says quantum-vulnerable public-key mechanisms "shall not be used stand-alone after the end of 2030" for high-risk use cases ([EU roadmap](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography)).
- **NSA:** the CNSA 2.0 page says the suite provides "quantum-resistant algorithms ... replacing CNSA 1.0 algorithms on a phased timeline running through 2031" ([NSA](https://www.nsa.gov/resources/cnsa-suite/)).

## Where post-quantum protection is already in use

Post-quantum key exchange is not a future feature. It is already running in widely used apps and browsers, usually without any setting to change.

### Apple iMessage: PQ3

Apple announced PQ3 on February 21, 2024, describing it as reaching what Apple calls "Level 3 security", where post-quantum cryptography protects "both the initial key establishment and the ongoing message exchange". Support was to "start to roll out with the public releases of iOS 17.4, iPadOS 17.4, macOS 14.4, and watchOS 10.4". PQ3 uses Kyber keys, which Apple notes NIST selected as ML-KEM, in a hybrid design with elliptic-curve cryptography. At launch, Apple said, the post-quantum ratchet is performed "approximately every 50 messages" and is "always guaranteed to occur at least once every 7 days" ([Apple Security Research](https://security.apple.com/blog/imessage-pq3/)). Apple's "Level 3" scale is Apple's own; the post says "There's no standard comparison to employ for this purpose".

### Signal: PQXDH and SPQR

Signal announced PQXDH on September 19, 2023, upgrading its X3DH handshake to combine X25519 with CRYSTALS-Kyber ([Signal](https://signal.org/blog/pqxdh/)). On October 2, 2025, Signal announced the Sparse Post-Quantum Ratchet (SPQR), which adds ongoing post-quantum ratcheting to the existing Double Ratchet, a combination Signal calls the "Triple Ratchet". Signal said it was "rolling it out slowly and carefully now", with the aim of eventually saying "every message sent by Signal is protected by this" ([Signal](https://signal.org/blog/spqr/)). We did not find a later Signal blog post confirming completion of that rollout.

### Browsers and Cloudflare: X25519MLKEM768

Chrome moved from the earlier hybrid Kyber exchange to the standardized ML-KEM hybrid in Chrome 131, changing the TLS codepoint "from 0x6399 for Kyber768+X25519, to 0x11EC for ML-KEM768+X25519" ([Google Security Blog](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html), September 13, 2024). That hybrid is known as **X25519MLKEM768**. In October 2025, Cloudflare wrote that "Recent versions of all major browsers, and many TLS libraries and platforms, notably OpenSSL, Go, and recent Apple OSes have enabled X25519MLKEM768 by default" ([Cloudflare](https://blog.cloudflare.com/pq-2025/)).

Cloudflare's own figures for post-quantum encrypted traffic:

| Date | Cloudflare statement |
|---|---|
| October 28, 2025 | "over 50% (and rising!) of human traffic is protected against store-now/decrypt-later" |
| April 7, 2026 | "over 65% of human traffic to Cloudflare is post-quantum encrypted" |
| December 1 and 3, 2026 | "73% of human traffic to Cloudflare is post-quantum encrypted" (December 1); "73% of human connections to Cloudflare's network use post-quantum encryption" (December 3) |

Cloudflare also noted on December 3, 2026 that these connections "still use classical certificates to prove who's on the other end", and said it plans to be fully post-quantum, including authentication, in 2027.

## What you can do now

For individuals, the post-quantum transition is mostly handled by software vendors. The NCSC expects migration for commodity devices to happen "as services are updated by their vendors", and Cloudflare says it turns on post-quantum security "by default, with no switches to flip".

1. **Keep software updated.** Install updates for your operating system, browser and messaging apps. Post-quantum key exchange arrives through updates, and you do not need to configure cipher suites yourself.
2. **Use apps and services that publish their post-quantum work.** Apple, Signal, Chrome and Cloudflare document theirs in the sources above. Prefer vendors that name the standardized algorithms (ML-KEM, ML-DSA, SLH-DSA) or the hybrid X25519MLKEM768.
3. **Use strong symmetric encryption for stored data.** Full-disk encryption and reputable password managers protect stored data with symmetric ciphers, which NIST does not expect to replace for quantum reasons. Our guide on [free vs paid password managers](/articles/free-vs-paid-password-managers/) explains what paid plans add.
4. **Use long, random, unique passwords and strong sign-in methods.** Password strength matters regardless of quantum computers. For account sign-in, see [passkeys vs hardware security keys](/articles/passkeys-vs-hardware-security-keys/).
5. **Be skeptical of "quantum-proof" marketing.** Treat broad claims such as "quantum-proof" or "quantum-safe" with caution when a product does not say which standardized algorithms or open protocols it uses. Ask for specifics: ML-KEM (FIPS 203), ML-DSA (FIPS 204), SLH-DSA (FIPS 205), or a named hybrid such as X25519MLKEM768. For VPNs, our look at [VPN audit claims vs reality](/articles/vpn-audit-claims-vs-reality/) shows how to check what a security claim actually covers.
6. **Don't panic about AES-128.** NIST says current applications can continue to use AES-128, AES-192 and AES-256. Choosing AES-256 or another 256-bit cipher is a reasonable margin, not an emergency.

## FAQ

### Can quantum computers break encryption today?

No quantum computer that can break today's public-key encryption is known to exist. NIST IR 8547 (October 2026) says there are no existing cryptanalytically relevant quantum computers that currently threaten levels of security. The concern is future machines, and data recorded now.

### Will quantum computers break AES-256?

Not in any practical sense that NIST anticipates. Grover's algorithm gives a quadratic speedup for key search, and NIST says AES-192 and AES-256 "will still be safe for a very long time". NIST places AES-256 in its highest post-quantum security category, category 5.

### What is harvest now, decrypt later?

It is the practice of collecting encrypted data today and storing it until a quantum computer can decrypt it. It mainly threatens data protected by key exchanges that use RSA, Diffie-Hellman or elliptic-curve cryptography, which is why post-quantum key exchange is being deployed now.

### Which encryption is quantum-resistant?

NIST's finalized post-quantum standards are ML-KEM (FIPS 203) for key establishment, and ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for signatures. Strong symmetric encryption such as AES-256 is also considered resistant.

### Do users need to change any settings to get post-quantum protection?

Usually not. Cloudflare says it enables post-quantum security by default, and Cloudflare reported that recent versions of all major browsers enable X25519MLKEM768 by default. Keeping software updated is the main step.

### When will quantum computers break RSA?

No one knows. NIST says experts' estimates range from a few years to a few decades. Migration deadlines from NIST, the UK NCSC and the EU cluster around 2030 to 2035.

*This article is educational and is not legal, financial, security or purchasing advice.*

## Sources

All sources accessed December 25, 2026.

- NIST, [Post-Quantum Cryptography: Publications](https://csrc.nist.gov/projects/post-quantum-cryptography/publications)
- NIST, [Post-Quantum Cryptography Standardization](https://csrc.nist.gov/pqc-standardization)
- NIST, [Post-Quantum Cryptography: News and Updates](https://csrc.nist.gov/projects/post-quantum-cryptography/news)
- NIST, [FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard](https://csrc.nist.gov/pubs/fips/203/final) (August 13, 2024)
- NIST, [FIPS 204, Module-Lattice-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/204/final) (August 13, 2024)
- NIST, [FIPS 205, Stateless Hash-Based Digital Signature Standard](https://csrc.nist.gov/pubs/fips/205/final) (August 13, 2024)
- NIST, [IR 8547, Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final) (final, October 27, 2026) and [PDF](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)
- NIST, [Post-Quantum Cryptography FAQs](https://csrc.nist.gov/projects/post-quantum-cryptography/faqs)
- NIST, [What Is Post-Quantum Cryptography?](https://www.nist.gov/cybersecurity-and-privacy/what-post-quantum-cryptography)
- NIST, [IR 8610, Status Report on the Second Round of the Additional Digital Signature Schemes](https://csrc.nist.gov/pubs/ir/8610/final) (May 14, 2026)
- NIST, [Current draft publications](https://csrc.nist.gov/publications/draft-pubs)
- NSA, [CNSA Suite](https://www.nsa.gov/resources/cnsa-suite/)
- NSA, [Announcing the Commercial National Security Algorithm Suite 2.0 (PDF)](https://media.defense.gov/2025/May/30/2003728741/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS.PDF)
- UK NCSC, [Timelines for migration to post-quantum cryptography (PDF)](https://www.ncsc.gov.uk/sites/default/files/2026-08/Timelines-for-migration-to-post-quantum-cryptography.pdf) (March 20, 2025)
- European Commission, [A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography](https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography) (June 23, 2025), including the roadmap Part 1, version 1.1 (June 11, 2025) and the EU Roadmap FAQ (April 15, 2026)
- Apple Security Research, [iMessage with PQ3](https://security.apple.com/blog/imessage-pq3/) (February 21, 2024)
- Signal, [Quantum Resistance and the Signal Protocol](https://signal.org/blog/pqxdh/) (September 19, 2023)
- Signal, [Signal Protocol and Post-Quantum Ratchets](https://signal.org/blog/spqr/) (October 2, 2025)
- Google Security Blog, [A new path for Kyber on the web](https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html) (September 13, 2024)
- Google Research, [Safeguarding cryptocurrency by disclosing quantum vulnerabilities responsibly](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/) (March 31, 2026)
- Craig Gidney, [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (arXiv:2505.15917, May 21, 2025)
- Cloudflare, [State of the post-quantum Internet in 2025](https://blog.cloudflare.com/pq-2025/) (October 28, 2025)
- Cloudflare, [Cloudflare targets 2029 for full post-quantum security](https://blog.cloudflare.com/post-quantum-roadmap/) (April 7, 2026)
- Cloudflare, [Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/) (December 1, 2026)
- Cloudflare, [Project Quantum Leap: Cloudflare will be fully post-quantum in 2027](https://blog.cloudflare.com/project-quantum-leap/) (December 3, 2026)
- RFC Editor, [RFC 8439: ChaCha20 and Poly1305 for IETF Protocols](https://www.rfc-editor.org/rfc/rfc8439.html)
- RFC Editor, [RFC 9106: Argon2 Memory-Hard Function for Password Hashing and Proof-of-Work Applications](https://www.rfc-editor.org/rfc/rfc9106.html)
- RFC Editor, [RFC 7748: Elliptic Curves for Security](https://www.rfc-editor.org/rfc/rfc7748.html)
- RFC Editor, [RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA)](https://www.rfc-editor.org/rfc/rfc8032.html)
