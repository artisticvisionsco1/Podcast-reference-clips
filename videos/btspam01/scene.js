// btspam01: Ryan Montgomery on The Diary Of A CEO. Live demo: phones in airplane mode still get flooded with Apple pop-ups
// over Bluetooth. Airplane mode doesn't turn Bluetooth off: Settings > Bluetooth > off. v6 + 4K, no music.
import { listCard, wordCard, flowCard, counterCard, toggleCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, noBreaks: true, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 71.531,
  keywords: ['Apple', 'disable', 'Bluetooth', 'airplane', 'play', 'iPad.', 'iCloud.', 'popping', 'crash', 'shouldn\'t', 'Everybody', 'studio', 'immediately', 'pop', 'unusable.', 'walking', 'advertising,', 'Apple', 'high', 'rate', 'settings', 'Bluetooth', 'off'],
  joins: [3.3329, 48.618, 63.6158],
  shots: [
    face(0, 3.333, { in: null, src: 13.0, overlay: typeHook('Does airplane mode really protect you?', 6.0, { instant: true }) }),
    face(3.333, 17.6, { in: W }),
    card(17.6, 21.6, wordCard({ title: 'ON SOME PHONES THIS WOULD', word: 'CRASH IT', at: .6, px: 130, y: .3 }), { in: W }),
    face(21.6, 30.0, { in: W }),
    card(30.0, 33.6, wordCard({ title: 'AIRPLANE MODE ON. STILL', word: 'GETTING HIT', at: .3, px: 120, y: .3 }), { in: W }),
    face(33.6, 41.0, { in: W }),
    card(41.0, 44.6, wordCard({ title: 'YOUR PHONE BECOMES', word: 'UNUSABLE', at: .6, px: 140, y: .3 }), { in: W }),
    face(44.6, 49.0, { in: W }),
    card(49.0, 56.0, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'd', label: 'HACKER GADGET', sub: 'pretends to be Apple devices', x: .5, y: .22, at: .3 },
      { id: 'p', label: 'YOUR PHONE', sub: 'pop-up after pop-up', x: .5, y: .45, at: 2.4, hot: true }],
      links: [{ a: 'd', b: 'p', at: 2.5, pk: 'BT' }] }), { in: W }),
    face(56.0, 63.616, { in: W }),
    card(63.616, 71.531, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: "AIRPLANE MODE ISN'T ENOUGH", t: .3 }, { text: 'OPEN SETTINGS', t: 3.0 }, { text: 'BLUETOOTH → OFF', t: 5.6 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(17.9), hit(30.2), hit(41.5), tick(49.3), hit(51.5, .14), tick(63.9), tick(66.6), tick(69.2) ],
});
