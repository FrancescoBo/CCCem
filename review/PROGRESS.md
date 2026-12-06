# Build progress

Full world build, prompt in `prompts/PROMPT_full_world_build.md`.

## Europe: closed (5 December 2026)

Three passes. Added: somzero, broceni, akmene, hoever, beliizvor, nexe, saintpierre, tunstead, mokra, ruegen.

Closing pass: leilac2 set to paused; lengfurt start moved to 2027; anthemis original start 2029 and capex added; mokra, ruegen, c2b, nexe, anrav, k6 strengthened; two new proposals (anrav, k6). All 20 projects in CATF's cement annex are in the dataset.

Database pass (5 December 2026)
- Date rule: show the most recently published credible start date; keep every variant in news with its date; consistency check at the end of the whole build. Details in `conflicts.md`.
- Opened: CATF Europe project database (Google Sheet behind the map, modified 27 Jun 2026), CATF cement annex (published 23 Jun 2026), IOGP storage map (Jun 2026), IEA public chart file (no project names), CaptureMap article (summary only).
- Added: sagunto, arrigorriaga, toral, beremend, augusta, beckum.

Still open
- LeadIT/GCCA dataset: download needs a form with personal data and acceptance of terms.
- IEA named database: needs an account. CaptureMap full dataset: commercial.
- No official company release opened for mokra and ruegen.
- Unconfirmed candidates: Carboneras, Gorazdze, Erwitte-Geseke, Rohrdorf full-scale, Kjopsvik, ERACLITUS; IEA entries in Italy and Spain with no name.
- Not re-checked against primary sources: olympus, gezero, go4zero, brevik, padeswood, ci4c, emrhone, mosusol, somzero, broceni, akmene, hoever, c2pat, deuna, beliizvor.
- Coordinates compared with the CATF database only (not GEM); toral and beckum are approximate town positions.
- For the North America and rest-of-world batches: the CATF sheet also has US and MENA tabs.

## North America: closed (United States and Canada)

Done on 5 December 2026: 5 existing records refreshed, 3 added (foreman, balcones, florence), 7 candidates excluded. Mexico goes with the Latin America block.

Capacity rule: only the cement plant's own capture; the date rule does not apply to capacity (see conflicts.md).

Gaps:
- No recent company statement found for foreman, balcones, florence, stegen or exshaw.
- No official US-wide check of later DOE terminations for the Foreman FEED.
- Capitol Aggregates (Texas) not checked.
- Edmonton: nothing after August 2026 searched.
- Search budget was used up; CATF US data has no Canadian entries.

## Asia: closed (China, Taiwan, Japan, Korea, India, Southeast Asia)

Done on 5 December 2026: 3 existing records refreshed, 9 added (fengkai, changjiang, beishui, niushan, hualien, dc-kawasaki, mucc-ube, mucc-kanda, aso-kanda), 12 Asian records in total.

Gaps:
- Chinese units (follow-up): company or government texts used for fengkai, changjiang, beishui and qingzhou (CNBM statement seen, undated); none found for baimashan and niushan. The Fengkai company page sits behind a bot check and was read only as a search excerpt.
- niushan: nothing after 2022. fengkai: start date not found.
- Japan: all six JOGMEC ship-transport clusters checked; cement only in Kawasaki, Ube and Kanda.
- Ambuja Sanghi: pilot size not published.
- Korea: no cement capture of 50 kt or more found. Southeast Asia: nothing with a named plant (Indonesia, Vietnam, Malaysia, Philippines included).
- Coordinates of new records are approximate town positions.
- Search budget was used up.

## Rest of world: first pass done (Latin America, Middle East & Africa, Oceania)

Done on 5 December 2026: 1 record added (boral-highlands). No other capture project of 50 kt/yr or more with a named cement plant was found.

This pass is thin, about one search per area:
- Not opened: the MENA tab of the CATF database; GCCSI or IEA lists for these regions.
- Mexico, Colombia, Peru, Argentina, Chile, Brazil: nothing with a named plant.
- Turkiye: only research items found. Saudi Arabia, Oman, Qatar: nothing at cement plants of the required size.
- Africa: nothing found (an algae project in Morocco appears only in a weak source, not verified).
- Australia: Cement Australia and Adbri not searched separately; New Zealand returned nothing.
- boral-highlands: no news after 2022 checked from Boral or Calix.

## Next
Final consistency check across all blocks (dates, capacities, statuses, sources).

## Rest of world: second pass done (5 Dec 2026)

- CATF global cement layer (file dated 7 Jul 2026): no cement project in the Middle East, Africa or Latin America.
- Web searches (Australia/NZ, Turkiye, Arab-language Gulf/North Africa, French North/South Africa, Latin America, Gulf in English): nothing in scope in Latin America, Middle East & Africa or Turkiye; pilots in UAE and Saudi Arabia excluded.
- Added in Oceania: `gladstone-meoh`. Oceania zoom button added to index.html.
- Added in Europe (missed in the earlier Europe pass): `ccbenetzero`, `eco2fly`, `carboneras`, `duocap`. Updated `carboclear`.
- Not verified: DuoCap beyond CATF; Holcim ECO2FLY PDF read only as a search excerpt; Gladstone after 2022; Adbri and New Zealand (no capture project surfaced, not searched exhaustively).
- For the final check: re-run the whole CATF layer against the dataset by plant, since four entries had been missed.

## Final consistency check done (5 Dec 2026)

- CATF cement layer: all 55 entries match a record or a logged exclusion.
- EC Innovation Fund table (first 100k characters, IF25 to part of 2022): cement CCS rows all covered; ECO2FLY found selected in IF25 from company and press.
- Automated checks: enums, news order and duplicates, status against dates, hubs, coordinates.
- Not done: link-by-link check of all source URLs; record-by-record re-reading of sources.

## Round 2, Task 1 and Task 2 done (6 Dec 2026)

- Task 1: start-date rule re-applied to all records (details in `conflicts.md`): cpt01 back to 2032, saintpierre 2031, 11 records marked "(third-party only)".
- Task 2: every record now has `official` (61 true, 10 false) and `fundingActive` (36 true, 35 false); basis per record in `reliability.md`. Official sources added for qingzhou, deuna, somzero, toral, dalmia, c2pat, beckum. Stale-news search done for c2pat (new item), beckum, niushan, boral-highlands. Two proposals filed (c2pat to selected, boral-highlands to cancelled). The page counts 2 records as vague: beckum, boral-highlands.

## Round 2, Task 3 done (6 Dec 2026): coordinates
- 50 records re-pointed to plant-level coordinates (GEM exact points for 15, CATF project points for 35); table in `review/coordinates.md`. Moved more than 20 km: fengkai (22.7 km) and baimashan (22.4 km).
- `coordPrecision: "town"` removed from 23 records. Still town-level (plant not located): niushan (only an unconfirmed GEM candidate), changjiang, toral, beckum, duocap, eco2fly, carboneras, ruegen (greenfield), dc-kawasaki, ccbenetzero; dalmia flagged too because the plant is not identified.
- Open: 16 hub coordinates (terminals / storage sites) were not re-verified one by one; records without a flag that were not compared with a plant-level source are listed in `coordinates.md` (e.g. qingzhou, edmonton, exshaw, stegen, lengfurt, c2b, beremend, mosusol, cauldon, hope).

## Round 2, Task 4 done in part (6 Dec 2026): links
- 275 unique URLs; ~60 re-opened by risk (see `review/links.md`); 1 replaced (lebec), 0 dead found, 10 could not be verified (bot walls, robots.txt, redirect loops). The remaining ~215 were closed in Round 3, Task 4 (below).

## Round 2, Task 5 done (6 Dec 2026): open verifications
- 5a: the fifteen records listed as not re-checked were re-read; findings in `conflicts.md`. Changes: `mosusol` official false; two new proposals (ci4c capacity, gezero status).
- 5b: Ambuja Sanghi added as `ambuja-sanghi`; Gorazdze, Rohrdorf, Kjopsvik, Capitol Aggregates, Ketton/Ribblesdale moved to `excluded.md` with reasons.
- 5c: dalmia plant could not be identified; statusNote says so.
- Still open (as of Round 2; the URL item was closed in Round 3, Task 4): ~215 of 275 source URLs not re-opened; 16 hub coordinates not re-verified; 10 coordinates still town-level; `somzero` Mintur page not re-opened; WebFetch may serve stored copies, so "loads" is not a live check.

## Round 2 final counts
- 72 records; official 61 true / 11 false; fundingActive 36 true / 36 false; vague on the page: see final reply; coordinates moved >20 km: 2; links replaced 1, dead 0; proposals filed: 4.

## Round 3 (6 Dec 2026): map fixes and leftovers
- Task 1 (done): tooltips choose top/bottom/left/right and shift along the edge so they stay inside the map (plants and hub diamonds); tested at 1300x900 and 390x800, zoom 2-8, eight edge positions per marker: no clipping, no console errors.
- Task 2 (done): rings with a longitude jump above 180 degrees (Russia, Fiji) continued past 180 E in both geo files; no such ring is left.
- Task 3 (done): single `data/world.geo.json` rebuilt from Natural Earth 1:50m (world-atlas@2), Antarctica left out, 2-decimal coordinates, 1.39 MB; `europe.geo.json` removed and no longer loaded.
- Task 4 (done): `mosusol` set back to `official: true` on the Enagas release (13 Feb 2025; names the Molins plant, the Mosusol netCO2 project and 1 Mt/yr). Link check completed: 271 URLs opened in this pass, 1 dead and replaced (c2b), 23 not verifiable (listed in `links.md`), 0 marked " (link dead)".
- Counts now: official 62 true / 10 false; fundingActive 36 / 36; 72 records; 4 proposals.
- Still open: hubs' coordinates not re-verified one by one; 10 coordinates still town-level; WebFetch may serve stored copies, so a "loads" result is not a live check; 23 + 9 URLs could not be opened at all.

## Round 4 (6 Dec 2026): list order, money in euro, operator vs partners
- List on the map: "By size" now breaks ties by stage (most advanced first); "By stage" breaks ties by size (largest first).
- Money: every amount in non-euro currency (capex/funding notes, status notes, news titles, one proposal) is now "euro (original)" at the ECB average rate of the year of the news/source; 46 conversions, listed with rates and year assumptions in `review/fx.md`. 2026 uses the January-November average. Register columns Public funding and Capex show the same text.
- Partners: `company` now holds only the cement operator ("local name (group)"; names that already contain the group, such as Holcim Deutschland, have no brackets) and `partners` only the other project partners. New register columns "Cement operator" and "Project partners"; the map detail panel shows both. Corrections made on the way: Exshaw is now Amrize Canada (formerly Lafarge Canada; entity renamed 20 Jun 2025), Brevik is shown as Norcem (Heidelberg Materials), Devnya Cement / Heracles GCC / Cementos Cosmos / Beishui Environmental Technology are put first with the group in brackets, catch4climate is operated by CI4C (four cement makers, on Schwenk's Mergelstetten site).
- Still open: operator/group names are from the existing records plus a few checks; the rest not re-verified. Brevik NOK 22 bn, Exshaw CAD and Gladstone A$150 m use an assumed year (see `fx.md`).
- Status "Selected, grant pending" removed (6 Dec 2026, on request): mosusol, toral and eco2fly are now "In development"; pending proposal P-2026-12-06-1 (c2pat) now reads announced to development. The IF25 "grant in preparation" wording stays in `program` / `fundingNote` for mosusol and eco2fly.
- Review decisions of 6 Dec 2026 (issue #1) applied: c2pat to In development, boral-highlands to Cancelled, ci4c capacity blank; gezero stays Paused (rejected). Proposals list emptied; see `review/decisions.md`. Status counts: Operating 7, Under construction 5, In development 27, Announced 24, Paused 7, Cancelled 2.
