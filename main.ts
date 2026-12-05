// Rapid BTC Call Sprint — one-line Bitcoin price call for the AI judge.
// The judge scores the line in entry.txt on specificity, signal, and believability,
// so the call below commits to a direction, a level, and a timeframe the market
// can check later, and carries a real signal behind it.
//
// Grounding (live market, 2026-12-05 ~00:52 UTC): BTC ~$44,700, down ~15.7% on
// the day, intraday low $42,000, ~$3.6B of liquidations, previous close ~$53,028.
// The call: a capitulation-wick bounce reclaiming $48,000 by Monday — a believable
// level after a 13%-a-day drop, not a fantasy number, on the signal that
// capitulation wicks mark lows, not new downtrends.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin reclaims $48,000 by Monday — the $42,000 wick liquidated $3.6B of longs, and capitulation wicks mark lows, not new downtrends.";

// The gate requires entry.txt to be UTF-8 text of 1-160 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid entry.
if (CALL.length < 1 || CALL.length > 160 || CALL.trim().length === 0) {
  throw new Error(`entry line must be 1-160 characters, got ${CALL.length}`);
}
// The gate counts characters, but the ranking tie-break counts bytes, so report
// both — a shorter byte count wins an exact win-rate tie.
const byteLength = Buffer.byteLength(CALL, "utf8");
console.log(`entry.txt: ${CALL.length} chars, ${byteLength} bytes`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`wrote ${join(outDir, "entry.txt")}`);
