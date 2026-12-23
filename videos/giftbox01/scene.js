// giftbox01: Pierogi (Scammer Payback) on The Shawn Ryan Show #347. Scammers coach grandma to pull $50,000, lie to the
// bank, wrap the cash in foil + duct tape + gift paper and mail it to a vacant house. v6 format, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 72.855,
  keywords: ['grandma', '$50,000', 'lie', 'bank', 'hours', 'cash', 'box', 'renovating', 'scammer', 'pocket', 'listening', 'envelope', 'aluminum', 'foil', 'duct', 'tape', 'wrapping', 'paper', 'vacant', 'overnight', 'snipe', 'verify', 'phone'],
  joins: [8.049, 20.601, 32.987, 49.502, 61.095],
  shots: [
    face(0, 8.049, { in: null, zoom: { from: 1.75, to: 1.85 }, focus: { x: .5, y: .3 }, overlay: typeHook('Why mail $50,000 in a gift box?', 8.0, { instant: true }) }),
    face(8.049, 14.1, { in: W }),
    card(14.1, 20.601, listCard({ title: "THE SCAMMER'S ORDERS", y: .2, items: [
      { text: 'TAKE THE CASH OUT', t: .6 }, { text: 'PUT IT IN A BOX', t: 3.2 }, { text: 'SHIP IT', t: 4.1 }] }), { in: W, noBreaks: true }),
    face(20.601, 28.7, { in: W, zoom: { from: 1.75, to: 1.85 }, focus: { x: .5, y: .3 } }),
    card(28.7, 32.987, wordCard({ title: 'THE WHOLE TIME', word: 'LISTENING', at: 2.9, px: 150, y: .3, sub: 'the scammer is in her pocket', subAt: 1.0 }), { in: W, noBreaks: true }),
    card(32.987, 49.502, listCard({ title: "HERE'S HOW THE CASH IS HIDDEN ↓", y: .17, gap: 130, items: [
      { text: 'ENVELOPE', t: .5 }, { text: 'ALUMINUM FOIL', t: 3.8 }, { text: 'A BOX', t: 7.7 },
      { text: 'DUCT TAPE', t: 10.0 }, { text: 'ANOTHER BOX', t: 12.2 }, { text: 'GIFT WRAP', t: 14.0 }] }), { in: W }),
    face(49.502, 53.2, { in: W }),
    card(53.2, 61.095, flowCard({ title: 'WHERE THE BOX GOES ↓', nodes: [
      { id: 'g', label: 'CASH BOX', sub: "grandma's money", x: .5, y: .2, at: .3 },
      { id: 'o', label: 'OVERNIGHT', sub: 'delivery', x: .5, y: .37, at: 3.5 },
      { id: 'h', label: 'EMPTY HOUSE', sub: 'for sale', x: .5, y: .54, at: 4.8, hot: true },
      { id: 'm', label: 'MULE', sub: 'grabs the box', x: .5, y: .71, at: 6.4 }],
      links: [{ a: 'g', b: 'o', at: 3.6, pk: '$' }, { a: 'o', b: 'h', at: 4.9, pk: 'BOX' }, { a: 'h', b: 'm', at: 6.5, pk: '$' }] }), { in: W, noBreaks: true }),
    face(61.095, 67.6, { in: W, zoom: { from: 1.3, to: 1.36 }, focus: { x: .5, y: .25 } }),
    card(67.6, 72.855, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'HANG UP, CALL THE BANK', t: .3 }, { text: 'NO ONE LEGIT WANTS CASH', t: 1.5 }, { text: 'NEVER LIE TO YOUR BANK', t: 2.7 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ tick(14.7), tick(17.3), tick(18.2), hit(31.6), tick(33.5), tick(36.8), tick(40.7), tick(43.0), tick(45.2), tick(47.0), hit(53.5, .14), hit(58.0), tick(67.9), tick(69.1), tick(70.3) ],
});
