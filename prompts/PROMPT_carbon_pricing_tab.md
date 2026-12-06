# Prompt for Sonnet: "Carbon pricing" tab

You are working in the repo FrancescoBo/CCCem (GitHub Pages site: `index.html` + `data/`). Read `index.html` and `data/carbon_pricing.json` first. Keep the existing style, the light/dark CSS variables, the hash routing and the Leaflet setup (no tile layer, countries from `data/world.geo.json`, feature name in `properties.n`). Everything user-facing is in English. Do not touch `data/projects.json`.

## Part A: verify and complete the data (do this first)

1. **Check every source URL** in `data/carbon_pricing.json`, including `schemes[].sources` and `reports`.
   - If a URL does not open, replace it with an official or primary source for the same fact. If none exists, remove it and note it in `review/carbon_pricing_check.md`.
2. **Verify each scheme against official sources.** Sources to use: the regulator, the ICAP factsheet, or the World Bank Carbon Pricing Dashboard. Fields to check:
   - status, start dates, whether cement is covered;
   - support mechanisms (free allocation, discounts, conditions);
   - border measures;
   - `priceNote`.
   - Fill in items marked "to verify". Remove `needsVerification` only when the item is confirmed.
3. **Research the jurisdictions in `toResearch`.** For each one where cement or clinker plants face, or will face, a carbon price, add a scheme with the same fields.
   - Washington state needs `"geo":{"usStates":["Washington"]}`.
   - For the others, use `countries` with names exactly as in `world.geo.json`. Validate every name against the file.
   - Remove handled items from `toResearch`.
4. **Assign a `level` to each scheme**, using the four qualitative levels defined in `levels`. Rules of thumb:
   - **high:** EUA-like price and shrinking free allocation, or a border adjustment that bites.
   - **medium:** a real marginal price above an intensity standard or baseline.
   - **low:** in force, but ~100% free allocation or a very low/discounted price.
   - **prep:** no cost yet.

   When unsure between two levels, pick the lower one and explain why in `notes`.
5. **Keep `borderStatus`** to one of: `in_force`, `scheduled`, `proposed`, `none`.
6. **Update `updated`** to the current date, and write a short log in `review/carbon_pricing_check.md`: what you changed and why, the URLs you replaced, and open doubts.

## Part B: the new tab

Add a tab **"Carbon pricing"** (`#carbon`) after "Capacity outlook" in the nav. It has four parts.

**1. Map**
- Same base as the projects map, without project markers.
- Colour each country by the `level` of the scheme(s) covering it. Use 4 sequential shades of one hue: `prep` = lightest, `low`, `medium`, `high` = darkest.
- Countries with no scheme keep the neutral land colour. If a country has more than one scheme, use the highest level.
- Use CSS classes plus `light-dark()` variables, as the status colours do now. Shades must stay readable in dark mode.
- Draw a thicker outline in a contrasting colour for jurisdictions where `borderStatus` is `in_force` or `scheduled`. Draw a dashed outline where it is `proposed`. Explain both in the legend.
- **US states:** add a small file `data/us-states.geo.json` containing only the states listed in `usStates` (California, Washington). Build it with node from the npm package `us-atlas` (`states-10m.json`) plus `topojson-client`, as was done for `world.geo.json`. Simplify it so it stays well under 200 kB. Draw it above the countries layer with the same colouring.
- **Hover tooltip:** scheme name, type, status/start, cement included, level, and one line on border protection. Reuse the existing tooltip behaviour, including the dynamic direction, so tooltips never get cut off.
- **Click:** opens the scheme detail in the panel or table below.
- **Legend:** shows the 4 levels with their `desc` text, the border-measure outlines, and `levelNote`, in small text.

**2. Table** of all schemes
- Columns: jurisdiction, scheme, type, status/start, cement, level (coloured chip), support mechanisms, border protection, key dates, sources (numbered links).
- Filters: level, `borderStatus`, and status. Use the same filter styling as the Register.
- Sortable by jurisdiction and level.

**3. Timeline**
- A compact list of all `keyDates` across schemes, sorted by date, with future dates highlighted. It shows what changes when.

**4. Reports**
- The list of `reports` as links.

Also add a short paragraph to the **Method** tab:
- what the levels mean;
- that they are qualitative, not a computed €/t cement;
- the data sources;
- the date of the last check.

## Part C: weekly run

Extend `prompts/WEEKLY_RUN.md` with a section "Carbon pricing check":
- Each week, search for news on the schemes in `data/carbon_pricing.json` and on new schemes covering cement. Use the same sources as for projects, plus ICAP news, Carbon Pulse headlines, and the World Bank dashboard.
- Never edit `level`, `status`, `cement`, or `borderStatus` directly. Propose each change in the same `proposals` array of `data/projects.json`:
  - `target` is `"cp:<scheme id>"`;
  - `field` is the field name;
  - `from` / `to` / `reason` / `source` work as for projects.
- New key dates and new sources may be added directly.
- New schemes are proposed with `field: "new"` and the full object in `to`.
- When an APPROVE line refers to a `cp:` target, apply it to `data/carbon_pricing.json`.
- Make the **Review** tab show `cp:` proposals in a separate group, labelled with the scheme name.

## Checks before committing
- Validate the JSON and all country/state names.
- Test the tab locally:
  - light and dark mode;
  - narrow width (mobile);
  - tooltips at the map edges;
  - hash navigation back and forth between tabs.
- Make sure the other tabs still work.
- Commit with a clear message, push to main, and tell me what you changed and what doubts remain.
