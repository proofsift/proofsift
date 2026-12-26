# ProofSift

**[proofsift.com](https://proofsift.com/)** — Consumer cybersecurity research built on primary sources, lab test records, security audits, and public verification datasets.

Most cybersecurity review sites recycle vendor marketing and hide how their rankings are made. ProofSift takes the opposite approach: every article links to primary sources, states what was verified and what was not, discloses every affiliate relationship up front, and publishes the underlying source files and edit history here so anyone can inspect our work.

- **Website:** [proofsift.com](https://proofsift.com/)
- **How we research:** [Methodology](https://proofsift.com/methodology/)
- **How we make money:** [Affiliate Disclosure](https://proofsift.com/affiliate-disclosure/)
- **About ProofSift:** [About](https://proofsift.com/about/)

## Featured research & public datasets

| Topic | Read on proofsift.com | Public data / source in this repo |
| --- | --- | --- |
| Password manager third-party security audits (2023–2026) | [Password Manager Audit Ledger](https://proofsift.com/articles/password-manager-audit-ledger/) | [`public/data/password-manager-audit-ledger-2023-2026.csv`](public/data/password-manager-audit-ledger-2023-2026.csv) |
| Password manager security incidents | [Password Manager Breach History](https://proofsift.com/articles/password-manager-breach-history/) | [`src/content/articles/password-manager-breach-history.md`](src/content/articles/password-manager-breach-history.md) |
| Passkeys vs. physical security keys | [Passkeys vs. Hardware Security Keys](https://proofsift.com/articles/passkeys-vs-hardware-security-keys/) | [`src/content/articles/passkeys-vs-hardware-security-keys.md`](src/content/articles/passkeys-vs-hardware-security-keys.md) |
| VPN corporate ownership & parent companies | [Who Owns Your VPN?](https://proofsift.com/articles/who-owns-your-vpn/) | [`src/content/articles/who-owns-your-vpn.md`](src/content/articles/who-owns-your-vpn.md) |
| Data-broker removal evidence & studies | [Do Data Broker Removal Services Work?](https://proofsift.com/articles/do-data-broker-removal-services-work/) | [`src/content/articles/do-data-broker-removal-services-work.md`](src/content/articles/do-data-broker-removal-services-work.md) |
| Mac antivirus lab-test coverage | [Best Antivirus for Mac](https://proofsift.com/articles/best-antivirus-for-mac/) | [`src/content/articles/best-antivirus-for-mac.md`](src/content/articles/best-antivirus-for-mac.md) |

Browse all 29 published research articles in [`src/content/articles/`](src/content/articles/) or read them live at **[proofsift.com](https://proofsift.com/)**.

We also publish a free, standalone [Personal Security & Privacy Checklist](https://proofsift.com/tools/security-checklist/). It runs entirely in the browser: you tick the checks you already do and get a score plus prioritized next steps that link to the matching guides. Its page source is [`src/pages/tools/security-checklist.astro`](src/pages/tools/security-checklist.astro), and its client-side script is [`public/security-checklist.js`](public/security-checklist.js).

More machine-readable comparison tables (password manager incidents, VPN ownership, VPN audit scope, people-search opt-outs and Mac antivirus lab awards) are collected in [`datasets/`](datasets/), each as CSV and JSON with source links and the date each article was last checked.

## Why this repository is public

We publish the full site source and datasets here for transparency:

- **Verify every claim:** Inspect exact article sources, citations, update notes, and CSV datasets.
- **Audit our disclosures:** Check how affiliate banners, inline disclosures, and sponsored link attributes are enforced in [`src/plugins/satteri-affiliate.mjs`](src/plugins/satteri-affiliate.mjs) and [`src/legal/affiliate-disclosure.md`](src/legal/affiliate-disclosure.md).
- **Track changes publicly:** Every correction and update is visible in commit history and dated on the live article.

## Found an error or outdated detail?

Spot an outdated price, a new third-party audit, a broken citation, or a factual mistake?

- **Open a GitHub Issue** following [CONTRIBUTING.md](CONTRIBUTING.md) with the page URL and a primary source. We review reader and vendor submissions publicly and do not accept paid placements or sponsored edits.
- **Email us:** [hello@proofsift.com](mailto:hello@proofsift.com)
- **Security reports:** Do **not** open a public Issue for security vulnerabilities. Follow [SECURITY.md](SECURITY.md) to report privately to [hello@proofsift.com](mailto:hello@proofsift.com).

## License

**All Rights Reserved — Source-Available for Reading & Auditing Only.**

This repository is made public solely so readers, researchers, and vendors can read, inspect, verify citations, and report issues. Copying, mirroring, redistributing, self-hosting, or creating derivative works from the articles, datasets, or site code is not permitted without prior written permission. See [LICENSE](LICENSE) for full terms.
