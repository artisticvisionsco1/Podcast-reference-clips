// emotion01: Joe Hudson on DOAC. "Your life is completely run by the emotions you try to avoid."
// Damage the emotional center: IQ stays, decisions collapse (Antonio Damasio, Descartes' Error, 1994). Most decisions
// go through emotion; 50-60% are made to not feel insecure. Great decisions come from being able to feel anything.
// The burned-in book cover insert (clip ~17-26 s, right side) is outside the 9:16 face crop and under the book card.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 71.0,
  keywords: ['emotions', 'avoid', 'brain', 'emotional', 'IQ', 'same', 'decisions', 'Descartes', 'Error', 'smart', 'majority', 'snake', 'insecure', 'inadequate', '50', '60', 'logic', 'feel'],
  joins: [3.2917, 61.6667],
  shots: [
    face(0, 3.2917, { in: null, overlay: typeHook('Who really makes your decisions?', 3.25, { instant: true }) }),
    face(3.2917, 6.9, { in: W }),
    card(6.9, 12.9, barsCard({ title: 'WITHOUT THE EMOTIONAL CENTER', y: .2, bars: [
      { label: 'IQ', v: .9, t: 1.76, note: 'stays the same', hot: true }, { label: 'MAKING DECISIONS', v: .08, t: 5.4, note: 'almost impossible' }] })),
    face(12.9, 16.2, { in: W }),
    card(16.2, 21.6, wordCard({ y: .34, title: 'THE BOOK ON THIS', word: "DESCARTES' ERROR", at: 2.04, px: 120, sub: 'Antonio Damasio, 1994', subAt: 2.6 }), { noBreaks: true }),
    face(21.6, 27.9, { in: W }),
    card(27.9, 32.0, wordCard({ y: .34, title: 'MOST OF YOUR DECISIONS ARE MADE BY', word: 'EMOTION', at: .68, px: 190, sub: 'not by logic', subAt: 2.4 })),
    face(32.0, 56.0, { in: W }),
    card(56.0, 61.6667, gaugeCard({ title: 'DECISIONS MADE TO NOT FEEL INSECURE', items: [
      { label: 'OF YOUR DECISIONS', v: .55, txt: '50-60%', at: 2.38 }] })),
    face(61.6667, 66.6, { in: W }),
    card(66.6, 71.0, wordCard({ y: .34, title: 'GREAT DECISIONS COME FROM', word: 'FEELING', at: 2.59, px: 200, sub: 'not from great logic', subAt: .1 }), { in: W }),
  ],
  lockups: [],
  sfx: [ tick(8.66), hit(12.3, .14), hit(18.24), hit(28.58), hit(58.38), hit(69.19) ],
});
