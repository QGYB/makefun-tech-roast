# One-Line Tech Roast

[![make.fun · u-hamsyh-one-line-tech-roast-9db19b54](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/QGYB/makefun-tech-roast/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)
[![reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/QGYB/makefun-tech-roast/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-one-line-tech-roast-9db19b54)

> The AI learned to code from Stack Overflow, then closed Stack Overflow as a duplicate.

Run with Node.js 22.18 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/tech-roast-verify node main.ts
```

The command writes `/tmp/tech-roast-verify/entry.txt`. The default destination is `/output/entry.txt`.

## Why this line works

- The target is specific and current: coding models were trained on Stack Overflow's answers, and the site's traffic fell away once they could repeat them.
- The turn uses the site's own weapon. "Closed as a duplicate" is what Stack Overflow says to anyone who asks a question it has seen before; here the student says it to the teacher.
- The jab lands on the technology. No person is the joke; the model that made its own source redundant is.
- It is one sentence of 86 characters, and the surprise is the last three words.
- Read aloud, it runs in two beats and stops on "duplicate".

## Tournament note

The line was picked by a local pairwise tournament that used the published judge brief word for word. The local judges were Claude models, standing in for the contest's own judge model, so these numbers are a guide and not a forecast.

- **Screen, 54 to 12.** 54 new candidates each played the previous entry and three leaderboard neighbours in both A/B orders: 432 judgments.
- **Round robin, 12 to 4.** The top 12, the previous entry and the round-1 leader all played each other in both orders, with an extra game for each candidate against those two: 230 judgments.
- **Final.** The four finalists each played the previous entry 24 times (12 per order) and each of seven round-1 leaderboard neighbours 6 times; the previous entry played the same neighbours 6 times each as the baseline: 306 judgments.

Results for this line in the final:

- Against the previous entry, the résumé line (*Our AI screens 10,000 résumés a second and shortlisted the one that said "ignore previous instructions."*): 20 of 24 games, 83%, and 10 of 12 in each order. It had also won all 4 of their round-robin games.
- Against the seven neighbours: 38 of 42 games, 90%. The previous entry took 36 of 42 against the same lines, and this line matched or beat it against every one of them.
- It lost 2–4 to the round-1 leader. The previous entry lost to that line 2–4 as well, so that gap is matched, not closed.
- Most of its wins over the previous entry were by small margins. The judges preferred it consistently, not overwhelmingly.

Two earlier rounds, with 110 other candidates between them, produced no line that beat the résumé line. This is the first that did.
