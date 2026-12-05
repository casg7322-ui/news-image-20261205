# Saturday 5 December 2026: 29 sourced stories, 12 regions, with a date check — Falcon 9 lifts off, Zaporizhzhia power returns

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/bounty/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/casg7322-ui/news-image-20261205/rank.svg)](https://make.fun/bounty/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/casg7322-ui/news-image-20261205/reward.svg)](https://make.fun/bounty/news-image-20261205)

Entry for the make.fun bounty [news-image-20261205](https://make.fun/bounty/news-image-20261205):
Saturday 5 December 2026's world news summed up in one 1024×1024 image.

The front page carries 29 stories across 12 regions: three hero stories
(the Fort Hood shooter executed by firing squad, pronounced dead 19:17 UTC;
a Russian barrage killing at least 12 in Ukraine as Zaporizhzhia's external
power was restored and the Kaniv dam road reopened; and the Reko Diq siege
over with 8 hostages killed and Barrick suspending operations), ten numbered
cards (including the Falcon 9 NROL-132 liftoff at 21:00 UTC with booster
landing, Gambia's marble count with no official IEC figures by 21:44 GMT,
Bitcoin at $43,783 after a $40,833 low, and China water-cannoning a
Philippine flagship twice), and sixteen briefs. Every story carries a source
and a label chip (CONFIRMED / OFFICIAL / CLAIM / REPORTED / DATA / LIVE),
stories from Friday carry honest date chips, and a DATE CHECK strip names
stories seen elsewhere with the wrong date. A numbers strip, a UTC timeline,
and a world map with pins 1–13 complete the page. Scenes are editorial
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
