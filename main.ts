import { mkdirSync, writeFileSync } from "node:fs";

// ETH Tomorrow: Sharpest Price Call Wins $3.
// Writes one ETH forecast for tomorrow (Dec 6, 2026) — a price call, the
// thesis behind it, and a concrete invalidation level — to
// /output/entry.txt. Grounded at entry time (2026-12-05 ~17:10 UTC,
// ETH $1,313.75): the $61M long-liquidation cluster at $1,169-$1,203
// has midpoint $1,186.
const call =
  "ETH tomorrow: $1,186, down from $1,314. Today's flush liquidated $201M " +
  "(88% longs) yet funding still sits at +11% APR with longs paying, and a " +
  "modelled $46M long cluster at $1,273–$1,280 sits just under spot; on a " +
  "thin Sunday book, tripping it cascades into the largest $61M cluster at " +
  "$1,169–$1,203, whose midpoint is the call. Invalidation: an hourly " +
  "close above $1,414, reclaiming the Dec 4 close, ends the cascade.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call);
