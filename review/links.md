# Link check (round 2, Task 4, 6 Dec 2026)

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
