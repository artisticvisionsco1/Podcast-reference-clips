// invoice01: Pierogi (Scammer Payback) on The Shawn Ryan Show #347. The fake-invoice PDF scam: "Amazon charged you
// $1,500 / you bought a gun, call this number": spam filters miss the PDF and YOU call THEM. v6 format, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 67.851,
  keywords: ['Amazon.', 'iPhone', '$1,500.', 'call', 'number', 'hundred', 'thousand', 'millions', 'Google', 'Gmail', 'spam', 'bad.', 'scammers', 'PDF', 'files,', 'malicious,', 'phishing', 'never', 'open', 'phone.', 'Norton', 'PayPal.', 'grandma', 'gun.', 'negative', 'scam', 'calling', 'access.'],
  joins: [6.798, 11.969, 20.601, 31.736, 36.574, 49.335, 65.057],
  shots: [
    face(0, 6.798, { in: null, zoom: { from: 1.4, to: 1.45 }, focus: { x: .42, y: 0 }, overlay: typeHook("A $1,500 Amazon charge you didn't make?", 6.8, { instant: true }) }),
    face(6.798, 8.3, { in: W }),
    card(8.3, 11.969, counterCard({ label: 'ONE SCAM EMAIL GOES TO', to: 100000, at: .5, dur: .9, px: 160, y: .32, sub: 'people. or millions', subAt: 2.6 }), { in: W, noBreaks: true }),
    card(11.969, 20.601, wordCard({ title: "WOULDN'T GMAIL STOP THIS?", word: 'NO.', at: 5.6, px: 200, y: .3, sub: 'spam filters miss it', subAt: 7.4 }), { in: W, noBreaks: true }),
    face(20.601, 31.736, { in: W }),
    face(31.736, 39.0, { in: W }),
    card(39.0, 49.335, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'p', label: 'PDF', sub: 'in your inbox', x: .5, y: .2, at: .3 },
      { id: 'o', label: 'YOU OPEN IT', sub: 'no link', x: .5, y: .38, at: 1.0 },
      { id: 'f', label: 'FAKE BILL', sub: 'Amazon, PayPal', x: .5, y: .56, at: 6.7, hot: true }],
      links: [{ a: 'p', b: 'o', at: 1.1, pk: 'PDF' }, { a: 'o', b: 'f', at: 6.8, pk: '$1,500' }] }), { in: W, noBreaks: true }),
    face(49.335, 59.7, { in: W }),
    card(59.7, 65.057, wordCard({ title: 'THE TRICK', word: 'YOU CALL THEM', at: 1.0, px: 120, y: .3, sub: 'not them calling you', subAt: 3.1 }), { in: W, noBreaks: true }),
    card(65.057, 67.851, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: "DON'T CALL THE NUMBER", t: .2 }, { text: 'LOG IN TO THE REAL SITE', t: 1.1 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(8.8), hit(17.6), tick(39.3), tick(40.0), hit(45.7), hit(60.7), tick(65.3), tick(66.2) ],
});
