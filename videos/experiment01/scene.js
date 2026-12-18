// experiment01: Joe Hudson on DOAC. "Self-improvement does not work as well as self-awareness."
// Don't promise 30 min at the gym: run 15 experiments (pickleball, gym, hoops, yoga) and keep what you enjoy.
// In an experiment there is no failure or success: you just learn something.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 70.75,
  keywords: ['self-improvement', 'self-awareness', 'exercise', 'gym', '30', '15', 'experiments', 'enjoy', 'pickleball', 'hoops', 'yoga', 'should', 'enjoyment', 'fail', 'learned', 'failure', 'success'],
  joins: [3.4167, 52.4583],
  shots: [
    face(0, 3.4167, { in: null, overlay: typeHook("Want a goal you can't fail?", 3.35, { instant: true }) }),
    face(3.4167, 11.2, { in: W }),
    card(11.2, 16.5, counterCard({ label: 'INSTEAD OF ONE PLAN, RUN', to: 15, at: 1.41, dur: .6, px: 260, y: .32, sub: 'different experiments', subAt: 2.0, sub2: 'AND SEE WHAT YOU ENJOY', sub2At: 4.2 })),
    face(16.5, 23.9, { in: W }),
    card(23.9, 33.4, listCard({ title: 'EXERCISE EXPERIMENTS', y: .2, items: [
      { text: '1. PICKLEBALL', t: .91 }, { text: '2. THE GYM', t: 2.39 }, { text: '3. HOOPS WITH FRIENDS', t: 4.33 }, { text: '4. YOGA CLASSES', t: 6.13 },
      { text: '→ KEEP THE ONE YOU ENJOY', t: 8.6 }] })),
    face(33.4, 39.6, { in: W }),
    card(39.6, 43.2, wordCard({ y: .34, title: "YOU'RE EXPERIMENTING, SO YOU", word: "CAN'T FAIL", at: 1.75, px: 140 })),
    face(43.2, 65.0, { in: W }),
    card(65.0, 70.75, listCard({ title: 'IN AN EXPERIMENT', y: .22, items: [
      { text: 'NO WRONG OR RIGHT', t: .54 }, { text: 'YOU JUST LEARN SOMETHING', t: 1.72 }, { text: 'NO FAILURE. NO SUCCESS.', t: 4.54 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(12.6), tick(24.8), tick(26.3), tick(28.2), tick(30.0), hit(32.5, .14), hit(41.35), tick(65.5), tick(66.7), hit(69.5) ],
});
