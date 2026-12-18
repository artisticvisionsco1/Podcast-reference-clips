// resolution01: Joe Hudson on DOAC. Only 15% keep a New Year's resolution. Why most fail: it comes from shame / a
// "should" (no transformation), and the habenula makes us quit after a slip. What works: an iterative process.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 72.042,
  keywords: ['15', 'fail', 'shame', 'enough', 'should', 'transformation', 'want', 'habenula', 'brain', 'again', 'diet', 'cake', 'anymore', 'iterative', 'process'],
  joins: [5.375, 6.625, 21.5],
  shots: [
    face(0, 5.375, { in: null, overlay: typeHook('Why do 85% of resolutions fail?', 5.3, { instant: true }) }),
    face(5.375, 6.625, { in: W }),
    face(6.625, 12.6, { in: W }),
    card(12.6, 16.9, wordCard({ y: .34, title: 'MOST RESOLUTIONS COME FROM', word: 'SHAME', at: .93, px: 210, sub: '"I\'m not good enough"', subAt: 3.17 })),
    face(16.9, 21.5, { in: W }),
    card(21.5, 28.6, listCard({ title: 'TWO WAYS TO SET A GOAL', y: .22, items: [
      { text: '"I SHOULD"  →  NO CHANGE', t: 2.55 }, { text: '"I WANT"  →  REAL CHANGE', t: 6.2 }] })),
    face(28.6, 39.4, { in: W }),
    card(39.4, 44.0, wordCard({ y: .34, title: 'A PART OF YOUR BRAIN CALLED THE', word: 'HABENULA', at: 1.43, px: 150, sub: 'its job: stop you failing twice', subAt: 3.2 })),
    face(44.0, 61.0, { in: W }),
    card(61.0, 66.2, flowCard({ title: 'HOW ONE SLIP KILLS A GOAL', nodes: [
      { id: 'd', label: 'DIET', x: .2, y: .22, at: .45 },
      { id: 'c', label: 'ONE CAKE', x: .8, y: .22, at: 1.55 },
      { id: 'q', label: 'I QUIT', x: .5, y: .48, at: 3.53, hot: true }],
      links: [{ a: 'd', b: 'c', at: 1.6, pk: 'SLIP', bend: -.2 }, { a: 'c', b: 'q', at: 3.6, pk: 'SHAME' }],
      pill: 'THE HABENULA SAYS: STOP TRYING', pillAt: 4.2, pillY: .66 })),
    face(66.2, 69.3, { in: W }),
    card(69.3, 72.042, wordCard({ y: .34, title: 'WHAT ACTUALLY WORKS', word: 'ITERATION', at: 1.73, px: 150, sub: 'small experiments, not one big promise', subAt: 2.0 }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(13.5), hit(24.0, .14), hit(27.7), hit(40.8), tick(61.45), tick(62.55), hit(64.5, .14), hit(71.0) ],
});
