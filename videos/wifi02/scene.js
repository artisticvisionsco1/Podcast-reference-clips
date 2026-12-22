// wifi02: Ryan Montgomery on The Shawn Ryan Show. Live demo: a gadget broadcasts "Free WiFi", Shawn signs in on a fake
// Google page and Ryan reads his password back. Captive portals show captive.apple.com, so you can't tell. v6 format.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 67.526,
  keywords: ['password', 'hack', 'phone', 'settings', 'free', 'Google', 'account', 'whatever', 'network', 'airport', 'hotel', 'starbucks', 'fake', 'portal', 'real', 'login', 'captive.apple.com', 'tell', 'legitimate', 'identical', 'trust', 'public'],
  joins: [2.586, 10.26, 16.642, 18.769, 25.317, 30.447, 40.374, 48.382, 62.562],
  shots: [
    face(0, 2.586, { in: null, overlay: typeHook('Free WiFi just stole his Gmail password', 2.55, { instant: true }) }),
    face(2.586, 10.26, { in: W }),
    card(10.26, 18.769, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'p', label: 'YOUR PHONE', x: .2, y: .2, at: .3 },
      { id: 'f', label: '"FREE WI-FI"', x: .8, y: .2, at: .9, hot: true },
      { id: 'g', label: 'FAKE GOOGLE LOGIN', x: .5, y: .45, at: 2.3 },
      { id: 'h', label: 'HACKER', x: .5, y: .68, at: 7.4 }],
      links: [{ a: 'p', b: 'f', at: 1.1, pk: 'JOIN' }, { a: 'f', b: 'g', at: 2.4 }, { a: 'g', b: 'h', at: 7.5, pk: 'PASSWORD' }] }), { in: W, noBreaks: true }),
    face(18.769, 25.317, { in: W }),
    card(25.317, 30.447, listCard({ title: 'IT CAN BE NAMED ANYTHING', y: .2, items: [
      { text: 'AIRPORT WI-FI', t: .5 }, { text: 'HOTEL WI-FI', t: 2.6 }, { text: 'STARBUCKS WI-FI', t: 4.35 }] }), { in: W }),
    face(30.447, 40.374, { in: W }),
    card(40.374, 48.382, wordCard({ y: .34, title: 'THE ADDRESS BAR ONLY SAYS', word: 'CAPTIVE.APPLE.COM', at: 2.6, px: 110, sub: 'no way to tell it is fake', subAt: 6.0 }), { in: W }),
    face(48.382, 62.562, { in: W }),
    card(62.562, 67.526, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'USE YOUR PHONE HOTSPOT', t: .3 }, { text: 'NO LOGINS ON WI-FI POP-UPS', t: 1.5 }, { text: 'TURN ON 2-STEP LOGIN', t: 2.7 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(11.5), hit(17.8, .14), hit(23.5), tick(25.85), tick(27.95), tick(29.7), hit(43.0, .14), tick(62.9), tick(64.1), tick(65.3) ],
});
