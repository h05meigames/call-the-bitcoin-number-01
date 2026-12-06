# Call the Bitcoin number

[![make.fun · u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/h05meigames/call-the-bitcoin-number-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/h05meigames/call-the-bitcoin-number-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2?utm_source=github&utm_medium=readme&utm_campaign=u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

One original Bitcoin price call for 00:00 UTC on 8 December 2026, written for the
[Call the Bitcoin number](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
bounty on [make.fun](https://make.fun/r/0ene8b3q).

## The call

> Bitcoin trades at $41,600 at 00:00 UTC on 8 December 2026, because the NSA post-quantum warning keeps spot ETF outflows running — $716 million on 4 December alone — while leveraged longs keep liquidating ahead of the Fed’s expected 25bp hike on 9 December.

## How it works

`main.ts` (Node 22+, standard library only) writes the call to
`/output/entry.txt` — one line, one sentence, UTF-8, 256 characters, within
the 1–280 character gate, with no trailing newline. A code-point
length guard fails loudly instead of writing an out-of-range entry.

## Run it

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
