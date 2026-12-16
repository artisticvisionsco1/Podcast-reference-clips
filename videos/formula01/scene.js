// formula01: Professor Jiang on DOAC: "We've basically hit the apex, the height of technological advancement."
// Technological progress = specialization x globalization; global trade rests on the US dollar and US control of
// the seas; war shrinks both sides of the formula -> nations turn self-sufficient -> technology declines.
// DOAC "HOW THE WORLD WORKS" side panels at clip 25.4-38.3 and 71.7-85.0 are covered by cards (noBreaks).
import { listCard, wordCard, flowCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const NB = { noBreaks: true };
export default async () => ({
  duration: 135.208, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['apex', 'height', 'technological', 'formula', 'specialization', 'globalization', 'specialize', 'trade', 'dollar', 'military', 'hegemony', 'seas', 'collapsing', 'war', 'regression', 'civilization', 'nationalistic', 'self-sufficient', 'decline'],
  joins: [7.875],
  shots: [
    face(0, 7.875, { in: null, overlay: typeHook('Has technology already peaked?', 7.8) }),
    face(7.875, 13.9, { in: W }),
    card(13.9, 24.6, wordCard({ y: .34, title: 'TECHNOLOGICAL PROGRESS =', word: 'SPECIALIZATION', at: 4.48, px: 120, sub: '× GLOBALIZATION', subAt: 7.56 })),
    card(24.6, 38.6, flowCard({ title: 'EVERY COUNTRY DOES ONE THING WELL', nodes: [
      { id: 'us', label: 'USA', x: .2, y: .22, at: 7.26, sub: 'DESIGN' },
      { id: 'tw', label: 'TAIWAN', x: .8, y: .22, at: 7.6, sub: 'CHIPS' },
      { id: 'cn', label: 'CHINA', x: .5, y: .48, at: 7.9, sub: 'ELEMENTS', hot: true }],
      links: [{ a: 'us', b: 'tw', at: 11.9, pk: 'DESIGN', bend: -.2 }, { a: 'cn', b: 'tw', at: 12.1, pk: 'SILICON' }, { a: 'tw', b: 'us', at: 12.4, pk: 'CHIPS', bend: -.2 }],
      pill: 'SPECIALIZE + TRADE FREELY', pillAt: 8.3, pillY: .66 }), NB),
    card(38.6, 50.9, listCard({ title: 'GLOBAL TRADE STANDS ON TWO THINGS', y: .2, items: [
      { text: '1. THE US DOLLAR', t: 7.4 }, { text: '2. US MILITARY HEGEMONY', t: 11.0 }] })),
    face(50.9, 56.4, { in: W }),
    card(56.4, 61.3, wordCard({ y: .34, title: 'NO ONE CAN CHALLENGE THE US IN', word: 'CONTROL OF THE SEAS', at: 2.36, px: 110, sub: 'no peer competitor', subAt: .3 })),
    face(61.3, 71.4, { in: W }),
    card(71.4, 86.9, barsCard({ title: 'IF INNOVATION = SPEC. × GLOBAL.', y: .14, bars: [
      { label: 'SPECIALIZATION', v: .9, t: 3.68, hot: true }, { label: 'GLOBALIZATION', v: .9, t: 5.2, hot: true },
      { label: 'WAR', v: .55, t: 10.5, note: 'shrinks both' }, { label: 'REGRESSION OF CIVILIZATION', v: .25, t: 12.9 }] }), NB),
    face(86.9, 98.8, { in: W }),
    card(98.8, 109.6, barsCard({ title: 'TO KEEP PROGRESSING, TECH NEEDS MORE', y: .2, bars: [
      { label: 'SPECIALIZATION', v: .95, t: 7.96, hot: true }, { label: 'GLOBALIZATION', v: .95, t: 9.88, hot: true }] })),
    face(109.6, 114.6, { in: W }),
    card(114.6, 129.0, flowCard({ title: 'THE CHAIN OF EVENTS', nodes: [
      { id: 'w', label: 'WAR', x: .5, y: .16, at: .2, hot: true },
      { id: 'g', label: 'GENERAL', x: .2, y: .44, at: 8.1, sub: 'LESS SPECIALIZED' },
      { id: 'n', label: 'NATIONALIST', x: .8, y: .44, at: 10.5, sub: 'SELF-RELIANT' }],
      links: [{ a: 'w', b: 'g', at: 8.2, pk: '↓' }, { a: 'w', b: 'n', at: 10.6, pk: '↓', bend: -.2 }],
      pill: 'SELF-SUFFICIENT SUPPLY CHAINS', pillAt: 12.0, pillY: .66 })),
    card(129.0, 135.208, listCard({ title: 'THE FORMULA, IN REVERSE', y: .2, items: [
      { text: 'LESS SPECIALIZATION', t: .2 }, { text: 'LESS GLOBALIZATION', t: .84 }, { text: 'TECH PROGRESS DECLINES', t: 5.4 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [
    hit(18.3), tick(22.0), tick(31.8), tick(32.2), tick(32.5), hit(36.5), hit(46.0, .14), hit(49.6),
    hit(59.1), tick(75.1), tick(76.6), tick(81.9), hit(84.3), tick(106.8), hit(108.7, .14),
    hit(114.8, .14), tick(122.7), tick(125.1), hit(126.6, .14), tick(129.2), tick(129.8), hit(134.4),
  ],
});
