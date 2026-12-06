# Prompt for Sonnet: Carbon pricing tab, round 2 (fixes)

Work in the repo FrancescoBo/CCCem. Read `index.html`, `data/carbon_pricing.json` and `review/carbon_pricing_check.md` first. Keep the existing style and do not touch `data/projects.json`. Log everything you change in `review/carbon_pricing_check.md`, under a new heading "Round 2".

## A. Data

1. **EU ETS: add the provisional deal of 12 Nov 2026.** Council and Parliament agreed about 121 million extra free allowances for 2026–2030 (about €10bn). The deal works through the heat and fuel ("fallback") benchmarks, and 5 million allowances are reserved for highly exposed sectors. It still needs formal adoption.
   - Note in `notes` that clinker has its own product benchmark, so the deal mainly benefits other sectors (chemicals, glass, paper).
   - Check whether cement gets anything from it, for example from the 5 million reserve.
   - Add it to `keyDates`.
   - Sources: https://www.eunews.it/en/2026/11/13/council-and-parliament-agree-on-free-ets-co2-allowance-increase-to-shield-industry-from-foreign-competition/ and https://www.gasworld.com/story/eu-agrees-to-increase-industry-carbon-free-allowances/2264160.article/
2. **EU ETS: put the Industrial Decarbonisation Bank back.** Round 1 dropped it. It is €100bn in total, with a first phase called the ETS Investment Booster: about €30bn from 400 million allowances, deployed from 2028 on a first-come basis.
   - Sources: https://www.spglobal.com/energy/en/news-research/latest-news/natural-gas/071726-brussels-redesigns-business-friendly-ets-with-slower-emissions-cuts and https://sustainablefutures.linklaters.com/post/102nelm/eu-ets-commission-publishes-proposal-for-the-revised-emissions-trading-system
3. **EU price:** replace the July 2026 figure with a recent one (late Nov or early Dec 2026) and give its date.
4. **UK:** the UK exemption of EU, EEA and Swiss goods from 1 Jan 2027 comes from draft UK legislation of 23 Nov 2026. The EU exemption for UK goods from 2028 still needs a delegated act. Make the wording say which steps are law and which are announcements.
   - Sources: https://www.bakermckenzie.com/en/insight/publications/2026/11/emea-united-kingdom-and-european-union-agree-to-link-ets and https://www.gov.uk/government/publications/ukeu-summit-2026-key-documents/uk-eu-summit-2026-explainer-ets-linking-html
5. **Serbia:** confirmed in force since 1 Jan 2026, at €4/t on both domestic emissions and imports of cement and other goods. Check that the investment tax credit is described correctly (20% of funds invested, capped at 80% of the liability). Add one of these sources if it is missing: https://kpmg.com/rs/en/home/insights/2025/12/green-taxes-in-serbia-what-do-you-need-to-know.html or https://eurometal.net/serbia-introduces-dual-carbon-taxes-for-industry-and-imports-starting-2026/
6. **Japan:** settle the corridor doubt. IETA (https://www.ieta.org/news/japan-unleashing-the-green-transition) gives JPY 1,700–4,300 as FY2026 prices, rising 3% a year. Check this against METI.
7. **Unverified links (about 30) and the `reports` list.** Try again to open every URL.
   - If WebFetch cannot open a host, use WebSearch to confirm the page exists and supports the claim.
   - Replace a source only if it is truly dead.
8. **Items with `needsVerification`** (New Zealand, Ukraine, Chile, Colombia): resolve them or explain in `notes` what is still missing.
9. Set `updated` to today's date.

## B. Map

1. **Border-measure outlines.** Today every EU country gets a thick orange outline, including internal borders. That swamps the colours in Europe and hides small countries.
   - Draw the outline only around the outer perimeter of each scheme's area.
   - Build the merged outlines once in node from the same Natural Earth topojson with `topojson.merge`, grouping countries by scheme. Save them in a small file (for example `data/cp-borders.geo.json`) and draw that layer instead of the per-country outlines.
   - Use about 2px for "in force / scheduled" and a clearly visible dash for "proposed". At world zoom the dashes are currently hard to see (Australia, California).
2. **Colour ramp.**
   - In light mode, "In preparation" and "Low" are too close.
   - In dark mode, "In preparation" is too close to "No scheme found".
   - Draw "In preparation" as a diagonal hatch (an SVG pattern in the level hue over the neutral land colour). Use three clearly separated shades for Low, Medium and High.
   - Check adjacent levels side by side in both modes, and update the legend swatches to match.
3. **Hover outline artefacts.** On hover, Canada and Brazil show straight lines and rectangle edges. These come from Leaflet's clipping of polygons to the view.
   - Fix it, for example with a larger renderer padding (`L.svg({padding:1})`) for this map, or `noClip` on the hover layer.
   - Check the projects map for the same issue.

## C. Table

The table has 10 columns and does not fit at 1300px: support, border, dates and sources overflow to the right, and rows are very tall.

- Make each row compact: Jurisdiction, Scheme, Level chip, Status/start, Cement, Border (short label: In force / Scheduled / Proposed / None), Price note (clamped to two lines).
- Clicking a row opens the full record in the side panel, as the map already does, and scrolls to it on narrow screens. Alternatively, expand the row inline. Either way, support, key dates, notes and sources live in the detail view.
- Keep the filters and sorting. Check at 1300px and 390px.

## D. Checks

- Validate the JSON.
- Take screenshots in light and dark mode at 1300px and 390px: map, legend, hover on Canada, EU and Brazil, table, detail panel.
- Check that the other tabs and hash navigation still work.
- Commit, push to main, and summarise what you changed and what doubts remain.
