// recess01: Michael Cembalest (JP Morgan) on DOAC — no real recession since 2008 (COVID didn't count: defaults and
// high-yield spreads never doubled thanks to rescue programs), so investors forgot what losing money feels like.
// Railroad-era spending busts gave the two longest US recessions; dot-com 2001 had ~95% of fiber unlit vs ~1% data
// center vacancy today.
import { listCard, wordCard, counterCard, barsCard, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const L = (t0, t1, a, ka, ta, b, kb, tb) => ({ t0, t1, lines: [[{ w: a, k: ka, at: ta }], [{ w: b, k: kb, at: tb }]] });
export default async () => ({
  duration: 133.458, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: true, captions: true, punchToggle: true,
  joins: [11.5],
  shots: [
    face(0, 11.5, { in: null, punch: [{ t: 3.92, s: 1.06 }, { t: 8.06, s: 1.07 }], overlay: bannerOverlay('NO REAL RECESSION IN 20 YEARS', 11.35) }),
    face(11.5, 22.0, { in: W, punch: [{ t: 16.48 - 11.5, s: 1.07 }] }),
    { kind: '2d', t0: 22.0, t1: 30.3, in: WC, draw: wordCard({ title: 'LAST REAL US RECESSION', word: '2008', at: 24.5 - 22 - .2, px: 190,
      sub: 'is another one coming? eventually', subAt: 26.96 - 22 }) },
    face(30.3, 46.4, { in: W, punch: [{ t: 34.88 - 30.3, s: 1.06 }, { t: 38.22 - 30.3, s: 1.07 }, { t: 45.1 - 30.3, s: 1.06 }] }),
    { kind: '2d', t0: 46.4, t1: 67.0, in: WC, draw: listCard({ title: 'WAS COVID A REAL RECESSION?', y: .2, gap: 210, items: [
      { t: 48.46 - 46.4, text: 'NOT REALLY', px: 70 },
      { t: 54.36 - 46.4, text: 'REAL ONE: DEFAULTS 2-3X', px: 56 },
      { t: 58.62 - 46.4, text: 'JUNK-BOND SPREADS 2-3X', px: 56 },
      { t: 63.6 - 46.4, text: 'COVID: RESCUE PROGRAMS', px: 56, sub: 'stopped companies from defaulting' }] }) },
    face(67.0, 90.4, { in: W, punch: [{ t: 69.8 - 67, s: 1.06 }, { t: 75.04 - 67, s: 1.07 }, { t: 79.9 - 67, s: 1.06 }, { t: 87.82 - 67, s: 1.06 }] }),
    { kind: '2d', t0: 90.4, t1: 113.0, in: WC, draw: listCard({ title: 'THE 2 LONGEST US RECESSIONS', y: .2, gap: 185, items: [
      { t: 91.5 - 90.4, text: 'THE RAILROAD BOOM', px: 64 },
      { t: 100.64 - 90.4, text: 'SAME SCALE AS AI SPENDING', px: 54 },
      { t: 105.88 - 90.4, text: 'SPENDING STOPPED TWICE', px: 56 },
      { t: 107.28 - 90.4, text: '1880s + 1890s', px: 66 },
      { t: 109.44 - 90.4, text: 'THE ECONOMY SEIZED UP', px: 56 }] }) },
    { kind: '2d', t0: 113.0, t1: 117.5, in: WC, draw: counterCard({ label: 'ONE OF THEM LASTED', from: 0, to: 10, suf: ' YEARS', at: 114.4 - 113, dur: .9, px: 170, y: .32 }) },
    face(117.5, 121.2, { in: W, punch: [{ t: 119.86 - 117.5, s: 1.06 }] }),
    { kind: '2d', t0: 121.2, t1: 133.458, in: WC, draw: barsCard({ title: 'DOT-COM BUBBLE VS AI BOOM', y: .26, bars: [
      { label: 'FIBER UNLIT (2001)', v: .95, t: 125.58 - 121.2, note: '95%' },
      { label: 'EMPTY DATA CENTERS', v: .01, t: 131.28 - 121.2, note: '1%', hot: true }] }) },
  ],
  lockups: [
    L(0, 5.9, 'no real', 's', 2.8, 'recession in 20 years', 'bo', 3.92),
    L(5.95, 11.5, 'sloppy investors', 'hl', 8.06, 'careless risks', 's', 10.6),
    L(11.55, 14.4, 'when does reality', 's', 11.58, 'catch up?', 'bo', 12.4),
    L(14.45, 22.0, 'recessions are', 's', 15.22, 'a big reset', 'hl', 16.48),
    L(30.35, 37.4, 'institutional memory', 'bo', 34.88, 'of losing money', 's', 36.42),
    L(37.45, 43.0, 'risk-taking', 'hl', 38.22, 'goes up', 's', 38.76),
    L(43.05, 46.4, 'listeners', 's', 44.16, 'throwing tomatoes', 'bo', 45.1),
    L(67.05, 72.85, 'no real traditional', 's', 69.8, 'recession in 20 years', 'bo', 70.92),
    L(72.9, 78.4, 'sloppy investors', 'hl', 75.04, 'careless risks', 's', 77.62),
    L(78.45, 83.9, 'the recession is', 's', 79.18, 'the great reset', 'bo', 79.9),
    L(83.95, 90.4, 'certain imbalances', 'hl', 87.82, 'build up', 's', 88.62),
    L(117.55, 121.2, 'the dot-com era', 's', 118.6, 'not a good parallel', 'bo', 119.86),
  ],
  sfx: [
    { n: 'impact_big', t: 8.06, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 24.3, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 48.46, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 114.4, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 131.28, g: .2, align: 'start', max: 1.1 },
  ],
});
