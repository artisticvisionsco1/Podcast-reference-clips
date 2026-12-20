// jammer01: Ryan Montgomery on The Shawn Ryan Show. A pocket gadget can target one Wi-Fi camera or flood the air and knock
// cameras, doorbells and drones offline. Jamming is a federal crime, but people still do it. v6 format.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 66.4,
  keywords: ['jam', 'cameras', 'offline', 'wireless', 'camera', 'outside', 'target', 'device', 'hundred', 'flood', 'everything', 'kill', 'doorbells', 'drones', 'remote', 'garbage', 'frequency', 'federal', 'crime', 'still'],
  joins: [5.464, 24.316, 35.16, 53.345, 59.81],
  shots: [
    face(0, 5.464, { in: null, overlay: typeHook('This gadget can switch off your security camera', 5.4, { instant: true }) }),
    face(5.464, 24.316, { in: W }),
    card(24.316, 30.6, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'g', label: 'POCKET GADGET', x: .5, y: .2, at: .3, hot: true },
      { id: 'c', label: 'CAMERA', x: .18, y: .5, at: 2.3 },
      { id: 'd', label: 'DOORBELL', x: .5, y: .58, at: 2.6 },
      { id: 'w', label: 'WI-FI', x: .82, y: .5, at: 2.9 }],
      links: [{ a: 'g', b: 'c', at: 2.4, pk: 'NOISE' }, { a: 'g', b: 'd', at: 2.7, pk: 'NOISE' }, { a: 'g', b: 'w', at: 3.0, pk: 'NOISE', bend: -.2 }],
      pill: 'ALL KNOCKED OFFLINE', pillAt: 4.4, pillY: .72 }), { in: W }),
    face(30.6, 39.0, { in: W }),
    card(39.0, 53.345, listCard({ title: 'ONE BUTTON CAN KILL', y: .2, items: [
      { text: 'WI-FI', t: .17 }, { text: 'VIDEO CAMERAS', t: 1.77 }, { text: 'DOORBELLS', t: 6.23 }, { text: 'DRONES', t: 8.89 }] }), { in: W }),
    card(53.345, 59.81, wordCard({ y: .34, title: 'HOW JAMMING WORKS', word: 'PURE NOISE', at: 1.6, px: 150, sub: 'devices can\'t talk to each other', subAt: 3.9 }), { in: W, noBreaks: true }),
    card(59.81, 66.4, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'WIRED CAMERA AT THE DOOR', t: .3 }, { text: 'RECORD TO A LOCAL CARD', t: 2.1 }, { text: 'TURN ON OFFLINE ALERTS', t: 3.9 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(24.6), tick(39.2), tick(40.8), tick(45.3), tick(47.9), hit(54.9, .14), tick(60.1), tick(61.9), tick(63.7) ],
});
