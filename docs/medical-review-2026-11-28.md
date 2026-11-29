# Medical accuracy review: colon-polyps.com, all 47 articles

Date: 2026-11-28. Done by Claude, acting as a reviewing physician (gastroenterology, GI oncology, nutrition epidemiology). Method: the fact-checker skill (pull out every claim that can be checked, look for evidence on both sides, rate each claim). Evidence came from both PubMed connectors, plus the cited source pages where they could be fetched. The review itself edited nothing in `content/`. The fixes that followed are listed in the two status sections below.

This is an AI review, not a substitute for sign-off by a licensed physician. Mayo Clinic, CDC, HHS and NIH ODS pages block scripted requests, so claims sourced to them were first checked against clinical knowledge only. On 2026-11-29 they were read in Chrome; see "Status: Mayo Clinic, CDC, HHS and NIH ODS pages read in Chrome".

## Status: Important issues fixed (2026-11-28)

All 26 Important issues below were fixed in the 23 articles on the same day. Each changed article has `updatedAt: "2026-11-28"`. Every new claim links to a source in its frontmatter `sources`. 23 sources were added: 22 PubMed records and the NCI Colon Cancer Treatment PDQ. Each PubMed record was checked against its title, journal and abstract. `npm run lint` and `npm run build` pass. Along the way:

- Two psyllium sentences on the product pages first said "slightly more" polyps came back. They now give the trial's figures, 29% against 20%.
- The FAP upper-endoscopy start age now reads "between ages 20 and 25" in both FAP articles.
- The NCCN germline-testing advice in lynch-syndrome-fap is attributed to NCCN in the text but not linked, because NCCN's guidelines need a login.

## Status: Minor issues fixed (2026-11-28)

104 of the 105 Minor issues in the hub sections were fixed the same day, in 44 articles:

| Hub | Fixed | Skipped |
| --- | --- | --- |
| colon-polyps | 13 | 0 |
| colon-cancer | 17 | 0 |
| screening-diagnostics | 22 | 0 |
| diet-prevention | 30 | 0 |
| colon-cleansing and product-reviews | 22 | 1 |

The one skip is "results have been mixed" in best-probiotics-colon-health. Its hub section marks the fix optional and says the wording does not mislead.

Each new inline link is also in that article's frontmatter `sources`. Each new PubMed record was checked in PubMed against its title, journal and abstract. Where a sentence leaned on a detail outside the abstract, the full text was read. `npm run lint` and `npm run build` pass. Some wording differs from what the hub sections suggested:

- **fit-test-vs-colonoscopy:** the follow-up colonoscopy after a positive home test is not described as always covered. ACS says some insurers bill it as diagnostic, so the page tells readers to ask their plan first.
- **fit-test-vs-colonoscopy:** the cited 2026 review (Int J Cancer, PMID 42423119) says FIT accuracy depends on the cut-off. It says nothing about brands, so the page now says kits differ in their cut-off rather than citing the review for brand differences.
- **understanding-colonoscopy-results:** "repeat within 1 year" after an incomplete exam was left out, because neither cited guideline's readable text says it. Poor prep and a scope blocked by a narrowing are now described as separate cases.
- **how-colorectal-cancer-spreads:** the heading was kept and answered in its first sentence, not renamed.
- **best-probiotics-colon-health:** the page does not claim that the products listed lack the *C. difficile* strains, because their formulas could not be checked.

Not checked against the live page: figures sourced to WCRF report grades, the Dietary Guidelines fiber targets, and Mayo, CDC and ODS pages. Those pages block scripted requests or could not be read.

## Status: Re-check of the fixes (2026-11-29)

The text the two fix commits changed (325b82a and faad1dc, 44 articles) was fact-checked again, one pass per hub, the same way as the first review. Every PubMed record a proposed fix leaned on was opened and checked against its abstract before the edit.

| Hub | Claims checked | Accurate | Problems found |
| --- | --- | --- | --- |
| colon-polyps | 52 | 49 | 3 Minor |
| colon-cancer | 61 | 49 | 12 Minor |
| screening-diagnostics | 38 | 33 | 5 Minor, 1 missing citation |
| diet-prevention | 69 | 62 | 1 Important (in two places), 5 Minor, 2 clashes with unchanged text |
| colon-cleansing and product-reviews | 49 | 44 | 1 Important, 4 Minor |

All were fixed in 22 articles, each now `updatedAt: "2026-11-29"`. `npm run lint` and `npm run build` pass. The main changes:

- **best-vitamin-d-supplements (Important):** the intro now gives the Endocrine Society's 2024 advice (PMID 38828931): healthy adults under 75 should not take more than the recommended intake without a reason, and every product on the page is above it.
- **fiber-and-colon-polyp-risk (Important, body and FAQ):** the 22 to 34 g fiber target is now dated to the 2020-2025 Dietary Guidelines, and the page notes the 2025-2030 edition released in January 2026.
- **fit-test-vs-colonoscopy:** Cologuard Plus false-positive rate (about 9 in 100, against about 5 in 100 for FIT, from BLUE-C, PMID 38477986); bleeding and perforation rates after a positive stool test; coverage wording limited to what ACS says; sigmoidoscopy "less than half of the colon".
- **how-often-colonoscopy:** the 3-to-6-month exam after an obstructing cancer is now cited to the 2016 Multi-Society Task Force guideline (PMID 26892199).
- **how-to-prepare-for-colonoscopy:** the one-day diet change applies to most people, not everyone (PMID 40035345).
- **best-fiber-supplements:** the wheat-bran trial is now cited (PMID 10770980). A reviewer proposed PMID 10770981, which is an unrelated cardiology paper.
- **colon-cancer hub:** EGFR drugs work alone only without KRAS, NRAS or BRAF changes, and the BRAF and KRAS G12C drugs are given with them; HER2 named separately; mismatch-repair results matter most for stage 2 to 4; RAPIDO described by its primary result (PMID 33301740); young-onset symptom timing from PMID 37138415; germline-testing figures from PMID 27978560; portal drainage limited to the colon and upper rectum; imatinib's first-line use reworded.
- **lynch-syndrome-fap:** the FAP upper-endoscopy start now reads "between ages 20 and 30, depending on the guideline", because the cited ACG guideline says 25 to 30. This replaces the "20 and 25" noted in the first status section for this article; colon-polyps/familial-adenomatous-polyposis still says 20 to 25, which matches NCI.
- **diet-prevention:** the serrated-polyp risk from smoking is now cited (PMID 27639804); alcohol wording matched to the alcohol article; the CaPP3 dose result described as non-inferiority not shown (PMID 42425127); the bacon portion dropped; weight and insulin claims softened to what the sources support.

Not verified, and left out or worded cautiously for that reason:

- Whether the 2025-2030 Dietary Guidelines give a fiber gram target. The PDF was not downloaded, so the page does not say either way.
- The ACS coverage page does not plainly state the rule for private plans after a positive stool test, so the page tells readers to ask their plan.
- RAPIDO's 5-year pelvic-recurrence finding was not read, so the page gives only the 3-year primary result.
- Mayo Clinic, CDC, HHS and NIH ODS pages still block scripted requests; claims sourced to them were not re-read. They were read in Chrome the same day: see the next section.

## Status: Mayo Clinic, CDC, HHS and NIH ODS pages read in Chrome (2026-11-29)

These sites answer scripts with 403, so their pages were opened in Chrome (Claude in Chrome) and their text read from the rendered page. ODS Health Professional sheets hide most of their text in collapsed sections, so their full text was read, not only what is visible. Every page loaded at the cited address; none redirected or showed a bot check.

| Site | Pages read | Page dates | Result |
| --- | --- | --- | --- |
| Mayo Clinic | 11 | Feb 2025 to Sept 2026 | Nearly all claims supported. 4 articles needed fixes; 4 colon-cancer articles cited the Treatment tab for topics it does not cover. |
| NIH ODS | 4 (calcium and vitamin D, consumer and professional) | Nov 2022 to June 2026 | Most claims supported. Dose-per-sitting, supplement forms, a trial summary and a contraindication list needed fixes. |
| CDC | risk factors, screening, physical activity, sleep, colorectal cancer, Dietary Guidelines history | to June 2026 | Two sources were hub pages with no facts on them; the higher-risk screening line went further than CDC. |
| HHS | 2020 Surgeon General's report, landing page and key findings | 2020, 2024 | The landing page does not mention cancer; the key-findings page supports colon and rectal cancer. Nothing on either supports better surgery or wound healing. |

Fixed in 19 articles, each now `updatedAt: "2026-11-29"`. `npm run lint` and `npm run build` pass. New inline links are in each article's frontmatter `sources`.

- **natural-ways-to-stay-regular:** Mayo's water page was rewritten (Jan 2026) and no longer names the National Academies or gives separate figures for women and men. The page now says some studies suggest 11.5 to 15.5 cups (2.7 to 3.7 L) of total fluid a day. Bathroom routine "after a meal", not "after breakfast".
- **do-colon-cleanses-work:** Mayo says coffee enemas have been linked to "many" deaths; the page no longer says "only a few". The 1980 JAMA report (PMID 7420666) is kept for the potassium deaths. Enemas "empty the colon", as Mayo puts it.
- **colon-hydrotherapy-risks:** the risk list now matches Mayo: infection (equipment used once), a tear in the rectum from the tube, electrolyte changes, dehydration, cramping, bloating, diarrhea, upset stomach and vomiting, worse symptoms with colitis or a blocked intestine. Dropped because no source supports them: session length and fills, hemorrhoids and fissures, the "should avoid" list (diverticulitis, pregnancy, colon surgery) and "not FDA-approved". The page now says to check with a doctor first with any medicines or digestive, kidney or heart disease.
- **lynch-syndrome-fap:** Lynch syndrome "used to be called" HNPCC. "Grow faster" removed.
- **colorectal-cancer-staging, types-of-colorectal-cancer, life-after-colorectal-cancer:** the Mayo Treatment tab removed from `sources`; it covers none of these topics. how-colorectal-cancer-spreads keeps it, relabeled "Diagnosis and Treatment", for surgery on distant spread.
- **best-calcium-supplements:** absorption is best at 500 mg or less per dose (ODS), not "500 to 600 mg". Carbonate is 40% calcium against 21% for citrate; "cheaper" and "acid-reducing medication" removed, as neither ODS nor Mayo says them. Interactions: thyroid medicine, some antibiotics and lithium (Mayo, ODS); iron removed.
- **best-vitamin-d-supplements:** toxicity effects follow Mayo (high blood calcium, with upset stomach, vomiting, weakness, frequent urination, bone pain, kidney stones), with no time frame. The caution now names the thiazide water pill, older age, kidney disease and a parathyroid problem, as ODS does; sarcoidosis removed, as neither page mentions it.
- **calcium-vitamin-d-colon-health:** the 17-cohort analysis is now cited to the paper (McCullough, JNCI 2019, PMID 29912394), which confirms 17 cohorts, 5,706 cases and 7,107 controls, a 31% higher risk below 12 ng/mL, 19% to 27% lower at 30 to under 40 ng/mL, and a stronger link in women. The adenoma-recurrence trial now reads 1,000 IU a day for 3 to 5 years, no effect during or after, as ODS summarizes it (not "10 years"). The bile-acid explanation removed; neither ODS nor ACS mentions it.
- **alcohol-smoking-polyp-risk:** the quitting section cites the Surgeon General's key findings (HHS): lower risk of 12 cancers including colon and rectum; lower heart disease, stroke and COPD risk; up to a decade of life gained. The surgery and wound-healing claim removed.
- **what-is-colorectal-cancer:** the CDC source now points at Colorectal Cancer Basics, not the hub page.
- **sleep-stress-digestive-health:** the CDC source now points at About Sleep, not the hub page; screens off at least 30 minutes before bed (CDC) replaces the blue-light claim.
- **fit-test-vs-colonoscopy:** higher-risk people "may need to start earlier or be screened more often" (CDC), not "colonoscopy is usually recommended over stool tests".
- **fiber-and-colon-polyp-risk (body and FAQ):** the 2025-2030 Dietary Guidelines website (realfood.gov) gives no gram target; it advises fiber-rich whole grains, 2 to 4 servings a day. "January 2026" removed, as the guidelines' own history page gives only the year.
- **what-causes-colon-polyps:** smoking is linked to adenomas and more strongly to high-risk ones (Botteri, Gastroenterology 2008, PMID 18242207), not "strongly linked to larger" ones. Diabetes cited to Mayo, without "independently". "By 60, a significant portion" replaced with Mayo's "most people with colon polyps are 45 or older".
- **weight-insulin-colon-cancer:** the diabetes claim now cites the ACS Type 2 Diabetes and Cancer page and a 15-study meta-analysis (Larsson, JNCI 2005, PMID 16288121: about 30% higher risk). "Even if they are not obese" removed; the page says shared risk factors make the effects hard to separate. The subhead no longer calls insulin resistance an independent risk factor.
- **how-to-prepare-for-colonoscopy:** tell your doctor about iron and fiber supplements, who may ask you to stop them, rather than an instruction to stop.

Checked and left as they are:

- colon-polyp-symptoms gives "more than a few days" for a bowel change; Mayo says longer than a week. The line follows ACS.
- best-fiber-supplements says methylcellulose causes less gas than psyllium. Mayo does not say it, but the line is not attributed to Mayo.
- what-is-a-colon-polyp calls hamartomatous polyps rare; Mayo adds that one in a child is usually harmless. Not wrong.
- Mayo's constipation page gives 25 to 34 g of fiber; the articles give 22 to 34 g from NIDDK and the 2020-2025 Dietary Guidelines.

Still not verified:

- Whether the full 2025-2030 Dietary Guidelines document gives a fiber gram target. Only the website was read; the page says what the website says.
- Mayo's colon cancer Stages tab was not opened, so no Mayo page is cited for staging.
- The ACS private-plan rule and RAPIDO's 5-year result, as before.

## Bottom line

- **No Critical issues.** No article says anything flatly dangerous. Every prevention article says that lifestyle changes do not replace screening.
- **26 Important issues in 23 articles.** These are statements that are outdated, overstated, or missing a caveat a doctor would insist on.
- **4 articles are accurate as written:** colorectal-cancer-staging, best-toilet-stools, hyperplastic-vs-adenomatous-polyps, adenomatous-polyps-cancer-risk.
- **20 articles have only Minor issues** (imprecise wording, small figure slips).
- Every figure attributed to the 2020 US Multi-Society Task Force surveillance guideline matches its full text. The USPSTF, SEER and ACS 2026 figures that were fetched also check out.

## Patterns across the site

1. **Supplement pages leave out trial results that cut against them.** In people with past adenomas, psyllium raised recurrence (Bonithon-Kopp, Lancet 2000, PMID 11073017, OR 1.67). Calcium, with or without vitamin D, was linked to more sessile serrated polyps 6 to 10 years later (Crockett, Gut 2019, PMID 29496722). Both matter on a polyp site that links to those products. Affected: best-calcium-supplements, best-fiber-supplements, best-psyllium-supplements, calcium-vitamin-d-colon-health, gut-microbiome-colon-health.
2. **Several pages predate guidance from 2024 to 2026:**
   - CaPP3, aspirin dose in Lynch syndrome (July 2026)
   - ATOMIC, atezolizumab for stage III dMMR colon cancer (NEJM 2026)
   - USMSTF bowel-prep consensus (2025)
   - Colonoscopy quality indicators (2024)
   - GLP-1 periprocedural guidance (2024)
   - USMSTF serrated polyposis consensus (2026)
   - Universal MMR/MSI and germline testing
3. **Some symptom wording could delay care.** Under-50s are told to wait "a few weeks" with rectal bleeding. The symptoms page doesn't warn that stool tests are not for people who have symptoms, and it links to the FIT kit page, which carries affiliate links.

## Important issues, by article

Severity was set by the reviewing pass. Each one has evidence and suggested wording in the hub sections below.

### Colon polyps
| Article:line | Problem |
| --- | --- |
| familial-adenomatous-polyposis:49 | No upper endoscopy (duodenum/ampulla) surveillance from about age 20 to 25 |
| colon-polyp-symptoms:51 | Doesn't say stool tests are not for people with symptoms; links to the FIT affiliate page |
| polyps-in-younger-adults:64 | Family-history start age is missing "40 or 10 years before the relative's diagnosis, whichever is earlier" |
| sessile-serrated-polyps:59 | "No evidence-based guidelines yet" is outdated (USMSTF serrated polyposis consensus, AJG 2026, PMID 42814894) |
| understanding-pathology-report:63 | Malignant-polyp warning features are incomplete: also positive or close margin, tumor budding, deep invasion (USMSTF 2020, PMID 33159840) |
| what-causes-colon-polyps:29 | Says Lynch syndrome causes "many polyps"; it typically causes few (ACS, the cited source) |

### Colon cancer
| Article:line | Problem |
| --- | --- |
| colorectal-cancer-treatment:58, 69-70 | Doesn't say every tumor gets MMR/MSI testing; immunotherapy's roles are out of date: first-line for dMMR stage IV (KEYNOTE-177, CheckMate 8HW), adjuvant for stage III dMMR (ATOMIC, NEJM 2026, PMID 41880612), dostarlimab for dMMR rectal |
| how-colorectal-cancer-spreads:37 | "Usually not curable" for distant spread; the cited NCI source says surgery cures 25-40% of selected patients with resectable liver or lung spread |
| colorectal-cancer-young-adults:47 | Rectal bleeding taken seriously only if it lasts "more than a few weeks"; bleeding and iron-deficiency anemia need prompt workup |
| life-after-colorectal-cancer:37 | First colonoscopy given as "6 to 12 months"; guideline: 1 year (3 to 6 months if the colon wasn't fully cleared before surgery), then 3 years |
| lynch-syndrome-fap:48-54 | Testing criteria are outdated: universal tumor MMR/MSI screening; NCCN says germline testing for all CRC under 50 and consider it for all |
| lynch-syndrome-fap:44 | FAP section leaves out upper endoscopy, pouch and thyroid surveillance |

### Screening and diagnostics
| Article:line | Problem |
| --- | --- |
| how-to-prepare-for-colonoscopy:85 | Suprep called "two 6-ounce doses"; with the required dilution and water it is about 3 quarts in total |
| how-to-prepare-for-colonoscopy:36 | GLP-1 drugs (semaglutide, tirzepatide) not mentioned (multisociety guidance 2024, PMID 39480373) |
| how-to-prepare-for-colonoscopy:40, 44 | 3-day diet restriction plus a clear-liquid day is outdated; the USMSTF 2025 consensus limits changes to the day before and allows a low-residue breakfast and lunch (PMID 40035345) |
| understanding-colonoscopy-results:62 | Adequate-prep benchmark of 85% is outdated; it is now 90% or more (PMIDs 39167112, 40035345). Correctly attributed to the 2020 guideline, but superseded |

### Diet and prevention
| Article:line | Problem |
| --- | --- |
| aspirin-colorectal-cancer-prevention:44 | "High-dose aspirin" for Lynch syndrome; in CaPP3, 100 mg performed about as well as 600 mg with less bleeding (Lancet Gastro Hep 2026, PMID 42425127) |
| calcium-vitamin-d-colon-health:40 | Leaves out the serrated-polyp signal 6 to 10 years after calcium (PMID 29496722) |
| fruits-vegetables-colon-cancer:25 | Says the evidence is "especially strong"; the cited WCRF report grades fruit and vegetables limited-suggestive |
| red-meat-processed-meat-colon-cancer:39 | "Two slices of bacon" for 50 g; two slices are about 15 to 20 g, and 50 g is about four strips |
| weight-insulin-colon-cancer:41 | No trial shows that losing 5 to 10% of body weight lowers CRC risk; Look AHEAD found no significant reduction (PMID 32841523) |
| gut-microbiome-colon-health:42 | Says "a fiber supplement can help" without the psyllium adenoma-recurrence trial (PMID 11073017) |

### Colon cleansing and product reviews
| Article:line | Problem |
| --- | --- |
| best-calcium-supplements:21 | "Mixed results" leaves out that calcium didn't prevent adenomas (Baron 2015) and the later serrated-polyp signal |
| best-fiber-supplements:88 | "Not proven" understates it: the one RCT of psyllium in people with past adenomas showed more recurrence |
| best-psyllium-supplements:21 | Same psyllium trial missing |
| best-vitamin-d-supplements:23 | Bone-health framing; VITAL found 2,000 IU/day did not prevent fractures (PMID 35939577); Endocrine Society 2024 advises against going above the recommended intake under age 75 |

## Spot-checks of the reviewers' evidence

Claude looked up each key PMID behind the Important findings in PubMed (both connectors) to confirm the paper exists and says what the reviewer reported: 42425127 (CaPP3), 41880612 (ATOMIC), 29496722, 11073017, 32841523, 35939577, 40035345, 39167112, 39480373, 42814894, 33159840. All matched. One nuance: Look AHEAD's authors describe a 16% drop in obesity-related cancers, but the confidence interval crosses 1, so "no significant reduction" is the fair reading.

## Verdicts, all 47 articles

| Hub | Accurate | Minor only | Needs correction |
| --- | --- | --- | --- |
| colon-polyps (9) | 2 | 1 | 6 |
| colon-cancer (8) | 1 | 2 | 5 |
| screening-diagnostics (7) | 0 | 5 | 2 |
| diet-prevention (12) | 0 | 6 | 6 |
| colon-cleansing (4) | 0 | 4 | 0 |
| product-reviews (7) | 1 | 2 | 4 |
| **Total (47)** | **4** | **20** | **23** |

(In the hub sections below, a "Verdict" line can say "Minor issues" for an article that has an Important issue. This table goes by each issue's severity, not by that line.)

---

The full findings for each hub follow, with claim counts, evidence, and suggested wording for every issue, Minor ones included.


## Hub review: content/colon-polyps/ (9 articles)

Reviewer stance: board-certified gastroenterologist, read-only review. Review date 2026-11-28.

Sources checked directly:
- USMSTF 2020 post-polypectomy surveillance (Gupta et al., PMC7393611), full text pulled from PMC. Every interval, figure and quote these articles attribute to it was checked against the text.
- NCI Genetics of CRC PDQ (HP), NCI CRC Prevention PDQ (patient)
- NIDDK colon polyps pages (definition-facts, symptoms-causes, treatment) and the NIDDK colonoscopy page
- ACS pages: What Is CRC, Risk Factors, Detection, Pathology: Polyps, Pathology: Adenocarcinoma in a Polyp
- PubMed (both servers)

Not fetched: Mayo Clinic and CDC, which return 403 to scripts. Claims attributed to them were checked against clinical knowledge only.

Guidelines newer than the articles' sources that matter here:
- USMSTF consensus on serrated polyposis syndrome, 2026 (PMID 42814894 AJG; 42814045 Gastroenterology; 42814066 GIE)
- ACG Clinical Guideline on adenomatous polyposis syndromes, 2026 (PMID 42683623)
- European EHTG-ESCP FAP/MAP guideline, 2024 (PMID 38722804)

---

### adenomatous-polyps-cancer-risk
Verdict: Accurate (one minor point)
Claims checked: 22

- **Severity**: Minor
  - **Where**: adenomatous-polyps-cancer-risk.mdx:58, "removed during a colonoscopy using a snare or biopsy forceps"
  - **Status**: OUTDATED (as a description of practice)
  - **Evidence**: USMSTF 2020 on endoscopic removal (Kaltenbach, PMID 32122632) recommends cold snare for lesions under 10 mm. It advises against forceps except for lesions of 1 to 2 mm, because forceps leave tissue behind more often.
  - **Suggested fix**: "Most adenomas are removed during colonoscopy with a wire loop (snare); forceps are used only for the tiniest polyps."

Verified highlights:
- ACS calls adenomas precancerous, and villous adenomas are the least common type and the most likely to become cancer.
- ACS's three features (larger than 1 cm, more than 3 polyps, dysplasia).
- Advanced adenoma definition (10 mm or larger, high-grade dysplasia, villous or tubulovillous), with 3 years after each.
- Belderbos meta-analysis of 33 studies (PMID 24671869): 20% recurrence after piecemeal removal vs 3% en bloc, as cited by USMSTF.
- Every row of the interval table matches USMSTF 2020 Table 4: 7-10 y, 3-5 y, 3 y, 3 y, 3 y, 1 y, and 6 months.
- More than 10 adenomas: consider a hereditary syndrome.

### colon-polyp-symptoms
Verdict: Minor issues
Claims checked: 20

- **Severity**: Important
  - **Where**: colon-polyp-symptoms.mdx:51, "A stool test can pick up that hidden blood"
  - **Status**: PARTIALLY TRUE (missing a safety caveat)
  - **Evidence**: FIT and other stool tests are screening tests for people without symptoms (USMSTF FIT guidance; ACS and USPSTF screening scope). Someone with visible rectal bleeding, iron-deficiency anemia, or a persistent change in bowel habits needs a diagnostic colonoscopy. A negative FIT does not rule out the cause of the symptoms.
    - Line 61 partly covers this, but line 51 sits in the bleeding section and links to the FIT page. That page carries FIT-kit affiliate links, so a reader with bleeding could self-test instead of being seen.
  - **Suggested fix**: Add: "Stool tests are for people without symptoms. If you have bleeding or other symptoms, do not rely on a home stool test: see a doctor, who will usually recommend a colonoscopy."

- **Severity**: Minor
  - **Where**: colon-polyp-symptoms.mdx:34, "Stool that is dark, tarry, or has visible red blood"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Black, tarry stool (melena) usually comes from the upper GI tract, as the article's own line 43 says. It is an uncommon sign of a colon polyp. ACS wording is "dark brown or black". Melena also needs prompt, sometimes urgent, care.
  - **Suggested fix**: "Stool that looks dark red, maroon or black, or has visible red blood (black, tarry stool usually means bleeding higher up and needs prompt medical attention)."

Verified highlights:
- Most polyps cause no symptoms.
- NIDDK's description of bleeding (underwear or toilet paper, black stool, red streaks) and its advice to "contact your doctor right away" (fetched).
- NIDDK: polyp bleeding can cause anemia and low iron.
- ACS: fragile vessels in polyps bleed in amounts rarely visible.
- NCI: digital rectal exam is not an effective screening test.
- NIDDK lists bleeding, bowel changes, pain and weight loss as reasons for colonoscopy (fetched).
- Screening starts at 45 (USPSTF 2021, ACS 2018).

### familial-adenomatous-polyposis
Verdict: Needs correction
Claims checked: 18

- **Severity**: Important
  - **Where**: familial-adenomatous-polyposis.mdx:49, "the remaining bowel tissue still needs regular endoscopic surveillance"
  - **Status**: PARTIALLY TRUE (omits a safety-critical point)
  - **Evidence**: After colectomy, duodenal and ampullary adenocarcinoma and desmoid tumors are leading causes of death in FAP.
    - NCI Genetics PDQ (fetched): upper endoscopic surveillance usually begins between ages 20 and 25, and duodenal surveillance improves survival.
    - European 2024 guideline (PMID 38722804) and ACG 2026 (PMID 42683623) set upper-GI surveillance intervals by Spigelman stage. They also cover extracolonic risks such as thyroid cancer.
    - The article never mentions upper endoscopy, so a patient could believe colectomy plus pouch or rectal checks is enough.
  - **Suggested fix**: Add: "People with FAP also need regular upper endoscopy, usually starting at age 20 to 25, to check the stomach, duodenum and ampulla, where adenomas and cancer can develop. Other screening, such as of the thyroid, is set by the care team."

- **Severity**: Minor
  - **Where**: familial-adenomatous-polyposis.mdx:40 and 53, "start sigmoidoscopy screening around age 10 to 12" / "around puberty"
  - **Status**: OUTDATED
  - **Evidence**: NCI PDQ calls colonoscopy the screening tool of choice in FAP, starting at 10 to 15 years. The 2024 European guideline (PMID 38722804) prefers high-definition colonoscopy from age 12, with sigmoidoscopy acceptable only as an initial option. ACG 2015 (PMID 25645574) allowed either from 10 to 12. The two lines in the article also phrase the starting point differently.
  - **Suggested fix**: "At-risk children usually begin yearly colonoscopy (sometimes sigmoidoscopy at first) around age 10 to 15." Use the same wording in both places.

- **Severity**: Minor
  - **Where**: familial-adenomatous-polyposis.mdx:28, "Fewer polyps, often 10 to 100, and a slightly later onset"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: NCI PDQ gives an average age at colorectal cancer diagnosis in attenuated FAP of about 56, versus about 39 in classic FAP. That is roughly 15 years later, not "slightly". The polyp range (fewer than 100) is acceptable.
  - **Suggested fix**: "Fewer polyps (usually under 100) that appear later; colorectal cancer tends to develop 10 to 15 years later than in classic FAP."

Verified highlights:
- APC gene, autosomal dominant inheritance, 50% chance for each child.
- De novo variants: about 25% per NCI, 15-30% per the European guideline.
- Lifetime colorectal cancer risk near 100% without treatment (ACS: almost all by age 40).
- Gardner syndrome features.
- Surgical options: IPAA, and IRA with rectal surveillance.
- A relative who tests negative for the family's known variant returns to average-risk screening; a negative test without a known family variant is not reassuring.

### hyperplastic-vs-adenomatous-polyps
Verdict: Accurate
Claims checked: 21

No issues found.

Verified highlights, all checked against USMSTF 2020 full text:
- Up to 20 hyperplastic polyps under 10 mm in the rectum or sigmoid: 10 y. The same applies higher up in the colon, on very low-quality evidence.
- Hyperplastic polyp 10 mm or larger: 3-5 y, with 3 y favored when there is concern about pathologist consistency, bowel prep or completeness (wording matches the guideline).
- Some sessile serrated polyps are misdiagnosed as hyperplastic in usual practice.
- 12.3% (8/65) vs 0.7% (18/2396) large serrated polyp at follow-up, and 3.7% (26/698) high-risk adenoma: exact.
- Adenoma intervals are correct.
- ACS statements:
  - Most adenomas under half an inch are tubular (fetched).
  - Hyperplastic polyps are typically benign (fetched).
  - Some people with hyperplastic polyps larger than 1 cm may need colonoscopy more often (fetched).
  - Sessile and traditional serrated adenomas are pre-cancerous (fetched).
- WHO serrated grouping.

### polyps-in-younger-adults
Verdict: Minor issues
Claims checked: 17

- **Severity**: Important
  - **Where**: polyps-in-younger-adults.mdx:64, "it usually starts at 40, or 10 years before the youngest diagnosis"
  - **Status**: PARTIALLY TRUE (ambiguous in a way that can delay screening)
  - **Evidence**: USMSTF 2017 family-history guidance (Rex, PMID 28600072) and ACG 2021 (PMID 33657038) both say to start at 40 or 10 years before the youngest affected relative's diagnosis, whichever comes first, usually with colonoscopy every 5 years. As written, someone whose parent was diagnosed at 42 could read it as "start at 40" instead of 32.
  - **Suggested fix**: "...it usually starts at age 40 or 10 years before the youngest relative's diagnosis, whichever is earlier."

- **Severity**: Minor
  - **Where**: polyps-in-younger-adults.mdx:3 and 21, "Colon polyps are becoming more common in people under 50"
  - **Status**: UNSUPPORTED BY CITED SOURCE
  - **Evidence**:
    - The cited NCI and ACS sources describe rising colorectal cancer, not polyp prevalence.
    - Registry data on rising adenoma rates in people under 50 are confounded by more colonoscopy and FIT use. A 2026 Belgian registry study (PMID 42256517) found adenoma rises in the 40s tracked increased diagnostic activity, with a genuine rise mainly in the 30-39 age group.
  - **Suggested fix**: "Colorectal cancer, and probably polyps, are being found more often in adults under 50..." Alternatively, make cancer the subject of the claim and cite the polyp-trend evidence separately.

Verified highlights:
- Early-onset colorectal cancer has been rising since the mid-1990s (NCI 2020 blog), and the rise is real, not just more detection.
- USPSTF 2021 and ACS 2018 start average-risk screening at 45.
- Risk factors (family history, Lynch syndrome and FAP, IBD, obesity, smoking and alcohol, red and processed meat) are consistent with ACS.
- Lynch syndrome surveillance begins in the 20s or 30s depending on the gene (NCCN). FAP surveillance begins in childhood.
- Sugar-sweetened beverages and early-onset colorectal cancer is supported by observational data (Nurses' Health Study II).

### sessile-serrated-polyps
Verdict: Minor issues
Claims checked: 30

- **Severity**: Important
  - **Where**: sessile-serrated-polyps.mdx:59, "Evidence-based management guidelines do not exist yet."
  - **Status**: OUTDATED
  - **Evidence**:
    - The sentence matches NCI PDQ (fetched).
    - The USMSTF has since published a review and consensus statement on serrated polyposis syndrome (2026; AJG PMID 42814894, Gastroenterology 42814045, GIE 42814066). It recommends meticulous clearing of the colon, frequent surveillance colonoscopy, and surgery when cancer is present or the polyp burden cannot be managed endoscopically. It limits germline testing to people who meet criteria for a known syndrome and calls for colonoscopic screening of first-degree relatives.
    - The NCCN 1-3 year interval may still be consistent with it, but I could not see the consensus statement's specific intervals (abstract only).
  - **Suggested fix**: Replace with: "In 2026 the U.S. Multi-Society Task Force issued its first consensus statement on serrated polyposis: clear all significant polyps at a high-quality colonoscopy, then repeat colonoscopy often (NCCN suggests every 1 to 3 years); surgery is considered when polyps cannot be controlled endoscopically. First-degree relatives should be screened with colonoscopy." Check the exact interval against the full text before publishing.

- **Severity**: Minor
  - **Where**: sessile-serrated-polyps.mdx:49, "calls dysplasia in these polyps rare: one series found it in 302 of 2,139"
  - **Status**: PARTIALLY TRUE (accurate quote, misleading framing)
  - **Evidence**: USMSTF 2020 says "SSP with dysplasia is rare" and cites 302 dysplastic SSPs among 2,139 SSPs in 179,111 patients. 302 of 2,139 is about 14%, so roughly 1 in 7 SSPs. Placed next to "rare", the number reads as a contradiction. It is rare as a share of all patients with polyps, not as a share of SSPs.
  - **Suggested fix**: "Dysplasia in these polyps is uncommon: in one large series it was found in about 1 in 7 sessile serrated polyps (302 of 2,139)."

- **Severity**: Minor
  - **Where**: sessile-serrated-polyps.mdx:59, "found colorectal cancer in 19.9% to more than 50% of them"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The range matches NCI PDQ (fetched), but it reflects older referral cohorts and cancer found at or before diagnosis. A multicentre cohort of 434 patients (IJspeert, Gut 2017, PMID 26603485) found 29.3% had colorectal cancer, but only 1.9 cancers per 1,000 person-years once the colon was cleared and kept under surveillance.
  - **Suggested fix**: Add: "Once the colon is cleared and surveillance is kept up, the risk of a new cancer is low."

- **Severity**: Minor
  - **Where**: sessile-serrated-polyps.mdx:28 (whole article), the term "sessile serrated polyp"
  - **Status**: OUTDATED terminology
  - **Evidence**: WHO 2019 renamed these "sessile serrated lesion" (SSL), and most current pathology reports use that term. The site's pathology-report article already does. USMSTF 2020 still says SSP.
  - **Suggested fix**: Add once near the top: "Pathology reports may call them sessile serrated lesions (SSL) or sessile serrated adenomas (SSA); these are the same thing."

Verified highlights:
- NCI: large serrated polyps (over 1 cm) carry more risk than hyperplastic polyps, and in a review all serrated polyps with cancer were right-sided SSAs (fetched).
- NCI wording of the WHO criteria (5 or more lesions of 5 mm or larger proximal to the rectum with 2 of 10 mm or larger; or 20 or more with 5 proximal), fetched.
- NCCN: clear all SSPs of 5 mm or larger, then colonoscopy every 1-3 years (fetched).
- CARE study: 47% incomplete resection of 10-20 mm SSPs (Pohl, PMID 23022496, as cited by USMSTF).
- All SSP intervals: 5-10, 3-5, 3, 3, 3 y and 6 months.
- Reason the 5-10 year interval is more cautious than 7-10 (matches the USMSTF text).
- 9.6% vs 1.0% large serrated polyp in the largest cohort, which the 2020 guideline calls "largest study to date".
- NCI: SSAs lack nuclear atypia, and SPS is mostly nonfamilial.

### understanding-pathology-report
Verdict: Minor issues
Claims checked: 26

- **Severity**: Important
  - **Where**: understanding-pathology-report.mdx:63, "may need no further treatment, as long as the cancer was not poorly differentiated"
  - **Status**: PARTIALLY TRUE (incomplete list of high-risk features)
  - **Evidence**: The sentence matches the ACS page (fetched). The USMSTF 2020 malignant-polyp recommendations (Shaukat, PMID 33159840) list more features that favor surgery:
    - cancer at or within 1 mm of the resection margin
    - poor differentiation
    - lymphovascular invasion
    - high-grade tumor budding
    - deep submucosal invasion (more than 1 mm in a non-pedunculated polyp, or Haggitt level 4)
    - piecemeal removal, which prevents margin assessment

    "If either feature is present" implies only two matter, and could falsely reassure a patient whose report shows tumor budding, a close margin, or deep invasion.
  - **Suggested fix**: "...as long as the cancer was not poorly differentiated, had not grown into blood or lymph vessels, was not at or very close to the cut edge, and other high-risk features (such as deep invasion or tumor budding) were absent. If any of these is present, surgery to remove part of the colon or rectum is often recommended. Patients with a malignant polyp should see a colorectal surgeon or oncologist to decide."

- **Severity**: Minor
  - **Where**: understanding-pathology-report.mdx:46 and 56, "This tells you whether the entire polyp was removed" / "Margins free of adenoma: completely removed"
  - **Status**: PARTIALLY TRUE (overstated)
  - **Evidence**: For benign polyps, especially small ones taken by cold snare or removed in pieces, pathologists often cannot assess margins. USMSTF 2020 defines complete removal by the endoscopist's visual judgment. Margin status matters mostly for malignant polyps. The cited ACS page does not discuss margins (fetched).
  - **Suggested fix**: "Margins can show whether a polyp was fully removed, but for small or piecemeal-removed polyps they often can't be assessed; your endoscopist's report of complete removal matters as much."

Verified highlights:
- ACS pathology wording on:
  - intramucosal carcinoma and carcinoma in situ not yet able to spread
  - invasive cancer in a polyp
  - surgery when an adenoma is too large to remove (fetched)
  - "otherwise dysplasia in a polyp is not usually cause for concern" (fetched)
- Interval list matches USMSTF 2020 Table 4.
- Exclusions (hereditary syndrome, IBD, malignant polyp, personal or family history of CRC) match the Table 4 footnote exactly.
- More than 10 adenomas, at one exam or cumulative over a lifetime: consider genetic testing (USMSTF footnote e).
- NIDDK: results take "a few days or longer" (fetched).
- High-grade dysplasia: 3-year interval.

### what-causes-colon-polyps
Verdict: Minor issues
Claims checked: 19

- **Severity**: Important
  - **Where**: what-causes-colon-polyps.mdx:29, "Lynch syndrome ... can cause many polyps to form at young ages"
  - **Status**: FALSE (for Lynch syndrome)
  - **Evidence**: Lynch syndrome is a non-polyposis syndrome (it was formerly called HNPCC). ACS's risk-factors page, which this article cites, says people with Lynch syndrome "tend to have only a few" polyps (fetched). Those few adenomas appear earlier and progress faster. Telling readers Lynch causes "many polyps" could make a person with an early-onset cancer family history but few polyps wrongly dismiss Lynch. FAP and MUTYH-associated polyposis are the syndromes that cause many polyps.
  - **Suggested fix**: "Familial adenomatous polyposis (FAP) and MUTYH-associated polyposis can cause many polyps at young ages. Lynch syndrome usually causes only a few polyps, but they can turn into cancer faster and earlier."

- **Severity**: Minor
  - **Where**: what-causes-colon-polyps.mdx:49, "Black and Alaska Native adults have higher rates"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: ACS (fetched) says American Indian and Alaska Native people have the highest rates, followed by Black people. It also names Ashkenazi Jewish ancestry as high-risk.
  - **Suggested fix**: "American Indian and Alaska Native people, and Black people, have the highest rates of colorectal cancer in the US..."

- **Severity**: Minor
  - **Where**: what-causes-colon-polyps.mdx:25, "rises steadily after age 45, which is why screening now begins at that age"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Polyp prevalence rises continuously with age; there is no inflection at 45. USPSTF 2021 and ACS 2018 lowered the start age because early-onset colorectal cancer incidence is rising and modeling favored starting at 45.
  - **Suggested fix**: "The chance of having a polyp rises with age. Screening now begins at 45 because colorectal cancer has become more common in people in their 40s."

- **Severity**: Minor
  - **Where**: what-causes-colon-polyps.mdx:36 and 55, "Low fiber intake ... may raise risk" / "you can lower your risk by eating more fiber"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Observational data link higher fiber and whole-grain intake to lower colorectal cancer risk. However, randomized trials of fiber supplementation did not reduce adenoma recurrence:
    - Polyp Prevention Trial (PMID 10770979)
    - Wheat Bran Fiber trial (PMID 10770980)
    - European ispaghula trial (PMID 11073017), where recurrence rose

    "Lower your risk" is stronger than the polyp-specific evidence supports.
  - **Suggested fix**: "Diets rich in fiber, vegetables and whole grains are linked to lower colorectal cancer risk, though fiber supplements have not been shown to prevent polyps from coming back."

Verified highlights:
- Family history and first-degree relatives.
- FAP and MUTYH-associated polyposis cause many polyps.
- IBD raises risk and needs special surveillance.
- ACS on obesity, inactivity, smoking, alcohol and type 2 diabetes (fetched for diabetes, smoking and alcohol).
- Red and processed meat.
- A healthy lifestyle does not replace screening.

### what-is-a-colon-polyp
Verdict: Minor issues
Claims checked: 28

- **Severity**: Minor
  - **Where**: what-is-a-colon-polyp.mdx:111, "it is not known whether removing smaller ones does"
  - **Status**: PARTIALLY TRUE (accurate quote of NCI, risk of misreading)
  - **Evidence**: The NCI patient PDQ wording is accurate (fetched). A lay reader may conclude that small polyps need not be removed. Guidelines (USMSTF 2020 endoscopic removal, PMID 32122632) recommend removing all neoplastic polyps, including small ones, except tiny rectosigmoid hyperplastic polyps.
  - **Suggested fix**: Add: "Doctors still remove small adenomas and serrated polyps when they find them; the uncertainty is about how much each small removal changes cancer risk."

Verified highlights:
- NIDDK: "15 and 40 percent of adults", more common in men and older adults (fetched).
- NIDDK lists age 45 or older as a risk factor (fetched).
- NIDDK: almost all polyps can be removed without surgery, and people with polyps have a higher chance of more (fetched).
- NIDDK: "You will not feel the polyp removal" (fetched).
- ACS:
  - three risk features (fetched)
  - "as many as 10 to 15 years" (fetched from the detection page)
  - about 5% of colorectal cancers are inherited (fetched)
- NCI: an adenoma of 1 cm or larger is high-risk, and the polypectomy statement (fetched).
- USMSTF 2020: 3 y vs 7-10 y; 33-study meta-analysis with 20% vs 3% recurrence; intervals range from 6 months to 10 years.
- Descriptions of inflammatory, hamartomatous and traditional serrated polyps are accurate.

---

### Summary

| Severity | Count |
| --- | --- |
| Critical | 0 |
| Important | 6 |
| Minor | 14 |

Important issues:
1. familial-adenomatous-polyposis:49 — no upper-GI (duodenal/ampullary) surveillance mentioned
2. colon-polyp-symptoms:51 — no warning that stool tests are not for people with symptoms
3. polyps-in-younger-adults:64 — family-history start age is missing "whichever is earlier"
4. sessile-serrated-polyps:59 — "no guidelines exist" is outdated by the 2026 USMSTF consensus on serrated polyposis
5. understanding-pathology-report:63 — incomplete list of high-risk features for a malignant polyp
6. what-causes-colon-polyps:29 — Lynch syndrome described as causing many polyps

---

## Hub review: content/colon-cancer/ (8 articles)

Reviewer stance: gastroenterology / GI medical oncology. Review date 2026-11-28. Read-only; no project file edited.

Verdict scale used: **Needs correction** = at least one Critical or Important issue; **Minor issues** = only Minor issues; **Accurate** = nothing a physician would flag.

Sources checked live this session: SEER Stat Facts: Colorectal (fetched), ACS Key Statistics (fetched), ACS Risk Factors (fetched), ACS What Is Colorectal Cancer (fetched), ACS Screening Tests (fetched), NCI Rectal Cancer Treatment PDQ patient (fetched), NCI Colon Cancer Treatment PDQ HP (fetched, first 100k characters), AJCC "Current staging system 2026" table (facs.org PDF, extracted). Mayo Clinic and CDC: not fetched (they block scripts), judged from clinical knowledge. PubMed used through both servers.

Key context: AJCC 8th edition is still the edition in effect for colon and rectum in 2026; AJCC Version 9 so far covers appendix, anus and colorectal NETs, not colorectal adenocarcinoma (AJCC 2026 current-staging table). So the staging article is current.

---

### colorectal-cancer-staging
Verdict: Accurate
Claims checked: 24

No issues found that a physician would flag. The T, N, M definitions (Tis, T1-T4b, N1a-c, N2a-b, M1a-c) and the stage groupings (2A/2B/2C = T3/T4a/T4b N0; 4A/4B/4C) match AJCC 8th edition, which is still the edition in effect for colon and rectum in 2026.

Verified highlights: SEER 5-year relative survival matches the live SEER page exactly: 91.3% localized, 75.2% regional, 16.9% distant, 49.7% unknown, 65.4% overall (SEER 21 excluding IL, 2016-2022). The stage distribution (34/37/23/6%) is correct. The statement that 1-3 positive nodes do significantly better than 4 or more matches NCI's health professional PDQ almost word for word. The explanation of how SEER summary stages map to stages 1-4 matches ACS, and the caveats about relative survival are sound.

---

### colorectal-cancer-treatment
Verdict: Needs correction
Claims checked: 30

- **Severity**: Important
  - **Where**: colorectal-cancer-treatment.mdx:58 and table rows :69-70. Quotes: "most effective in colorectal cancers with ... (dMMR)"; "Chemotherapy, targeted drugs, or both for most people"
  - **Status**: OUTDATED (an omission that changes care)
  - **Evidence**: Every colorectal cancer should now be tested for MMR/MSI (NCCN Colon and Rectal Cancer guidelines; ACG 2015, PMID 25645574). Metastatic cancers should also be tested for RAS, BRAF and HER2. The result now changes treatment at every stage:
    - Stage 4: first-line checkpoint inhibitors beat chemotherapy for dMMR/MSI-H metastatic CRC (KEYNOTE-177, PMID 33264544; CheckMate 8HW, PMID 39602630).
    - Stage 3: adding atezolizumab to adjuvant mFOLFOX6 roughly halved recurrence in resected dMMR colon cancer (ATOMIC, NEJM 2026, PMID 41880612; 3-year DFS 86.3% vs 76.2%, HR 0.50).
    - Rectal: dMMR rectal cancer can be treated with dostarlimab without surgery (PMID 40293177).

    The article presents immunotherapy only in general terms, and its stage table never says the tumor must be tested. A patient reading it would not know to ask for MMR/MSI testing.
  - **Suggested fix**: Add: "Every colorectal cancer should be tested for mismatch repair deficiency (dMMR/MSI-H). If the cancer has it, immunotherapy may be the first treatment for stage 4 disease, may be added to chemotherapy after surgery for stage 3 colon cancer, and may replace radiation and surgery for some rectal cancers." In the stage 3 and stage 4 rows, mention immunotherapy for dMMR tumors.

- **Severity**: Minor
  - **Where**: :50, "EGFR, such as cetuximab and panitumumab"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Anti-EGFR antibodies work only in RAS (KRAS/NRAS) wild-type tumors, and are mainly used for left-sided primaries; they are ineffective or harmful in RAS-mutant disease (NCCN). Other current targets the article could name: BRAF V600E (encorafenib plus cetuximab), HER2, and KRAS G12C.
  - **Suggested fix**: "EGFR drugs such as cetuximab and panitumumab, only for tumors without RAS gene changes; other drugs target BRAF, HER2 or KRAS G12C changes, which is why the tumor's genes are tested."

- **Severity**: Minor
  - **Where**: :44, "or after surgery to kill any remaining cancer cells"; and the rectal list at :76-83
  - **Status**: OUTDATED
  - **Evidence**: The rectal options list matches NCI's patient PDQ word for word (verified). Current NCCN practice for most stage 2-3 rectal cancer is total neoadjuvant therapy, meaning all chemotherapy and radiation given before surgery (RAPIDO, PMID 33301740; OPRA, PMID 35483010). Radiation after surgery is now uncommon. Watch-and-wait is offered only after a clinical complete response, and in OPRA the cancer regrew in roughly a third of those patients.
  - **Suggested fix**: "Today most stage 2-3 rectal cancers get chemotherapy and radiation before surgery (total neoadjuvant therapy). If the tumor disappears completely, some people can skip surgery and be watched closely, but the cancer regrows in about 1 in 3 and then needs surgery."

- **Severity**: Minor
  - **Where**: :67, "No more treatment may be needed if a cancerous polyp was removed completely"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Clear margins alone are not enough. Observation is reasonable only with favorable histology: not poorly differentiated, no lymphovascular invasion, no high-grade tumor budding, and limited submucosal invasion (NCCN; USMSTF). Otherwise surgery is advised.
  - **Suggested fix**: Add "...and the pathology shows low-risk features."

- **Severity**: Minor
  - **Where**: :72, the list of stage 2 high-risk features
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: The list leaves out three things: poor differentiation, lymphovascular or perineural invasion, and MMR status. Stage 2 dMMR tumors have a low recurrence risk and gain nothing from fluoropyrimidine alone, and MMR status is central to the stage 2 decision (NCCN).
  - **Suggested fix**: Add "...and whether the tumor is mismatch repair deficient, which lowers the risk and usually means chemotherapy is not needed."

- **Severity**: Minor
  - **Where**: :103 (FAQ), "surgery is unlikely to cure it in most cases"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: NCI's health professional PDQ (fetched) says surgery cures 25-40% of highly selected patients with resectable liver or lung metastases. At least 1 in 6 patients who have liver metastases removed are cured (PMID 17925551).
  - **Suggested fix**: "...though when the spread is limited to a few spots in the liver or lungs that can be removed, surgery cures a meaningful minority of people."

Verified highlights:
- The "highly treatable and often curable" quote matches NCI's PDQ word for word.
- The stage 2-3 rectal options, including dostarlimab, match NCI's patient PDQ word for word.
- The 3-versus-6-month adjuvant FAQ is consistent with IDEA (PMID 29590544): 3 months of CAPOX is non-inferior for low-risk stage 3 disease.
- NCI's health professional PDQ does describe trials in which levamisole/5-FU after surgery improved survival over no treatment.
- The FOLFOX and CAPEOX regimen names and the 3-6 month adjuvant duration are correct.

---

### colorectal-cancer-young-adults
Verdict: Needs correction
Claims checked: 18

- **Severity**: Important
  - **Where**: colorectal-cancer-young-adults.mdx:47, "if they persist for more than a few weeks"
  - **Status**: PARTIALLY TRUE (missing a safety caveat)
  - **Evidence**: Late diagnosis is the main problem in young-onset CRC, and the article itself says so at :59. Rectal bleeding and iron-deficiency anemia are the red flags most strongly linked to it; in a large cohort (Fritz et al., JNCI 2023, PMID 37138415) they were associated with roughly 5- to 9-fold higher odds and often came months to years before diagnosis. Telling readers under 50 that bleeding matters only after "a few weeks" encourages more delay. The symptom list also leaves out iron-deficiency anemia.
  - **Suggested fix**: "Rectal bleeding or a blood test showing iron-deficiency anemia should be checked by a doctor promptly at any age. Other changes, such as in bowel habits, deserve a visit if they last more than a few weeks." Add "iron-deficiency anemia found on a blood test" to the list.

- **Severity**: Minor
  - **Where**: :29, "leading cause of cancer death among men under 50 and the second ... among women"
  - **Status**: OUTDATED (still true, but superseded)
  - **Evidence**: An ACS research letter in JAMA, published February 2026 (Siegel, Wagle, Jemal; PMID 41569583), reports that by 2023 CRC had become the leading cause of cancer death in Americans under 50, men and women combined, up from fifth in the early 1990s. It remains second in women, behind breast cancer. I could not get the full text from PMC; these figures come from the abstract and consistent secondary reports.
  - **Suggested fix**: "It is now the leading cause of cancer death in Americans under 50 overall: first in men and second in women (JAMA, 2026)."

- **Severity**: Minor
  - **Where**: :25, "Since the 1990s, cases and deaths in adults under 50 have been rising"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Incidence has risen since the mid-1990s. Death rates in young adults have risen only since about 2005, by about 1% a year (ACS Key Statistics, fetched; PMID 41569583).
  - **Suggested fix**: "Cases have risen since the mid-1990s, and deaths since the mid-2000s."

Verified highlights:
- The 2024 ranking claim (first in men and second in women under 50; fourth for both in the late 1990s) matches Cancer Statistics 2024 (PMID 38230766).
- The JNCI 2017 birth-cohort figures, double the colon cancer risk and quadruple the rectal cancer risk for people born around 1990 versus 1950, match PMID 28376186 (IRR 2.40 and 4.32).
- Screening at 45 (USPSTF) is correct.
- The family-history rule (start at 40, or 10 years before the youngest diagnosis) matches the USMSTF 2017 guidance.
- Lynch syndrome screening starting in the 20s-30s is correct.

---

### how-colorectal-cancer-spreads
Verdict: Needs correction
Claims checked: 12

- **Severity**: Important
  - **Where**: how-colorectal-cancer-spreads.mdx:37, "spread to distant organs is usually not curable"
  - **Status**: PARTIALLY TRUE / UNSUPPORTED BY CITED SOURCE
  - **Evidence**: The article's own cited source, NCI's Colon Cancer PDQ (health professional version fetched), says surgery is curative in 25-40% of highly selected patients with resectable liver or lung metastases. Among patients who had liver metastases removed, about 1 in 6 were alive and disease-free 10 years later (PMID 17925551). A patient with a few liver spots who reads "usually not curable" may not ask for a liver-surgery opinion.
  - **Suggested fix**: "Cancer that has spread widely is usually not curable. When the spread is limited, for example a few spots in the liver or lungs, surgery, sometimes after chemotherapy, can cure some people, so ask whether a liver or lung surgeon should review your scans. For others, modern treatments can control the cancer for years."

- **Severity**: Minor
  - **Where**: :33, "blood from the colon and rectum drains through the portal vein"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The lower rectum drains partly into the systemic veins, not the portal vein. Rectal cancer therefore spreads to the lungs more often than colon cancer does (OR 2.4; Riihimaki 2016, PMID 27416752). The peritoneum is a common distant site, especially for colon and mucinous cancers, and more common than bone. The article lists only "bones, ovaries, or other organs" as less frequent sites.
  - **Suggested fix**: "The liver is most common... The lungs are next, and are relatively more common for rectal cancer. The lining of the abdomen (peritoneum) is also a frequent site; bone and ovaries are less common."

- **Severity**: Minor
  - **Where**: :31 heading, "Where does colorectal cancer spread first?"; and :41, "slow, predictable progression"
  - **Status**: PARTIALLY TRUE (overstated)
  - **Evidence**: The heading asks where cancer spreads first, but the section answers with the most common distant site; cancer usually reaches the regional lymph nodes first. Progression is usually slow but not always predictable: interval cancers, Lynch syndrome and serrated-pathway cancers can progress faster. Also, most adenomas never become cancer, so a removed polyp is not always "a cancer that never got the chance".
  - **Suggested fix**: Change the heading to "Where does it spread beyond the lymph nodes?" At :41, write: "Because most colorectal cancers grow slowly, removing polyps prevents many cancers that would otherwise have developed."

- **Severity**: Minor
  - **Where**: :37, "including targeted therapy and immunotherapy"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Immunotherapy works for metastatic CRC essentially only when the tumor is dMMR/MSI-H, about 4-5% of metastatic cases (KEYNOTE-177, PMID 33264544).
  - **Suggested fix**: "...including targeted therapy and, for tumors with mismatch repair deficiency, immunotherapy."

Verified highlights:
- Direct, lymphatic and blood-borne routes of spread are described correctly.
- The liver is the most common distant site and the lungs the second (PMID 27416752).
- Node-positive disease leading to adjuvant chemotherapy is correct.

---

### life-after-colorectal-cancer
Verdict: Needs correction
Claims checked: 16

- **Severity**: Important
  - **Where**: life-after-colorectal-cancer.mdx:37, "often done 6 to 12 months after surgery or the last treatment"
  - **Status**: PARTIALLY TRUE (missing a safety caveat)
  - **Evidence**: The US Multi-Society Task Force (Kahi 2016, PMID 26892199) and NCCN set the schedule this way:
    - The first colonoscopy is 1 year after surgery.
    - It is done within 3-6 months if an obstructing tumor kept the whole colon from being examined before surgery. Synchronous second cancers or advanced polyps are a real concern in that case.
    - After that, colonoscopy is repeated at 3 years, then every 5 years if normal.
    - After local excision or a non-TME rectal operation, and on watch-and-wait, the rectum is also checked with flexible sigmoidoscopy or proctoscopy every 3-6 months for the first 2-3 years. The article does not mention this.
  - **Suggested fix**: "The first colonoscopy is usually 1 year after surgery, or within 3 to 6 months if your whole colon could not be examined before surgery. If it is normal, the next is usually at 3 years, then every 5 years. After some rectal cancer operations, the rectum is also checked every 3 to 6 months for the first few years."

- **Severity**: Minor
  - **Where**: :21 and :29, "CEA blood tests, CT scans"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: NCCN recommends routine CEA every 3-6 months and CT of the chest, abdomen and pelvis every 6-12 months for 5 years for stage 2-3 and resected stage 4 disease. For stage 1, routine CEA and CT are not recommended; colonoscopy is the main test. The article does say the schedule depends on stage, but it lists CEA and CT as if everyone gets them.
  - **Suggested fix**: Add: "For stage 1 cancer, follow-up is mainly colonoscopy; regular CEA tests and CT scans are typically for stage 2 and higher."

Verified highlights:
- Recurrence is concentrated in the first 2-3 years and falls sharply after 5 years; this is consistent with NCCN and USMSTF.
- Oxaliplatin causing neuropathy, and rectal surgery or radiation causing sexual and urinary effects, are correct.
- The raised risk of a second colorectal cancer is correct.
- The exercise advice now has randomized evidence behind it. In the CHALLENGE trial (NEJM 2025, PMID 40450658), a 3-year structured exercise program after adjuvant chemotherapy improved disease-free survival (HR 0.72), which would make a strong citation for :62.

---

### lynch-syndrome-fap
Verdict: Needs correction
Claims checked: 20

- **Severity**: Important
  - **Where**: lynch-syndrome-fap.mdx:48-54, "Genetic testing is considered when: Colorectal cancer is diagnosed before age 50 ..."
  - **Status**: OUTDATED
  - **Evidence**: Current practice is broader than the family-history list in the article:
    - Every colorectal cancer gets tumor MMR/MSI testing as a screen for Lynch syndrome (universal tumor screening; ACG 2015, PMID 25645574; NCCN).
    - NCCN (Genetic/Familial High-Risk Assessment: Colorectal, Endometrial, and Gastric) recommends germline multigene panel testing for everyone diagnosed with CRC before 50, and says to consider it for all CRC patients regardless of age. In one study, 16% of people with CRC diagnosed before 50 carried a pathogenic germline variant, and many did not meet family-history criteria (Pearlman 2017, PMID 27978560).
    - Testing is also indicated for a dMMR tumor without MLH1 methylation, and for 10 or more cumulative adenomas.
  - **Suggested fix**: "Every colorectal cancer should have its tumor tested for mismatch repair deficiency, which can flag Lynch syndrome. Genetic (blood or saliva) testing is recommended for anyone diagnosed under 50, and many experts now offer it to everyone with colorectal cancer. It is also recommended if a tumor test suggests Lynch syndrome, if you have had 10 or more adenomas, or if your family history fits a hereditary pattern."

- **Severity**: Important
  - **Where**: :44, "continued surveillance of any remaining rectal tissue is needed"
  - **Status**: PARTIALLY TRUE (missing a safety-critical item)
  - **Evidence**: After colectomy, duodenal and periampullary cancer and desmoid tumors are leading causes of death in FAP. Guidelines call for:
    - upper endoscopy with a side-viewing scope to see the ampulla, starting around age 20-30 and repeated on the Spigelman stage (ACG 2015, PMID 25645574; NCCN; AGA 2025 duodenal update, PMID 39545885);
    - endoscopic surveillance of an ileal pouch, not only of a retained rectum;
    - thyroid examination or ultrasound.
  - **Suggested fix**: "After surgery, people with FAP still need regular checks of the remaining rectum or pouch, regular upper endoscopy to look for polyps in the duodenum (the leading cancer risk after colectomy), and thyroid checks."

- **Severity**: Minor
  - **Where**: :40, "a slightly lower, but still high, cancer risk"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Attenuated FAP means fewer than 100 adenomas. Its lifetime CRC risk is roughly 70%, not about 100%, and the cancer comes later, typically in the 40s-50s (ACS Risk Factors, fetched). The article also leaves out MUTYH-associated polyposis, the main recessive polyposis syndrome, which ACS lists.
  - **Suggested fix**: "...causes fewer polyps (under 100) and a lower, later cancer risk, typically in the 40s or 50s, which is still far above average. A related recessive condition, MUTYH-associated polyposis, also causes many polyps."

- **Severity**: Minor
  - **Where**: :34, "Screening for other Lynch-related cancers, such as endometrial cancer"
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: Standard Lynch management also includes:
    - discussing risk-reducing hysterectomy and removal of the ovaries once childbearing is complete;
    - upper endoscopy every 2-4 years starting at age 30-40, depending on the gene (NCCN; ACG 2015).

    The colonoscopy start age and interval also depend on the gene: MLH1, MSH2 and EPCAM carriers start at 20-25; MSH6 and PMS2 carriers start at 30-35.
  - **Suggested fix**: Add "...and, for women who have finished having children, discussing surgery to remove the uterus and ovaries, plus periodic upper endoscopy. The start age depends on which gene is affected."

Verified highlights:
- "About 5%" of CRC inherited matches ACS word for word. Lynch syndrome is about 2-4% of CRC (ACS).
- Lynch is the most common inherited syndrome, and the list of associated cancers is correct.
- Colonoscopy every 1-2 years from the 20s-30s is consistent with ACG 2015 and NCCN.
- Aspirin for Lynch syndrome is supported by CAPP2 (PMID 32534647).
- APC gene, polyps from the teens, and near-100% CRC risk in classic FAP all match ACS ("by age 40 almost all").
- Prophylactic colectomy in the late teens or 20s, and FAP screening starting at ages 10-15, are correct.

---

### types-of-colorectal-cancer
Verdict: Minor issues
Claims checked: 14

- **Severity**: Minor
  - **Where**: types-of-colorectal-cancer.mdx:19, "More than 95% of colorectal cancers are adenocarcinomas"
  - **Status**: UNSUPPORTED BY CITED SOURCE
  - **Evidence**: The linked ACS page (fetched) says only that "most" are adenocarcinomas and gives no percentage. The figure is widely quoted, at 90-96%, but is not in the cited source. ACS also lists sarcomas, which the article omits.
  - **Suggested fix**: Write "The great majority (well over 90%)" and cite a source that gives a figure, or match ACS's "most". Add sarcomas to the list of rare types.

- **Severity**: Minor
  - **Where**: :23, "They start as adenomatous polyps"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: About 15-30% of CRCs arise through the serrated pathway from sessile serrated lesions. The cited ACS page lists serrated polyps as precursors, and the site's own what-is article (:49) says so. Some cancers also arise from colitis-associated dysplasia.
  - **Suggested fix**: "Most start as adenomatous polyps; some start as sessile serrated lesions, another type of precancerous polyp."

- **Severity**: Minor
  - **Where**: :29, "Treatment often involves targeted therapy"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Surgery is the main treatment for a localized GIST. Imatinib, the targeted drug, is given after surgery for high-risk tumors or for tumors that cannot be removed or have spread (NCCN Soft Tissue Sarcoma/GIST). Calling the interstitial cells of Cajal "part of the nervous system" is loose: they are pacemaker cells. It is close to ACS's lay wording, so this is acceptable.
  - **Suggested fix**: "Treatment is usually surgery; a targeted drug (imatinib) is added for higher-risk tumors or tumors that have spread."

Verified highlights:
- GIST is rarer in the colon than in the stomach and small intestine (ACS).
- Rectal neuroendocrine tumors and their grade-dependent behavior are described correctly.
- Squamous cancers at the anal canal are classed as anal cancer, which is correct.
- Pathology type driving treatment is correct.

---

### what-is-colorectal-cancer
Verdict: Minor issues
Claims checked: 26

- **Severity**: Minor
  - **Where**: what-is-colorectal-cancer.mdx:57, "the third most common cancer diagnosed in the United States"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: ACS ranks CRC third (excluding skin cancer) in men and in women separately. With both sexes combined it is fourth, behind breast, prostate and lung cancer (Cancer Statistics 2026, PMID 41528114).
  - **Suggested fix**: "Not counting skin cancers, it is the third most common cancer in both men and women in the United States."

Verified highlights:
- ACS's 2026 estimates match the live page: 108,860 colon, 49,990 rectal, 55,230 deaths.
- CRC is the second leading cause of cancer death with sexes combined (ACS).
- Rates fell about 1% a year in 2013-2022, while rising 2.9% a year under 50 (ACS, fetched).
- SEER lifetime risk is 3.9% (2021-2023), and the median age at diagnosis is 66 (SEER, fetched).
- The rectum as the final 6 inches (15 cm) matches ACS.
- Anemia as a first sign, and up to 1 in 3 patients having affected relatives, match ACS.
- About 5% of CRC is inherited (ACS).
- The blood-test FAQ matches ACS: there are two FDA-approved tests (Shield and SimpleScreen CRC); they are not preferred, they detect precancerous growths less well, and ACS suggests one only for people who will not take a stool test or visual exam.
- The polyp-to-cancer timeline and the role of sessile serrated lesions are correct.

---

## Hub review: content/screening-diagnostics/

Reviewer stance: board-certified gastroenterologist, patient-education review. Date: 2026-11-28.
Scope: 7 articles. Read-only; no project files were edited.

Sources checked directly this session:
- USPSTF 2021 CRC screening recommendation page (fetched): FIT/sDNA-FIT sensitivities and specificities, colonoscopy harms, intervals, ages 76-85, the 45 start, 94% of cases at 45+, no serum tests.
- ACS screening-tests page (fetched; last revised 24 Aug 2026), ACS guideline page (fetched; revised 27 May 2026), ACS genetic-testing page (fetched), ACS serrated/adenoma pathology page (fetched).
- NCI patient screening PDQ (fetched; updated 2 May 2025), NCI Genetics of CRC PDQ, Table 1 (fetched).
- NIDDK diverticular disease facts (fetched). HealthCare.gov preventive care page (fetched). DailyMed Suprep label (fetched).
- USMSTF 2020 polypectomy surveillance guideline, PMC7393611 (full text). IJC 2026 high-risk review, PMC13487839 (PMID 42423119, full text).
- PubMed (both servers): USMSTF 2025 bowel-prep consensus (PMID 40035345), ACG/ASGE 2024 colonoscopy quality indicators (PMID 39167112), multisociety GLP-1 RA periprocedural guidance (PMID 39480373), GLP-1 RA bowel-prep meta-analyses (PMIDs 39933910, 40846241, 39401599), ECLIPSE/Shield (PMID 38477985), BLUE-C/Cologuard Plus (PMID 38477986), NordICC (PMID 36214590), ACP 2023 guidance (PMID 37523709).
- Not fetched: Mayo Clinic, CDC (both block scripts). The ASGE patient page reset the connection twice, so its statements were checked from knowledge only.

**No Critical issues found.** The hub is accurate overall and carefully attributed. Most of the issues below are omissions or updates from 2024 to 2025.

---

### colonoscopy-what-to-expect

Verdict: Minor issues
Claims checked: 14

- **Severity**: Minor
  - **Where**: colonoscopy-what-to-expect.mdx:21 "the only one that can both find and remove polyps"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Flexible sigmoidoscopy can also remove polyps within its reach. The ACS screening-tests page (fetched) says the doctor may remove them during sigmoidoscopy. The FIT article (line 55) words this correctly ("can usually see the whole colon and also remove polyps").
  - **Suggested fix**: "It is the only screening test that examines the whole colon and can remove polyps anywhere in it during the same procedure."

- **Severity**: Minor
  - **Where**: colonoscopy-what-to-expect.mdx:30 "clear juices, gelatin"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Standard prep instructions (ASGE; the prep article line 53) exclude red and purple liquids and gelatin because they can look like blood. This bullet omits that, while the companion article includes it.
  - **Suggested fix**: Add "(nothing red or purple)" after "gelatin".

- **Severity**: Minor
  - **Where**: colonoscopy-what-to-expect.mdx:41 "Serious complications such as bleeding ... are rare"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Post-polypectomy bleeding can be delayed for up to about 2 weeks. Patients often fail to connect late bleeding with the procedure. USPSTF puts major bleeding at about 14.6 per 10,000 screening colonoscopies.
  - **Suggested fix**: "Bleeding after polyp removal can start up to two weeks later; call your doctor if you pass more than a small amount of blood."

- **Severity**: Minor
  - **Where**: colonoscopy-what-to-expect.mdx:52-54 DisclaimerCallout "blood thinners, have kidney disease..."
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Diabetes medicines (insulin, SGLT2 inhibitors) and GLP-1 receptor agonists (semaglutide, tirzepatide, including weight-loss brands) also need instructions from the team before the procedure (multisociety guidance, PMID 39480373). See the prep article.
  - **Suggested fix**: Add "diabetes medicines, or a GLP-1 medicine such as Ozempic, Wegovy, Mounjaro or Zepbound" to the list.

Verified highlights: whole-colon visualization; split-dose prep; sedation and needing a ride; gas or bloating afterwards; 10-year interval after a normal exam; colonoscopy after any abnormal non-invasive test. The 30-60 minute duration is plausible and matches Mayo Clinic as I recall it (not fetched).

---

### fit-test-vs-colonoscopy

Verdict: Minor issues
Claims checked: 32

- **Severity**: Minor
  - **Where**: fit-test-vs-colonoscopy.mdx:65 "about 16 in 100 with stool DNA"
  - **Status**: PARTIALLY TRUE (test-specific)
  - **Evidence**: The USPSTF pooled sDNA-FIT specificity of 0.84 is for the original Cologuard. For Cologuard Plus, which line 47 names, BLUE-C reported specificity of 90.6% for advanced neoplasia and 92.7% for non-neoplastic findings (PMID 38477986). So it gives fewer false positives, at the same CRC sensitivity of about 94% and APL sensitivity of about 43%.
  - **Suggested fix**: "...about 16 in 100 with the original Cologuard; the newer Cologuard Plus had fewer false positives, about 7 to 9 in 100, in its main study."

- **Severity**: Minor
  - **Where**: fit-test-vs-colonoscopy.mdx:89 "You arrange the follow-up..." (and line 85 coverage paragraph)
  - **Status**: UNSUPPORTED BY CITED SOURCE / omission
  - **Evidence**: Fear of the cost of the follow-up colonoscopy is a known reason people skip it. Since 2022, federal ACA guidance (Departments of Labor/HHS/Treasury FAQs Part 51) requires non-grandfathered plans to cover the follow-up colonoscopy after a positive stool-based screening test without cost-sharing. Medicare dropped cost-sharing for it in 2023. HealthCare.gov (fetched) does not mention this, so it would need its own source. Whether a direct-to-consumer kit triggers that coverage is plan-specific (unverified).
  - **Suggested fix**: Add one sentence citing the federal FAQ or CMS: "Most plans must also cover the follow-up colonoscopy after a positive stool test without cost-sharing; check with your plan if your kit was not ordered by a doctor."

- **Severity**: Minor
  - **Where**: fit-test-vs-colonoscopy.mdx:63 "a single FIT of the most-studied type found about 74%"
  - **Status**: Accurate, but readers may over-generalize
  - **Evidence**: The 74% figure is for OC-Sensor at 20 µg/g (USPSTF, fetched). FIT brands and cut-offs vary widely: the IJC 2026 review gives about 79% for CRC and 25-56% for advanced neoplasia, "highly dependent on the cut-off" (PMC13487839). Mail-order kits may use assays without published screening-accuracy data. The hedge "of the most-studied type" is good; the product section does not repeat it.
  - **Suggested fix**: In the "Know the limits" list add: "Accuracy differs between FIT brands; the figures above are for the most-studied lab test, not necessarily the kit you buy."

- **Severity**: Minor
  - **Where**: fit-test-vs-colonoscopy.mdx:59 "about 15 major bleeds and 3 perforations per 10,000 screening colonoscopies"
  - **Status**: Accurate (optional addition)
  - **Evidence**: USPSTF reports 14.6 major bleeds and 3.1 perforations per 10,000. For colonoscopy after a positive stool test the rates are higher, 17.5 and 5.4 per 10,000, which is the figure that applies to stool-test users.
  - **Suggested fix**: Optional: "slightly higher for colonoscopies done after a positive stool test."

Affiliate rows (lines 94-107): no health claims beyond "a FIT", annual repetition, CLIA lab and clinician review. Nothing exceeds what a FIT kit can support; no issue.

Verified highlights: FIT 74% CRC and 23% advanced adenoma sensitivity, 94% specificity. sDNA-FIT 93% CRC, 43% advanced adenoma, 84% specificity. Colonoscopy 89-95% for adenomas 10 mm or larger. 3.1 perforations and 14.6 bleeds per 10,000 (all USPSTF, fetched). Annual FIT beats sDNA-FIT every 3 years on life-years gained (USPSTF modeling). USPSTF excludes serum tests. ACS: Cologuard, Cologuard Plus and ColoSense every 3 years on a full bowel movement; blood tests "not preferred", only for people who decline stool or visual tests, miss most polyps, need colonoscopy if positive (fetched, rev. Aug 2026). Sigmoidoscopy "about a third of the colon" matches the ACS table (its body text says "less than half"). Blood-test figures 79-83%, 55-57% and about 13% match the IJC 2026 review, consistent with ECLIPSE (PMID 38477985). HealthCare.gov 45-75 no-cost screening. FIT vs guaiac FAQ is correct. High-risk patients steered to colonoscopy, which the IJC review supports.

---

### how-often-colonoscopy

Verdict: Minor issues
Claims checked: 31

- **Severity**: Minor
  - **Where**: how-often-colonoscopy.mdx:48 "only small hyperplastic polyps in the rectum or sigmoid: 10 years"
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: USMSTF 2020 also gives 10 years for hyperplastic polyps under 10 mm proximal to the sigmoid (weak recommendation), and counts any HP under 10 mm as a normal exam (PMC7393611, full text). The results article (line 31) states this correctly.
  - **Suggested fix**: "No polyps, or only hyperplastic polyps under 10 mm anywhere in the colon: 10 years."

- **Severity**: Minor
  - **Where**: how-often-colonoscopy.mdx:55 "5 to 10 adenomas ... : 3 years"
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: USMSTF 2020 also assigns 3 years to 5-10 sessile serrated polyps under 10 mm. The list covers adenomas but not this serrated category.
  - **Suggested fix**: "5 to 10 adenomas or sessile serrated polyps under 10 mm, or adenomas with high-grade dysplasia or villous features: 3 years."

- **Severity**: Minor
  - **Where**: how-often-colonoscopy.mdx:91 FAQ "start colonoscopy at least 8 years after diagnosis ... every 1 to 3 years"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: This matches ACS (fetched). However, ACG 2019, AGA 2021 and SCENIC all say that people with IBD plus primary sclerosing cholangitis start surveillance at the time of PSC diagnosis and repeat it every year. Isolated ulcerative proctitis does not need extra surveillance. A patient with PSC-IBD who waits 8 years is under-screened.
  - **Suggested fix**: Add: "If you also have primary sclerosing cholangitis (PSC), surveillance starts when PSC is diagnosed and is usually yearly."

- **Severity**: Minor
  - **Where**: how-often-colonoscopy.mdx:87 FAQ "Most people have a colonoscopy about a year after surgery"
  - **Status**: Accurate (missing caveat)
  - **Evidence**: The 1, then 3, then 5 year sequence matches USMSTF 2016 post-resection guidance and ACS. If the colon was not fully examined before surgery (for example an obstructing tumor), a colonoscopy is advised within 3-6 months.
  - **Suggested fix**: Add: "If your whole colon could not be checked before surgery, the first colonoscopy is usually within 3 to 6 months."

- **Severity**: Minor
  - **Where**: how-often-colonoscopy.mdx:41 "start 10 years after the radiation or at age 35"
  - **Status**: Accurate to cited source, but other guidance differs
  - **Evidence**: The wording matches ACS (fetched, rev. May 2026). The Children's Oncology Group survivorship guideline, which oncologists use for childhood and young-adult survivors, recommends starting earlier: as I recall, 5 years after radiation or age 30, whichever is later. That detail is unverified this session (not fetched).
  - **Suggested fix**: Add "Childhood cancer survivors may be advised to start earlier; follow your survivorship care plan."

Verified highlights: the 304,774-person cohort with normal colonoscopy (HR 0.44; 0.65 at 15 or more years) cited in USMSTF 2020. Quality assumptions (cecum reached, prep adequate for polyps over 5 mm, ADR, complete resection). All baseline intervals listed (7-10, 5-10, 3-5, 3, 1 year, 6 months). Intervals after the first surveillance exam (10 vs 5 years). FDR rules: 40 or 10 years before youngest; every 5 years if the FDR was under 60 or two FDRs are affected, every 10 years if 60 or older (IJC review). Lynch: 1-2 years, or 1-3 for MSH6/PMS2. FAP 10-15 (ACS). Stop ages 75, 76-85 individualized, over 85 not recommended (ACS, USPSTF). USPSTF "small net benefit" for previously screened people aged 76-85.

---

### how-to-prepare-for-colonoscopy

Verdict: Needs correction
Claims checked: 29

- **Severity**: Important
  - **Where**: how-to-prepare-for-colonoscopy.mdx:85 "taken as two 6-ounce doses, each followed by water"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The Suprep label (DailyMed, fetched) says each 6-oz bottle must be diluted with water to the 16-oz line. Two more 16-oz containers of water follow over the next hour, about 3 quarts in total, with everything finished at least 2 hours before the procedure. "Two 6-ounce doses" reads as if it is taken undiluted. Undiluted hyperosmotic sulfate solution raises the risk of vomiting and dehydration. The "small volume per dose" pro (line 87) is misleading given about 3 quarts of total intake.
  - **Suggested fix**: "Each 6-ounce bottle is mixed with water to 16 ounces, and each dose is followed by 32 ounces of water over the next hour (about 3 quarts in all), according to its label." Change the pro to "less prep solution to drink than PEG preps, though you still drink a lot of water."

- **Severity**: Important
  - **Where**: how-to-prepare-for-colonoscopy.mdx:36 "especially blood thinners, diabetes medications, and aspirin"
  - **Status**: PARTIALLY TRUE (missing safety caveat)
  - **Evidence**: GLP-1 receptor agonists (semaglutide, tirzepatide) are now widely used for weight loss as well as diabetes. Their users may not count them as "diabetes medications". The 2024 multisociety guidance (AGA/ASA/ASMBS/ISPCOP/SAGES, PMID 39480373) says most patients can continue them. It advises telling the team, especially during dose escalation or with GI symptoms, and considers a liquid diet for 24 hours before. Data on prep quality are mixed: one meta-analysis found inadequate prep more likely (OR 2.10, PMID 39933910), others found no difference (PMIDs 40846241, 39401599). Retained gastric contents are more common (PMID 39401599), which matters for sedation.
  - **Suggested fix**: Add a bullet: "Tell the team if you take a GLP-1 medicine (Ozempic, Wegovy, Mounjaro, Zepbound, Trulicity) for any reason; they may change your diet or prep instructions."

- **Severity**: Important
  - **Where**: how-to-prepare-for-colonoscopy.mdx:40 "stop high-fiber foods about three days before" and :44 "The day before ... is usually a clear-liquid day" (and FAQ :143)
  - **Status**: OUTDATED
  - **Evidence**: The 2025 USMSTF bowel-prep consensus (PMID 40035345) recommends limiting dietary restrictions to the day before colonoscopy. It allows either clear liquids or a low-fiber/low-residue diet for breakfast and lunch that day. It also recommends split dosing, suggests a 2 L regimen may be enough, and suggests simethicone. The article frames the 3-day restriction as what "many centers" do, which is true, but presents no guideline-concordant alternative.
  - **Suggested fix**: "Current U.S. guidance limits diet changes to the day before, and many centers now allow a low-fiber breakfast and lunch that day before clear liquids. Some centers still ask for a low-fiber diet for several days; follow your own instructions."

- **Severity**: Minor
  - **Where**: how-to-prepare-for-colonoscopy.mdx:88 "not appropriate for people with kidney or heart issues"
  - **Status**: PARTIALLY TRUE (overstated)
  - **Evidence**: The Suprep label's contraindications are GI obstruction or ileus, perforation, toxic colitis or megacolon, gastric retention and hypersensitivity. Kidney impairment and arrhythmia risk are warnings for caution (consider labs or ECG), not contraindications.
  - **Suggested fix**: "used with caution, and sometimes avoided, in people with kidney disease or heart rhythm problems."

- **Severity**: Minor
  - **Where**: how-to-prepare-for-colonoscopy.mdx:79 "large volume, typically 64 to 128 ounces of liquid"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The standard MiraLAX/Gatorade regimen is 238 g PEG in 64 oz (about 2 L), which is lower volume than 4 L PEG-electrolyte preps. "Large volume" and "128 ounces" overstate it unless water or a double regimen is counted. The other points (not FDA-approved for colonoscopy prep, not electrolyte-balanced, hyponatremia reports, label kidney warning) are accurate.
  - **Suggested fix**: "about 64 ounces of mixed solution (about 2 liters), more than the low-volume prescription preps."

- **Severity**: Minor
  - **Where**: how-to-prepare-for-colonoscopy.mdx:94 Clenpiq "very small volume, no mixing"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: The Clenpiq label requires about 40 oz of additional clear liquids after dose 1 (five 8-oz cups) and 24 oz after dose 2 (three cups). Under-hydration with picosulfate/magnesium preps raises the risk of electrolyte problems. Sutab likewise requires 48 oz of water per dose.
  - **Suggested fix**: "very small bottle, though you must drink several cups of clear liquid after each dose."

Verified highlights: split dosing as the best regimen (USMSTF 2025; ASGE). Finish at least 2 hours before (Suprep label; ASGE 2-3 h not fetched). Avoid red, purple and blue liquids. Stool watery or yellow and clear. Repeat or earlier exam after inadequate prep. Suprep and Sutab ingredients; Clenpiq ingredients and 160 mL bottles. MiraLAX label kidney warning. PEG/sports-drink caveats. Iron and fiber supplement stop.

---

### sigmoidoscopy-vs-colonoscopy

Verdict: Minor issues
Claims checked: 11

- **Severity**: Minor
  - **Where**: sigmoidoscopy-vs-colonoscopy.mdx:31 "the only one that can both find and remove polyps"
  - **Status**: PARTIALLY TRUE (internally inconsistent)
  - **Evidence**: Sigmoidoscopy, the subject of this same article, can remove or biopsy polyps within reach (ACS, fetched). Same wording issue as colonoscopy-what-to-expect line 21.
  - **Suggested fix**: "the only test that examines and can clear polyps from the entire colon."

- **Severity**: Minor
  - **Where**: sigmoidoscopy-vs-colonoscopy.mdx:19, 23 "examines only the rectum and the last part of the colon, called the sigmoid colon"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: A 60-cm flexible sigmoidoscope usually reaches the descending colon and often the splenic flexure. ACS (fetched) says "less than half of the colon" in its text and "about a third" in its table.
  - **Suggested fix**: "examines the rectum and the lower part of the colon (the sigmoid and usually some of the descending colon), less than half of the colon."

Verified highlights: intervals of 5 years, or 10 years plus annual FIT (USPSTF). Less prep and often no sedation. A positive finding leads to colonoscopy. Right-sided lesions can be missed. Both are on the USPSTF list. Colonoscopy preferred at high risk. The article does not overclaim colonoscopy's benefit; NordICC showed an 18% intention-to-screen reduction in CRC incidence and a non-significant mortality reduction at 10 years (PMID 36214590), so "more thorough", not "proven more effective", is the right framing.

---

### understanding-colonoscopy-results

Verdict: Minor issues
Claims checked: 23

- **Severity**: Important
  - **Where**: understanding-colonoscopy-results.mdx:62 "benchmarks ... 85% of their exams with adequate prep, and 95% complete"
  - **Status**: OUTDATED (accurately attributed to the 2020 guideline)
  - **Evidence**: The 2020 USMSTF text does give >85% adequate prep and >95% cecal intubation (PMC7393611). Both have since been raised. The 2024 ACG/ASGE Quality Indicators set adequate prep at 90% or more (cecal intubation 95% or more, ADR 35% or more) (PMID 39167112). The 2025 USMSTF bowel-prep consensus sets a target above 90% (PMID 40035345). Patients using this to judge their endoscopist would use a superseded bar.
  - **Suggested fix**: "Current U.S. quality standards (2024-2025) expect adequate prep in at least 90% of a doctor's exams, the cecum reached in at least 95%, and adenomas found in at least 35% of screening patients."

- **Severity**: Minor
  - **Where**: understanding-colonoscopy-results.mdx:60 "An incomplete exam does not mean anything is wrong"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: This is true for poor prep. But an exam can also be incomplete because of a narrowing or obstructing mass, which does need prompt workup. Current guidance is to repeat within 1 year after inadequate prep, or to complete the evaluation with another method (for example CT colonography) when the scope could not pass.
  - **Suggested fix**: "If the prep was the problem, it usually does not mean anything is wrong, and the exam is typically repeated within a year. If the scope could not pass a narrowing, your doctor will order another test to see the rest of the colon."

Verified highlights: the USMSTF 2020 definition of a normal exam, including HPs under 10 mm (full text). The 304,774-person cohort with sustained lower risk. All listed surveillance intervals. The ACS pathology page does say timing depends on number, villous pattern and HGD, and calls hyperplastic polyps "typically benign" (fetched). NIDDK: more than 70% of people over 80, mostly sigmoid, under 5% develop diverticulitis (fetched). Biopsies and tissue diagnosis needed before calling it cancer. The adequate-prep definition (polyps over 5 mm) and complete-exam definition (cecal landmarks photographed).

---

### when-to-start-screening

Verdict: Minor issues
Claims checked: 27

- **Severity**: Minor
  - **Where**: when-to-start-screening.mdx:39 "The starting age moved from 50 to 45 in 2021, when the USPSTF"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: ACS lowered its start age to 45 in 2018. USPSTF followed in 2021. Separately, the American College of Physicians' 2023 guidance still advises starting at 50 and "consider not screening" at 45-49 after shared discussion (PMID 37523709), so some primary-care doctors may still say 50.
  - **Suggested fix**: "The American Cancer Society lowered its starting age to 45 in 2018 and the USPSTF followed in 2021; the American College of Physicians still advises starting at 50, so ask your doctor if you hear different advice."

- **Severity**: Minor
  - **Where**: when-to-start-screening.mdx:82 FAQ "about 20 new cases per 100,000 people aged 40 to 49 ... about 48 per 100,000 at ages 50 to 59"
  - **Status**: UNVERIFIED
  - **Evidence**: No source in the frontmatter gives age-specific rates. The NCI patient PDQ (fetched) has none, and the USPSTF page does not either. From my recollection of recent SEER data (not checked this session), rates are somewhat higher: roughly the mid-20s per 100,000 for ages 40-49 and around 60 for 50-59. The comparison is directionally right, but the numbers cannot be traced.
  - **Suggested fix**: Cite a specific SEER or USCS table and year, or replace with "colorectal cancer is about half as common in your 40s as in your 50s."

- **Severity**: Minor
  - **Where**: when-to-start-screening.mdx:48 "colonoscopy generally starts at least 8 years after diagnosis"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Same PSC exception as how-often-colonoscopy line 91: start at PSC diagnosis and repeat yearly (ACG 2019, AGA 2021, SCENIC).
  - **Suggested fix**: Add "(or at diagnosis if you also have primary sclerosing cholangitis)".

Verified highlights: start at 45 (USPSTF, ACS). USPSTF reasons: rising risk in younger birth cohorts and modeling of life-years gained. Nearly 94% of new cases at 45 or older (USPSTF page, which is cited in the same paragraph; the NCI page does not contain this figure, but the sentence is not attributed to NCI). NCI: cases fell overall 2012-2021, under-50 rose about 2.4% per year, the largest increase (fetched). NCI genetics PDQ Table 1: 4/9/15/16/8% by age 79 (fetched, exact). ACS family-history wording, including colonoscopy "and not any other type of test" (fetched). ACS radiation rule (10 years after or 35). ACS Lynch (early 20s or 2-5 years younger than youngest diagnosis, whichever is earlier; every 1-2 years). MSH6/PMS2 30-35 (IJC review). FAP nearly 100% lifetime risk, mostly before 50, colonoscopy from 10-15 (ACS, fetched). Test menu and intervals (USPSTF). Symptoms call for diagnostic testing. USPSTF 45-75 and selective 76-85.

---

## Hub review: content/diet-prevention/ (12 articles)

Reviewer stance: gastroenterologist, cancer epidemiology and nutrition. Review date 2026-11-28. Read-only; no project files edited.

Method: each article read in full; every specific claim checked against clinical knowledge and PubMed (both PubMed tool sets), plus fetched source pages where possible (cancer.gov PDQ updated 2025-05-02, NCI vitamin D fact sheet reviewed 2023-05-09, Harvard Nutrition Source anti-inflammatory, whole-grains and sleep pages). Not fetched (403 to scripts, per project notes): mayoclinic.org, cdc.gov, ods.od.nih.gov. The IARC press-release PDF and WCRF report PDF downloaded but could not be text-extracted on this machine (no PDF tooling); for those, WCRF/IARC grades are from knowledge plus WCRF summaries found via web search.

Summary: 0 Critical, 6 Important, ~20 Minor. No article tells readers diet replaces screening; every one says screening is still needed. The main problems are (1) aspirin guidance for Lynch syndrome that CaPP3 (July 2026) has made out of date, (2) a calcium-plus-vitamin D safety signal for serrated polyps left out of an article that links to supplement product pages, (3) fruit/vegetable evidence described as "especially strong" when WCRF grades it limited-suggestive, (4) a wrong processed-meat portion example, (5) a weight-loss claim with no CRC outcome evidence behind it, and (6) a fiber-supplement suggestion that leaves out an RCT showing harm.

---

### alcohol-smoking-polyp-risk

Verdict: Minor issues
Claims checked: 14

- **Severity**: Minor
  - **Where**: alcohol-smoking-polyp-risk.mdx:39, "linked to larger and more advanced adenomatous polyps"
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: Smoking is linked to adenomas, but its strongest and most consistent link is to serrated lesions (sessile serrated lesions, hyperplastic polyps) and to the serrated/MSI-high/BRAF-mutant pathway (Botteri 2020 AJG meta-analysis, PMID 32773458, the article's own cited source: RR about 1.4 to 1.6 for CIMP-high, BRAF-mutant and MSI-high CRC, against 1.14 to 1.17 overall). For a polyp site, that is the clinically relevant point.
  - **Suggested fix**: "Smoking is linked to adenomas and, even more strongly, to serrated polyps, a precursor type that can be harder to see at colonoscopy."

- **Severity**: Minor
  - **Where**: alcohol-smoking-polyp-risk.mdx:25, "independent of diet, weight, or family history"
  - **Status**: UNVERIFIED (overgeneralized)
  - **Evidence**: The cohort estimates adjust for these factors, but Gong 2012 (PMID 23001243) found smoking's risk interacting with BMI and low fruit intake, so "independent" is looser than the data. Acceptable for lay readers; optional to soften.
  - **Suggested fix**: "even after accounting for diet, weight, and family history."

Verified highlights: NCI PDQ wording (3 or more drinks a day raises CRC risk; alcohol linked to large adenomas) confirmed on cancer.gov. ACS limit of 1 drink a day for women and 2 for men, and "best not to drink," matches the ACS 2020 guideline. Alcohol is an IARC Group 1 carcinogen. Pooled analysis (PMC3493822, PMID 23001243): former smokers at higher risk for up to about 25 years after quitting (confirmed in full text). Former-smoker OR 1.18, current-smoker OR 1.26. Botteri 2020: dose-dependent risk, and quitting lowers it. Acetaldehyde and folate mechanisms are reasonable.

---

### anti-inflammatory-foods-colon

Verdict: Minor issues
Claims checked: 12

- **Severity**: Minor
  - **Where**: anti-inflammatory-foods-colon.mdx:46, "The Mediterranean diet is one well-tested example."
  - **Status**: PARTIALLY TRUE (overstated)
  - **Evidence**: The Mediterranean diet's link to lower CRC comes from observational meta-analyses (Schwingshackl 2017, PMID 28954418: RR 0.82, I² 73%). No randomized trial has shown fewer colorectal cancers. "Well-tested" implies trial evidence.
  - **Suggested fix**: "The Mediterranean diet is the best-studied example, though the evidence comes from population studies rather than trials."

- **Severity**: Minor
  - **Where**: anti-inflammatory-foods-colon.mdx:46, "The benefit comes from a consistent pattern of eating that reduces inflammation"
  - **Status**: UNVERIFIED (mechanism stated as fact)
  - **Evidence**: The cited Harvard page reports associations (Tabung 2018 JAMA Oncol, EDIP score; Lo 2020). It has not been shown that any CRC benefit runs through lower inflammation.
  - **Suggested fix**: "Any benefit likely comes from a consistent pattern of eating over years, not a single food."

- **Severity**: Minor
  - **Where**: anti-inflammatory-foods-colon.mdx:39, "Excessive alcohol"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: CRC risk from alcohol rises from low intakes (WCRF/IARC). Labeling only "excessive" drinking as a problem conflicts with the site's own alcohol article ("no completely safe level").
  - **Suggested fix**: "Alcohol (risk rises with any regular drinking)."

- **Severity**: Minor
  - **Where**: anti-inflammatory-foods-colon.mdx:50, omega-3 / turmeric supplements
  - **Status**: PARTIALLY TRUE (understated)
  - **Evidence**: The text says supplement evidence is "weaker than" food evidence. For omega-3 it is in fact null: VITAL found no reduction in CRC or in adenomas/serrated polyps with 1 g/day marine omega-3 (Song 2020 JAMA Oncol, PMID 31750855).
  - **Suggested fix**: Add: "In the large VITAL trial, fish-oil capsules did not lower colorectal cancer or polyps."

Verified highlights: Harvard Nutrition Source does report HPFS/NHS cohorts with more CRC among people eating the most inflammatory diets (fetched). ACS does not recommend supplements for cancer prevention. The aspirin cross-reference ("evidence is mixed") is fair. The blood-thinner caution is appropriate.

---

### aspirin-colorectal-cancer-prevention

Verdict: Needs correction
Claims checked: 16

- **Severity**: Important
  - **Where**: aspirin-colorectal-cancer-prevention.mdx:44, "High-dose aspirin lowered colorectal cancer risk in a trial"
  - **Status**: OUTDATED
  - **Evidence**: CAPP2 (600 mg/day) did reduce CRC in Lynch syndrome (Burn 2020 Lancet, PMID 32534647: ITT HR 0.65). The CaPP3 dose trial has since been published (Burn, Lancet Gastroenterol Hepatol, July 2026, PMID 42425127; 1,866 carriers). 100 mg/day gave cancer rates similar to 600 mg, with fewer adverse events, and serious bleeding was 0% at 100 mg against 1.5% at 600 mg. Formal non-inferiority was met in ITT but not in every per-protocol analysis. An international Delphi now endorses 75 to 100 mg/day for Lynch carriers (Burn & Bishop 2026 review, PMID 42717387). Stressing "high-dose" may push patients toward the higher-bleeding regimen.
  - **Suggested fix**: "In people with Lynch syndrome, daily aspirin lowered colorectal cancer risk in the CAPP2 trial, and a 2026 trial (CaPP3) found a low 100 mg dose worked about as well as 600 mg with less bleeding. Whether to take it is a decision to make with a specialist."

- **Severity**: Minor
  - **Where**: aspirin-colorectal-cancer-prevention.mdx:25, "may raise the risk of advanced cancer in that age group"
  - **Status**: PARTIALLY TRUE (could be updated)
  - **Evidence**: The ASPREE trial phase (McNeil 2021 JNCI, PMID 32778876) found more metastatic or stage 4 cancer. The extended follow-up (Orchard 2026 JAMA Oncol, PMID 41609798; median 8.6 years) found no effect on cancer incidence, colorectal included (HR 1.01), but higher cancer mortality (HR 1.15). That elevated mortality did not persist after aspirin stopped.
  - **Suggested fix**: "A large trial in adults 70 and older found daily low-dose aspirin did not lower colorectal cancer, and cancer deaths were higher in the aspirin group."

- **Severity**: Minor
  - **Where**: aspirin-colorectal-cancer-prevention.mdx:35-36, "Bleeding in the brain" / "Hemorrhagic stroke"
  - **Status**: PARTIALLY TRUE (duplicate)
  - **Evidence**: Hemorrhagic stroke is bleeding in the brain, so the two bullets count one risk twice.
  - **Suggested fix**: Merge into one bullet: "Bleeding in the brain (hemorrhagic stroke), especially in older adults."

Verified highlights: USPSTF 2022 found evidence inadequate that low-dose aspirin reduces CRC incidence or mortality, and removed the CRC rationale. Its grades are C (individual decision) for ages 40 to 59 with 10% or higher 10-year CVD risk and D (against starting) at 60 and over; both correctly stated. NCI PDQ (fetched, updated 2025) still says the benefit begins 10 to 20 years after starting and lists GI bleeding and stroke as harms. The safety-critical bleeding caveats and the "do not start without a doctor" list are present and appropriate. "Aspirin does not find or remove polyps" is good.

---

### calcium-vitamin-d-colon-health

Verdict: Needs correction
Claims checked: 26

- **Severity**: Important
  - **Where**: calcium-vitamin-d-colon-health.mdx:40 (and the supplement links at :85), "A large 2015 trial ... found no reduction."
  - **Status**: PARTIALLY TRUE (missing safety signal)
  - **Evidence**: In the same 2015 trial's post-treatment follow-up (Crockett 2019 Gut, PMID 29496722), calcium alone (aRR 2.65, 95% CI 1.43 to 4.91) and calcium plus vitamin D (aRR 3.81, 1.25 to 11.64) were linked to more sessile serrated lesions 6 to 10 years after starting supplements. Serrated lesions are cancer precursors. This is the main polyp-specific harm signal for these supplements, and the article links readers to calcium and vitamin D product pages without mentioning it.
  - **Suggested fix**: Add after the 2015 trial sentence: "Longer follow-up of that trial found more sessile serrated polyps, a precancerous type, 6 to 10 years after people started calcium, with or without vitamin D. That finding needs confirming, but it is another reason not to take extra calcium to prevent polyps."

- **Severity**: Minor
  - **Where**: calcium-vitamin-d-colon-health.mdx:55, "7,105 who did not"
  - **Status**: FALSE (numeric typo)
  - **Evidence**: McCullough 2019 JNCI (PMID 29912394) pooled 5,706 cases and 7,107 controls. The other figures (31% higher risk below 12 ng/mL; 19% and 27% lower at 30 to under 40 ng/mL; stronger in women) are correct.
  - **Suggested fix**: Change 7,105 to 7,107.

- **Severity**: Minor
  - **Where**: calcium-vitamin-d-colon-health.mdx:60, "took 2,000 IU a day with fish oil, or a placebo"
  - **Status**: PARTIALLY TRUE (imprecise design)
  - **Evidence**: VITAL was a 2x2 factorial trial: vitamin D3 2,000 IU vs placebo, and separately omega-3 1 g vs placebo (Song 2021 CGH, PMID 32062040). Adenoma OR 1.08 and serrated-polyp OR 1.02 for vitamin D. The conclusion is correct; the description implies a single combined arm.
  - **Suggested fix**: "took 2,000 IU of vitamin D3 a day or a placebo (some also took fish oil)."

- **Severity**: Minor
  - **Where**: calcium-vitamin-d-colon-health.mdx:91, "The evidence does not support taking calcium ... supplements to prevent colorectal cancer"
  - **Status**: PARTIALLY TRUE (nuance)
  - **Evidence**: This matches NCI ("not known"). But WCRF/AICR (2017/2018 CUP) grades calcium supplements as probably protective against CRC, and the 2016 meta-analysis the article cites (Bonovas, PMID 27182169) found a modest reduction in recurrent adenomas (RR 0.89, NNT 20). The bottom line is defensible; acknowledging the split is more accurate.
  - **Suggested fix**: "Expert bodies differ: WCRF judges calcium supplements probably protective, while NCI says it is not known. Given the mixed trials and possible harms, the evidence does not support taking extra calcium just for this purpose."

Verified highlights: Baron 1999 NEJM (PMID 9887161): 1,200 mg calcium, 31% vs 38% recurrent adenoma, RR 0.81. Baron 2015 NEJM (PMID 26465985): calcium 1,200 mg and D3 1,000 IU, no reduction (RR 0.95 and 0.99). Bonovas 2016: 4 RCTs, RR 0.89, advanced adenomas not significant (RR 0.92). NCI PDQ: "not known" whether calcium supplements lower CRC. NCI vitamin D fact sheet (fetched): consistent observational link; VITAL null for adenomas and serrated polyps at 5 years; prior-adenoma trial null "during the following 10 years" (matches the NCI wording); WHI 36,282 women, 400 IU plus 1,000 mg, average 7 years, null for CRC. Calcium RDA (1,000/1,200 mg) and UL (2,500 mg to age 50, 2,000 mg from 51), vitamin D RDA (600/800 IU) and UL 4,000 IU are all correct. Carbonate-with-food vs citrate absorption is correct. Kidney-stone caution is present.

---

### exercise-colon-cancer-prevention

Verdict: Minor issues
Claims checked: 13

- **Severity**: Minor
  - **Where**: exercise-colon-cancer-prevention.mdx:19, "one of the most consistent and well-supported ways to lower colorectal cancer risk"
  - **Status**: PARTIALLY TRUE (site-specific)
  - **Evidence**: WCRF/AICR grade physical activity "convincing" for colon cancer only. The evidence for rectal cancer is limited or inconsistent. NCI PDQ (fetched) says only that activity is "linked to a decreased risk." Observational evidence; no trial of incidence.
  - **Suggested fix**: "...lower colon cancer risk in particular (the evidence for rectal cancer is weaker)."

- **Severity**: Minor
  - **Where**: exercise-colon-cancer-prevention.mdx:38, "Adding two days of strength training ... provides additional benefit."
  - **Status**: UNVERIFIED (for CRC specifically)
  - **Evidence**: Muscle-strengthening is recommended for general health (federal guidelines), but evidence that it lowers CRC risk beyond aerobic activity is sparse and inconsistent. The cited sources do not make that claim.
  - **Suggested fix**: "Adding two days of strength training is recommended for overall health."

- **Severity**: Minor
  - **Where**: exercise-colon-cancer-prevention.mdx:38, "The biggest risk reduction comes from moving from sedentary to moderately active."
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The pooled dose-response for chronic disease is steepest from 0 to about 150 min/week (Garcia 2023 BJSM, PMID 36854652). For colon cancer specifically, risk keeps falling at activity levels several times the minimum (Kyu 2016 BMJ, PMID 27510511: about 21% lower at the highest level). Fine as a motivational statement; optionally add that more activity seems to add more benefit.
  - **Suggested fix**: Optional: "...and more activity appears to lower risk further."

Verified highlights: ACS 2020 recommends 150 to 300 min moderate or 75 to 150 min vigorous activity a week, and limiting sedentary time. Federal guidelines add muscle strengthening twice a week. Sedentary time is independently linked to CRC in some studies. Mechanisms are stated as "thought to"/"may." The screening disclaimer is present.

---

### fiber-and-colon-polyp-risk

Verdict: Minor issues
Claims checked: 18

- **Severity**: Minor
  - **Where**: fiber-and-colon-polyp-risk.mdx:75, "studies of psyllium and wheat bran supplements have not shown a reduction"
  - **Status**: PARTIALLY TRUE (understates harm signal)
  - **Evidence**: In the ECP randomized trial (Bonithon-Kopp 2000 Lancet, PMID 11073017), 3.5 g/day ispaghula (psyllium) husk was linked to more adenoma recurrence (29.3% vs 20.2%; OR 1.67, 95% CI 1.01 to 2.76). The wheat bran trial (Alberts 2000 NEJM) was null. "Not shown a reduction" is true but leaves out a signal of possible harm.
  - **Suggested fix**: "...studies of psyllium and wheat bran supplements have not shown fewer polyps, and one psyllium trial found slightly more."

- **Severity**: Minor
  - **Where**: fiber-and-colon-polyp-risk.mdx:75, "recommend 25 to 34 grams of fiber a day"
  - **Status**: PARTIALLY TRUE (not fetched: Mayo)
  - **Evidence**: The DGA 2020-2025 fiber targets (14 g per 1,000 kcal) run from about 22 g (women 51 and over) to 34 g (men 19 to 30) for adults. The lower bound of 25 is slightly off. Mayo page not fetched.
  - **Suggested fix**: "about 22 to 34 grams a day for adults, depending on age, sex and calorie needs."

- **Severity**: Minor
  - **Where**: fiber-and-colon-polyp-risk.mdx:29-32, "consistently associated with lower colorectal cancer risk"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Accurate for whole grains and total dietary fiber (WCRF "probable"; about 9 to 10% lower risk per 10 g/day, Aune 2011 BMJ). It is not accurate for fruit and vegetables taken separately (WCRF limited-suggestive). The bullet lumps them together.
  - **Suggested fix**: "Fiber-rich foods, especially whole grains, are consistently associated..."

Verified highlights: NCI PDQ: "not known" whether a low-fat, high-fiber, high-produce diet lowers risk (fetched, verbatim). Harvard whole-grains page (fetched): four-study review with 21% lower risk; the "nearly 500,000" NIH-AARP finding (whole grains but not total fiber); some studies null. All three match. ACS: whole grains might lower CRC risk; make at least half your grains whole; prefer food fiber over supplements. The "associations, not proof" framing and the screening section are good.

---

### fruits-vegetables-colon-cancer

Verdict: Needs correction
Claims checked: 13

- **Severity**: Important
  - **Where**: fruits-vegetables-colon-cancer.mdx:25, "The evidence is especially strong for:"
  - **Status**: UNSUPPORTED BY CITED SOURCE / FALSE
  - **Evidence**: The article's own cited WCRF/AICR colorectal report (CUP 2017/2018) grades non-starchy vegetables and fruit only "limited-suggestive" (low intake might increase risk). Garlic, a "probable" in 2011, was later moved to limited/no conclusion. No subgroup (cruciferous, leafy greens, allium, citrus/berries, tomatoes/carrots) has "especially strong" evidence for CRC. Pooled cohort data show small associations (about 8% lower risk, highest vs lowest fruit and vegetable intake; Aune 2011). The sentence also contradicts the article's own line 23 ("association rather than proof").
  - **Suggested fix**: "Some studies point to particular groups, such as cruciferous vegetables (broccoli, cabbage), leafy greens and garlic or onions, but the evidence for any single type is limited."

- **Severity**: Minor
  - **Where**: fruits-vegetables-colon-cancer.mdx:57, "Fruits and vegetables lower risk but do not eliminate it."
  - **Status**: PARTIALLY TRUE (causal wording)
  - **Evidence**: Contradicts line 23 and NCI ("not known"). Observational association only.
  - **Suggested fix**: "Eating more fruits and vegetables is linked to lower risk but does not eliminate it."

- **Severity**: Minor
  - **Where**: fruits-vegetables-colon-cancer.mdx:43, "Antioxidants: Neutralize harmful molecules that can damage DNA"
  - **Status**: UNVERIFIED (mechanism as fact)
  - **Evidence**: Antioxidant-supplement trials (beta-carotene, vitamins C and E; e.g., Greenberg 1994 NEJM, Polyp Prevention Study) did not reduce adenomas. The antioxidant mechanism for CRC is unproven.
  - **Suggested fix**: "Antioxidants: may help protect cells from damage, though antioxidant pills have not prevented polyps in trials."

- **Severity**: Minor
  - **Where**: fruits-vegetables-colon-cancer.mdx:35, "More is better"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Dose-response for CRC is non-linear and modest, with little added association at high intakes (Aune 2011 Ann Oncol). Harmless advice, but not an evidence-based CRC statement.
  - **Suggested fix**: "Reaching the recommended amount matters most..."

Verified highlights: ACS 2020: 2½ to 3 cups of vegetables and 1½ to 2 cups of fruit a day. NCI PDQ "not known" statement confirmed. The screening disclaimer is present.

---

### gut-microbiome-colon-health

Verdict: Minor issues
Claims checked: 12

- **Severity**: Important
  - **Where**: gut-microbiome-colon-health.mdx:42, "a fiber supplement can help"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Read in context (a section on fiber feeding protective bacteria and lowering polyp/cancer risk, with an affiliate link to fiber-supplement reviews), this implies supplements carry the same colon benefit. Fiber-supplement RCTs did not reduce adenoma recurrence (wheat bran, Alberts 2000), and psyllium was linked to more recurrence (Bonithon-Kopp 2000, PMID 11073017, OR 1.67). The site's own fiber article says supplements have not reduced polyps.
  - **Suggested fix**: "If you are not getting enough fiber from food, a fiber supplement can help with regularity, but supplements have not been shown to prevent polyps, and food sources also provide..."

- **Severity**: Minor
  - **Where**: gut-microbiome-colon-health.mdx:50, "Diet and screening are still the most proven tools"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Screening has RCT-proven incidence and mortality reduction. Diet's benefit is observational (NCI "not known"). Pairing them as equally "proven" overstates diet.
  - **Suggested fix**: "Screening is the proven tool; a fiber-rich diet is a reasonable addition."

Verified highlights: Most gut microbes live in the colon and help digest food (NIDDK). Butyrate feeds colonocytes. F. nucleatum is enriched in CRC and adheres via FadA (well established). Enterotoxigenic B. fragilis and colibactin-producing pks+ E. coli are implicated; the pks+ E. coli mutational signature was shown in human CRC genomes (Pleguezuelos-Manzano 2020 Nature, PMID 32106218), so "being investigated" is accurate and appropriately cautious. ACS: fiber supports gut bacteria that may lower risk. Probiotic statement (not proven for CRC prevention) and the immunocompromised caution are appropriate.

---

### mediterranean-diet-colorectal-cancer

Verdict: Minor issues
Claims checked: 12

- **Severity**: Minor
  - **Where**: mediterranean-diet-colorectal-cancer.mdx:19, "lower rates of colorectal cancer and colon polyps in many large population studies"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: CRC: highest vs lowest adherence RR about 0.82 to 0.84 in observational meta-analyses (Schwingshackl 2017, PMID 28954418; Ungvari 2025 GeroScience, PMID 39090501), with high heterogeneity and some null cohorts. Polyps: evidence is a few smaller, mostly cross-sectional or case-control studies, not "many large" studies. No RCT has a CRC endpoint.
  - **Suggested fix**: "...lower rates of colorectal cancer in many large population studies, and of polyps in a few smaller ones."

- **Severity**: Minor
  - **Where**: mediterranean-diet-colorectal-cancer.mdx:19-33 (hero image shows wine)
  - **Status**: PARTIALLY TRUE (omission)
  - **Evidence**: The traditional pattern includes moderate wine (the Harvard source and the hero image both show it), but alcohol raises CRC risk (IARC Group 1; site's own alcohol article). Readers may take wine as part of a "protective" diet.
  - **Suggested fix**: Add: "The traditional diet often includes wine, but alcohol raises colorectal cancer risk, so there is no need to add it."

Verified highlights: The food-pattern description matches Harvard and ACS. ACS links a mostly plant-based pattern with fish or poultry and little red or processed meat to lower cancer risk. The mechanisms (fiber/SCFA, lower red meat, weight) are stated as "may." The screening disclaimer is present.

---

### red-meat-processed-meat-colon-cancer

Verdict: Needs correction
Claims checked: 15

- **Severity**: Important
  - **Where**: red-meat-processed-meat-colon-cancer.mdx:39, "about one hot dog or two slices of bacon"
  - **Status**: FALSE / UNSUPPORTED BY CITED SOURCE
  - **Evidence**: The IARC 2015 release states 18% higher CRC risk per 50 g/day of processed meat (figure correct) but gives no food equivalents. One hot dog (about 45 to 57 g) is about right. Two slices of cooked bacon weigh about 15 to 20 g, roughly a third of 50 g; 50 g is about 4 to 6 cooked slices (commonly quoted as "about four strips"). The example understates the exposure tied to the 18% figure about threefold.
  - **Suggested fix**: "...about one hot dog, a few slices of ham, or four to five strips of bacon..."

- **Severity**: Minor
  - **Where**: red-meat-processed-meat-colon-cancer.mdx:39, "the association is smaller but still consistent across large population studies"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: IARC rated the human evidence for red meat "limited" (hence Group 2A, "probably"). Its estimate was 17% higher risk per 100 g/day if causal. WCRF CUP: "probable," RR about 1.12 per 100 g/day. "Consistent" overstates it.
  - **Suggested fix**: "For red meat, the link is weaker: IARC estimated about 17% higher risk per 100 g a day, if the link is causal."

- **Severity**: Minor
  - **Where**: red-meat-processed-meat-colon-cancer.mdx:3 (dek), "major health bodies call it a cause"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: True for processed meat (IARC Group 1, WCRF convincing). For red meat, IARC says "probably," and the body text (line 19) says so correctly.
  - **Suggested fix**: "...strong enough that major health bodies call processed meat a cause, and red meat a probable one."

- **Severity**: Minor
  - **Where**: red-meat-processed-meat-colon-cancer.mdx:46, "High saturated fat content may promote..."
  - **Status**: UNVERIFIED
  - **Evidence**: IARC's mechanistic evidence centered on haem iron, N-nitroso compounds, HCAs and PAHs. WCRF found no conclusion for fat intake and CRC. Hedged with "may," but weak.
  - **Suggested fix**: Delete the bullet, or say "Some researchers have also proposed a role for saturated fat, but the evidence is weak."

Verified highlights: IARC Group 1 for processed meat and Group 2A for red meat, with CRC the main site. 18% per 50 g/day processed meat. Definitions of red and processed meat. Haem, nitrite/N-nitroso, HCA/PAH mechanisms. High-temperature cooking produces more HCAs/PAHs. ACS/AICR advice to limit red meat and avoid or minimize processed meat. The screening disclaimer is present.

---

### sleep-stress-digestive-health

Verdict: Minor issues
Claims checked: 12

- **Severity**: Minor
  - **Where**: sleep-stress-digestive-health.mdx:29, "Higher cortisol and insulin levels, both of which are linked to higher colorectal cancer risk"
  - **Status**: UNVERIFIED (cortisol) / PARTIALLY TRUE (insulin)
  - **Evidence**: Hyperinsulinemia (C-peptide) is linked to CRC in cohorts and Mendelian-randomization work. There is no established link between cortisol and CRC risk. The cited Harvard sleep page (fetched) links poor sleep to insulin resistance and mentions cortisol and blood glucose, but says nothing about cancer.
  - **Suggested fix**: "Higher cortisol and reduced insulin sensitivity; high insulin levels are linked to higher colorectal cancer risk."

- **Severity**: Minor
  - **Where**: sleep-stress-digestive-health.mdx:25-26, "Slower gut transit time" / "More intestinal permeability"
  - **Status**: UNSUPPORTED BY CITED SOURCE
  - **Evidence**: None of the three cited sources supports these. Human data on sleep loss and colonic transit or permeability are sparse and inconsistent (mostly small studies, shift-work data and animal work).
  - **Suggested fix**: "Changes in bowel habits (some people get constipated, others loose stools)" and "possibly a 'leakier' gut lining, mainly shown in animal studies."

Verified highlights: 7 or more hours of sleep is the AASM/SRS consensus, as cited on the Harvard page (fetched). Stress worsening IBS, bowel habit, bloating and dyspepsia symptoms is well established. The article correctly says there is no strong direct evidence that sleep or stress changes alter CRC risk. Advising medical review for sleep apnea, depression and anxiety is appropriate.

---

### weight-insulin-colon-cancer

Verdict: Needs correction
Claims checked: 13

- **Severity**: Important
  - **Where**: weight-insulin-colon-cancer.mdx:41, "5% to 10% ... lower the risk of several cancers, including colorectal cancer"
  - **Status**: UNSUPPORTED BY CITED SOURCE / PARTIALLY TRUE
  - **Evidence**: A 5 to 10% loss improves insulin sensitivity (DPP, Look AHEAD), but no study shows that modest weight loss lowers CRC. In Look AHEAD, intensive lifestyle intervention producing roughly this loss did not significantly reduce obesity-related cancers (HR 0.84, 0.68 to 1.04) or total cancer (Yeh 2020 Obesity, PMID 32841523). The CRC reductions in observational meta-analyses come from bariatric surgery, i.e., large weight loss (Wilson 2023, PMID 37047163: CRC RR 0.63; Clapp 2022 BJS, PMID 36259310: OR 0.64). Those are observational, and some earlier Swedish data suggested higher risk. NCI's obesity fact sheet describes the weight-loss evidence as largely observational.
  - **Suggested fix**: "Losing 5% to 10% of body weight improves insulin sensitivity and inflammation. Whether it lowers colorectal cancer risk is not yet known, though people who lose large amounts of weight after obesity surgery have lower rates in observational studies."

- **Severity**: Minor
  - **Where**: weight-insulin-colon-cancer.mdx:37, "High insulin levels directly promote the growth of abnormal cells in the colon lining."
  - **Status**: PARTIALLY TRUE (stated as established)
  - **Evidence**: Supported by mechanistic data, C-peptide cohorts and MR studies of fasting insulin, but not proven in humans. No glucose-lowering therapy has been shown in trials to reduce CRC. Type 2 diabetes is linked to about 20 to 30% higher CRC risk, partly independent of BMI (that part is fine).
  - **Suggested fix**: "High insulin levels may promote the growth of abnormal cells in the colon lining."

- **Severity**: Minor
  - **Where**: weight-insulin-colon-cancer.mdx:54, "Small, sustained improvements ... can reduce colorectal cancer risk"
  - **Status**: UNVERIFIED (causal wording)
  - **Evidence**: The same issue as line 41. The associations are observational.
  - **Suggested fix**: "...are linked to lower colorectal cancer risk and improve overall health."

Verified highlights: NCI PDQ (fetched): obesity is linked to higher CRC incidence and death. WCRF: body fatness is a "convincing" cause. Waist circumference and central adiposity are independently associated. Obesity is linked to adenomas. Insulin/IGF and adipokine mechanisms are fine as lay simplification. Diabetes raises CRC risk. The screening disclaimer is present.

---

### Sources consulted (PubMed IDs)
23001243 (Gong 2012 pooled smoking, full text), 32773458 (Botteri 2020), 9887161 (Baron 1999), 26465985 (Baron 2015), 27182169 (Bonovas 2016), 29496722 (Crockett 2019 serrated), 29912394 (McCullough 2019), 32062040 (VITAL vitamin D adenoma), 31750855 (VITAL omega-3 adenoma), 11073017 (ECP psyllium/calcium), 32778876 (ASPREE cancer 2021), 41609798 (ASPREE-XT 2026), 32534647 (CAPP2 2020), 42425127 (CaPP3 2026), 42717387 (CaPP review 2026), 28954418 and 39090501 (Mediterranean meta-analyses), 37047163, 36259310, 37178403 (bariatric surgery and cancer), 32841523 (Look AHEAD cancer), 36854652 and 27510511 (activity dose-response), 32106218 (pks+ E. coli signature).
Web pages fetched: cancer.gov colorectal prevention PDQ (patient), cancer.gov vitamin D fact sheet, Harvard Nutrition Source anti-inflammatory diet, whole grains, sleep. Not fetched: mayoclinic.org, cdc.gov, ods.od.nih.gov (403 policy); IARC and WCRF PDFs downloaded but not text-extractable here.

---

## Hub review: colon-cleansing and product-reviews hubs

Reviewer stance: gastroenterologist / pharmacology. Read-only review; no project files edited.
Date: 2026-11-28. 11 articles reviewed.

Sources checked directly this session:
- NCCIH "Detoxes and Cleanses" page (fetched; last updated March 2025)
- AGA/ACG 2023 CIC guideline full text, PMC10542656 (fetched and searched)
- NCI Colorectal Cancer Prevention PDQ, patient version (fetched; updated May 2025)
- NCI Vitamin D and Cancer fact sheet (fetched; reviewed May 2023)
- PubMed records: 34074830, 30346317, 30239559, 11073017, 29496722, 19724266, 6283354, 7420666, 32531291, 34003176, 35939577, 38828931
- Not fetched (they block scripts): Mayo Clinic, ODS (ods.od.nih.gov), CDC/HHS. ASGE page fetch failed (connection reset). For these I relied on clinical knowledge and say so.

No Critical issues found. Four Important issues: three articles leave out trial evidence that matters to a polyp audience (calcium, fiber, psyllium), and one overstates the bone benefit of vitamin D. The rest are Minor.

---

### colon-hydrotherapy-risks
Verdict: Minor issues
Claims checked: 12

- **Severity**: Minor
  - **Where**: content/colon-cleansing/colon-hydrotherapy-risks.mdx:44 "Gentle stool softeners or osmotic laxatives if needed"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The AGA/ACG 2023 CIC guideline (PMC10542656) strongly recommends PEG (moderate certainty). It makes no recommendation for docusate and notes "a paucity of data" for it. The site's own stool-softener page says the same. Putting stool softeners first sends readers to the weaker option.
  - **Suggested fix**: "An osmotic laxative such as polyethylene glycol if needed (stool softeners have weaker evidence)."

Verified highlights: NCCIH does describe "limited clinical evidence validating colonic irrigation" and warns of possibly serious side effects (fetched). Infection from contaminated equipment is documented: a Colorado clinic outbreak caused 36 amebiasis cases, 10 colectomies and 6 deaths (Istre, NEJM 1982, PMID 6283354). A systematic review found no rigorous trials showing benefit and many case reports of harm (Acosta & Cash, Am J Gastroenterol 2009, PMID 19756012 / 19724266). Perforation, electrolyte disturbance and dehydration are consistent with case literature. The contraindication list is appropriate. "Not FDA-approved for health or disease prevention" is accurate: devices for general well-being are Class III with no approvals; Class II clearance covers only medical uses such as cleansing before radiologic or endoscopic exams.

---

### colonoscopy-prep-vs-cleanse
Verdict: Minor issues
Claims checked: 10

- **Severity**: Minor
  - **Where**: content/colon-cleansing/colonoscopy-prep-vs-cleanse.mdx:20 "usually osmotic laxatives such as polyethylene glycol, or prescription kits"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Suprep and Sutab are osmotic sulfate preps. Clenpiq is sodium picosulfate (a stimulant) plus magnesium citrate (osmotic). Large-volume PEG-electrolyte preps (GoLytely and similar) are themselves prescription. The sentence suggests PEG is the non-prescription option and that all kits work the same way.
  - **Suggested fix**: "Preps are prescription laxative regimens, such as polyethylene glycol–electrolyte solutions, sulfate-based kits (Suprep, Sutab), or sodium picosulfate (Clenpiq)."
- **Severity**: Minor
  - **Where**: :33 "Usually low when instructions are followed"
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: True for most patients. However, electrolyte disturbance (hyponatremia, hypokalemia) and kidney injury occur, mainly with sodium-phosphate preps. These carry an FDA boxed warning for acute phosphate nephropathy. The FDA has also warned about overdosing on OTC sodium-phosphate products. Older adults and people with kidney disease, heart failure or on diuretics or ACE inhibitors are at higher risk.
  - **Suggested fix**: Add: "Tell your doctor if you have kidney or heart disease or take diuretics; they will choose a prep that is safe for you."

Verified highlights: An adequate prep is necessary for adenoma detection (consistent with ASGE/USMSTF bowel-prep guidance; the ASGE page itself was not fetched). The NCCIH quote about serious side effects was checked against the page. "A cleanse cannot replace a prescribed prep" is correct and safety-relevant. The prevention list (screening, diet, exercise, not smoking, healthy weight) is accurate.

---

### do-colon-cleanses-work
Verdict: Minor issues
Claims checked: 22

- **Severity**: Minor
  - **Where**: content/colon-cleansing/do-colon-cleanses-work.mdx:31 "coffee enemas have been linked to many deaths"
  - **Status**: UNVERIFIED (Mayo not fetched) / likely overstated
  - **Evidence**: The primary literature describes a small number of deaths. Eisele & Reay (JAMA 1980, PMID 7420666) reported deaths from electrolyte depletion. Later case reports cover sepsis (for example C. septicum, PMID 31312601), colitis and burns. "Many" overstates what is documented, unless Mayo's current page uses that exact word.
  - **Suggested fix**: Check Mayo's wording. Otherwise: "coffee enemas have been linked to several deaths and to serious infections and electrolyte problems."
- **Severity**: Minor
  - **Where**: :31 "they empty the colon with a small amount of liquid"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: A small-volume enema reaches the rectum and sigmoid/left colon, not the whole colon.
  - **Suggested fix**: "they empty the lower part of the colon (the rectum and the end of the colon) with a small amount of liquid."
- **Severity**: Minor
  - **Where**: :68 "gentle, short-term stool softener or osmotic laxative only when needed"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Same as the hydrotherapy page: the AGA/ACG 2023 guideline makes a strong recommendation for PEG and no recommendation for docusate (PMC10542656).
  - **Suggested fix**: List the osmotic laxative first and note that stool softeners have weak evidence.

Verified highlights: All NCCIH attributions match the fetched page word for word in substance. These cover the 2015 review (no compelling research on detox diets for weight or toxins), the 2017 review (early weight loss, then regain), the absence of long-term studies, and the higher-risk groups (GI disease, colon surgery, severe hemorrhoids, kidney and heart disease). They also cover unpasteurized juice, electrolyte imbalance from water and herbal tea without food, FDA/FTC actions, and laxatives causing diarrhea, dehydration and malabsorption. The NIDDK description of colon function and the NIDDK constipation advice are accurate. The Mayo side-effect list matches clinical knowledge (not fetched).

---

### natural-ways-to-stay-regular
Verdict: Minor issues
Claims checked: 18

- **Severity**: Minor
  - **Where**: content/colon-cleansing/natural-ways-to-stay-regular.mdx:29 "recommend 25 to 34 grams a day"
  - **Status**: PARTIALLY TRUE (Mayo not fetched)
  - **Evidence**: The Dietary Guidelines for Americans 2020–2025 set fiber at 14 g per 1,000 kcal. For adults that runs from 22.4 g (women 51+) to 33.6 g (men 19–30), so 22 to 34 g. The site's fiber-supplements FAQ (best-fiber-supplements.mdx:96) uses the IOM figures, 25 to 38 g, so the two pages disagree. The AGA/ACG 2023 guideline adds that there is "generally no benefit to increasing total fiber intake over 25–30 g".
  - **Suggested fix**: Use one figure site-wide, for example "about 22 to 34 grams a day for adults, depending on age and sex (Dietary Guidelines)", and match the fiber-supplements FAQ to it.
- **Severity**: Minor
  - **Where**: :41 "average healthy adult gets enough from about 2.7 to 3.7 liters"
  - **Status**: PARTIALLY TRUE (Mayo not fetched)
  - **Evidence**: The figures are the National Academies' adequate intakes: about 2.7 L for women and 3.7 L for men, with about 20% coming from food. They are a split by sex, not a range for an "average adult", and they come from the National Academies rather than "some studies".
  - **Suggested fix**: "about 2.7 liters (11.5 cups) a day for women and 3.7 liters (15.5 cups) for men, from all drinks and food."
- **Severity**: Minor
  - **Where**: :51 "Even a 10-minute walk after a meal can encourage a bowel movement"
  - **Status**: UNSUPPORTED BY CITED SOURCE
  - **Evidence**: None of the cited sources gives this specific claim. Trials of exercise in constipation are small and mixed.
  - **Suggested fix**: "Regular activity, even a short daily walk, may help some people."
- **Severity**: Minor
  - **Where**: :70 "a short course of a stool softener or osmotic laxative is reasonable"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The AGA/ACG 2023 guideline recommends PEG and suggests fiber (PMC10542656). It issued no recommendation for docusate, which has little trial data.
  - **Suggested fix**: "an osmotic laxative such as polyethylene glycol is the best-supported option; stool softeners have weaker evidence."
- **Severity**: Minor
  - **Where**: :74 "bleeding from the rectum, blood in your stool, or continuing pain"
  - **Status**: PARTIALLY TRUE (incomplete alarm features)
  - **Evidence**: On a colorectal-cancer site, the standard red flags also include a new change in bowel habit at age 45 or older, iron-deficiency anemia, unintended weight loss (already in the callout), a family history of colorectal cancer, and vomiting or being unable to pass gas (possible obstruction).
  - **Suggested fix**: Add "a new change in bowel habits after age 45, anemia, or a family history of colorectal cancer".

Verified highlights: Chey et al. 2021 (PMID 34074830) is correctly described. Seventy-nine adults with chronic constipation were partially randomized, in parallel groups, to 2 green kiwifruit a day, 100 g prunes or 12 g psyllium for 4 weeks. CSBMs rose in all three arms, and adverse events were fewest with kiwifruit. Readers might take "for four weeks each" to mean a crossover design, but it is acceptable. The advice to add fiber gradually with more fluid, and that water helps mainly when intake is low, is accurate. The fermented-food evidence is fairly called mixed. The bathroom-routine advice (gastrocolic reflex after breakfast, not ignoring the urge) is standard. The NIDDK advice to see a doctor is accurate. The fluid-restriction caveat in the callout is good.

---

### best-calcium-supplements
Verdict: Needs correction (one Important omission)
Claims checked: 16

- **Severity**: Important
  - **Where**: content/product-reviews/best-calcium-supplements.mdx:21 "trials of calcium supplements have had mixed results"
  - **Status**: PARTIALLY TRUE (missing polyp-specific harm signal)
  - **Evidence**: The most relevant trial for this audience is the Vitamin D/Calcium Polyp Prevention Study (people with prior adenomas). Calcium 1,200 mg/day did not significantly reduce adenoma recurrence (Baron, NEJM 2015). In later follow-up, calcium alone (aRR 2.65) and calcium plus D3 (aRR 3.81) were associated with more sessile serrated polyps 6–10 years after starting (Crockett, Gut 2019, PMID 29496722). That was a secondary, observational-phase finding, not proof. Even so, a gastroenterologist would expect a polyp site to mention it, especially to readers with a history of serrated polyps. The NCI quote itself ("It is not known if taking calcium supplements lowers the risk") was checked against the PDQ page and is accurate.
  - **Suggested fix**: Add: "In one large trial in people with prior polyps, calcium supplements did not reduce new adenomas, and a later analysis found more serrated polyps in people who had taken calcium. If you have had polyps, ask your gastroenterologist before starting calcium."
- **Severity**: Minor
  - **Where**: :25 "often gentler for people with low stomach acid"
  - **Status**: PARTIALLY TRUE (imprecise)
  - **Evidence**: Calcium citrate is better absorbed, not gentler, when stomach acid is low (achlorhydria, PPIs, H2 blockers, gastric bypass). Citrate does tend to cause less gas and constipation than carbonate, a separate point the article makes correctly at :59.
  - **Suggested fix**: "is better absorbed than carbonate in people with low stomach acid, such as those taking acid-reducing medication."
- **Severity**: Minor
  - **Where**: :26 "Most supplements provide 500 to 600 mg per dose"
  - **Status**: PARTIALLY TRUE (imprecise)
  - **Evidence**: The figure that matters is elemental calcium. Carbonate is about 40% elemental and citrate about 21%, and Citracal Petites give roughly 200 mg per caplet. Readers comparing labels need the word "elemental".
  - **Suggested fix**: "Check the amount of elemental calcium per serving (usually 500–600 mg for a full serving; smaller pills provide less)."
- **Severity**: Minor
  - **Where**: :72-73 disclaimer (interactions and kidney stones)
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: Kidney stones are confirmed: the WHI calcium+D arm had about 17% more stones (Jackson, NEJM 2006). Not mentioned: the unresolved question of whether supplemental calcium, unlike dietary calcium, raises cardiovascular risk (Bolland meta-analyses; inconsistent data). Also missing: separate calcium from levothyroxine and from tetracycline or fluoroquinolone antibiotics by about 4 hours and 2 hours respectively, and hypercalcemia risk with thiazide diuretics.
  - **Suggested fix**: Add "take it at least 4 hours apart from thyroid medicine and 2 hours from some antibiotics" and "food sources are preferred partly because the effect of supplements on heart risk is debated."

Verified highlights: NCI PDQ wording was fetched and matches. Carbonate needs acid and food, and citrate can be taken without food: correct. Absorption is better in doses of 500 mg or less: correct. The RDA of 1,000–1,200 mg and the UL of 2,500 mg (ages 19–50) and 2,000 mg (51+) are correct (ODS not fetched; matches IOM 2011). The interaction list (thyroid hormone, antibiotics, iron) is correct. The product `details` (citrate or carbonate, with D3, take carbonate with meals, smaller Petites) are medically consistent.

---

### best-fiber-supplements
Verdict: Needs correction (one Important omission)
Claims checked: 14

- **Severity**: Important
  - **Where**: content/product-reviews/best-fiber-supplements.mdx:88 "supplements alone have not been proven to prevent polyps or cancer"
  - **Status**: PARTIALLY TRUE (understates trial evidence)
  - **Evidence**: The trial evidence on fiber supplements and polyps does not just lack benefit; it includes a harm signal. In the European Cancer Prevention Organisation RCT, 665 people with prior adenomas took 3.5 g/day ispaghula (psyllium) husk. Adenoma recurrence was higher than with placebo (29.3% vs 20.2%; adjusted OR 1.67, 95% CI 1.01–2.76) (Bonithon-Kopp, Lancet 2000, PMID 11073017). The wheat-bran trial (Alberts, NEJM 2000) showed no effect. This is a single trial with a borderline result. Still, a polyp site that features psyllium should not leave it out.
  - **Suggested fix**: "No. Trials of fiber supplements in people with prior polyps found no benefit, and one trial of psyllium found slightly more polyps came back. Fiber from food, not supplements, is linked to lower risk. A supplement is not a substitute for screening."
- **Severity**: Minor
  - **Where**: :45-49 and :78-82 (safety guidance)
  - **Status**: PARTIALLY TRUE (missing caveat)
  - **Evidence**: Bulk-forming laxative labels (FDA, 21 CFR 201.319) warn that the product can swell and block the throat or esophagus if taken without enough fluid. They also tell users to take other drugs at least 2 hours before or after. The page names swallowing difficulty but not the choking mechanism, and it does not mention spacing other medicines.
  - **Suggested fix**: Add: "Take each dose with a full glass (8 oz) of fluid; too little fluid can cause choking. Take other medicines at least 2 hours before or after."
- **Severity**: Minor
  - **Where**: :96 "Most adults need 25-38 grams of total fiber"
  - **Status**: PARTIALLY TRUE (inconsistent with site)
  - **Evidence**: The IOM AI is 25 g for women and 38 g for men (ages 50 and under), and 21 g and 30 g over 50. The natural-ways page uses the Dietary Guidelines figure of 25–34 g, so the site gives two different ranges.
  - **Suggested fix**: Use one range site-wide (see natural-ways-to-stay-regular).

Verified highlights: The claim that "only psyllium appears effective" among the fiber supplements reviewed is confirmed in the guideline text (PMC10542656, Recommendation 1 implementation considerations; "very limited and uncertain data on bran and inulin"). The guideline found no eligible methylcellulose trials. The fiber recommendation is conditional, low certainty. Psyllium's modest LDL effect is confirmed (Jovanovski 2018, PMID 30239559). Methylcellulose (non-fermentable, less gas) and inulin (fermentable, more gas) are characterized correctly. The MedlinePlus advice to add fiber slowly is accurate. Product `details` are sensible.

---

### best-probiotics-colon-health
Verdict: Minor issues
Claims checked: 13

- **Severity**: Minor
  - **Where**: content/product-reviews/best-probiotics-colon-health.mdx:17 "such as lowering the risk of *C. difficile* infection"
  - **Status**: PARTIALLY TRUE (needs context)
  - **Evidence**: The AGA 2020 guideline (Su, Gastroenterology 2020, PMID 32531291) gives a conditional suggestion, on low-quality evidence, for specific strains only. These are S. boulardii, the 2-strain L. acidophilus CL1285 + L. casei LBC80R, and specific 3- and 4-strain combinations. None of the four products in the table contains those strains. The ACG 2021 C. difficile guideline (Kelly, PMID 34003176) recommends against probiotics for primary prevention. A reader could buy Culturelle believing the AGA backs it for C. diff.
  - **Suggested fix**: "...such as lowering the risk of C. difficile infection with a few specific strains (none of the products below), a conditional suggestion that other guidelines do not share."
- **Severity**: Minor
  - **Where**: :55 "the results have been mixed"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: Acceptable. For precision: meta-analyses suggest LGG reduces antibiotic-associated diarrhea in children, while two large 2018 NEJM RCTs of LGG in pediatric acute gastroenteritis were negative. The AGA recommends against probiotics for children with acute gastroenteritis in the US and Canada.
  - **Suggested fix**: Optional; current wording is not misleading.

Verified highlights: The AGA 2020 IBS position (probiotics only within a clinical trial) is correct. The guideline does not support probiotics for prevention of CRC or polyps, and no probiotic is proven to prevent CRC: correct. Supplements need no FDA premarket approval (NCCIH): correct. Strain specificity and the lack of evidence that more CFU or more strains work better are correct. The product `details` (LGG at 10 billion CFU; B. infantis 35624) are correct. The immunocompromised / critically ill / central-line caution is appropriate (bacteremia and fungemia case reports).

---

### best-psyllium-supplements
Verdict: Needs correction (one Important omission)
Claims checked: 12

- **Severity**: Important
  - **Where**: content/product-reviews/best-psyllium-supplements.mdx:21 "the fiber supplement with the most evidence behind it"
  - **Status**: PARTIALLY TRUE (missing polyp-specific evidence)
  - **Evidence**: The constipation evidence is correct, but this is a polyp site. The only RCT of psyllium in people with prior adenomas found more recurrence with 3.5 g/day ispaghula than with placebo (adjusted OR 1.67, 95% CI 1.01–2.76; Bonithon-Kopp, Lancet 2000, PMID 11073017). The effect was stronger in people with high dietary calcium. It is one borderline trial, but readers who have had polyps should be told.
  - **Suggested fix**: Add one sentence: "Psyllium helps regularity, but it does not prevent polyps; in one trial in people with prior polyps, slightly more polyps came back on psyllium than on placebo. If you have had polyps, mention it to your gastroenterologist."
- **Severity**: Minor
  - **Where**: :72 "it can interact with some medications"
  - **Status**: PARTIALLY TRUE (missing actionable caveat)
  - **Evidence**: The psyllium label tells users to take it at least 2 hours before or after other drugs, because it can reduce absorption of, for example, lithium, carbamazepine, digoxin and levothyroxine. It can also lower glucose, so diabetes medicines may need adjusting. The page gives no practical guidance.
  - **Suggested fix**: "Take other medicines at least 2 hours before or after psyllium, and tell your doctor if you take diabetes medicine."
- **Severity**: Minor
  - **Where**: :28 and :69 (fluid instructions)
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The full-glass instruction is right. The FDA-mandated warning explains why: too little fluid can cause choking or esophageal obstruction. Readers who use capsules or whole husks especially need that reason.
  - **Suggested fix**: Add "too little liquid can make it swell and cause choking."

Verified highlights: The guideline attribution ("only psyllium appears to be effective") is confirmed in PMC10542656. The LDL lowering is confirmed: about 0.33 mmol/L at about 10 g/day (PMID 30239559). Metamucil Sugar-Free contains aspartame, and the phenylketonuria note is correct. Starting at half dose with at least 8 oz of fluid is sensible (the guideline notes standard doses are taken with 8–10 oz). The obstruction and dysphagia contraindications are present.

---

### best-stool-softeners
Verdict: Minor issues
Claims checked: 15

- **Severity**: Minor
  - **Where**: content/product-reviews/best-stool-softeners.mdx:74-75 "Long-term use can mask underlying conditions or lead to dependence"
  - **Status**: PARTIALLY TRUE / OUTDATED
  - **Evidence**: The fear that laxatives cause dependence or a "cathartic colon" is largely not supported by modern data (Müller-Lissner et al., Am J Gastroenterol 2005, "Myths and misconceptions about chronic constipation"). The AGA/ACG 2023 guideline notes that PEG response is durable over 6 months. It also says long-term bisacodyl or senna use "is probably appropriate", though data are limited. The one-week limit is right as label-based self-care advice, but "dependence" may scare people with chronic constipation away from appropriate long-term PEG.
  - **Suggested fix**: "...unless the label says otherwise. Constipation that needs more than a week of treatment should be checked by a doctor, who may recommend longer-term use."
- **Severity**: Minor
  - **Where**: :66 "not as a daily routine"
  - **Status**: PARTIALLY TRUE
  - **Evidence**: The guideline defines short-term use as daily use for 4 weeks or less and calls long-term use "probably appropriate" while data accrue. "Not as a daily routine" is stricter than the guideline, though it is reasonable advice for unsupervised OTC use.
  - **Suggested fix**: "...for short-term or occasional use unless a doctor advises otherwise."

Verified highlights: All guideline attributions were checked in PMC10542656. PEG has a strong recommendation (moderate certainty) and fiber a conditional suggestion (low certainty). Docusate was among the interventions considered, no recommendation was made, and the panel noted "a paucity of data". Bisacodyl/sodium picosulfate is recommended (strong, moderate certainty) for short-term or rescue use. Docusate acts in 12–72 hours (label). The MiraLAX 7-day label limit is correct. PEG 3350 is used in some bowel preps. Docusate's weak evidence for established constipation is consistent with negative RCTs, for example in hospice patients. The product `details` are accurate. The red flags are appropriate.

---

### best-toilet-stools
Verdict: Accurate
Claims checked: 8

No issues.

Verified highlights: Modi et al. 2019 (PMID 30346317) is described accurately. It was a prospective, non-randomized crossover study in 52 volunteers (mean age 29) with 2 weeks without and 2 weeks with the device. It found less straining (OR 0.23), a greater sense of complete emptying (OR 3.64) and shorter bowel movements. The article's limits ("small", "healthy volunteers", "cannot show that a stool treats either") are appropriately cautious. The anorectal-angle and puborectalis explanation matches the physiology literature. The low-risk framing and the disclaimer are appropriate. Optional, not an error: older or unsteady users should make sure the stool is stable to avoid falls.

---

### best-vitamin-d-supplements
Verdict: Needs correction (one Important issue)
Claims checked: 14

- **Severity**: Important
  - **Where**: content/product-reviews/best-vitamin-d-supplements.mdx:23 "Vitamin D still matters for bone health, so this page is about choosing a supplement for that reason"
  - **Status**: PARTIALLY TRUE (overstated benefit of supplementation)
  - **Evidence**: Vitamin D matters for bone, but supplements do not improve bone outcomes in people who are not deficient. In VITAL, 2,000 IU/day of D3 did not reduce total, nonvertebral or hip fractures in 25,871 generally healthy adults, with no effect modification by baseline 25(OH)D (LeBoff, NEJM 2022, PMID 35939577). The Endocrine Society 2024 guideline (Demay, PMID 38828931) suggests against empiric supplementation above the DRI in healthy adults under 75. It suggests empiric supplementation for ages 75+, pregnancy, high-risk prediabetes and ages 1–18. The USPSTF likewise does not support vitamin D/calcium for primary fracture prevention in community-dwelling adults (2018 statement, PMID 29677309; I did not verify the status of the later update). Three of the four listed products are 2,000 IU, above the DRI, so the framing nudges healthy readers toward a dose with no shown bone benefit.
  - **Suggested fix**: "Vitamin D matters for bone health, but in large trials supplements did not prevent fractures in healthy adults who were not deficient. A supplement makes sense if your diet and sun exposure are low, you are 75 or older, or your doctor has found a deficiency or is treating osteoporosis. For most adults, 600–800 IU a day meets the recommended intake."
- **Severity**: Minor
  - **Where**: :73-77 disclaimer
  - **Status**: PARTIALLY TRUE (incomplete)
  - **Evidence**: Missing caution for people with conditions that raise calcium or vitamin D activity: sarcoidosis or other granulomatous disease, primary hyperparathyroidism, a history of calcium kidney stones, and thiazide diuretic use (hypercalcemia).
  - **Suggested fix**: Add "Ask your doctor first if you have sarcoidosis, a parathyroid problem, kidney stones or take a thiazide water pill."

Verified highlights: The NCI vitamin D fact sheet, fetched, confirms the randomized-trial claim. VITAL found no reduction in colorectal adenomas, serrated polyps or colorectal cancer. The Vitamin D/Calcium Polyp Prevention Study found no reduction in adenoma recurrence, and WHI found no effect on colorectal cancer. D3 raises 25(OH)D more and for longer than D2 (consistent with the Tripkovic 2012 meta-analysis). The RDA of 600 IU (800 IU over 70) and the UL of 4,000 IU are correct (ODS not fetched; matches IOM 2011). Toxicity with hypercalcemia and kidney damage at very high doses is correct. Counting vitamin D from multivitamins and calcium products is good advice. The product `details` (D3; 1,000 and 2,000 IU; under the UL) are accurate. "Ask whether a blood test makes sense" is consistent with the Endocrine Society's advice against routine testing.

---
