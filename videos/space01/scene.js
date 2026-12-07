// space01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — "space is freezing, so cooling data centers is easy"
// is wrong: no convection or conduction in a vacuum, only radiating heat away (why the ISS has big radiator panels);
// the bigger issue is the Kessler effect (NASA's Donald Kessler, 1978): a collision cascade as orbits fill up.
// Source overlays (Elon tweet ~53-59.6, DOAC box ~85.5-98.3, Earth graphic ~112.8-126.4) are covered by cards.
import { listCard, wordCard, counterCard, orbitCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 141.667, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [9.2083],
  shots: [
    face(0, 9.2083, { in: null, punch: [{ t: 1.44, s: 1.08 }, { t: 5.16, s: 1.1 }], overlay: bannerOverlay("SPACE ISN'T COLD FOR COMPUTERS", 9.1) }),
    face(9.2083, 16.5, { in: W, punch: [{ t: 10.06 - 9.2083, s: 1.08 }, { t: 15.84 - 9.2083, s: 1.08 }] }),
    face(16.5, 25.9, { punch: [{ t: 21.16 - 16.5, s: 1.08 }, { t: 23.84 - 16.5, s: 1.08 }] }),
    { kind: '2d', t0: 25.9, t1: 33.3, in: WC, draw: iconed(wordCard({ title: 'THE NEXT BIG PITCH', word: 'DATA CENTERS IN SPACE', at: .2, px: 96,
      pill: 'A FUN ONE TO UNPACK', pillAt: 31.78 - 25.9 }), { n: 'laptop', at: .6, y: .62, s: 1.8 }) },
    face(33.3, 42.0, { in: W, punch: [{ t: 34.68 - 33.3, s: 1.08 }, { t: 38.48 - 33.3, s: 1.1 }] }),
    face(42.0, 52.6, { punch: [{ t: 45.52 - 42.0, s: 1.08 }, { t: 48.04 - 42.0, s: 1.08 }] }),
    { kind: '2d', t0: 52.6, t1: 60.4, in: WC, draw: listCard({ title: 'THE CLAIM', y: .2, gap: 220, check: false, items: [
      { t: .2, text: 'DATA CENTERS IN SPACE', px: 58 }, { t: 56.06 - 52.6, text: '"SPACE IS FREEZING"', px: 62 },
      { t: 58.46 - 52.6, text: 'SO COOLING IS EASY', px: 62 }] }) },
    face(60.4, 70.0, { in: W, punch: [{ t: 62.12 - 60.4, s: 1.1 }, { t: 65.96 - 60.4, s: 1.08 }] }),
    { kind: '2d', t0: 70.0, t1: 79.8, in: WC, draw: listCard({ title: 'HOW HEAT LEAVES IN SPACE', y: .2, gap: 220, check: false, items: [
      { t: 70.68 - 70.0, text: 'NO CONVECTION', px: 64, sub: 'there is no air to carry heat' },
      { t: 71.32 - 70.0 + .5, text: 'NO CONDUCTION', px: 64, sub: 'nothing to touch' },
      { t: 72.7 - 70.0, text: 'ONLY RADIATING IT', px: 64, sub: "that's why the ISS has huge radiator panels" }] }) },
    { kind: '2d', t0: 79.8, t1: 93.9, in: WC, draw: counterCard({ label: 'AMBIENT TEMPERATURE UP THERE', pre: '35-', from: 35, to: 45, suf: '°C', px: 200, at: 83.08 - 79.8 - .4, dur: 1.0,
      sub: 'not freezing', subAt: 87.42 - 79.8, sub2: '"FREEZING SPACE" COOLING: NOT CORRECT', sub2At: 93.24 - 79.8 - .4 }) },
    { kind: '2d', t0: 93.9, t1: 107.5, in: WC, draw: wordCard({ title: 'THE BIG ISSUE', word: 'KESSLER EFFECT', at: 97.24 - 93.9 - .2, px: 120,
      sub: 'space is only infinite on TV', subAt: 103.38 - 93.9, pill: 'NAMED AFTER A NASA SCIENTIST, 1978', pillAt: 99.28 - 93.9 }) },
    { kind: '2d', t0: 107.5, t1: 127.2, in: WC, draw: orbitCard({ title: 'THE ORBITS ARE NOT EMPTY', at: .2, n: 30, crashAt: 119.14 - 107.5,
      rows: [{ text: 'MORE OBJECTS, MORE RISK', t: 114.9 - 107.5 }, { text: 'STARLINK ALREADY DODGES A LOT', t: 123.7 - 107.5 }],
      stamp: 'COLLISION RUNAWAY', stampAt: 119.66 - 107.5 }) },
    face(127.2, 141.667, { in: W, punch: [{ t: 132.44 - 127.2, s: 1.08 }, { t: 137.38 - 127.2, s: 1.1 }] }),
  ],
  lockups: [
    { t0: 0, t1: 3.85, lines: [[{ w: 'that is just', k: 's', at: .52 }], [{ w: 'patently incorrect', k: 'hl', at: 1.44 }]] },
    { t0: 3.9, t1: 9.2083, lines: [[{ w: 'every astrophysicist', k: 'bo', at: 4.56 }], [{ w: 'will tell you that', k: 's', at: 6.4 }]] },
    { t0: 9.27, t1: 13.4, lines: [[{ w: 'are you bullish', k: 's', at: 9.44 }], [{ w: 'on SpaceX?', k: 'sc', at: 10.06 }]] },
    { t0: 13.45, t1: 16.5, lines: [[{ w: 'the business opportunities', k: 's', at: 14.26 }], [{ w: 'are fascinating', k: 'bo', at: 15.84 }]] },
    { t0: 16.55, t1: 25.9, lines: [[{ w: 'an alternative to', k: 's', at: 18.76 }], [{ w: 'the telecom grid', k: 'bo', at: 21.16 }]] },
    { t0: 33.35, t1: 37.1, lines: [[{ w: 'Elon', k: 'sc', at: 34.68 }], [{ w: 'is who he is', k: 's', at: 35.8 }]] },
    { t0: 37.15, t1: 42.0, lines: [[{ w: 'he simplifies things', k: 'bo', at: 38.2 }], [{ w: 'for people', k: 's', at: 39.72 }]] },
    { t0: 42.05, t1: 52.6, lines: [[{ w: 'challenges his own', k: 's', at: 45.52 }], [{ w: 'engineers know exist', k: 'bo', at: 47.3 }]] },
    { t0: 60.45, t1: 64.5, lines: [[{ w: 'that is just', k: 's', at: 60.8 }], [{ w: 'patently incorrect', k: 'hl', at: 62.12 }]] },
    { t0: 64.55, t1: 70.0, lines: [[{ w: 'every astrophysicist', k: 'bo', at: 65.14 }], [{ w: 'will tell you that', k: 's', at: 67.22 }]] },
    { t0: 127.25, t1: 133.9, lines: [[{ w: 'a giant replacement', k: 's', at: 131.8 }], [{ w: 'of data centers', k: 'bo', at: 134.42 - .5 }]] },
    { t0: 133.95, t1: 139.6, lines: [[{ w: 'because there are', k: 's', at: 136.6 }], [{ w: 'less permitting issues', k: 'bo', at: 137.22 }]] },
    { t0: 139.65, t1: 141.667, lines: [[{ w: "let's see", k: 'hl', at: 140.72 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 1.44, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 56.06, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 83.08, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 97.24, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 119.14, g: .24, align: 'start', max: 1.2 },
  ],
});
