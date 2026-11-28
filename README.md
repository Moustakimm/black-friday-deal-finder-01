# DealHunt — Black Friday 2026 deal finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Moustakimm/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Moustakimm/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: **37 verified deals** across Tech, Gaming, Home, Beauty, Fashion and Toys, each with its store, sale price, usual price, discount, check time, price source and an honest verdict (NEW LOW / STRONG DEAL / FAIR / WEAK) with the evidence behind it.

## What it does

- Search by product, store or category; filter by category, store, discount (25%+ / 40%+ / 50%+) and verdict; sort by biggest discount, most money saved, price or best verdict.
- Cross-store comparison: the AirPods Pro 3 listing shows the price at Amazon, Best Buy and Target side by side.
- A detail page for every deal (hash route `#/deal/<id>`) with the verdict reasoning, check time, source and the comparison table.
- Phone layout: the grid reflows to one column under 600px.
- No network loads: vanilla JS, no framework, everything served from `app/`.

## How the deals were checked

Every price was read on the evening of 28 November 2026 (UTC) from the store page or the deals roundup named on the card — The Shortcut, CNN Underscored, TradingView/Benzinga, 9to5Google, the Target roundup and named creator roundups. The discount on each card is computed from the two prices, never typed in. One deal is deliberately marked WEAK (MacBook Neo at Target, 7% off, cheaper at Amazon) — the verdicts are honest, not all praise.

## Run it

```sh
node serve.ts   # serves app/ at http://localhost:8080 (or use any static server)
```

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored `vendor/makefun-frontend.ts` library.

## License

MIT — see `LICENSE`.
