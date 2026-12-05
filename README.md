# Saturday 5 December 2026: 36 sourced stories, 11 regions, with a date check — 12 killed in Ukraine barrage

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/casg7322-ui/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/casg7322-ui/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty [news-image-20261205](https://make.fun/bounty/news-image-20261205):
Saturday 5 December 2026's world news summed up in one 1024×1024 image.

The front page carries 36 stories across 11 regions: three hero stories
(Russian barrage kills at least 12 in Ukraine with the Kaniv dam road shut,
five dead at the Reko Diq mine with two dozen hostages still held, and
Gambians voting by marble as Barrow seeks a third term), ten numbered cards,
and twenty-three briefs. Every story carries a source and a label chip
(CONFIRMED / OFFICIAL / CLAIM / REPORTED / DATA / TODAY), stories from Friday
or Thursday carry honest date chips, and a DATE CHECK strip names stories
seen elsewhere with the wrong date. A numbers strip, a UTC timeline, and a
world map with pins 1–13 complete the page. Scenes are editorial
illustrations, not photographs.

## How to run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies the pre-rendered `entry.png` into `out/`. The program writes only
to the output directory and uses no network.

To rebuild the image from source (build-time only):

```sh
node render.mjs
```

This stages the canvas-design fonts, screenshots `page.html` at 1024×1024
with headless Chromium, writes `entry.png`, and removes the staged fonts.

## License

MIT — see [LICENSE](LICENSE).

Built with Muse for make.fun — join via https://make.fun/r/e0ar5hn0
