// youth01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — AI job disruption is already happening: research by
// David Autor & Daron Acemoglu (MIT; Acemoglu won the 2024 economics Nobel) and Nicholas Bloom (Stanford) finds the job
// market for young college grads is much harder than 3 years ago; blue-collar and nursing jobs aren't hit. Unemployed
// young people are "poisonous" to society. Source DOAC boxes (clip ~22.6-35.4, ~69.4-82.1) are covered by cards.
import { listCard, wordCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 139.333, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [12.75, 35.625, 90.8333],
  shots: [
    face(0, 12.75, { in: null, punch: [{ t: 3.74, s: 1.08 }, { t: 9.68, s: 1.1 }], overlay: bannerOverlay('AI IS ALREADY HITTING YOUNG GRADS', 12.6) }),
    face(12.75, 22.4, { in: W, punch: [{ t: 17.24 - 12.75, s: 1.08 }, { t: 21.3 - 12.75, s: 1.1 }] }),
    { kind: '2d', t0: 22.4, t1: 35.625, in: WC, draw: iconed(listCard({ title: 'THE BIG QUESTION', y: .2, gap: 200, check: false, items: [
      { t: .3, text: 'AI KEEPS GETTING BETTER', px: 58 },
      { t: 26.36 - 22.4, text: 'WHAT HAPPENS TO THE ECONOMY?', px: 50 },
      { t: 32.58 - 22.4, text: 'AND TO OUR JOBS?', px: 60 },
      { t: 35.04 - 22.4, text: '"ALREADY HAPPENING"', px: 62 }] }), { n: 'ai', at: .6, y: .74, s: 1.8 }) },
    { kind: '2d', t0: 35.625, t1: 49.2, in: WC, draw: listCard({ title: 'WHO MEASURES AI AND JOBS', y: .2, gap: 220, items: [
      { t: 35.96 - 35.625, text: 'DAVID AUTOR', px: 66, sub: 'MIT economist' },
      { t: 39.26 - 35.625, text: 'DARON ACEMOGLU', px: 64, sub: 'MIT, won the 2024 economics Nobel' },
      { t: 40.64 - 35.625, text: 'NICHOLAS BLOOM', px: 64, sub: 'Stanford economist' },
      { t: 47.58 - 35.625, text: 'ALL STUDY AI vs JOBS', px: 60 }] }) },
    face(49.2, 62.2, { in: W, punch: [{ t: 53.16 - 49.2, s: 1.08 }, { t: 56.32 - 49.2, s: 1.1 }, { t: 59.64 - 49.2, s: 1.08 }] }),
    face(62.2, 69.3, { punch: [{ t: 65.14 - 62.2, s: 1.08 }] }),
    { kind: '2d', t0: 69.3, t1: 84.2, in: WC, draw: listCard({ title: 'HOW TO SEE IT IN THE DATA', y: .2, gap: 210, items: [
      { t: 69.9 - 69.3, text: 'WHERE IS JOBLESSNESS RISING?', px: 50 },
      { t: 75.74 - 69.3, text: 'WHICH AGES GET HIRED', px: 58 },
      { t: 79.4 - 69.3, text: 'WHERE WAGES GROW', px: 58 },
      { t: 82.94 - 69.3, text: 'AI-EXPOSED JOBS', px: 62 }] }) },
    { kind: '2d', t0: 84.2, t1: 90.8333, in: WC, draw: listCard({ title: 'BARELY AFFECTED (SO FAR)', y: .2, gap: 220, items: [
      { t: 86.08 - 84.2, text: 'BLUE-COLLAR JOBS', px: 64 }, { t: 88.84 - 84.2, text: 'NURSING', px: 66 }] }) },
    face(90.8333, 108.9, { in: W, punch: [{ t: 94.08 - 90.8333, s: 1.1 }, { t: 96.24 - 90.8333, s: 1.08 }, { t: 100.2 - 90.8333, s: 1.08 }, { t: 105.66 - 90.8333, s: 1.08 }] }),
    { kind: '2d', t0: 108.9, t1: 116.0, in: WC, draw: wordCard({ title: 'UNEMPLOYED YOUNG PEOPLE ARE', word: 'POISONOUS', at: 111.74 - 108.9 - .2, px: 170,
      sub: 'to social and cultural health', subAt: 113.14 - 108.9 }) },
    face(116.0, 129.4, { in: W, punch: [{ t: 119.18 - 116.0, s: 1.08 }, { t: 126.0 - 116.0, s: 1.08 }, { t: 128.0 - 116.0, s: 1.1 }] }),
    { kind: '2d', t0: 129.4, t1: 139.333, in: WC, draw: listCard({ title: "WHY IT CAN'T LAST", y: .2, gap: 220, check: false, items: [
      { t: .3, text: 'YOUTH JOBLESSNESS UP', px: 60 },
      { t: 132.48 - 129.4, text: 'WEALTH TO A SMALL FEW', px: 58, sub: 'it is skyrocketing' },
      { t: 137.84 - 129.4, text: '"NOT GOING TO WORK"', px: 62 }] }) },
  ],
  lockups: [
    { t0: 0, t1: 5.6, lines: [[{ w: 'almost universally', k: 's', at: .58 }], [{ w: 'demonstrable evidence', k: 'bo', at: 3.74 }]] },
    { t0: 5.65, t1: 9.6, lines: [[{ w: 'for young', k: 's', at: 6.5 }], [{ w: 'college graduates', k: 'hl', at: 7.28 }]] },
    { t0: 9.65, t1: 12.75, lines: [[{ w: 'much more difficult', k: 'bo', at: 9.68 }], [{ w: 'than 3 years ago', k: 's', at: 10.88 }]] },
    { t0: 12.8, t1: 17.9, lines: [[{ w: 'these models', k: 's', at: 16.4 }], [{ w: 'get better', k: 'bo', at: 16.96 }]] },
    { t0: 17.95, t1: 22.4, lines: [[{ w: 'the hardest', k: 's', at: 21.18 }], [{ w: 'math problems', k: 'sc', at: 21.54 }]] },
    { t0: 49.25, t1: 55.0, lines: [[{ w: 'almost universally', k: 's', at: 50.0 }], [{ w: 'demonstrable evidence', k: 'bo', at: 53.16 }]] },
    { t0: 55.05, t1: 62.2, lines: [[{ w: 'young college graduates', k: 'hl', at: 56.32 }], [{ w: 'much more difficult', k: 's', at: 59.1 }]] },
    { t0: 62.25, t1: 69.3, lines: [[{ w: 'reflected in', k: 's', at: 63.02 }], [{ w: 'the mixed data', k: 'bo', at: 65.78 }]] },
    { t0: 90.9, t1: 95.4, lines: [[{ w: 'the government has to', k: 's', at: 93.06 }], [{ w: 'do UBI?', k: 'sc', at: 93.96 }]] },
    { t0: 95.45, t1: 101.4, lines: [[{ w: 'the cocktail napkin version', k: 's', at: 95.9 }], [{ w: 'but in that zip code', k: 'bo', at: 100.58 }]] },
    { t0: 101.45, t1: 108.9, lines: [[{ w: 'autocratic', k: 's', at: 105.66 }], [{ w: 'or democratic societies', k: 'bo', at: 106.9 }]] },
    { t0: 116.05, t1: 122.9, lines: [[{ w: 'very difficult', k: 'bo', at: 118.7 }], [{ w: 'for a lot of countries', k: 's', at: 119.52 }]] },
    { t0: 122.95, t1: 129.4, lines: [[{ w: 'sit back and watch', k: 's', at: 126.0 }], [{ w: 'youth unemployment go up', k: 'hl', at: 127.58 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 7.28, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 35.04, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 111.74, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 137.84, g: .2, align: 'start', max: 1.1 },
  ],
});
