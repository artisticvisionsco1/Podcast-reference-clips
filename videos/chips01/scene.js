// chips01: Professor Jiang on DOAC: one semiconductor = the whole world converging. 3 critical elements (silicon,
// gallium, germanium) mostly from China (60-70%, 70%, 90%); designed in California (Nvidia, Apple), made in Taiwan and
// Malaysia on ASML (Netherlands) / Japanese machines worth ~$400M each, then sent to China to go into devices.
// DOAC map graphics at clip 56.7-71.4, 76.2-117.4, 119.4-133.7 are covered by cards (noBreaks).
import { listCard, wordCard, counterCard, flowCard, gaugeCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const NB = { noBreaks: true };
export default async () => ({
  duration: 143.758, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['semiconductor', 'world', 'converging', 'silicon', 'gallium', 'germanium', 'impossible', 'missiles', 'china', 'nvidia', 'apple', 'design', 'taiwan', 'malaysia', 'netherlands', 'japan', 'asml', 'lithography', 'million', 'appliances'],
  joins: [6.833, 28.708],
  shots: [
    face(0, 6.833, { in: null, overlay: typeHook("Who really makes your phone's chip?", 6.7) }),
    face(6.833, 17.4, { in: W }),
    card(17.4, 28.708, listCard({ title: 'THE 3 CRITICAL ELEMENTS IN A CHIP', y: .17, items: [
      { text: 'SILICON', t: 4.38 }, { text: 'GALLIUM', t: 7.35 }, { text: 'GERMANIUM', t: 10.01 }] })),
    face(28.708, 32.8, { in: W }),
    card(32.8, 43.5, wordCard({ y: .34, title: 'TOGETHER THEY MAKE', word: 'IMPOSSIBLE TECH', at: 1.75, px: 130, pill: 'MISSILES · SATELLITES', pillAt: 5.46 })),
    face(43.5, 56.3, { in: W }),
    card(56.3, 71.6, gaugeCard({ title: 'HOW MUCH COMES FROM CHINA?', sub: 'share of the world supply', y: .3, items: [
      { label: 'SILICON', v: .65, txt: '60-70%', at: 3.03 }, { label: 'GALLIUM', v: .7, txt: '70%', at: 7.08 }, { label: 'GERMANIUM', v: .9, txt: '90%', at: 10.03 }],
      pill: 'MOSTLY FROM CHINA', pillAt: 12.6 }), NB),
    face(71.6, 76.0, { in: W }),
    card(76.0, 89.6, flowCard({ title: 'STEP 1: DESIGN (CALIFORNIA)', nodes: [
      { id: 'us', label: 'USA', x: .5, y: .17, at: .1, r: 84 },
      { id: 'nv', label: 'NVIDIA', x: .2, y: .33, at: 3.64 },
      { id: 'ap', label: 'APPLE', x: .8, y: .33, at: 4.32 },
      { id: 'd', label: 'CHIP DESIGN', x: .5, y: .5, at: 5.29, hot: true, r: 110 }],
      links: [{ a: 'nv', b: 'd', at: 5.4, pk: 'DESIGN' }, { a: 'ap', b: 'd', at: 5.6, pk: 'DESIGN', bend: -.22 }],
      pill: 'FOR iPHONES & VIDEO GAMES', pillAt: 10.68, pillY: .66 }), NB),
    card(89.6, 102.3, flowCard({ title: 'STEP 2: MANUFACTURING', nodes: [
      { id: 'us', label: 'USA', x: .25, y: .22, at: .1 },
      { id: 'tw', label: 'TAIWAN', x: .75, y: .22, at: 6.06, hot: true },
      { id: 'my', label: 'MALAYSIA', x: .72, y: .5, at: 7.28 }],
      links: [{ a: 'us', b: 'tw', at: 6.1, pk: 'DESIGN' }, { a: 'us', b: 'my', at: 7.35, pk: 'DESIGN', bend: -.2 }],
      pill: 'THEY MAKE THE CHIPS', pillAt: 8.6, pillY: .66 }), { ...NB, in: W }),
    card(102.3, 110.0, flowCard({ title: 'STEP 3: THE MACHINES', nodes: [
      { id: 'nl', label: 'NETHERLANDS', x: .25, y: .2, at: .38, r: 110 },
      { id: 'jp', label: 'JAPAN', x: .75, y: .2, at: 1.36 },
      { id: 'tw', label: 'TAIWAN', x: .5, y: .5, at: .1, hot: true }],
      links: [{ a: 'nl', b: 'tw', at: 3.82, pk: 'MACHINES' }, { a: 'jp', b: 'tw', at: 4.0, pk: 'MACHINES', bend: -.22 }] }), { ...NB, in: W }),
    card(110.0, 117.6, counterCard({ label: 'ONE ASML LITHOGRAPHY MACHINE', pre: '$', to: 400, suf: 'M', at: 5.32, dur: .8, px: 230, y: .32, sub: 'each, from the Netherlands', subAt: 6.3 }), { ...NB, in: W }),
    face(117.6, 119.5, { in: W }),
    card(119.5, 133.8, flowCard({ title: 'IT ALL MEETS IN TAIWAN', nodes: [
      { id: 'nl', label: 'NETHERLANDS', x: .2, y: .19, at: .1, r: 100 },
      { id: 'us', label: 'USA', x: .8, y: .19, at: .2, r: 100 },
      { id: 'tw', label: 'TAIWAN', x: .5, y: .36, at: 1.08, hot: true, sub: 'MAKES THE CHIPS' },
      { id: 'cn', label: 'CHINA', x: .5, y: .6, at: 10.8, sub: 'ASSEMBLY' }],
      links: [{ a: 'nl', b: 'tw', at: 1.3, pk: 'MACHINES' }, { a: 'us', b: 'tw', at: 1.6, pk: 'DESIGN', bend: -.22 },
        { a: 'tw', b: 'cn', at: 10.9, pk: 'CHIPS', label: 'INTO YOUR DEVICES', hot: true, bend: .3 }] }), NB),
    face(133.8, 143.758, { in: W }),
  ],
  lockups: [],
  sfx: [
    tick(21.8), tick(24.75), tick(27.4), hit(34.6), tick(38.3), hit(59.3), hit(63.4, .14), hit(66.3), tick(68.9),
    tick(79.6), tick(80.3), hit(81.3), tick(86.7), tick(95.7), tick(96.9), hit(98.2, .14), tick(102.7), tick(103.7), hit(106.1, .14),
    hit(115.3), hit(120.6, .14), tick(130.3), hit(131.8),
  ],
});
