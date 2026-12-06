# Task: map fixes on the cement carbon-capture tracker (round 3)

Work on the GitHub repository **FrancescoBo/CCCem**: add it to the session, clone it, make the changes, test, push to `main` (one commit per task). Work in English. Do not touch `data/projects.json` except in Task 4.

Test locally before each push: serve the folder (`python3 -m http.server`), open it with Playwright/Chromium (Leaflet comes from cdnjs: if the sandbox blocks it, `npm i leaflet@1.9.4` and route the cdnjs URL to the local file), check there are no console errors, and take screenshots at 1300×900 and 390×800 for the points below.

## Task 1 – Tooltips must open fully visible

Now every marker tooltip opens above the point (`direction:'top'` in `drawMap`), so near the top or side edges of the map it is cut off.
Make the direction depend on where the marker is inside the map container, at the moment the mouse enters it:
- use `map.latLngToContainerPoint(marker.getLatLng())` and the container size;
- tooltip box is about 280 px wide and up to ~300 px tall: open `bottom` if there is not enough room above, `top` otherwise; if the point is within ~150 px of the left/right edge, open `right`/`left` instead;
- apply it by re-binding the tooltip with the chosen direction (and a matching offset) in a `mouseover` handler before it opens; keep the same content.
Hub tooltips (the ◆ markers) get the same logic.
Check: hover markers in all four corners of the map at several zoom levels; nothing may be clipped by the map edge.

## Task 2 – Remove the white horizontal bands

The bands come from two countries in `data/world.geo.json` whose polygons cross the 180° meridian: **Russia (Chukotka)** → the wide band at the latitude of Greenland/Canada, and **Fiji** → the thin band at about 17° S between Africa and South America. Leaflet draws the jump from +180 to −180 straight across the whole map.
Fix it in the geometry file, not in the page: for every ring that has a longitude jump of more than 180° between consecutive points, add 360 to its negative longitudes (so the ring continues past 180° E). Do the same check for any other feature. Verify with a script that no ring has a jump >180° left, and visually at World zoom.

## Task 3 – One coastline only

Two country layers are drawn: `world.geo.json` (Natural Earth 1:110m) and, on top of it, `europe.geo.json` (1:50m). Where they differ you see double, misaligned coastlines.
Replace both with **one** file:
- build `data/world.geo.json` from `world-atlas@2/countries-50m.json` (npm) with `topojson-client`, for the whole world, Antarctica excluded;
- round coordinates to 2 decimals and drop rings that become degenerate; apply the antimeridian fix of Task 2 to this new file;
- target size ≤ 2 MB; if larger, simplify (e.g. `topojson-simplify` before converting, or 2-decimal rounding + removal of consecutive duplicate points);
- in `index.html` load only this file (remove `europe.geo.json` from the `Promise.all` and the second `L.geoJSON` call) and delete `data/europe.geo.json`.
Detail does not need to be high: one clean line, no doubles, at all zoom levels up to the plant level (zoom ~8).

## Task 4 – Small data leftovers

- `mosusol`: Enagás (named partner) published the project agreement (https://www.enagas.es/en/press-room/news-room/press-releases/co2-cement-molins-agreement/): add it to `sources` and set `official: true` if it confirms plant and capture plan.
- Finish the link check started in round 2 (`review/links.md`): open the ~215 URLs not yet re-opened; replace broken ones as before; mark dead ones " (link dead)"; update `links.md` and `PROGRESS.md`.

Reply with: screenshots-based confirmation of Tasks 1–3, new size of `world.geo.json`, and the link-check counts.
