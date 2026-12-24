# ProofSift public research datasets

Machine-readable copies of structured comparison tables that are already published on [proofsift.com](https://proofsift.com/). Each dataset is provided as a UTF-8 `.csv` file and a matching `.json` file with the same rows and values.

These files are transcriptions of the published article tables. They add no facts, prices, dates or scores that are not in the article. Where an article says "Not stated", "Unknown" or "Not in the 2026 test", that wording is kept as written.

## Datasets

| Dataset | Rows | Published article | What it records |
| --- | --- | --- | --- |
| [`password-manager-breach-history`](password-manager-breach-history.csv) ([JSON](password-manager-breach-history.json)) | 7 | [Password Manager Breach History](https://proofsift.com/articles/password-manager-breach-history/) | Disclosed password manager incidents and named research findings, 2022 to 2026: what the source says was exposed and what it says was not |
| [`vpn-ownership-and-jurisdiction`](vpn-ownership-and-jurisdiction.csv) ([JSON](vpn-ownership-and-jurisdiction.json)) | 10 | [Who Owns Your VPN?](https://proofsift.com/articles/who-owns-your-vpn/) | Parent company, operating company and stated jurisdiction, and ownership-change dates for 10 VPN brands |
| [`vpn-audit-scope`](vpn-audit-scope.csv) ([JSON](vpn-audit-scope.json)) | 5 | [VPN Audit Claims vs Reality](https://proofsift.com/articles/vpn-audit-claims-vs-reality/) | Latest published NordVPN, Proton VPN and Surfshark audits: auditor, type, dates, stated scope, limits and report access |
| [`people-search-opt-out-methods`](people-search-opt-out-methods.csv) ([JSON](people-search-opt-out-methods.json)) | 10 | [How to Remove Yourself From People-Search Sites](https://proofsift.com/articles/how-to-remove-yourself-from-people-search-sites/) | What each US people-search site's own opt-out page asks for, whether it confirms by email, and its stated timing |
| [`mac-antivirus-lab-awards-2026`](mac-antivirus-lab-awards-2026.csv) ([JSON](mac-antivirus-lab-awards-2026.json)) | 15 | [Best Antivirus for Mac](https://proofsift.com/articles/best-antivirus-for-mac/) | AV-TEST (October 2026, macOS Tahoe, home users) and AV-Comparatives (Mac Security Test & Review 2026) award status, as reported in the article |

The password manager audit ledger (2023 to 2026) is published separately as [`public/data/password-manager-audit-ledger-2023-2026.csv`](../public/data/password-manager-audit-ledger-2023-2026.csv), matching the [Password Manager Audit Ledger](https://proofsift.com/articles/password-manager-audit-ledger/) article.

## Common columns

Every dataset ends with these columns:

| Column | Meaning |
| --- | --- |
| `source_urls` | Primary or cited source URLs for the row. In CSV, multiple URLs are separated by ` | `; in JSON this is an array. Empty when the article gives no source URL for that row. |
| `proofsift_article_url` | The live ProofSift article the row was taken from. |
| `last_verified` | The article's "last checked" date (`lastChecked` in the article source), in YYYY-MM-DD. |
| `article_table_line` | Line number of the row in the article's Markdown source under [`src/content/articles/`](../src/content/articles/), so each row can be traced back to the published table. |

## Dataset columns

**`password-manager-breach-history`**: `date_disclosed`, `vendor_product`, `incident_type`, `exposed_as_stated_by_source`, `not_exposed_as_stated_by_source`, `source_as_cited` (the source names as printed in the table). The table names its sources without links, so `source_urls` lists the matching documents from the article's Sources section.

**`vpn-ownership-and-jurisdiction`**: `brand`, `parent`, `operating_company_and_stated_jurisdiction`, `ownership_change_as_stated`, `source_as_cited`. `source_urls` holds the links in the row's Source cell.

**`vpn-audit-scope`**: `provider`, `auditor_and_type`, `dates_as_stated`, `stated_scope`, `out_of_scope_or_limits`, `report_access`. `source_urls` holds the links inside the row.

**`people-search-opt-out-methods`**: `site`, `page_read`, `what_it_asks_for`, `email_confirmation`, `stated_timing`. `source_urls` holds the site's own opt-out page(s) named in that site's section of the article. Radaris has no URL because the article says its pages could not be read.

**`mac-antivirus-lab-awards-2026`**: `product_as_named_by_lab`, `av_test_home_macos_tahoe_october_2026`, `av_comparatives_mac_security_test_review_2026`. `source_urls` lists the two lab result pages cited in the article's Sources section. Some rows also refer to earlier tests (for example AV-TEST March 2026 or AV-Comparatives 2025); those pages are listed in the article's Sources section.

## Verification notes

- Cell text is copied from the published tables. Markdown formatting (bold, links) is removed and link text is kept; wording, numbers, dates and quoted phrases are unchanged. The live pages render straight quotes as curly quotes; the files use straight quotes.
- No value was estimated or filled in. Qualifiers such as "as of March 9, 2026" or "per news reports of the notice" are kept.
- The datasets are research-based, like the articles: they record published sources and lab award status, not our own product testing.
- Lab award status is not a ranking. A missing lab result is a gap in published lab coverage, not a failed result.
- Prices and policies change. Check the linked sources and the live article before relying on a value.

## Corrections

If you find an outdated or incorrect value, open a GitHub Issue as described in [CONTRIBUTING.md](../CONTRIBUTING.md), with the article URL and a primary source, or email [hello@proofsift.com](mailto:hello@proofsift.com).

## License

**All Rights Reserved.** Copyright (c) 2026 ProofSift (https://proofsift.com).

You may view these datasets and cite individual facts from them with clear attribution and a link to https://proofsift.com. You may not bulk copy, mirror, republish or redistribute them, in whole or in substantial part, or use them to populate another database, directory, comparison site or product, and you may not create derivative works from them, except as permitted by [LICENSE](../LICENSE) or applicable mandatory law. For permission, email [hello@proofsift.com](mailto:hello@proofsift.com).
