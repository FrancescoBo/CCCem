# Weekly update run – cement carbon-capture tracker

Repository: **FrancescoBo/CCCem** (GitHub Pages site https://francescobo.github.io/CCCem/). Data: `data/projects.json`. Schema, scope and status definitions: `prompts/PROMPT_full_world_build.md`; date rule and reliability fields: `prompts/PROMPT_round2_quality.md`. Work in English. Never invent a value. Do not edit `index.html`.

## 1. Apply the owner's decisions
List open issues labelled `decisions` (`gh issue list --repo FrancescoBo/CCCem --label decisions --state open`). Each line reads `APPROVE <proposal-id> (...)` or `REJECT <proposal-id> (...)`.
For APPROVE: apply `to` to the field of that project (never change `opOriginal`), adjust `statusNote` in one sentence. For both APPROVE and REJECT: remove the proposal from `proposals`. Comment on the issue with what was applied and close it. Ignore lines that do not match an existing proposal id (mention them in the comment).

## 2. Find news
a) **Trade-press sweep (every week):** search the last 8 days on Global Cement, CemNet, World Cement, Carbon Capture Journal, Carbon Herald, gasworld, S&P Global and Reuters for cement + carbon capture / CCS / CCUS / oxyfuel. Note every item that concerns a tracked project or a possible new project.
b) **Per-project searches (rotation):** search `"<project name>" <plant> <company>` (English and local language) for the projects whose position in the `projects` array, counted from 0, has remainder (ISO week number mod 3) when divided by 3 – so every project is searched at least every three weeks – plus every project with status `construction`, `selected` or `paused`, plus every project found in step a).
c) **Funder check (first run of each month only):** re-open the CINEA factsheet of each EU Innovation Fund project and compare status, financial close and entry-into-operation dates with the record.

## 3. Update the data
- Add each new event to the project's `news` (newest first, no limit; `d` = YYYY-MM; `k` ∈ funding, milestone, timeline, delay, change, suspension, cancellation; `t` = one short line in your own words; `u` = URL). Skip items already logged (same event, same month).
- Start dates (`opCurrent`) follow the date rule (most recent **official** source wins; third-party only if no official year, flagged in `opNote`) and are applied directly, with the variant logged in `news`.
- Any change to `status`, `capacityMt`, `tech`, `supplier`, `official` or `fundingActive`: do **not** apply; add a proposal `{"id":"P-YYYY-MM-DD-n","project","field","from","to","why","u"}` (one sentence `why`, official link where possible). Do not re-file a proposal the owner already rejected unless there is new evidence.
- A possible new project (capture ≥50 kt CO₂/yr at a clinker cement plant, CCS or CCU): add a full record only if an official source confirms it; otherwise add a proposal with `field":"new record"` and the evidence.
- Set `updated` to today's date.

## 4. Check and publish
Validate: JSON parses, unique ids, hubs exist, status enum, every record has `official` and `fundingActive`, every news item has a URL. Commit `data/projects.json` with a message listing what changed (or "no changes this week") and push to `main`.

## 5. Summary
End with a short summary (max 8 lines): decisions applied, news added (project: headline), date changes, proposals waiting for approval, anything that needs the owner's attention. If there are new proposals, say so in the first line.
