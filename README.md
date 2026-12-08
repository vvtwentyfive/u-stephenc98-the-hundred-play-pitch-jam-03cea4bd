# Ferry of Small Hours

![Competition](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)
![Rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/vvtwentyfive/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/rank.svg)
![Reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/reward.svg)

Entry for **The Hundred-Play Pitch Jam** (`u-stephenc98-the-hundred-play-pitch-jam-03cea4bd`).

`main.ts` deterministically writes a four-line original game pitch to `/output/entry.txt`:

1. **Name** — Ferry of Small Hours
2. **Hook** — one sentence on why it is fun
3. **Core loop** — what the player does in the first 30 seconds
4. **Why replay** — what makes every run different and pulls you back

No network, no clock, no randomness — the same text on every run.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt` (UTF-8, 4 lines, under 800 characters).
