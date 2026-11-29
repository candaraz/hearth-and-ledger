# Hearth & Ledger

A household budget site for one fictional family, the Hartleys, covering November 2026. Every figure on the site is computed in the browser from 24 seeded transactions — nothing is hard-coded.

[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/candaraz/hearth-and-ledger/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/candaraz/hearth-and-ledger/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

## The November data

Two paychecks bring in $5,840.00. Spending is $4,114.64, leaving $1,725.36. Against the 50/30/20 guide the month runs needs-heavy: needs are 52.7% of income ($3,080.51), wants just 4.9% ($284.13), and savings 12.8% ($750.00) — behind the 20% guide. The Planner page says so in words, computed from the same numbers.

## Pages

- **Dashboard** — income, spent and left-to-spend; the 50/30/20 strip with actual vs guide; spent-vs-plan bars per category; the five most recent transactions.
- **Planner** — edit the planned amount for each category and watch the totals and the 50/30/20 check update live, with an advice line generated from the computed percentages.
- **Transactions** — the full list with a category filter and a working add-transaction form that updates every total on the site.
- **Goals & Bills** — savings goals with progress (Emergency fund $6,200 of $10,000; Holiday in June $850 of $1,800; New laptop $340 of $1,200) and the upcoming December bills.

Edits and added transactions persist in localStorage; a reset button restores the November seed.

## Run it

```
node serve.ts
```

Then open the printed local address. No build step and no network loads: every script, style and image is a file in `app/` or a screenshot in `screenshots/`.

## Files

- `app/index.html`, `app/style.css` — shell and the warm hearth styling
- `app/js/data.js` — the November seed: transactions, plan, goals, bills
- `app/js/format.js` — money and date formatting
- `app/js/store.js` — state, totals, localStorage persistence
- `app/js/dashboard.js`, `app/js/planner.js`, `app/js/transactions.js`, `app/js/goals.js` — one renderer per page
- `app/main.js` — hash router and navigation
- `main.ts` — copies `app/` and `screenshots/` to the output folder and writes the dossier

## License

MIT — see `LICENSE`.
