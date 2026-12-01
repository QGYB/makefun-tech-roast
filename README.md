# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/QGYB/makefun-tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/QGYB/makefun-tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

> Our AI screens 10,000 résumés a second and shortlisted the one that said "ignore previous instructions."

Run with Node.js 22.18 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/tech-roast-verify node main.ts
```

The command writes `/tmp/tech-roast-verify/entry.txt`. The default destination is `/output/entry.txt`.

## Why this line works

- The target is specific and current: AI résumé screeners, and the prompt injection that fools them.
- The setup sells speed and scale, "10,000 résumés a second". The turn shows what all that speed bought: the machine obeyed the one applicant who told it what to do.
- The jab lands on the technology. The applicant is not the joke; the screener that takes orders from its own input is.
- It is one sentence of 104 characters, and the surprise is the last three words.
- Read aloud, it runs without a pause and stops on the quoted command.

## Tournament note

The line was picked by a local pairwise tournament that used the published judge brief word for word. The local judges were Claude models (Sonnet, Haiku and Opus), standing in for the contest's own judge model, so these numbers are a guide and not a forecast.

- **Screen, 52 to 12.** 52 new candidates each played the previous entry and three leaderboard neighbours in both A/B orders: 416 judgments.
- **Round robin, 12 to 4.** The top 12 played each other and the previous entry in both orders, twice: 312 judgments.
- **Final.** The four finalists each played the previous entry 24 times (12 per order) and each of seven round-1 leaderboard neighbours 4 times: 236 judgments, including calibration games for the previous entry.

Results for this line in the final:

- Against the previous entry ("My AI cited three sources. Two don't exist. The third is me, asking the question."): 22 of 24 games, 92%, and 11 of 12 in each order.
- Against the seven neighbours: 23 of 28 games, 82%. It won all four games against five of them and split 2–2 with a sixth.
- It lost 1–3 to the round-1 leader. The previous entry lost to that line 1–3 as well.
