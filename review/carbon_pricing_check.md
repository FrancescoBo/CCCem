# Carbon pricing data check (6 Dec 2026)

Scope: `data/carbon_pricing.json` (20 schemes at start, 26 now). Method: every URL was opened with WebFetch (the shell has no web access; the tool often returns a stored copy, see `retrieved_at`), and facts were compared with the opened page or, where the page could not be opened, with WebSearch results from official or primary sources.

## URL check
- **Opened and checked against the claims (28):** the ICAP pages (EU 1159, China x3, Türkiye x2, Japan 1141, Korea, Viet Nam, Brazil 1248, California, Indonesia factsheet 104), S&P Global (EU reform, UK cement, India CCTS, Viet Nam), GOV.UK, Jones Day, Eurometal 44471, KPMG Switzerland, Cement Europe, Argus (Türkiye), RIETI, Global Cement 14975, OECD (page opens but the text received is only the navigation, so it is a weak source for CBAM; kept because it is the EU CBAM reference already cited in `reports`).
- **Dead or empty, removed:** Legal500 "ETS under Turkish law" (page exists but says "no content") from `tr-ets`.
- **Replaced:** EBRD "Low-carbon cement policy roadmap Kazakhstan" (intranet.ebrd.com, a 2016 internal "OFFICIAL USE" document) with the ICAP Kazakhstan ETS pages; Montenegro's single 2022 article with ICAP + IEA pages (the 2022 article stays as background); Eco-Business `zh-hans` URL with the English URL; ClimateIntegrate GX-ETS PDF (could not be opened, see below) with RIETI Arimura and METI documents; Columbia Mexico page kept, ICAP, World Bank and Carbon Pulse added.
- **Not opened in this session (kept, not shown to be dead):** the WebFetch tool asked for approval for new domains and the request went unanswered, so I stopped fetching. These URLs are therefore unverified: ceew.in (x2), cemnet.com (x2: Viet Nam, Australia), iisd.org (x2), ebrd (replaced), sars.gov.za, anthesisgroup.com, miningweekly.com, canada.ca, cbc.ca, pembina.org, ieta.org (x3), dcceew.gov.au, mediaoffice.abudhabi, ropesgray.com, climateintegrate (replaced), globalcement 18452, and the whole `reports` list except the OECD and RIETI pages, which were opened. WebSearch confirmed that focustaiwan.tw (Taiwan), eco-business.com (Taiwan) and carbonpricingdashboard.worldbank.org exist.
- Superseded by Round 2 below: the hosts were approved and the unverified list and the `reports` links were retried.

## Facts corrected
| scheme | change | why / source |
|---|---|---|
| eu-ets | Price note "~€88 at start of 2026" replaced by "about €79 (Dec-26, 17 Jul 2026)"; support text rewritten from the ICAP article (free allocation to 2040; 80/20 plan-conditional release from 2031; 15% reintroduced from 2028; phase-out to 2038; agreement targeted for end Q1 2027). The €6bn extra allocation and the €100bn Industrial Decarbonisation Bank were not found in any opened source: dropped from `support`, flagged in `notes`. |
| uk-ets | Added the UK-EU linking deal of 20 Nov 2026 (UK exempts EU/EEA/Swiss goods from 1 Jan 2027, EU exempts UK from 1 Jan 2028 pending legislation); first payments end May 2028; £50,000 registration threshold. | Eurometal, Jones Day, GOV.UK |
| me-ets | Start 2021 → 2020; cement is in the legal scope but **no cement plant operates in Montenegro**: new cement value `noplant`; level low → **prep**; `needsVerification` removed. | ICAP factsheet 113, IEA, Global Cement |
| cn-ets | Cement is covered from **2024 emissions** (not "from 2025"); 2024 allocation = verified emissions; CCER offsets 5%; indirect emissions excluded; CEA about RMB 95. | ICAP, Carbon Pulse, Yicai |
| tr-ets | Cement confirmed (Argus; threshold 50 kt); 2026 MRV only, 100% free allocation for 2027, surrender Nov 2028; "supplementary price tool" is a voluntary complementary price. | Argus, ICAP |
| jp-gx | Price corridor JPY 1,700-4,300 given for FY2026 (RIETI, METI) while ICAP quotes the 4,300 ceiling as the FY2027 limit: wording changed and the doubt logged. Cement not named in the sources opened. | RIETI, ICAP |
| kr-ets | Price note: KAU25 about KRW 26,000-30,000 in June 2026 (was "low, to verify"). | Asiae |
| vn-ets | "Auctions from 2029" not confirmed (ICAP says only "full implementation expected from 2029"); cap decision of 9 Feb 2026 (243.1 / 268.4 Mt); 110 entities incl. 51 cement plants; level low → **prep**. | ICAP, S&P |
| id-ets | "Cement from 2027" not supported: the ICAP factsheet gives no inclusion year for cement; key date removed. | ICAP |
| kz-ets | Output-based benchmarking; price about US$1/t; `needsVerification` removed. | ICAP |
| tw-fee | High-leakage cement pays on 20% of emissions (coefficient 0.2) in the first phase; 25 kt deduction only for ordinary payers; planned Taiwan CBAM pilot for cement from 2027 (MOENV). | Taipei Times, Focus Taiwan |
| us-ca | Price US$32.88 (Nov 2026 auction); "~90% free" removed because it is not in any opened source; linkage agreement with Washington and Québec (June 2026, secondary source). | CARB, EDF |
| au-sgm | Cost-containment ACCU price A$87.72 for 2026-27; baseline decline 4.9%/yr; 2026-27 review opened 7 Aug 2026. | CER, Fastmarkets, S&P |
| br-sbce | Cement is in Stage 1 from 2027 (MRV only); first surrender from the fifth year, so about 2031; "first auction 2031" and "Oct 2026 scope ordinance" not confirmed. | ICAP |
| mx-ets | Operational phase repeatedly delayed, now targeted for early 2027; cement is covered; `needsVerification` removed. | Carbon Pulse, ICAP, Fastmarkets |
| in-ccts | Added 490 obligated entities, cement target about 2-3%, price estimate US$5-10. The 2x penalty and the 17% easing come from CEEW pages not opened. | S&P |

## Schemes added from `toResearch`
New Zealand ETS, Washington Cap-and-Invest (`usStates`), Serbia GHG emissions tax + import tax, Ukraine carbon tax, Chile green tax, Colombia carbon tax. Chile, Colombia, New Zealand and Ukraine carry `needsVerification: true` (cement coverage or allocation rate not confirmed). Not added, with reasons, in `toResearch`: Bosnia and Herzegovina, North Macedonia, Albania, Thailand, Malaysia, Philippines, Singapore, Saudi Arabia, Egypt, Morocco; plus a list of countries not yet screened.

## Levels (final)
- **High (3):** EU+EEA, Switzerland, UK.
- **Medium (3):** Canada OBPS, California, Australia Safeguard.
- **Low (13):** China, Japan, Korea, India, Kazakhstan, Taiwan, South Africa, New Zealand, Washington, Serbia, Ukraine, Chile, Colombia.
- **In preparation (7):** Montenegro, Türkiye, Viet Nam, Indonesia, Brazil, Mexico, UAE.
- Choices where I picked the lower level, as instructed: Washington (high price but ~100% free allocation → low), New Zealand (allocation rate for cement not verified → low), Viet Nam and Montenegro (pilot / no cement plant → prep).
- `borderStatus` values are all within `in_force | scheduled | proposed | none`. Definition used for `proposed`: recommended or under official evaluation, not enacted (Taiwan, California, Australia).

## Open doubts
1. (Round 1, superseded by Round 2.) About 30 URLs and all `reports` links could not be opened.
2. (Round 1, settled in Round 2.) Japan: corridor FY2026 vs FY2027.
3. California and New Zealand: the actual free-allocation share for cement was not found.
4. South Africa, Canada, UAE: facts left as they were (SARS, canada.ca, CBC, Abu Dhabi pages not opened).
5. Kazakhstan/Ukraine/Chile/Colombia cement coverage rests on general scope descriptions.
6. (Round 1, added in Round 2.) The provisional EU deal of 12 Nov 2026 on free allowances.
7. `cement` now has a third value `noplant` (in scope, no operating plant) next to `yes` and `planned`.

## Round 2 (6 Dec 2026)
`data/projects.json` was not touched. Changes to `data/carbon_pricing.json` (`updated` = 2026-12-06):

### Data
| scheme | change | source |
|---|---|---|
| eu-ets | Added the provisional Council-Parliament deal of 12 Nov 2026: about 121 M extra free allowances for 2026-2030 on the heat/fuel fallback benchmarks (Commission had proposed about 88 M), 5 M set aside for highly exposed sectors, formal adoption pending; new key date. Added the Industrial Decarbonisation Bank (€100bn) and its first phase, the ETS Investment Booster (about €30bn, 400 M allowances, from 2028, first-come first-served), as proposal. Price note now EUA Dec-26 €84.87 (close 27 Nov 2026), €87.54 for 2 Dec (secondary). `border` now says the EU exemption for UK goods needs an amendment of the EU CBAM Regulation. | eunews, gasworld, ESG Today, S&P Global, Linklaters, Brussels Times, serbia-energy.eu |
| uk-ets | `border`, `notes` and key dates now separate **law** (Finance Act 2026 Part 5; first secondary regulations made July 2026; emissions and verification regulations laid 9 Sep 2026), **draft** (23 Nov 2026 text exempting EU/EEA/Swiss goods from 1 Jan 2027) and **announced** (link negotiations concluded 20 Nov 2026, not signed; link and EU exemption targeted for 1 Jan 2028). | Baker McKenzie, GOV.UK, Clifford Chance, CBAMguide |
| rs-tax | €4/t confirmed for both domestic emissions and imports. The 20% investment credit (cap 80% of the liability, 10 years from 2026) is described by KPMG as available to electricity producers only, so cement does not appear to qualify: `support` rewritten; import-tax relief for carbon price paid abroad added. | KPMG Serbia, IEA |
| jp-gx | Doubt settled: JPY 1,700-4,300 is the FY2026 corridor (METI Dec 2025, RIETI, IETA 14 May 2026, S&P); ICAP labels the ceiling "FY2027", which looks like an ICAP slip. | METI, RIETI, IETA, S&P |
| za-tax, in-ccts, ca-obps, id-ets | Notes rewritten: the SARS page is a draft policy paper (figures indicative); CEEW comment/467 only search-confirmed; Indonesia "cement from 2027" only appears in IISD. | |
| nz-ets, ua-tax, cl-tax, co-tax | `needsVerification` kept; `notes` now say exactly what is missing. Colombia: sources disagree on the rate (COP 29,070 vs 52,215 per t), shown in `priceNote`. | |

### Cement and the EU deal
Clinker has its own product benchmark (grey and white clinker, EUR-Lex 2026/1412), so the extra 121 M allowances for the heat/fuel fallback benchmarks do not directly raise clinker allocation. Cement is not named among the beneficiaries of the 5 M reserve. Level unchanged (high).

### URL check (retry)
All `reports` links and the previously unverified source URLs were retried. The ICAP Status Report 2026 (14 Apr 2026), the World Bank press release (19 May 2026; 29% of emissions covered) and the Carbon Pricing Dashboard (121 instruments) opened. Two pages return an error to WebFetch and were confirmed by WebSearch only: CEEW comment/467 and the Carbon Market Watch PDF. No source was replaced because it was dead.

### Map and table (index.html)
- Outer-perimeter outlines for border adjustments built with `topojson.merge` (`tools/build_cp_borders.js`, output `data/cp-borders.geo.json`): solid = in force or scheduled, dashed = proposed. Rebuild the file whenever the schemes or their `borderStatus` change.
- "In preparation" is hatched; the three levels use separated shades; hover and selection use separate non-interactive highlight layers (no clipping, no stuck tooltips).
- Table has 7 columns (jurisdiction, scheme, level, status, cement, border, price); a row click opens the side panel and scrolls to it on narrow screens; filters and sort kept.

### Open doubts
1. No EUA quote after 2 Dec found; 2 Dec value is secondary.
2. The €10bn figure for the EU deal is only in ESG Today and Ecohubmap.
3. Whether cement benefits from the 5 M reserve or from fallback sub-installations is not stated.
4. The EU exemption for UK goods needs a CBAM Regulation amendment; no proposal was found.
5. California: medium vs low unchanged (about 90% free, 100% IAF through 2030).
6. New Zealand: cement allocation share unconfirmed. Ukraine and Chile: cement coverage inferred. Colombia: rate conflict, fuel-only coverage.
7. The dark-mode ramp is inverted (high = lightest) to keep contrast.
8. EU and UK outlines are doubled on the Ireland/Northern Ireland border.
