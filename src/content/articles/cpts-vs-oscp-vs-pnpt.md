---
title: "CPTS vs OSCP vs PNPT: Exam Format, Cost and Which Pentest Cert to Take"
seoTitle: "CPTS vs OSCP vs PNPT: Exam Format, Cost and Which to Take"
description: "HTB CPTS, OffSec OSCP+ and TCM Security PNPT compared from official pages: exam format, report rules, prices, renewal, and the Dec 2026 OSCP+ scoring change."
slug: cpts-vs-oscp-vs-pnpt
date: 2026-12-10
author: "ProofSift Research"
target_query: "cpts vs oscp"
category: "Learning/Certs"
affiliateDisclosure: false
testing: research-based
lastChecked: 2026-12-10
draft: false
---

> This comparison is based on the certification bodies' own pages and help-center articles (Hack The Box, OffSec, TCM Security), read on **December 10, 2026**. It is **not** based on sitting these exams, and we make no claim about how hard any of them is in practice. Vendor prices change and are often discounted, so check the live page. Where a figure could not be confirmed on a vendor's own page, it was left out.
>
> This page has no affiliate links.

## TL;DR

- **All three are practical exams with a written report.** None is multiple choice. They differ in length, scope, price, proctoring and whether the credential expires.
- **OSCP+ changed on December 1, 2026.** For exams starting on or after that date, OffSec reports a **scaled score from 100 to 500, with 400 to pass**, and says the raw points needed "may be more or less than 70." Pages that still say "70 points to pass" are out of date for new exams.
- **On all-inclusive vouchers that bundle training, PNPT has the lowest published price** ($499, including 12 months of training access and one free retake). HTB lists a standalone CPTS exam voucher at $210, but the 28-module Penetration Tester path must be completed first. **OSCP+** has the highest published price ($1,699 for the standalone exam, which OffSec's FAQ says includes two attempts), is proctored, and its "+" version expires after 3 years.
- **Which one employers prefer is not something we could verify.** We give a 20-minute way to check it for your target job below.
- **How to choose (our reading, not a vendor claim):** match the exam *format* to the work you want and to your budget and time, then check job postings in your own market before paying.

## The three exams side by side (official pages, December 10, 2026)

| | **HTB CPTS** | **OffSec OSCP+** | **TCM Security PNPT** |
|---|---|---|---|
| Issuer | Hack The Box | OffSec | TCM Security |
| Prerequisite | Complete the 28-module "Penetration Tester" path 100% | None formal; recommends TCP/IP, Windows and Linux admin, and basic Bash or Python | None formal; TCM recommends the PJPT first if you have no professional hacking experience |
| Exam length | Lab open 10 days; report due 10 days from entering the exam | 23 hours 45 minutes, then 24 hours to upload the report | 5 full days, then 2 days for the report |
| Scope | Black-box web, external and internal testing against an Active Directory network, with a letter of engagement | 3 stand-alone machines (60 points) plus an Active Directory set of 3 machines (40 points) | OSINT, Active Directory exploitation, lateral movement, compromise of the domain controller |
| Report | Commercial-grade report; template provided | Report required; graded with your submitted work | Professional report plus a live 15-minute debrief |
| Pass rule | A "minimum amount of points" plus a report meeting quality requirements (threshold not published on the page we read) | Scaled score 400 of 500 (exams on or after Dec 1, 2026); 70 of 100 for earlier exams | Not stated as a point score; the page lists what you must do and the debrief |
| Proctored | Not mentioned on HTB's CPTS page or in its help-center exam article | Yes, all exams | Page says no proctors or monitoring software |
| Retake | Two attempts per voucher; free retake after feedback | Standalone exam includes 2 attempts (valid 120 days from purchase); further retakes can be bought. Cooling-off periods of 4, 8 and 12 weeks apply after the 1st, 2nd and 3rd failed attempt ([OffSec retake policy](https://help.offsec.com/hc/en-us/articles/4406830092564-What-is-the-Exam-Retake-Policy)) | One free retake with the voucher |
| Credential expiry | None ("HTB Academy certifications have no expiration date") | OSCP never expires; OSCP+ expires after 3 years | None (as of the date TCM states, April 17, 2023) |
| Tool rules | HTB's help-center exam article allows AI for reference (how a command works, script syntax) but prohibits using AI to complete exam tasks, pasting exam targets into public AI models, AI-written reports and autonomous AI agents | Metasploit limited to one target; AI chatbots prohibited; commercial and auto-exploitation tools restricted | All tools allowed, including AI-enabled tools, with disclosure in the report |

Sources: [HTB CPTS](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist), [OffSec OSCP+ Exam Guide](https://help.offsec.com/hc/en-us/articles/360040165632-OSCP-Exam-Guide), [OffSec PEN-200](https://www.offsec.com/courses/pen-200/), [OffSec scaled scoring FAQ](https://help.offsec.com/hc/en-us/articles/54589877508884-OSCP-Equated-Scaled-Scoring-FAQ), [TCM Security PNPT](https://certifications.tcm-sec.com/pnpt/), [HTB Academy Certifications (Beta)](https://help.hackthebox.com/en/articles/12741732-academy-certifications-beta).

## What changed for OSCP+ on December 1, 2026

OffSec's exam guide says that for certification exams starting on or after December 1, 2026 at 8:00 GMT, scaled scoring is used to determine the result. Its FAQ gives the details: scores run from **100 to 500, with 400 passing**; the scale is not a percentage of raw points; and "the number of raw points needed to reach 400 depends on the exam set you receive, and may be more or less than 70." Results are reported only as scaled scores, never raw points ([OffSec FAQ](https://help.offsec.com/hc/en-us/articles/54589877508884-OSCP-Equated-Scaled-Scoring-FAQ)).

OffSec says the change does not alter the skills required, exam content, format, duration or proctoring, and that retake policies and exam fees stay the same ([OffSec blog, October 21, 2026](https://www.offsec.com/blog/oscp-grading-update/)). One reason it gives in the FAQ: with a fixed 70-point line, "some candidates stopped once they believed they had achieved the necessary 70 points."

What this means for you: advice written before December 2026 about "getting 70 points" or "stopping at 70" no longer applies to new attempts. Guides written before the change describe 70 points as the passing score, so check any guide's date.

## Cost: what each vendor lists (December 10, 2026)

Prices are in US dollars and may be discounted.

- **OSCP+ (OffSec).** The PEN-200 page lists the standalone OSCP+ exam at **$1,699**. OffSec's exam FAQ says the standalone certification exam includes **two** exam attempts, both valid for 120 days from purchase ([OffSec exam FAQ](https://help.offsec.com/hc/en-us/articles/24828221457940-OffSec-Certification-Exam-FAQ)). It also lists a *Learn One* annual subscription (one 200 or 300-level course, labs and **two** exam attempts) at **$2,199 per year** after a 20% discount from $2,749, and a *Course + Cert bundle* (90 days of course access and a single exam attempt) at **$1,499**, down from $1,749. The subscription auto-renews unless cancelled ([OffSec](https://www.offsec.com/courses/pen-200/)).
- **CPTS (Hack The Box).** Each exam voucher includes two attempts and expires one year after purchase. HTB's CPTS page says Silver Annual includes a voucher ([HTB](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist)). HTB's pricing announcement (September 3, 2026) lists **Silver Annual at $550 per year** from October 12, 2026, with two bundled exam vouchers (HTB CJCA and one specialist certification) ([HTB blog](https://www.hackthebox.com/blog/new-academy-pricing)). HTB's help-center article on Academy subscriptions lists "Direct access to the entire Penetration Tester job role path" under Silver Annual, and lists two exam vouchers per year, one for HTB CJCA "plus your choice of one Specialist-tier exam (HTB CPTS, HTB CWES, HTB COAE or HTB CDSA)" ([HTB help center](https://help.hackthebox.com/en/articles/13677074-academy-subscriptions)). So Silver Annual covers both the prerequisite path and a CPTS voucher. HTB's help-center 'Academy Subscriptions' article lists the standalone HTB CPTS exam voucher at **$210**. You can redeem a voucher only after completing the Penetration Tester path 100%, so budget for access to the path as well as the voucher unless a subscription you already have covers it.
- **PNPT (TCM Security).** **$499**, which TCM says includes the training the exam is based on (12 months of access) and one free retake; the voucher is valid 12 months. TCM lists a 20% discount for military, veterans, students, teachers and first responders ([TCM Security](https://certifications.tcm-sec.com/pnpt/)).

Taking OffSec's standalone OSCP+ exam (two attempts) as the example: if you pass first time you may not use the second attempt, so total cost depends on your outcome. We did not model it because we do not know your pass chance.

## How the exams differ in practice

### Format and the report

- **OSCP+** is a sprint. You have 23 hours 45 minutes on the machines, then 24 hours for the report, and the order machines are documented in the report is the order they are graded. Points are awarded per machine objective (for example 10 for initial access and 10 for privilege escalation on a stand-alone machine) ([OffSec exam guide](https://help.offsec.com/hc/en-us/articles/360040165632-OSCP-Exam-Guide)). For exams starting on or after December 1, 2026, raw points are then converted to the scaled score.
- **CPTS** is an engagement. HTB gives you a letter of engagement, a report template and 10 days, and says you must submit flags *and* a report that meets quality requirements; an instructor grades both ([HTB](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist)). If you fail, you get written feedback and have 14 days from receiving it to start your free retake, which lasts 10 days. HTB says that if you don't upload a report by the deadline, you lose your second attempt.
- **PNPT** adds a human step. After the five-day exam and two-day report, you give a live 15-minute debrief to TCM's assessors ([TCM](https://certifications.tcm-sec.com/pnpt/)).

### Rules that affect how you work

The OSCP+ guide restricts Metasploit to a single target machine of your choice, bars commercial tools and automatic exploitation tools such as SQLmap, and says "using LLMs and AI chatbots ... is strictly prohibited" ([OffSec](https://help.offsec.com/hc/en-us/articles/360040165632-OSCP-Exam-Guide)). TCM's PNPT page says all tools are allowed, "even AI-enabled tools," as long as you disclose their use in the report ([TCM](https://certifications.tcm-sec.com/pnpt/)). HTB's CPTS page does not list tool rules. HTB's help-center article 'Academy Certifications (Beta)' has an AI usage policy for its certification exams: AI is allowed for reference, such as how a command works or script syntax, but using AI to complete exam tasks, pasting exam targets into public AI models, having AI write your report, and autonomous AI agents are prohibited ([HTB help center](https://help.hackthebox.com/en/articles/12741732-academy-certifications-beta)). Check the exam terms you accept at purchase.

### Training that comes with it

- **PNPT** includes training access with the voucher.
- **CPTS** requires completing the 28-module Penetration Tester path, which HTB says includes hands-on skills assessments per module. HTB says Tier 0 modules are free to start ([HTB](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist)).
- **OSCP+** training is PEN-200, a course OffSec describes as 20+ modules covering topics including Active Directory attacks and AWS cloud infrastructure. You can buy the exam alone ([OffSec](https://www.offsec.com/courses/pen-200/)).

## Which one fits which goal?

These are our reading of the vendors' own descriptions, not a ranking of how well each cert is known.

- **You want the lowest published price among vouchers that bundle training, and a report-and-debrief experience:** PNPT. Do the PJPT first if you have no professional hacking experience, as TCM advises.
- **You want a structured, long path with a long engagement-style exam:** CPTS, if you can commit to finishing 28 modules before you can even sit the exam. You can start with [Hack The Box Academy](https://academy.hackthebox.com/). For what Academy, VIP+ and the CPTS route cost, see [is Hack The Box Academy worth it?](/articles/hack-the-box-academy-worth-it/)
- **You are targeting a job posting that names OSCP:** OSCP+, if you can afford it. OffSec's own page says employers value the OSCP+ for its "rigorous, practical nature." That is a vendor claim, not our finding.
- **You want a credential that never expires:** CPTS and PNPT, per their vendors. OSCP never expires either; the "+" version does after three years unless you renew by recertification, passing another qualifying OffSec exam, or the CPE program.

**Can you do them in sequence?** We have no data on how many people do. The vendors' own prerequisite advice is consistent with starting at a lower level: TCM advises starting below PNPT if you are new, and OffSec recommends networking and admin experience before PEN-200.

## What about job demand and salary?

We did not verify claims such as "employers filter for OSCP" or "CPTS is respected by hiring managers." Those claims appear on many comparison pages, but we could not trace them to a primary source, so we do not repeat them. You can check your own market in 20 minutes:

1. Open three job boards and search your target title ("penetration tester", "security consultant") in your country.
2. Open 20 postings. Note which certifications are named as required, preferred, or absent.
3. Record the date and the boards you used. Repeat in three months.

We have not run this count ourselves.

## What would make us change this page

- A published HTB pass threshold, or a change to HTB's exam AI policy.
- OffSec confirming how many raw points typically reach 400.
- A change in any vendor's price or expiry rule. The 'Prices and policies last checked' line under the title shows when we last checked.

## FAQ

**Is CPTS harder than OSCP?**
We cannot say. Vendors do not publish pass rates in the pages we read, and difficulty depends on the person. What differs is the format: a 10-day engagement and report versus a 23-hour-45-minute proctored exam followed by a 24-hour report window.

**Is the OSCP still 70 points to pass?**
Not for exams starting on or after December 1, 2026. OffSec now uses a scaled score with 400 of 500 as the pass mark. Exams that started earlier used 70 of 100.

**Does the OSCP expire?**
OffSec says the OSCP never expires, while the OSCP+ expires three years after it is issued unless you maintain it through recertification, another qualifying OffSec exam, or its CPE program ([OffSec](https://www.offsec.com/courses/pen-200/)).

**Can I use AI tools in these exams?**
OffSec prohibits AI chatbots in the OSCP+ exam. HTB allows AI for reference but prohibits using AI to complete exam tasks, AI-written reports and autonomous AI agents. TCM allows AI-enabled tools on the PNPT if you disclose how you used them in the report.

**Which is cheapest?**
It depends on what you count. HTB's standalone CPTS exam voucher is $210, but you must finish the 28-module path first. Among vouchers that include training, PNPT is $499 (12 months of training and one free retake). HTB Silver Annual is $550 per year and includes the path and a CPTS voucher. OffSec's standalone OSCP+ exam is $1,699.

*This article is educational and is not career or purchasing advice.*

## Sources

Read December 10, 2026.

- Hack The Box, [HTB Certified Penetration Testing Specialist (HTB CPTS)](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist); [Pricing changes on HTB Academy](https://www.hackthebox.com/blog/new-academy-pricing) (September 3, 2026).
- OffSec, [OSCP+ Exam Guide](https://help.offsec.com/hc/en-us/articles/360040165632-OSCP-Exam-Guide) (updated November 30, 2026); [OSCP+ Equated Scaled Scoring FAQ](https://help.offsec.com/hc/en-us/articles/54589877508884-OSCP-Equated-Scaled-Scoring-FAQ); [OSCP+ Scoring Update](https://www.offsec.com/blog/oscp-grading-update/) (October 21, 2026); [PEN-200](https://www.offsec.com/courses/pen-200/).
- TCM Security, [Practical Network Penetration Tester (PNPT)](https://certifications.tcm-sec.com/pnpt/).
- Hack The Box Help Center, [Academy Subscriptions](https://help.hackthebox.com/en/articles/13677074-academy-subscriptions) (includes the 'Exam Voucher Prices' table); [Academy Certifications (Beta)](https://help.hackthebox.com/en/articles/12741732-academy-certifications-beta) (exam flow and AI usage policy).
- OffSec Support Portal, [OffSec Certification Exam FAQ](https://help.offsec.com/hc/en-us/articles/24828221457940-OffSec-Certification-Exam-FAQ) (updated October 21, 2026).
- OffSec Support Portal, [What is the Exam Retake Policy?](https://help.offsec.com/hc/en-us/articles/4406830092564-What-is-the-Exam-Retake-Policy) (updated June 29, 2026).
