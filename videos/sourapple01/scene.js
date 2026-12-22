// sourapple01: Ryan Montgomery on The Shawn Ryan Show. Live "Sour Apple" Bluetooth attack floods Shawn's iPhone with fake
// Apple pop-ups even in airplane mode. The only fix: Settings > Bluetooth off (not Control Center). v6 format.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 72.239,
  keywords: ['unusable', 'airplane', 'Sour', 'Apple', 'iPhone', 'break', 'enabled', 'unlock', 'anything', 'TV', 'connections', 'keyboard', 'password', 'transfer', 'iCloud', 'mistakes', 'screen', 'only', 'settings', 'Bluetooth', 'off', 'assumed', 'channels'],
  joins: [3.42, 11.303, 22.147, 25.776, 40.541, 52.97, 64.94],
  shots: [
    face(0, 3.42, { in: null, overlay: typeHook('This attack freezes iPhones in airplane mode', 3.4, { instant: true }) }),
    face(3.42, 6.4, { in: W }),
    card(6.4, 11.303, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'g', label: 'POCKET GADGET', x: .5, y: .17, at: .3, hot: true },
      { id: 'b', label: 'BLUETOOTH', x: .5, y: .35, at: 1.0 },
      { id: 'i', label: 'YOUR IPHONE', x: .5, y: .53, at: 1.6 }],
      links: [{ a: 'g', b: 'b', at: 1.1, pk: 'SPAM' }, { a: 'b', b: 'i', at: 1.7, pk: 'POP-UP' }],
      pill: 'EVEN IN AIRPLANE MODE', pillAt: 3.0, pillY: .68 }), { in: W }),
    face(11.303, 25.776, { in: W }),
    card(25.776, 40.541, listCard({ title: 'FAKE POP-UPS ON HIS IPHONE', y: .2, items: [
      { text: 'APPLE TV KEYBOARD', t: 4.9 }, { text: 'PASSWORD AUTOFILL', t: 6.3 }, { text: 'WIRELESS AUDIO SYNC', t: 10.2 }, { text: 'TRANSFER PHONE NUMBER', t: 13.4 }] }), { in: W }),
    face(40.541, 64.94, { in: W }),
    card(64.94, 72.239, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'SETTINGS > BLUETOOTH > OFF', t: .3 }, { text: 'NOT FROM CONTROL CENTER', t: 1.8 }, { text: 'KEEP YOUR IPHONE UPDATED', t: 3.4 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(6.8), tick(30.7), tick(32.1), tick(36.0), tick(39.2), tick(65.2), tick(66.7), tick(68.3) ],
});
