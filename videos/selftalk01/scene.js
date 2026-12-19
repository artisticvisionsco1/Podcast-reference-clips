// selftalk01: Joe Hudson on DOAC. Steven attacks Joe with negative self-talk live; Joe just agrees and it runs out of
// fuel. Those thoughts are not you: if it's you, why does it sound so much like your parents?
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 72.375,
  keywords: ['parents', 'negative', 'self', 'last', 'worst', 'podcaster', 'entrepreneur', 'hundred', 'fiance', 'right', 'react', 'treats', 'not', 'me', 'believe', 'mom', 'dad'],
  joins: [3.2083, 13.5833, 44.5, 47.3333],
  shots: [
    face(0, 3.2083, { in: null, overlay: typeHook('Is the voice in your head really you?', 3.2, { instant: true }) }),
    face(3.2083, 13.5833, { in: W }),
    face(13.5833, 20.4, { in: W }),
    card(20.4, 24.3, wordCard({ y: .34, title: 'STEVEN ATTACKS:', word: '"WORST PODCASTER"', at: 1.0, px: 120, sub: 'in the world', subAt: 2.2 })),
    face(24.3, 41.4, { in: W }),
    card(41.4, 47.3333, wordCard({ y: .34, title: "JOE'S ONLY ANSWER", word: "YOU'RE RIGHT", at: .4, px: 150, sub: 'how you react = how it treats you', subAt: 3.6 })),
    face(47.3333, 49.3, { in: W }),
    card(49.3, 55.0, wordCard({ y: .34, title: 'THOSE THOUGHTS ARE', word: 'NOT YOU', at: 1.45, px: 200, sub: 'most of us think they are', subAt: 2.9 }), { in: W }),
    face(55.0, 67.6, { in: W }),
    card(67.6, 72.375, flowCard({ title: 'WHERE THAT VOICE COMES FROM', nodes: [
      { id: 'p', label: 'PARENTS', x: .22, y: .26, at: .3 },
      { id: 'h', label: 'YOUR HEAD', x: .78, y: .26, at: 1.9, hot: true }],
      links: [{ a: 'p', b: 'h', at: .9, pk: 'WORDS', bend: -.2 }],
      pill: 'AN ECHO. NOT YOU.', pillAt: 3.8, pillY: .5 }), { noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(21.3), hit(41.9, .14), tick(45.9), hit(50.8), hit(68.0, .14), hit(71.4) ],
});
