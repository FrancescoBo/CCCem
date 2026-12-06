# CCCem – Cement carbon capture tracker

Static dashboard (GitHub Pages) mapping industrial-scale carbon capture projects (≥50 kt CO₂/yr) at cement plants worldwide, with a project register, a news log and a review queue for status changes.

- `index.html` – the page (Leaflet map, register, news & timeline, review, method)
- `data/projects.json` – all project data, news and pending proposals
- `data/world.geo.json` – country outlines (Natural Earth 1:50m via world-atlas, Antarctica left out, 2-decimal coordinates; rings that cross 180° E continue past it)
- `prompts/` – prompts for the full world build and the weekly update run

Decisions on proposals are sent as GitHub issues labelled `decisions`; the weekly run applies approved changes.
