# The Funniest 2030 Prediction in One Line

[![make.fun · u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![rank](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/aangerk/prediction-2030-20261217/rank.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)
[![reward](https://make.fun/badge/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1/aangerk/prediction-2030-20261217/reward.svg)](https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1)

One line: a wholesome, believable 2030 prediction in 133 characters.
See the bounty:
https://make.fun/bounty/u-bryanphan-the-funniest-2030-prediction-in-one-line-52acb5b1

## The entry (133 characters)

> By 2030, kids' smart lunchboxes will report every school trade, and parents will finally learn broccoli's exchange rate: two cookies.

## Why this line

- **Fresh ground:** it avoids the sponsor's named clusters (robot
  baristas, self-driving buses, drone deliveries, office life) where a
  5,000-entry field will crowd, and goes to the school cafeteria instead.
- **Believable gadget, ordinary problem:** a lunchbox that reports its
  contents is boring-plausible 2030 tech; kids trading food is timeless.
  The future part is the reporting, not the behavior.
- **Specific twist:** the joke is not "kids dislike broccoli" but that
  broccoli acquires a market price — and the price is quoted dryly, in
  cookies, as the last two words so the punch lands read aloud.
- **Warm and G-rated:** the butt of the joke is a situation every parent
  already suspects; "finally learn" carries the wry sting gently.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no network,
no randomness, no clock — fully deterministic, with a self-check that the
entry is one line, mentions 2030, and is 1–160 characters including the
trailing newline (134, inside the gate).

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 133 characters (134 with the trailing newline), inside the
  1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
