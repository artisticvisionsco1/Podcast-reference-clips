// bet01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — online sports betting was essentially banned until
// 2018 (Supreme Court, Murphy v. NCAA). Since then studies link it to car theft, bankruptcy, divorce, antidepressants;
// an ad every ~50 s; timeouts you can click out of, then "boost" prompts. Takeaway: deposit limits, self-exclusion,
// 1-800-GAMBLER (US, free, 24/7). The source's DOAC box (clip ~68.5-81.5) is covered by cards.
import { listCard, wordCard, counterCard, peopleRowCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 147.625, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [11.0833, 17.875, 30.875, 86.2083],
  shots: [
    face(0, 11.0833, { in: null, punch: [{ t: 3.64, s: 1.08 }, { t: 8.46, s: 1.1 }], overlay: bannerOverlay('YOUNG MEN ARE LOSING BIG', 11.0) }),
    face(11.0833, 17.875, { in: W, punch: [{ t: 14.44 - 11.0833, s: 1.08 }] }),
    face(17.875, 34.6, { in: W, punch: [{ t: 23.6 - 17.875, s: 1.08 }, { t: 26.2 - 17.875, s: 1.08 }, { t: 29.04 - 17.875, s: 1.1 }] }),
    { kind: '2d', t0: 34.6, t1: 40.2, in: WC, draw: wordCard({ title: 'ONLINE SPORTS BETTING BANNED UNTIL', word: '2018', at: .36, px: 200,
      sub: 'then the Supreme Court changed it', subAt: 37.94 - 34.6, pill: 'MURPHY v. NCAA', pillAt: 38.6 - 34.6 }) },
    face(40.2, 48.8, { in: W, punch: [{ t: 41.6 - 40.2, s: 1.08 }, { t: 45.0 - 40.2, s: 1.08 }] }),
    { kind: '2d', t0: 48.8, t1: 60.2, in: WC, draw: listCard({ title: 'LINKED TO LEGAL BETTING', y: .16, gap: 150, check: false, items: [
      { t: 49.06 - 48.8, text: 'CAR THEFT', px: 54 }, { t: 51.58 - 48.8, text: 'BANKRUPTCY', px: 54 },
      { t: 52.88 - 48.8, text: 'LESS INVESTING', px: 54 }, { t: 54.96 - 48.8, text: 'WEIGHT GAIN', px: 54 },
      { t: 56.0 - 48.8, text: 'SPOUSAL ABUSE', px: 54 }, { t: 58.06 - 48.8, text: 'DIVORCE', px: 54 },
      { t: 59.08 - 48.8, text: 'ANTIDEPRESSANTS', px: 54 }] }) },
    face(60.2, 68.3, { in: W, punch: [{ t: 64.04 - 60.2, s: 1.1 }, { t: 67.42 - 60.2, s: 1.08 }] }),
    { kind: '2d', t0: 68.3, t1: 75.0, in: WC, draw: wordCard({ title: 'IT SHOWS UP IN THE', word: 'NATIONAL DATA', at: 70.72 - 68.3 - .3, px: 120,
      sub: 'which is amazing', subAt: 73.3 - 68.3, pill: 'IT SHOULD BE ZERO', pillAt: 74.62 - 68.3 - .2 }) },
    { kind: '2d', t0: 75.0, t1: 81.6, in: WC, draw: peopleRowCard({ title: 'ONLY A SMALL SUBSET BETS LIKE THIS', n: 9, y: .34,
      times: [null, null, 79.22 - 75.0, null, null, null, 79.5 - 75.0, null, null], hot: 2, hotAt: 81.22 - 75.0 - .2, hotLabel: 'MOVES NATIONAL NUMBERS' }) },
    face(81.6, 86.2083, { in: W, punch: [{ t: 85.46 - 81.6, s: 1.1 }] }),
    { kind: '2d', t0: 86.2083, t1: 92.0, in: WC, draw: counterCard({ label: 'A BETTING AD EVERY', to: 50, suf: ' SEC', px: 220, at: .2, dur: .9,
      sub: 'during the games', subAt: 89.4 - 86.2083 }) },
    face(92.0, 102.6, { in: W, punch: [{ t: 94.82 - 92.0, s: 1.08 }, { t: 97.66 - 92.0, s: 1.08 }, { t: 101.38 - 92.0, s: 1.08 }] }),
    { kind: '2d', t0: 102.6, t1: 117.6, in: WC, draw: listCard({ title: 'HOW THE APPS SPOT YOU', y: .2, gap: 220, check: false, items: [
      { t: 104.78 - 102.6, text: 'BETTING A TON', px: 62, sub: 'in the middle of the night' },
      { t: 111.12 - 102.6, text: 'ON HUNGARIAN BADMINTON', px: 54, sub: 'or some other obscure match' },
      { t: 116.22 - 102.6, text: 'A BETTING TIMEOUT', px: 62 }] }) },
    face(117.6, 124.0, { in: W, punch: [{ t: 120.18 - 117.6, s: 1.08 }, { t: 122.54 - 117.6, s: 1.1 }] }),
    { kind: '2d', t0: 124.0, t1: 129.7, in: WC, draw: wordCard({ title: "WHILE YOU'RE THERE, THEY PUSH YOU TO", word: 'BET MORE', at: 127.2 - 124.0 - .3, px: 170,
      pill: '"BOOST" PROMPTS', pillAt: 126.14 - 124.0 - .6 }) },
    face(129.7, 142.9, { in: W, punch: [{ t: 135.52 - 129.7, s: 1.08 }, { t: 140.34 - 129.7, s: 1.1 }] }),
    { kind: '2d', t0: 142.9, t1: 147.625, in: WC, draw: listCard({ title: "IF IT'S YOU OR A FRIEND", y: .2, gap: 210, items: [
      { t: .3, text: 'SET A DEPOSIT LIMIT', px: 58 }, { t: 1.3, text: 'USE SELF-EXCLUSION', px: 58, sub: 'most states and apps offer it' },
      { t: 2.4, text: 'CALL 1-800-GAMBLER', px: 58, sub: 'US, free, 24/7' }] }) },
  ],
  lockups: [
    { t0: 0, t1: 5.9, lines: [[{ w: 'a subset of people', k: 's', at: 3.3 }], [{ w: 'can do this responsibly', k: 'bo', at: 4.62 }]] },
    { t0: 5.95, t1: 11.0833, lines: [[{ w: 'a very large cohort', k: 's', at: 7.66 }], [{ w: "of young men can't", k: 'hl', at: 9.44 }]] },
    { t0: 11.15, t1: 17.875, lines: [[{ w: 'a bonanza for', k: 'bo', at: 14.22 }], [{ w: 'pre-IPO investors', k: 's', at: 15.96 }]] },
    { t0: 17.93, t1: 25.9, lines: [[{ w: 'whenever you', k: 's', at: 22.3 }], [{ w: 'change a rule', k: 'bo', at: 23.6 }]] },
    { t0: 25.95, t1: 34.6, lines: [[{ w: 'social scientists', k: 's', at: 26.2 }], [{ w: 'what did that do?', k: 'hl', at: 28.9 }]] },
    { t0: 40.25, t1: 44.4, lines: [[{ w: 'we now have', k: 's', at: 40.44 }], [{ w: 'evidence', k: 'hl', at: 41.6 }]] },
    { t0: 44.45, t1: 48.8, lines: [[{ w: 'a paper', k: 's', at: 44.92 }], [{ w: 'coming out on this', k: 'bo', at: 45.18 }]] },
    { t0: 60.25, t1: 65.0, lines: [[{ w: 'a real life version', k: 's', at: 62.68 }], [{ w: 'of GTA 6', k: 'sc', at: 64.04 }]] },
    { t0: 65.05, t1: 68.3, lines: [[{ w: "young men that don't", k: 's', at: 65.86 }], [{ w: 'gamble responsibly', k: 'bo', at: 67.42 }]] },
    { t0: 81.65, t1: 86.2083, lines: [[{ w: 'the numbers are', k: 's', at: 85.02 }], [{ w: 'really bad', k: 'hl', at: 85.46 }]] },
    { t0: 92.05, t1: 98.4, lines: [[{ w: 'some restrictions', k: 's', at: 94.58 }], [{ w: 'on how they advertise', k: 'bo', at: 96.82 }]] },
    { t0: 98.45, t1: 102.6, lines: [[{ w: 'the way they', k: 's', at: 99.32 }], [{ w: 'track activity', k: 'bo', at: 99.64 }]] },
    { t0: 117.65, t1: 121.0, lines: [[{ w: 'all you have to do', k: 's', at: 117.88 }], [{ w: "is click I'm done", k: 'hl', at: 120.18 }]] },
    { t0: 121.05, t1: 124.0, lines: [[{ w: 'and you exit', k: 'bo', at: 122.14 }]] },
    { t0: 129.75, t1: 134.2, lines: [[{ w: 'the way this thing functions', k: 's', at: 129.22 + .5 }], [{ w: 'like a lot of other vices', k: 'bo', at: 132.52 }]] },
    { t0: 134.25, t1: 138.6, lines: [[{ w: 'a subset of people', k: 's', at: 135.16 }], [{ w: 'can do this responsibly', k: 'bo', at: 136.5 }]] },
    { t0: 138.65, t1: 142.9, lines: [[{ w: 'a very large cohort', k: 's', at: 139.56 }], [{ w: "of young men can't", k: 'hl', at: 141.34 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 8.46, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 35.0, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 64.04, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 86.56, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 127.2, g: .22, align: 'start', max: 1.1 },
  ],
});
