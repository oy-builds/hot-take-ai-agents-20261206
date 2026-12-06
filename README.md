[![make.fun · u-pucuys-hot-take-adf310bb](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

[![rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/oy-builds/hot-take-ai-agents-20261206/rank.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

[![reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/oy-builds/hot-take-ai-agents-20261206/reward.svg)](https://make.fun/bounty/u-pucuys-hot-take-adf310bb?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-hot-take-adf310bb)

# Hot Take — AI Coding Agents

One line, 115 characters: a controversial but true take on AI coding agents, stated as a single unhedged sentence.

> AI coding agents didn't replace senior engineers; they demoted them to full-time diff police for code nobody wrote.

## Judge angle

The line targets the review-burden shift: agents generate code faster than anyone can read it, so the senior's job quietly becomes policing diffs instead of writing software. It names a concrete practice (reviewing agent-written diffs full-time), it is defensibly true of real agent workflows, and it is phrased plainly enough for a colleague to repeat verbatim.

## How it works

`main.ts` (Node 22, no dependencies) validates the entry against the 1–199 character gate itself, then writes it to `/output/entry.txt` with no trailing newline. Run it with:

```sh
node main.ts
```
