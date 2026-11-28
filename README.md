# NusaStat v3 — Indonesia in Numbers

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/idham-munandar/nusadata-statistics-v3/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/idham-munandar/nusadata-statistics-v3/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

An entry for make.fun's [best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) bounty.

**NusaStat v3** is a national statistics portal for Indonesia, visibly richer than v2. A dark editorial hero with animated counters (284.4 jt population, US$1.40 T GDP, 5.03% growth, HDI 75.02) and sparkline KPI cards opens onto a 38-province tile choropleth on the first screen. Five views, all fully working: **Overview**, **Economy** (GDP growth, inflation, sector donut, exports-vs-imports, GDP per capita, Gini), **People** (census bars, 2020 age pyramid, HDI, life expectancy, schooling, internet users, wellbeing facts), **Provinces** (searchable/sortable table of all 38 provinces with population, HDI, poverty, unemployment and GDP share, a metric-switchable tile map, and a click-for-detail panel) and **Compare** (any two provinces side by side). New in v3 versus v2: GDP per capita, life expectancy, internet users, mean years of schooling and trade time series, province-level poverty/unemployment/GDP-share data, the Compare view, animated counters and sparklines. Every figure carries its source and year (BPS, World Bank WDI, BPJS Kesehatan).

## Layout

- `main.ts` — hand-in program: verifies gate caps, copies `app/` + `screenshots/`, writes `dossier.json` via the vendored library.
- `app/` — the static site (no build step, no network references): `index.html` shell, `main.js` hash router, `views.js` page renderers, `charts.js` canvas charts, `map.js` tile map, `data/` indicators, series and provinces.
- `screenshots/` — real browser renders: overview (cover), provinces, compare, and a phone view.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

## Run it locally

```
node serve.ts            # serves app/ at http://localhost:8091
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # build the hand-in
```

Licensed under the MIT License (see `LICENSE`).
