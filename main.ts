// main.ts — Call the Bitcoin number (u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
//
// WHAT THIS DOES
// Writes one Bitcoin price call to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt): a definite price number for 00:00 UTC on 8 December 2026
// plus one sentence of reasoning. Zero dependencies, zero network,
// deterministic: the same bytes on every run.
//
// PRICE ANCHOR (re-checked at build time, 2026-12-06, WIB)
// - Finnhub / Binance BTC/USDT: $43,839.24 at 02:49:38 UTC = 09:49:38 WIB;
//   $43,746.61 (-0.24%) at 02:55:39 UTC = 09:55:39 WIB.
// - CoinGecko $43,231 at 00:31 UTC 6 Dec 2026 (via ainvest); CoinGecko-derived
//   $43,216, -3.43% 24h (via CoinCoverage); CoinDesk $43,002.16.
// - Sources cluster $43,000-$43,840. Primary anchor used: Finnhub $43,746.61
//   at 09:55:39 WIB (freshest timestamped quote at build time).
// - Champion $41,500 is -5.14% vs that anchor: a grind toward support, not a
//   break of it and not a bounce. Being right is never scored (kit brief);
//   the number exists so the reasoning has a definite claim to support.
// - Background figures, all from public sources checked 2026-12-06 ~10:00 WIB:
//   31% crash in 57 hours (Global Eye 24); 2 Dec 2026 NSA / White House
//   cryptography statement as trigger (COINOTAG); US spot BTC ETF net
//   outflows $535.7M (Corgano daily prices, 6 Dec 2026); $3.65B liquidated in
//   24h on 4 Dec (Global Eye 24); strongest support $40,940, nearest
//   resistance $45,884 (COINOTAG composite); Deribit ~3,600 BTC of options
//   paying off below $40,000 (CoinDesk); Fear & Greed index 2, lowest ever
//   (Global Eye 24); daily RSI lowest since 2018 (Global Eye 24).
//
// CANDIDATE POOL (16 entries, measured with node /tmp/candidates.mjs;
// chars = code points, bytes = UTF-8, all ASCII so chars == bytes)
//   C01 $41,500 grind-to-support      229 chars / 39 words — CHAMPION
//   C02 $40,900 test-support          247 chars / 41 words
//   C03 $39,800 break-40k             238 chars / 38 words
//   C04 $42,000 friday-low-retest     178 chars / 30 words
//   C05 $43,000 flat-weekend          163 chars / 29 words
//   C06 $43,750 consolidation         162 chars / 27 words
//   C07 $44,600 steady-level          153 chars / 25 words
//   C08 $45,884 bounce-to-resistance  190 chars / 36 words
//   C09 $45,200 oversold-bounce       186 chars / 34 words
//   C10 $47,500 short-squeeze         179 chars / 28 words
//   C11 $46,100 range-top             177 chars / 33 words
//   C12 $41,000 above-friday-low      202 chars / 31 words
//   C13 $42,635 dec5-close            148 chars / 27 words
//   C14 $40,500 capitulation-break    167 chars / 31 words
//   C15 $44,000 round-number          139 chars / 22 words
//   C16 $48,000 dip-buyers            164 chars / 28 words
// All 16 pass the 1-280 character gate; every one is a single line with a
// definite number, the target moment, and one sentence of reasoning.
//
// ELIMINATION TOURNAMENT (judge criteria in order; brief: "go through the
// criteria in order, find the first one where they differ, and let that
// decide unless a later one differs by much more")
//   Round 1 — Criterion 1 (number + reason pair, target moment stated):
//     all 16 pass; nothing eliminated.
//   Round 2 — Criterion 2 (sharpness: named driver / causal chain, not a
//     feeling or slogan): eliminated C05 (flat "no new catalyst" names the
//     absence of a driver), C06 (pure consolidation, no driver), C13
//     (mean-reversion to a close is arithmetic, not a causal story), C16
//     ("dip buyers return" is generic, no named catalyst or flow).
//     Survivors: C01, C02, C03, C04, C07, C08, C09, C10, C11, C12, C14, C15.
//   Round 3 — Criterion 3 (specificity: concrete levels, percentages, flows
//     or catalysts, checkable): eliminated C04 (round $42,000 only; "buyers
//     step in" unquantified), C15 (round $44,000; "selling eases" is an
//     unverified claim with no flow number), C07 (level cited but driver is
//     "shorts cover" with no flow figure).
//     Survivors: C01, C02, C03, C08, C09, C10, C11, C12, C14.
//   Round 4 — Criterion 4 (fit: the driver supports the size and direction
//     of the move the number implies; anchor $43,746.61):
//     - C10 $47,500 (+8.6%) and C08 $45,884 (+4.9%), C09 $45,200 (+3.3%),
//       C11 $46,100 (+5.4%): bounce stories fight the still-running flow
//       (ETF outflows + liquidations); the cited drivers (RSI snap-back,
//       peak panic) are weaker than the flow evidence pointing down.
//     - C03 $39,800 (-9.0%, breaks $40,000) and C14 $40,500 (-7.4%, breaks
//       the $40,940 strongest support): a break needs a cascade the evidence
//       does not support — Deribit's ~3,600 BTC below $40k is ~$160M, small
//       against the market, and "no buyers left" is an uncheckable absolute.
//     Survivors: C01 (-5.1%), C02 (-6.5%), C12 (-6.3%).
//   Round 5 — Criterion 5 (clarity in one pass) + tie-break (smaller text
//     wins exact ties): C01 wins. All three survivors share the same driver
//     family, but C01 is the clearest single causal chain — dated catalyst
//     (2 Dec NSA statement) + crash magnitude (31% / 57h) + two checkable
//     flows ($535.7M ETF outflows, $3.65B liquidations) + named support
//     ($40,940) — in one sentence, with the most defensible move size
//     (-5.1% grind toward support, not a touch or a break). C02 ("pushing
//     price onto the support") and C12 (only the Friday low, weaker chain)
//     add words without adding checkable content; C01 is also the shortest
//     of the three finalists (229 vs 247 vs 202 chars — C12 is shorter, but
//     loses on criteria 2-4, which outrank the size tie-break).
//   Note on length: 229 chars is longer than the eliminated short entries,
//   deliberately — criteria 2-4 dominate the size tie-break, which only
//   matters on an exact Judge-win-rate tie.
//
// CHAMPION (229 chars, 229 bytes, 39 words, 1 line — script-measured)
//   Bitcoin: $41,500 at 00:00 UTC on 8 December 2026, because after a 31%
//   crash in 57 hours on the 2 December NSA cryptography scare, $535.7M of
//   ETF outflows and $3.65B of liquidations keep forcing sellers toward the
//   $40,940 support.
//   Written file is 230 bytes (one trailing newline), still inside the
//   1-280 gate either way. Local determinism check 2026-12-06 ~10:02 WIB:
//   two runs to different output dirs, byte-identical, sha256
//   19ca8479d6778ecbb95984cabdc5b8e222b038ba48767afcb05fd481a923d565.
//
// GATE (kit: /output/entry.txt must be UTF-8 text, 1-280 characters, not
// only whitespace; invalid entries are never judged and take no prize).
// This program enforces the gate before writing: single line, non-empty,
// 1-280 chars, contains a "$<number>" price and a "because" reason clause.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin: $41,500 at 00:00 UTC on 8 December 2026, because after a 31% crash in 57 hours on the 2 December NSA cryptography scare, $535.7M of ETF outflows and $3.65B of liquidations keep forcing sellers toward the $40,940 support.";

// Gate validation (mirrors the kit gate, plus the brief's number+reason rule).
const chars = [...ENTRY].length;
if (ENTRY.trim().length === 0) throw new Error("entry is empty");
if (ENTRY.includes("\n")) throw new Error("entry must be a single line");
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, outside the 1-280 gate`);
}
if (!/\$\d[\d,]*/.test(ENTRY)) throw new Error("entry has no definite price number");
if (!/because/i.test(ENTRY)) throw new Error("entry has no reason clause");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
