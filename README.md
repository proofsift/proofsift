# ProofSift

Source files for [proofsift.com](https://proofsift.com), a consumer cybersecurity research site. ProofSift publishes research-based guides, comparisons and audit summaries on topics such as password managers, VPNs, antivirus, security keys, data-broker removal and cybersecurity certifications. Articles state how they were built and link to primary sources, and public verification datasets are published alongside them, for example the password-manager audit ledger at [`public/data/password-manager-audit-ledger-2023-2026.csv`](public/data/password-manager-audit-ledger-2023-2026.csv). The research approach is described on the [Methodology](https://proofsift.com/methodology/) page.

This repository is published so that readers, researchers and vendors can inspect the site's source, check citations and datasets, and report errors.

## Repository layout

| Path | Contents |
| --- | --- |
| `src/content/articles/` | Article sources (Markdown with frontmatter) |
| `src/legal/` | About, Methodology, and legal pages (privacy, terms, affiliate disclosure, disclaimers) |
| `src/pages/`, `src/layouts/`, `src/components/` | Page templates and components |
| `src/lib/`, `src/plugins/` | Build-time helpers and content guards |
| `src/site.config.ts` | Site-wide settings (brand, URL, contact email, categories) |
| `public/` | Static files, including `public/data/` datasets and `public/_headers` (HTTP security headers) |

## Local build

Requirements: Node.js 22.12 or newer and npm.

```sh
npm ci
npm run check   # Astro / TypeScript diagnostics
npm run build   # static output in dist/
npm run preview # serve dist/ locally
```

The build runs content guards and fails if unfinished placeholders, internal markers or other rule violations are found in published pages. `public/_headers` is applied by the hosting platform and is not used by the local preview server.

## Reporting errors

Found a factual error, outdated pricing or features, or a broken link? Please open a GitHub Issue as described in [CONTRIBUTING.md](CONTRIBUTING.md), including the page URL and a primary source. You can also email [hello@proofsift.com](mailto:hello@proofsift.com).

Security issues must **not** be reported in public Issues. See [SECURITY.md](SECURITY.md) for private reporting to [hello@proofsift.com](mailto:hello@proofsift.com).

## License

**All Rights Reserved. Source-available.** The contents of this repository are made available for reading, auditing and reporting issues only. Copying, redistribution, mirroring, and derivative works are not permitted without prior written permission. See [LICENSE](LICENSE) for the full terms.
