# Coordinates review (round 2, Task 3, 6 Dec 2026)

Rule: point must be within 10-20 km of the real plant; 2 decimals. `coordPrecision` removed where the plant itself was located.
Sources: GEM = Global Energy Monitor, Global Cement and Concrete Tracker page for the plant (exact point). CATF = project point in the CATF Europe/US CCUS database geojson (6-8 decimals, so a site-level point). Shell had no web access, so every lookup was a search/page fetch; GEM and CATF pages were read, no plant was placed by eye.

## Moved / confirmed (plant located)

| id | old (lat, lon) | new (lat, lon) | source | moved (km) | flag removed |
|---|---|---|---|---|---|
| fengkai | 23.43, 111.5 | 23.24, 111.58 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: China Resources Cement (Fengkai) Zhaoqing Cement Plant | 22.7 | yes |
| baimashan | 31.1, 118.2 | 31.23, 118.38 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Anhui Hailuo Cement Baimashan Cement Plant Wuhu | 22.4 | no flag |
| lebec | 34.87, -118.89 | 34.82, -118.75 | CATF Europe/US project database (geojson, project point at the plant): Lebec Net Zero Cement Plant | 13.9 | no flag |
| beliizvor | 43.17, 23.5 | 43.28, 23.47 | CATF Europe/US project database (geojson, project point at the plant): Beli Net Zero | 12.5 | yes |
| somzero | 40.55, 0.48 | 40.58, 0.54 | CATF Europe/US project database (geojson, project point at the plant): SOMZERO CO2 (Cemex Alcanar) | 6.1 | yes |
| nexe | 45.49, 18.09 | 45.45, 18.04 | CATF Europe/US project database (geojson, project point at the plant): CO2NTESSA, Zoljan (Nasice) | 5.9 | yes |
| go4ecoplanet | 52.8, 18.03 | 52.84, 17.99 | CATF Europe/US project database (geojson, project point at the plant): Go4ECOPlanet | 5.2 | no flag |
| cpt01 | 45.27, 25.05 | 45.29, 25.1 | CATF Europe/US project database (geojson, project point at the plant): Carbon Hub CPT01, Campulung | 4.5 | no flag |
| ifestos | 38.1, 23.55 | 38.13, 23.53 | CATF Europe/US project database (geojson, project point at the plant): IFESTOS, Kamari | 3.8 | no flag |
| beishui | 40.22, 116.19 | 40.19, 116.17 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Beijing Cement Factory Changping Cement Plant (JinYu Beishui) | 3.7 | yes |
| co2llect | 52.47, 13.79 | 52.49, 13.83 | CATF Europe/US project database (geojson, project point at the plant): CO2LLECT, Ruedersdorf | 3.5 | no flag |
| emrhone | 44.55, 4.68 | 44.52, 4.69 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Lafarge France Viviers-le-Teil Cement Plant | 3.4 | no flag |
| gezero | 51.64, 8.51 | 51.61, 8.51 | CATF Europe/US project database (geojson, project point at the plant): GeZero, Geseke | 3.3 | no flag |
| aso-kanda | 33.77, 130.98 | 33.79, 131.0 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: ASO Cement Kanda Cement Plant | 2.9 | yes |
| olympus | 38.4, 24.05 | 38.38, 24.07 | CATF Europe/US project database (geojson, project point at the plant): OLYMPUS, Aliveri | 2.8 | no flag |
| airvault | 46.83, -0.14 | 46.81, -0.14 | CATF Europe/US project database (geojson, project point at the plant): AirvaultGOCO2 | 2.2 | no flag |
| slite | 57.7, 18.8 | 57.72, 18.8 | CATF Europe/US project database (geojson, project point at the plant): Cementa Slite Plant | 2.2 | no flag |
| gladstone-meoh | -23.79, 151.17 | -23.79, 151.15 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Cement Australia Gladstone Cement Plant (Fisherman's Landing) | 2.0 | yes |
| carboclear | 43.2, 1.01 | 43.19, 0.99 | CATF Europe/US project database (geojson, project point at the plant): CarboClearTech, Martres-Tolosane | 2.0 | no flag |
| vaia | 45.81, 5.4 | 45.8, 5.42 | CATF Europe/US project database (geojson, project point at the plant): VAIA, Montalieu | 1.9 | no flag |
| mokra | 49.23, 16.75 | 49.22, 16.77 | CATF Europe/US project database (geojson, project point at the plant): CCS Moravia (Mokra) | 1.8 | yes |
| akmene | 56.32, 22.9 | 56.31, 22.92 | CATF Europe/US project database (geojson, project point at the plant): Akmenes Cementas | 1.7 | yes |
| broceni | 56.68, 22.57 | 56.69, 22.59 | CATF Europe/US project database (geojson, project point at the plant): Broceni cement plant | 1.7 | yes |
| mucc-ube | 33.94, 131.24 | 33.95, 131.23 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Mitsubishi UBE Cement Corp Ube Cement Plant | 1.4 | yes |
| boral-highlands | -34.5, 150.33 | -34.51, 150.34 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Boral Cement New Berrima (Berrima Cement Works) | 1.4 | yes |
| go4zero | 50.47, 4.01 | 50.47, 3.99 | CATF Europe/US project database (geojson, project point at the plant): GO4ZERO, Obourg | 1.4 | no flag |
| mitchell | 38.73, -86.47 | 38.74, -86.46 | CATF Europe/US project database (geojson, project point at the plant): Mitchell Cement | 1.4 | no flag |
| anrav | 43.22, 27.58 | 43.23, 27.59 | CATF Europe/US project database (geojson, project point at the plant): Anrav | 1.4 | no flag |
| dream | 45.51, 10.33 | 45.52, 10.34 | CATF Europe/US project database (geojson, project point at the plant): DREAM, Rezzato-Mazzano | 1.4 | no flag |
| c2pat | 47.97, 16.6 | 47.98, 16.61 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Holcim (Oesterreich) Mannersdorf Cement Plant | 1.3 | no flag |
| deuna | 51.37, 10.47 | 51.36, 10.48 | CATF Europe/US project database (geojson, project point at the plant): Deuna Plant | 1.3 | no flag |
| brevik | 59.05, 9.7 | 59.06, 9.69 | CATF Europe/US project database (geojson, project point at the plant): Brevik CCS | 1.3 | no flag |
| accsion | 57.06, 9.99 | 57.06, 9.97 | CATF Europe/US project database (geojson, project point at the plant): ACCSION, Aalborg Portland | 1.2 | no flag |
| tunstead | 53.27, -1.86 | 53.26, -1.86 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Tarmac Holdings Derbyshire (Tunstead) Cement Plant | 1.1 | yes |
| hoever | 52.34, 9.89 | 52.35, 9.89 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Holcim (Deutschland) Hoever Cement Plant | 1.1 | yes |
| leilac2 | 51.84, 8.03 | 51.85, 8.03 | CATF Europe/US project database (geojson, project point at the plant): Leilac-2, Ennigerloh | 1.1 | no flag |
| ci4c | 48.65, 10.15 | 48.65, 10.16 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: SCHWENK Heidenheim (Mergelstetten) Cement Plant | 0.7 | no flag |
| anthemis | 50.57, 3.45 | 50.57, 3.44 | CATF Europe/US project database (geojson, project point at the plant): Anthemis, Antoing | 0.7 | no flag |
| k6 | 50.7, 2.12 | 50.7, 2.11 | CATF Europe/US project database (geojson, project point at the plant): K6, Lumbres | 0.7 | no flag |
| padeswood | 53.15, -3.07 | 53.15, -3.06 | CATF Europe/US project database (geojson, project point at the plant): Padeswood CCS | 0.7 | no flag |
| hualien | 24.31, 121.75 | 24.31, 121.75 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Taiwan Cement Corporation Branch Peace (Heping) Cement Plant | 0.0 | yes |
| mucc-kanda | 33.8, 130.99 | 33.8, 130.99 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Mitsubishi UBE Cement Corp Kanda (Kyushu) Cement Plant | 0.0 | yes |
| florence | 38.39, -105.02 | 38.39, -105.02 | GEM Global Cement and Concrete Tracker (gem.wiki), exact plant point: Amrize Florence Cement Plant | 0.0 | yes |
| kodeco | 44.97, 14.12 | 44.97, 14.12 | CATF Europe/US project database (geojson, project point at the plant): KOdeCO net Zero, Koromacno | 0.0 | no flag |
| saintpierre | 48.11, -1.03 | 48.11, -1.03 | CATF Europe/US project database (geojson, project point at the plant): Holcim Saint-Pierre-la-Cour (Capt4Climate) | 0.0 | yes |
| arrigorriaga | 43.21, -2.91 | 43.21, -2.91 | CATF Europe/US project database (geojson, project point at the plant): Arrigorriaga Cement Plant | 0.0 | yes |
| sagunto | 39.66, -0.25 | 39.66, -0.25 | CATF Europe/US project database (geojson, project point at the plant): CO2necta, Sagunto | 0.0 | yes |
| augusta | 37.19, 15.18 | 37.19, 15.18 | CATF Europe/US project database (geojson, project point at the plant): Buzzi Unicem Augusta Cement Plant | 0.0 | yes |
| foreman | 33.69, -94.42 | 33.69, -94.42 | CATF Europe/US project database (geojson, project point at the plant): Ash Grove Foreman Cement Plant CCS | 0.0 | yes |
| balcones | 29.67, -98.19 | 29.67, -98.19 | CATF Europe/US project database (geojson, project point at the plant): Balcones Cement, New Braunfels | 0.0 | yes |

Records moved by more than 20 km: 2 (fengkai 22.7 km, baimashan 22.4 km).

## Still town-level (plant not located; `coordPrecision: town` kept)

| id | point kept | note |
|---|---|---|
| niushan | 37.44, 114.5 | Only candidate found: GEM 'Kuishan Jidong Cement Plant 2' (Xingtai, 37.37, 114.72), not confirmed as the Niushan/Lincheng plant, so not applied. |
| changjiang | 19.3, 109.05 | No GEM or other plant-level point found for China Resources Cement Changjiang. |
| toral | 42.54, -6.78 | Not in GEM/CATF search results. |
| beckum | 51.76, 8.04 | GEM page has no coordinates; not in CATF. |
| duocap | 51.61, 8.34 | CATF point only to 1 decimal in latitude (51.6, 8.34). |
| eco2fly | 40.02, -3.91 | CATF point only to 2 decimals (40.01, -3.90). |
| carboneras | 36.99, -1.9 | CATF point only to 2 decimals (36.97, -1.90). |
| ruegen | 54.49, 13.58 | Greenfield plant; announced site (Sassnitz-Mukran) not re-sourced. |
| dc-kawasaki | 35.51, 139.74 | No GEM page found for the Kawasaki plant. |
| ccbenetzero | 50.59, 3.49 | CATF point (50.6, 3.0) is imprecise and ~35 km away from the current point; not applied. |
| dalmia | 11.0, 78.95 | Plant not identified (see statusNote); point is the Dalmiapuram area, 3.6 km from the GEM Dalmiapuram plant (10.97, 78.95). Flag `town` added. |

## Not re-sourced (unchanged)

Records with no `coordPrecision` flag whose point was NOT compared with a plant-level source this round: beremend, c2b, cauldon, edmonton, exshaw, hope, lengfurt, mosusol, qingzhou, stegen.
Of these, hope (CATF 53.34, -1.75 vs 53.34, -1.73), cauldon (CATF 53.04, -1.87) and c2b (Laegerdorf village centre) agree at 2-decimal level with the available references; the rest are unchecked.

## Hubs

Hub points (16) were not re-verified one by one in this round: no source with terminal/storage-site coordinates was opened. Several are indicative by nature (offshore stores, 'indicative' onshore areas). Listed as open in PROGRESS.md.
