// wire01: Pierogi (Scammer Payback) on The Shawn Ryan Show #347. Live on the show: a scammer is remoted into a
// 78-year-old woman's PC, $25,000 wire already pending, they race to stop it. No victim details shown. v6, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 68.644,
  keywords: ['Twenty', 'pending.', 'Wire', 'sent.', 'computer,', 'bank', 'account.', 'allowing', 'Never', 'passwords', 'browsers.', 'access.', 'stop', 'minus', '25,000', 'fast', 'time,', '11,000', 'another', 'Seventy', 'old.', '150,000', 'everything', 'broke', 'mortgage', 'nobody', 'convincing', 'grandmas', 'branch', 'sad.'],
  joins: [2.043, 6.005, 7.632, 11.051, 18.85, 21.143, 23.104, 24.48, 29.818, 34.906, 38.534, 39.326, 46.749, 48.084],
  shots: [
    face(0, 2.043, { in: null, overlay: typeHook('A scammer is draining her bank live', 6.0, { instant: true }) }),
    card(2.043, 6.005, counterCard({ label: 'WIRE TRANSFER PENDING', to: 25000, at: .3, dur: .9, pre: '$', px: 170, y: .32, sub: 'already sent', subAt: 1.0 }), { in: W, noBreaks: true }),
    face(6.005, 7.632, { in: W }),
    card(7.632, 16.0, flowCard({ title: "HERE'S WHAT HE'S DOING ↓", nodes: [
      { id: 's', label: 'SCAMMER', sub: 'remoted into her PC', x: .5, y: .2, at: .3 },
      { id: 'b', label: 'HER BANK', sub: 'he opens it himself', x: .5, y: .38, at: 1.6, hot: true },
      { id: 'w', label: 'WIRE', sub: 'she drives to send it', x: .5, y: .56, at: 5.2 }],
      links: [{ a: 's', b: 'b', at: 1.7, pk: 'CLICK' }, { a: 'b', b: 'w', at: 5.3, pk: '$' }] }), { in: W, noBreaks: true }),
    face(16.0, 18.85, { in: W }),
    card(18.85, 21.143, wordCard({ title: 'NEVER SAVE PASSWORDS IN', word: 'YOUR BROWSER', at: .5, px: 130, y: .3 }), { in: W, noBreaks: true }),
    face(21.143, 25.9, { in: W }),
    card(25.9, 29.818, counterCard({ label: 'GONE FROM HER ACCOUNT', to: 25000, at: .5, dur: .9, pre: '-$', px: 170, y: .32, sub: "that's how fast it goes", subAt: 2.3 }), { in: W, noBreaks: true }),
    face(29.818, 38.534, { in: W }),
    card(38.534, 46.749, listCard({ title: 'THE VICTIM', y: .2, items: [
      { text: '78 YEARS OLD', t: .2 }, { text: 'HOUSE WORTH $150,000', t: 1.9 }, { text: 'WIRING OUT EVERYTHING', t: 4.0 }, { text: "CAN'T PAY HER MORTGAGE", t: 7.4 }] }), { in: W, noBreaks: true }),
    face(46.749, 61.5, { in: W }),
    card(61.5, 68.644, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'DELETE BROWSER PASSWORDS', t: .3 }, { text: 'NO STRANGER REMOTES IN', t: 1.6 }, { text: 'CALL YOUR GRANDPARENTS', t: 2.9 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(2.4), tick(8.0), hit(9.3, .14), tick(12.9), hit(19.3), hit(26.4), tick(38.7), tick(40.4), tick(42.5), tick(45.9), tick(61.8), tick(63.1), tick(64.4) ],
});
