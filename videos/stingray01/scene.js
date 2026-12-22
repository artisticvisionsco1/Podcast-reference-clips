// stingray01: Ryan Montgomery on The Shawn Ryan Show. A $9 eBay Verizon hotspot running Rayhunter (EFF, free) checks for
// stingrays (fake cell towers that track phones) and showed a live red warning in Shawn's studio. v6 format.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 66.567,
  keywords: ['warning', 'red', 'nine', 'dollars', 'eBay', 'modified', 'Rayhunter', 'never', 'real', 'green', 'stingrays', 'feds', 'track', 'location', 'tracked', 'seriously', 'swear', 'device', 'proximity', 'first', 'bucks', 'hacked', 'airplane', 'Faraday'],
  joins: [1.835, 5.172, 9.051, 13.222, 21.48, 34.201, 37.037, 43.46, 51.343, 61.061],
  shots: [
    face(0, 5.172, { in: null, overlay: typeHook('This $9 gadget just flagged a phone tracker', 5.1, { instant: true }) }),
    card(5.172, 9.051, counterCard({ label: 'A HACKED VERIZON HOTSPOT', to: 9, at: .55, dur: .8, pre: '$', px: 190, y: .32, sub: 'ON EBAY', subAt: 1.5 }), { in: W }),
    face(9.051, 21.48, { in: W }),
    card(21.48, 28.9, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 's', label: 'FAKE CELL TOWER', x: .5, y: .2, at: 4.4, hot: true },
      { id: 'p', label: 'YOUR PHONE', x: .2, y: .5, at: .3 },
      { id: 'h', label: '$9 HOTSPOT', x: .8, y: .5, at: .6 }],
      links: [{ a: 's', b: 'p', at: 4.6, pk: 'LOCATION' }, { a: 'h', b: 's', at: 5.2, pk: 'SCAN', bend: -.2 }],
      pill: 'GREEN = SAFE · RED = WARNING', pillAt: 1.2, pillY: .72 }), { in: W }),
    face(28.9, 45.8, { in: W }),
    card(45.8, 51.343, wordCard({ y: .34, title: 'A DEVICE NEARBY TRIGGERED A', word: 'RED WARNING', at: .3, px: 160, sub: 'his first time ever seeing one', subAt: 2.3 }), { in: W }),
    face(51.343, 61.061, { in: W }),
    card(61.061, 66.567, listCard({ title: 'IF YOU EVER SEE RED', y: .2, items: [
      { text: 'PHONE ON AIRPLANE MODE', t: 3.2 }, { text: 'PUT IT IN A FARADAY BAG', t: 4.3 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(5.7), hit(25.9, .14), hit(46.1), tick(64.3), tick(65.4) ],
});
