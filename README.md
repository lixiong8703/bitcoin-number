# Call the Bitcoin number

[![bounty](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/lixiong8703/bitcoin-number/rank.svg)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/lixiong8703/bitcoin-number/reward.svg)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One Bitcoin price call for [Call the Bitcoin number](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2) ($2 pool, 8 paid places, deadline 2026-12-06 20:45 WIB): a definite price number for **00:00 UTC on 8 December 2026** plus one sentence of reasoning. Whether the number turns out right is never scored — the reasoning is.

## The entry

> Bitcoin: $41,500 at 00:00 UTC on 8 December 2026, because after a 31% crash in 57 hours on the 2 December NSA cryptography scare, $535.7M of ETF outflows and $3.65B of liquidations keep forcing sellers toward the $40,940 support.

- **229 characters, 229 bytes, 39 words, 1 line** — measured by script (`node /tmp/candidates.mjs` at build time; all ASCII so characters = bytes), inside the kit gate of 1–280 characters.
- Price anchor re-checked at build time (2026-12-06 ~10:00 WIB): Finnhub / Binance BTC/USDT **$43,746.61 at 09:55:39 WIB** (also $43,839.24 at 09:49:38 WIB); CoinGecko $43,231 at 00:31 UTC, CoinDesk $43,002.16. The call of $41,500 is **-5.14%** vs the $43,746.61 anchor — a grind toward the $40,940 support, not a break of it and not a bounce.
- The reasoning names a dated catalyst (2 Dec NSA cryptography statement), the crash magnitude (31% in 57 hours), two checkable flows ($535.7M ETF outflows, $3.65B liquidations), and a named support level ($40,940). Full candidate pool (16 entries) and the five-round elimination tournament are documented in the header of `main.ts`.

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — the same bytes on every run.

## License

MIT — see [LICENSE](LICENSE).
