import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One original call: a definite Bitcoin price for 00:00 UTC on 8 December
// 2026, plus one sentence of reasoning. Grounded 6 Dec 2026 ~01:15 UTC:
// BTC ~$42,942 (CoinGecko) / ~$43,182 (Coinbase spot), down 3.5% in 24h
// and below $45,000 for the first time since August 2024. The slide is
// driven by the NSA/CISA post-quantum cryptography warning of 2-3 Dec,
// $1.7-2.4B of leveraged-long liquidations, and spot ETF outflows
// ($716M on 4 Dec alone, $6.2B in November), with the Fed expected to
// hike 25bp on 9 Dec. The call extends the slide ~3% into the FOMC week.
const line =
  "Bitcoin trades at $41,600 at 00:00 UTC on 8 December 2026, because the NSA post-quantum warning keeps spot ETF outflows running — $716 million on 4 December alone — while leveraged longs keep liquidating ahead of the Fed’s expected 25bp hike on 9 December.";

// The bounty gate requires 1–280 characters of UTF-8 text. Count Unicode
// code points (not UTF-16 units or bytes) so multi-byte characters count
// once, and fail loudly instead of writing an out-of-range entry.
const codePoints = [...line].length;
if (codePoints < 1 || codePoints > 280) {
  throw new Error(`line must be 1–280 code points, got ${codePoints}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Verify what actually landed on disk, not just the string in memory:
// the grader reads the file, so read it back and assert it is byte-for-byte
// the validated line — one line, no trailing newline.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== line) {
  throw new Error("entry.txt differs from the validated line");
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be exactly one line");
}
if (Buffer.byteLength(written, "utf8") !== Buffer.byteLength(line, "utf8")) {
  throw new Error("entry.txt byte length differs from the validated line");
}
