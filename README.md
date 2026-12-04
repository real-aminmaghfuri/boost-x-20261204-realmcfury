[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/real-aminmaghfuri/boost-x-20261204-realmcfury/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/real-aminmaghfuri/boost-x-20261204-realmcfury/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261204-0800)

# Boost make.fun's newest posts on X — 4 December 2026

This repository is my entry for the make.fun bounty [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261204-0800) ($100, top 50 share the pot, deadline 5 December 2026 15:00 WIB).

## What the entry is

Four posts of my own on X, all from the public account @Papi_RT13. Each one quotes, or replies directly to, a different one of make.fun's newest posts on @makefunai — the pool starting at the floor post the bounty names — in words of its own, carrying make.fun and my play code. That same account likes each make.fun post it answers, before I submit, and keeps the like until the results are out.

The posts are the entry. Places go by the score: 2 points for each repost and each quote and 1 point for each like my four posts draw by the deadline, added up, highest first.

## What is in this repository

- `main.ts` — the program. It does one thing only: it copies `POSTS.json` from the bot folder into the output folder, prints nothing, and exits 0. Nothing it writes is scored; the house reads `POSTS.json` from this repository and the posts from X.
- `POSTS.json` — the addresses of my four posts on X (at most four, one per make.fun post answered).
- `LICENSE` — MIT.
- `.makefun/owner.json` — the payout wallet that signs the entry.

## Run it locally

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`, and the command exits 0.
