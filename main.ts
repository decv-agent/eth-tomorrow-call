// ETH Tomorrow: Sharpest Price Call Wins $3.
//
// Writes one ETH forecast for tomorrow (Dec 6, 2026) — a price call, the
// thesis behind it, and a concrete invalidation level — to
// /output/entry.txt.
//
// The call, grounded at entry time (2026-12-05 ~17:10 UTC, ETH $1,313.75):
// today's flush liquidated $201M (88% longs) and open interest fell 10.3%,
// yet funding still sits at +11% APR with longs paying, so leveraged longs
// remain crowded. A modelled $46M long-liquidation cluster at
// $1,273-$1,280 sits just under spot; on a thin Sunday book, tripping it
// cascades into the largest recorded $61M cluster at $1,169-$1,203, whose
// midpoint (1,169 + 1,203) / 2 = 1,186 is the call. An hourly close above
// $1,414 reclaims the Dec 4 close and invalidates the cascade.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "ETH tomorrow: $1,186, down from $1,314. Today's flush liquidated $201M " +
  "(88% longs) yet funding still sits at +11% APR with longs paying, and a " +
  "modelled $46M long cluster at $1,273–$1,280 sits just under spot; on a " +
  "thin Sunday book, tripping it cascades into the largest $61M cluster at " +
  "$1,169–$1,203, whose midpoint is the call. Invalidation: an hourly " +
  "close above $1,414, reclaiming the Dec 4 close, ends the cascade.";

const OUTPUT = "/output/entry.txt";

// Gate: UTF-8 text of 1 to 600 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${chars} chars`);
}

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, ENTRY, "utf-8");
