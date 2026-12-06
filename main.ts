// ETH Tomorrow: Sharpest Price Call Wins $3.
//
// Writes one ETH forecast for tomorrow — a price call, the thesis behind
// it, and a concrete invalidation level — to /output/entry.txt.
//
// R2 revision, re-grounded 2026-12-06 ~02:30 UTC (ETH $1,360): Saturday's
// flush liquidated $288M in 24h (75% longs) into a $1,243 low, and the
// pace has since died ($335K in the last hour) while OI-weighted funding
// flipped negative (-0.0016%/8h, shorts pay) and open interest fell 6% —
// the forced seller is spent. Sunday held a higher low at $1,327 with ETF
// desks shut. The leverage left sits overhead: the Binance liquidation
// map stacks $147M of short liquidations above spot (85% of mapped fuel)
// against $26M of longs below, led by a $26M cluster at $1,427, with a
// $10.6M pocket at $1,384 as the trigger. Clearing $1,384 forces
// covering into $1,427, Saturday's $1,429 high, before Monday's ETF
// reopen can cap the move. An hourly close below $1,327 breaks Sunday's
// low and invalidates the squeeze.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "ETH tomorrow: $1,426, up from $1,360. Saturday flushed $288M (75% longs) " +
  "to $1,243; forced selling has died ($335K last hour), funding " +
  "flipped negative (-0.0016%/8h, shorts pay), OI down 6%. Sunday held a " +
  "higher low at $1,327 with ETF desks shut, and the leverage left is " +
  "overhead: $147M of short liquidations (85% of mapped fuel) vs $26M of " +
  "longs below, led by $26M at $1,427. Clearing the $1,384 pocket forces " +
  "covering into that cluster — Saturday's $1,429 high — before Monday's " +
  "ETF reopen caps it. Wrong on an hourly close below $1,327: breaking " +
  "Sunday's low proves sellers still set the price.";

const OUTPUT = "/output/entry.txt";

// Gate: UTF-8 text of 1 to 600 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, ENTRY, "utf-8");
