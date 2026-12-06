# Link check

## Round 3, Task 4 (6 Dec 2026): full pass over every URL
- `sources` + `news` now hold **280 unique URLs**. Nine of them are the ones already logged as unverifiable in round 2 (table at the bottom); the other **271 were all opened in this pass**, so together with the ~60 of round 2 every URL has now been tried at least once.
- Same limit as before: the shell has no web access and every check was a WebFetch call, which often returns a stored copy (the tool prints `retrieved_at`). "Real content" means the tool returned the expected article or document, not that the live site was reached.
- Result of the 271: **247 real content** (a few behind a paywall but with the article visible or identifiable: `hn.cz`, `lavenir.net`), **1 dead** (replaced), **23 could not be verified** (tool blocked or errored; not shown to be dead; kept).
- No " (link dead)" mark was added: the only dead link was replaced.

### Replaced
| id | old URL | new URL | why |
|---|---|---|---|
| c2b | thyssenkrupp.com/en/newsroom/press-releases/pressdetailpage/starting-signal-for-construction-of-one-of-the-worlds-first-carbon-neutral-cement-plants-...-289613 | aggbusiness.com/ab9/news/holcim-starts-construction-one-worlds-first-carbon-neutral-cement-plants | The thyssenkrupp page answers "Seite nicht gefunden" (404), checked twice; a search still shows the release of 22 Apr 2024. The AggBusiness article of 23 Apr 2024 covers the same event (Lägerdorf, thyssenkrupp pure oxyfuel) and opens. |

### Could not be verified in round 3 (kept as is)
| id(s) | URL | what happened |
|---|---|---|
| usinenouvelle.com ...lumbres-le-futur-four... | robots_disallowed | blocked or errored |
| pap.pl/mediaroom/holcim-polska-projekt-kujawy-go4ecoplanet-zredukuje-niemal-o-100-proc-emisje-co2-z | Incapsula bot-protection page | blocked or errored |
| co2llect | cemex.de ...foerdervereinbarung... | Incapsula bot wall |
| co2llect | cemex.de ...webseite...-ist-online | robots_disallowed |
| co2llect | cemex.de ...buergerdialog... | Incapsula bot wall |
| goco2/airvault | france3-regions.franceinfo.fr/.../goco2-... | URL too long for the fetch proxy, HTTP 403 |
| hope/peak cluster | cheddleton-pc.gov.uk/.../The_Peak_Cluster_Report_v1.2_20260911_compact.pdf | client_error from the fetch tool |
| dalmia | adlittle.com/en/insights/viewpoints/green-cement-next-frontier-indian-cement-industry | client_error |
| dalmia | adlittle.com/in-en/insights/viewpoints/green-cement-next-frontier-indian-cement-industry | client_error |
| somzero | mintur.gob.es PERTE press note | client_error |
| ruegen | ms-aktuell.de/welt/schwenk-ruegen-zementwerk-25-11-2026/ | client_error |
| toral | gasworld.com/story/spain-awards-e119m-for-co2-capture-project-at-el-bierzo-cement-plant | client_error |
| hubs/hope? | iogpeurope.org/wp-content/uploads/2025/07/CO2-Storage-Projects-in-Europe-map_July25.pdf | client_error |
| cemex rti (balcones?) | agg-net.com/news/cemex-and-rti-to-advance-carbon-capture-technology | client_error |
| changjiang | crcement.com.hk/MediaHighlights/2024-02-20/568639.html | bot wall |
| changjiang/other | xjrb.com/2025/0625/668852.shtml | client_error |
| beishui | baike.baidu.com/item/北京金隅北水环保科技有限公司 | robots_disallowed |
| japan clusters | jogmec.go.jp/content/300395114.pdf | robots unreachable |
| japan clusters | jogmec.go.jp/content/300391334.pdf | robots unreachable |
| japan clusters | jogmec.go.jp/content/300391337.pdf | robots unreachable |
| beishui | paper.people.com.cn/zgnyb/html/2023-09/18/content_26019109.htm | https->http redirect not followed by the tool |
| japan clusters | sekkoren.jp/pdf/ccs_value_chain_seminar_2025_no_08.pdf | robots unreachable |
| boral-highlands | aggbusiness.com/boral-and-calix-link-ccus-cement-project | robots unreachable |

Specific notes: `pap.pl`, `usinenouvelle.com` and three `cemex.de` pages are bot-walled or disallow the tool; `france3-regions.franceinfo.fr` has a URL too long for the fetch proxy; `paper.people.com.cn` redirects from https to http and the tool does not follow it. Cemex's own pages for co2llect therefore rest on the CINEA factsheet and Global Cement items, which open.

---

## Round 2, Task 4 (6 Dec 2026), kept for the record


## Coverage, stated plainly
- `sources` + `news` hold **275 unique URLs**. The shell has no web access, so every check was a WebFetch call, which often returns a stored copy (the tool prints `retrieved_at`) and not a live request. A "loads" below therefore means: the tool returned the real article text for that address, not that the live server answered at this minute.
- **About 60 URLs were opened in this pass**, chosen by risk: paywalled or aggregator pages (S&P Global, Investing.com, MarketScreener), Chinese, Taiwanese and Japanese sites, `?p=` query links, tag/list pages, small outlets, and the first eight EU/CATF/Air Liquide/Holcim pages. The other ~215 URLs (mainly CINEA fact sheets, company newsrooms, Global Cement and CemNet articles) were **not re-opened in this pass**; nothing is claimed about them.

## Result of the ~60 opened
- Real content, nothing to change: about 48.
- Replaced: 1 (below).
- Dead (404 / homepage redirect): **0 found**, so no " (link dead)" marks were added.
- Could not be verified (tool blocked, not shown to be dead): 10, listed below; links kept.

## Replacements
| id | old URL | new URL | why |
|---|---|---|---|
| lebec | globalcement.com/news/itemlist/tag/National Cement Company of California (tag list, would not open) | globalcement.com/news/item/18499-national-cement-and-carbon-terravault-partner-for-california-s-first-net-zero-cement-plant | The tag page is a list, not the item; the item page is the 4 Mar 2025 MoU story the news line describes |

## Added while replacing a bot-walled link
| id | new news item | URL | note |
|---|---|---|---|
| beishui | 2023-01: EPC contract for the 100 kt/yr unit won by Beijing Zhuzong Group, CNY 134.99 m | m.jiemian.com/article/8818779.html | Looked for support for the "CNY 183.3 m" cost line; this source gives a different figure (EPC contract, not total investment). Both kept; see conflicts.md |

## Could not be verified (kept as is)
| id(s) | URL | what happened |
|---|---|---|
| beishui (news "Cost check", 2023) | huanbao.bjx.com.cn/topics/beijingjinyu/ | Aliyun bot-challenge page; also a topic index, not an article. Not bypassed. Kept; weak source |
| hualien (source + news) | udn.com/news/story/7252/7749220 | client error from the fetch tool |
| changjiang | hainan.gov.cn/.../b7905a5e....shtml | robots.txt unreachable |
| changjiang | dcement.com/article/202410/232243.html | robots.txt unreachable |
| beishui, niushan | bjtzh.org.cn/member_consultation_details1.html | robots.txt unreachable |
| mucc-kanda, aso-kanda | jogmec.go.jp/news/release/release_01310.html | robots.txt unreachable |
| baimashan | news.cn (Nov 2026) and tanjiaoyi.com article | http/https redirect loop in the tool |
| fengkai | ldhxcn.com/.../57347.html | same redirect loop |

## Checked and fine, worth a note
- changjiang, The Paper article: the page's headline topic is a "waste-free city" feature, but it does contain the sentence that the low-concentration flue-gas capture project at the China Resources Cement plant is running steadily, which is what the news line says.
- Pages that carry a login prompt or soft paywall but still show the full article text: MarketScreener (Cementir/ACCSION), S&P Global (2 items).
- `?p=` links (ifrf.net, iogpeurope.org, themarketonline.com.au) load the intended articles.
