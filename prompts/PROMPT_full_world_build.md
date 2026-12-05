# Task: build the full world dataset for the cement carbon-capture tracker

You are extending an existing static dashboard (GitHub Pages) that maps carbon-capture projects at cement plants. The page reads one file, `data/projects.json`. Your job is to turn the current sample (37 projects) into a complete, verified world dataset. Do not change `index.html` unless a field you add needs to be displayed; if so, change it minimally and say what you changed.

Attached / in the repo: `index.html`, `data/projects.json` (schema reference + 37 records), `data/world.geo.json`, `data/europe.geo.json`.

Work in English. Today's date is the date of your session; write `updated` accordingly.

---

## 1. Scope – what goes in

Include a project if ALL of these hold:

1. **Capture at a cement plant that produces clinker** (grey or white). Grinding-only plants: no. Lime-only plants: no (a shared cement + lime unit like Câmpulung: yes).
2. **Capture size ≥ 50,000 t CO₂/yr** (design or announced capacity). If only "x Mt over 10 years" is given, divide by 10 and say so in `capacityNote`. If the size is not disclosed but the project is clearly full-scale (e.g. a plant inside a CCS cluster), include it with `capacityMt: null` and explain.
3. **Fate**: storage (CCS), use (CCU), or both. All count; record which in `scope`.
4. **Status**: from "announced" onward, including paused and cancelled projects since 2020 (we want to track failures too).
5. Demonstration plants ≥ 50 kt/yr are included with `scale: "Demonstration"`; R&D-only plants with `scale: "Demonstration (R&D)"`.

Exclude, and list in `review/excluded.md` with the reason: pilots < 50 kt/yr, lime-only, product carbonation / mineralisation of concrete without stack capture, studies with no named plant, duplicates.

Keep every existing record id. Add new records with short lowercase ids (plant name, e.g. `hope`, `hualien`).

---

## 2. Record schema (one object per project in `projects`)

| field | type | rule |
|---|---|---|
| id | string | stable, lowercase, unique |
| name | string | project name as the owner uses it; if none, "<Plant> CCS" |
| company | string | operator (parent in brackets), JV partners with "+" |
| plant | string | plant / town, region if useful |
| country, region | string | region ∈ Europe, North America, Latin America, Asia, Middle East & Africa, Oceania |
| lat, lon | number | 2 decimals, the plant itself (Global Energy Monitor cement tracker / GEM wiki gives plant coordinates); add `"coordPrecision":"town"` if you could only place the town |
| program | string | main public programme, e.g. "EU Innovation Fund – IF24", "UK CCUS Track-1 (HyNet)", "US DOE IDP (cancelled)", "Private" |
| fundingM | number/null | public grant in EUR million only when stated (convert at the rate of the announcement date and say so in fundingNote) |
| fundingNote | string | all public support in words with original currency |
| scale | string | Commercial / Demonstration / Demonstration (R&D) |
| scope | string | "CCS", "CCU", "CCS + CCU", or "Capture (fate n/a)" |
| status | enum | see §3 |
| statusNote | string | 1–2 sentences: what happened last and when |
| tech | string | capture technology as described by the owner |
| family | string | one of: Amine, Solvent (K₂CO₃), Oxyfuel, Partial oxyfuel + cryogenic, Cryogenic, Adsorption + cryogenic, Indirect calcination, Calcium looping, Hybrid, n/a |
| supplier | string | technology provider(s) of the capture unit (and kiln/oxyfuel supplier if relevant), e.g. "SLB Capturi", "Air Liquide", "MHI; Worley (EPC)". "n/a" if not public |
| capacityMt | number/null | Mt CO₂/yr |
| capacityNote | string | how the figure is defined (share of emissions, biogenic share, source of figure) |
| transport | string | truck / rail / pipeline / ship, to where |
| fate | string | storage site or use |
| hub | string/null | id of an entry in `hubs` (add hubs as needed: id, name, lat, lon, kind) |
| partners | string[] | |
| capexM, capexNote | number/null, string | total investment in EUR million if stated; note in words with original currency and scope |
| opOriginal | number/null | **first publicly announced** start year of capture (keep it forever, it is the baseline) |
| opCurrent | number/null | latest announced start year (or actual start year if operating); null if paused/cancelled with no date |
| opNote | string | where both years come from |
| sources | {t,u}[] | 2–4 best sources, official first |
| news | {d,k,t,u}[] | dated events, newest first, max 6 per project; d = "YYYY-MM" (or "YYYY"); k ∈ funding, milestone, timeline, delay, change, suspension, cancellation; t = one short line in your own words; u = URL |

Rules:
- **Never invent a number.** If a value is not in a source you actually opened, write `null` / "n/a".
- Every number in a record must be traceable to one of the record's `sources` or `news` URLs.
- When sources disagree (capacity, date, status), use the most recent official one, put the other value in the note, and log the case in `review/conflicts.md`.
- Write all text yourself; do not paste sentences from articles.

## 3. Status definitions

- `operating` – capture plant running (commissioned), even if below nameplate
- `construction` – on-site construction of the capture unit (or of the kiln line it depends on) has started after FID or groundbreaking
- `development` – FEED/engineering, permitting, grant signed, no construction of the capture unit yet
- `selected` – selected for a grant, agreement not yet signed
- `announced` – announced or feasibility only, no FEED, no grant
- `paused` – owner says paused/delayed with no date, or key public funding lost but project not formally dropped
- `cancelled` – owner says abandoned, or funder terminated the grant and the owner has not re-launched it

If a project fits two statuses (e.g. funder says terminated, owner says paused), choose the owner's wording and add an entry to `proposals` (see §6) so the human decides.

---

## 4. Where to look (in this order)

1. **Aggregated lists, to build the candidate list** (Phase A)
   - Global Cement – CemCCUS industrial-scale project list: https://globalcement.com/conferences/cemccus/projects (last updated Oct 2024: use as a starting list only)
   - LeadIT Green Cement Technology Tracker (>175 cement projects): https://www.industrytransition.org/trackers/green-cement-technology-tracker/
   - IEA CCUS Projects Database; Global CCS Institute CO2RE database and Global Status of CCS 2026 report
   - Clean Air Task Force – global carbon capture project map
   - Global Energy Monitor – Global Cement and Concrete Tracker / gem.wiki plant pages (also for coordinates)
   - carbonstorage.io, IOGP Europe CCS project map (useful but secondary: verify every status there)
   - GCCA "cement industry net zero progress" company pages
2. **Official / primary** (Phase B, per project)
   - Company press releases, project websites, annual reports, capital-markets-day slides, results calls
   - Funders: CINEA project factsheets (https://ec.europa.eu/assets/cinea/project_fiches/innovation_fund/<grant id>.pdf) and Innovation Fund country factsheets; US DOE OCED/NETL; UK DESNZ & National Wealth Fund; Gassnova; Danish Energy Agency; Swedish Energy Agency; Canada ISED/SIF, Emissions Reduction Alberta; national strategic-project registers; EU NZIA strategic projects; EU PCI/PMI lists
   - Permitting: UK Planning Inspectorate, US EPA Class VI wells, environmental-assessment portals (e.g. French MRAe, German state authorities)
   - CO₂ transport & storage operators: Northern Lights, HyNet/Eni Liverpool Bay, Morecambe Net Zero, Antwerp@C, Aramis, Porthos, D'Artagnan, GOCO2, Prinos (EnEarth), Ravenna CCS, Enbridge Wabamun, Greensand, etc.
   - Technology suppliers' releases: Air Liquide, Linde, SLB Capturi, MHI, Shell Cansolv/Technip Energies, Carbon Clean, Svante, Capsol, Calix/Leilac, thyssenkrupp Polysius, FLSmidth, KBR, Fluor, Aker, Sinoma/TCDRI, STEC
3. **Trade press** – Global Cement, CemNet / International Cement Review, World Cement, ZKG, Cement Europe, Carbon Capture Journal, Carbon Herald, gasworld, Agg-Net, S&P Global Commodity Insights, Argus, Reuters, Carbon Pulse (paywalled headlines are fine for dates)
4. **Industry associations** – GCCA, CEMBUREAU, VDZ, ECRA (CCS project), American Cement Association (ex-PCA), MPA UK, Cement Association of Canada, China Cement Association / Digital Cement, Cement Manufacturers' Association (India), Japan Cement Association
5. **Think tanks / NGOs** (context and cancellations) – Bellona, CATF, ZEP, IEEFA, E3G, LeadIT/SEI
6. **Local-language press** – search the plant name in the local language (e.g. "Slite koldioxidinfångning", "Kujawy wychwyt CO2", "水泥 碳捕集 万吨") for status changes that never reach English trade press
7. **Technical literature** for first-of-kind plants in Asia (e.g. journal papers on the Qingzhou plant) – only to confirm capacity/technology

Regions to check explicitly so you do not stop at Europe: China, Taiwan, Japan, South Korea, India, Thailand/Southeast Asia, Australia, Middle East (UAE, Saudi Arabia, Oman), North Africa, Brazil/Latin America, Canada, USA, Türkiye.

## 5. Procedure

- **Phase A – candidates.** Merge the lists in §4.1 into `review/candidates.csv` (plant, company, country, size, status in list, list source). Deduplicate by plant.
- **Phase B – verify.** For each candidate, open at least one official/primary source and one recent (≤12 months) news item. Search `"<project name>" <plant> 2026` and `<plant> carbon capture` in English and the local language. Decide include/exclude.
- **Phase C – write.** Update `data/projects.json`. Re-check the 37 existing records too: refresh status, dates and news if newer information exists (do not overwrite `opOriginal` unless you find an earlier announced date, and log it).
- **Phase D – QA.** Run a script that checks: valid JSON; unique ids; every `hub` exists; status in enum; `opOriginal ≤ opCurrent` unless explained; no record without sources; no news item without URL; lat/lon inside the country's bounding box. Then open the page locally and confirm it loads with no console errors.

## 6. Deliverables

1. `data/projects.json` – complete dataset, same top-level structure (`updated`, `hubs`, `proposals`, `projects`).
2. `proposals` – only for genuinely ambiguous status/date questions you could not settle (id `P-YYYY-MM-DD-n`, project, field, from, to, why, u). Keep the record at the owner's version.
3. `review/conflicts.md` – each disagreement between sources, with both values and links.
4. `review/excluded.md` – every candidate you dropped and why.
5. `review/candidates.csv` – the Phase A list.
6. A short summary: counts by status and region, total Mt/yr operating and active, the 5 changes to existing records you consider most important, and anything you could not verify.

Work through the regions in batches (Europe, North America, Asia, rest of world), saving the JSON after each batch so progress is never lost. If you run short of budget, stop at a batch boundary and say exactly where you stopped.

---

## Appendix – weekly update run (for the scheduled task later)

> Weekly, for each project in `data/projects.json`: search the last 10 days of news (project name + plant + company, English and local language; for EU IF projects also re-open the CINEA factsheet and compare status/dates). Add new events to `news` (max 6, newest first, own words, with URL). Never change `status`, `opCurrent`, `capacityMt`, `tech` or `supplier` directly: add a proposal instead. Read the latest open GitHub issue labelled `decisions`, apply every APPROVE line to the record (keeping `opOriginal`), delete approved and rejected proposals, close the issue. Also scan Global Cement, CemNet, Carbon Capture Journal and Carbon Herald for new cement capture projects ≥50 kt/yr and propose them as new records. Commit `data/projects.json` with a message listing what changed, and post a 5-line summary.
