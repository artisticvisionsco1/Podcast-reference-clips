// mule01: Ryan Montgomery on The Shawn Ryan Show. A scam "cash mule" drives 4 hours from Florida to collect $40,000 in
// cash from an elderly woman; Ryan (with Scammer Payback's team) confronts him at a Lowe's. v6 format, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 73.532,
  keywords: ['windshield', 'cash', 'Scammer', 'Payback', 'elderly', 'mule', 'woman', 'parking', 'Florida', 'plate', 'circle', 'tattoos', 'scumbag', 'shirt', 'law', 'enforcement', 'firearm', 'ID', 'walking', 'English', 'four', 'detergent', 'gloves', 'truth', 'spot', 'feds'],
  joins: [7.424, 16.099, 23.398, 29.571, 33.909, 40.123, 46.213, 56.807, 61.562, 65.065, 68.569],
  shots: [
    face(0, 7.424, { in: null, overlay: typeHook("He came to take an old lady's $40,000", 7.4, { instant: true }) }),
    face(7.424, 16.099, { in: W }),
    face(16.099, 20.4, { in: W }),
    card(20.4, 23.398, counterCard({ label: 'A CASH MULE CAME TO COLLECT', to: 40000, at: 1.0, dur: .9, pre: '$', px: 170, y: .32, sub: 'from an elderly woman', subAt: 2.3 }), { in: W }),
    face(23.398, 29.571, { in: W }),
    card(29.571, 40.123, flowCard({ title: "HERE'S HOW THE SCAM WORKS ↓", nodes: [
      { id: 'c', label: 'SCAM CALL', x: .5, y: .2, at: .3 },
      { id: 'v', label: 'ELDERLY VICTIM', x: .5, y: .37, at: 1.0 },
      { id: 'm', label: 'CASH MULE', x: .5, y: .54, at: 4.3, hot: true },
      { id: 'b', label: 'SCAM BOSS', x: .5, y: .71, at: 7.5 }],
      links: [{ a: 'c', b: 'v', at: 1.1, pk: 'PANIC' }, { a: 'v', b: 'm', at: 4.4, pk: '$40K' }, { a: 'm', b: 'b', at: 7.6, pk: '$' }] }), { in: W }),
    face(40.123, 61.562, { in: W }),
    card(61.562, 65.065, listCard({ title: 'HE DROVE 4 HOURS TO BUY', y: .2, items: [
      { text: 'LAUNDRY DETERGENT', t: 2.1 }, { text: 'RUBBER GLOVES', t: 2.9 }] }), { in: W, noBreaks: true }),
    face(65.065, 68.569, { in: W }),
    card(68.569, 73.532, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'CALL YOUR PARENTS', t: .3 }, { text: 'NO ONE LEGIT PICKS UP CASH', t: 1.5 }, { text: 'SET A FAMILY CODE WORD', t: 2.7 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(21.5), hit(30.6, .14), hit(33.9), hit(37.2, .14), tick(63.7), tick(64.5), tick(68.9), tick(70.1), tick(71.3) ],
});
