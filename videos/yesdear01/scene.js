// yesdear01: Joe Hudson on DOAC. At his wedding he asked couples married 20+ years for the secret: 50% said "yes, dear".
// Their marriages were resentful and still fighting: compromising yourself is not love. Steven: my dad did exactly that.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 67.5833,
  keywords: ['20', 'secret', 'marriage', 'shindig', '50', 'same', 'answer', 'bad', 'advice', 'battles', 'dear', 'resentful', 'fighting', 'themselves', 'resentment', 'dad', 'quiet'],
  joins: [7.1667, 10.625, 59.8333],
  shots: [
    face(0, 7.1667, { in: null, overlay: typeHook('The worst marriage advice ever?', 7.1, { instant: true }) }),
    face(7.1667, 10.625, { in: W }),
    face(10.625, 18.7, { in: W }),
    card(18.7, 24.2, gaugeCard({ title: 'COUPLES MARRIED 20+ YEARS', items: [
      { label: 'GAVE THE EXACT SAME ANSWER', v: .5, txt: '50%', at: .45 }] })),
    face(24.2, 37.6, { in: W }),
    card(37.6, 44.9, wordCard({ y: .34, title: 'THE SECRET THEY ALL GAVE', word: '"YES, DEAR"', at: 1.5, px: 170, sub: 'just accept it', subAt: 5.1 })),
    card(44.9, 57.6, listCard({ title: 'AFTER 20 YEARS OF "YES, DEAR"', y: .22, items: [
      { text: 'RESENTFUL', t: .85 }, { text: 'STILL FIGHTING', t: 4.3 }, { text: 'NOT BEING THEMSELVES', t: 8.0 }] }), { in: W }),
    face(57.6, 63.6, { in: W }),
    card(63.6, 67.5833, wordCard({ y: .34, title: 'STEVEN: MY DAD DID IT TOO. THE RESULT?', word: 'QUIET RESENTMENT', at: 2.45, px: 150, sub: 'compromising yourself is not love', subAt: .1 }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(19.16), hit(39.1, .14), tick(45.75), tick(49.2), tick(52.9), hit(66.1) ],
});
