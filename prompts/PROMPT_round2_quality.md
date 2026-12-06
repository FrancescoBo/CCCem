# Task: quality pass on the cement carbon-capture tracker (round 2)

Work on the GitHub repository **FrancescoBo/CCCem**: add it to the session, clone it, work on the files, push to `main` after each of the five tasks below (one commit per task, clear message). Work in English.

Read first: `data/projects.json`, `review/PROGRESS.md`, `review/conflicts.md`, `review/excluded.md`, `prompts/PROMPT_full_world_build.md` (schema, scope and status definitions still apply).

**Do not edit `index.html`.** The page already reads the two new fields below. Keep the JSON layout as it is now (one project per block). Never invent a value: if you cannot find it, leave it out or use `null` and say so.

---

## Task 1 – Start-date rule (refined)

The table shows `opCurrent` = the most recent start year **from an official source**. Official = the company/JV, a technology or T&S partner named in the project, a funder (CINEA, DOE, national ministries/agencies), a regulator or a public consultation file.
A third-party database or tracker (CATF, Global Cement list, carbonstorage.io, IOGP map, GCCSI, IEA, RMI…) sets `opCurrent` **only when no official source gives any year**; then add "(third-party only)" to `opNote`.
Re-apply this to every record. Known cases: `cpt01` back to 2032 (Holcim), `saintpierre`, `arrigorriaga` – check them all. Keep every variant in `news` (all news stays; there is no limit any more). `opOriginal` = first publicly announced year; change it only if you find an earlier announcement, and log it in `conflicts.md`.

## Task 2 – Reliability fields (all 71 records)

Add to every project:
- `"official": true` if at least one source in the record is official (definition above) **and** confirms the project as described (plant + capture plan). Otherwise `false`.
- `"fundingActive": true` if the project currently holds public funding that has not been cancelled or terminated (signed or selected grant, CfD, state contract, tax-credit award tied to this project). `false` if never funded or funding lost.
Where `official` is false, try once more to find an official source (company release, annual report, investor slides, local-language press quoting the company). If you find one, add it to `sources` and set `true`.
The page computes «stale» automatically: no news item in the last 24 months. «Vague» = announced + no active funding + stale. So for every record whose newest news item is older than Dec 2024, search for anything newer (English + local language) and add it to `news` if found. Do not add filler news: if there is nothing, leave it.

## Task 3 – Coordinates (all 71 records + hubs)

Every `lat/lon` must be within **10–20 km of the actual cement plant** (for hubs: of the terminal / storage site). Use Global Energy Monitor (gem.wiki plant pages / Global Cement and Concrete Tracker), OpenStreetMap/Wikipedia/Wikidata coordinates of the plant, or the company's plant page. 2 decimals.
Priority: the 33 records with `"coordPrecision":"town"`, starting with the operating Chinese plants (fengkai, changjiang, beishui, niushan). Then check the others too (the original 37 were placed by hand). Remove `coordPrecision` when the plant itself is located; keep `"coordPrecision":"town"` only if you truly could not find the plant, and list those in `PROGRESS.md`. For greenfield plants (e.g. `ruegen`) use the announced site. Write a table in `review/coordinates.md`: id, old, new, source, distance moved (km).

## Task 4 – Source links

Open every URL in `sources` and `news` (≈320 news + sources). For each broken, paywalled-with-no-content or redirected-to-homepage link: find the same item elsewhere (archive.org snapshot, company newsroom, another outlet) and replace it; if impossible, keep it and mark the news text with " (link dead)". Log all replacements in `review/links.md`.

## Task 5 – Open verifications

a) Re-read against primary sources the records listed in PROGRESS.md as «not re-checked»: olympus, gezero, go4zero, brevik, padeswood, ci4c, emrhone, mosusol, somzero, broceni, akmene, hoever, c2pat, deuna, beliizvor. Fix anything wrong; log changes.
b) Decide on the unconfirmed candidates: Capitol Aggregates (San Antonio, Texas), Ambuja Sanghi (India, with Leilac), Górażdże (Poland), Rohrdorf full-scale, Kjøpsvik (Norway), Ketton/Ribblesdale (UK). Include (with full record) or add to `excluded.md` with the reason.
c) `dalmia`: identify the plant or, if impossible, say so in `statusNote`.

Changes to `status`, `capacityMt`, `tech` or `supplier` that come out of Tasks 2–5 are **not applied directly**: add them to `proposals` (id `P-YYYY-MM-DD-n`, project, field, from, to, why, u) for the owner's approval. Dates follow Task 1 and are applied directly. New records from 5b are added directly.

## Finish

Run the QA script from the first build (valid JSON, unique ids, hubs exist, status enum, every record has `official` and `fundingActive`, no news without URL, coordinates inside the country). Update `updated` and `PROGRESS.md` (what was done, what is still open). Reply with: counts of `official` true/false, `fundingActive` true/false, how many records the page will count as vague, number of coordinates moved >20 km, links replaced/dead, proposals filed.
