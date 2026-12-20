// crab01: Ryan Montgomery on The Shawn Ryan Show. The "Screen Crab": a tiny HDMI box hidden behind a monitor records
// the screen to an SD card and streams it to someone outside. v6 format: our hook at frame 0, how-it-works diagram, takeaway card.
import { listCard, wordCard, flowCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 64.189,
  keywords: ['computer', 'remove', 'ignore', 'screen', 'crab', 'HDMI', 'antenna', 'signal', 'monitor', 'TV', 'SD', 'ridiculous', 'footage', 'spy', 'unplug', 'post-it', 'covert', 'gadget', 'outside', 'wirelessly', 'later'],
  joins: [5.672, 24.983, 40.165, 56.515],
  shots: [
    face(0, 5.672, { in: null, overlay: typeHook('This tiny box can record your screen', 5.6, { instant: true }) }),
    face(5.672, 15.3, { in: W }),
    card(15.3, 20.0, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'pc', label: 'YOUR PC', x: .2, y: .2, at: .2 },
      { id: 'cr', label: 'SCREEN CRAB', x: .5, y: .38, at: .6, hot: true },
      { id: 'mo', label: 'MONITOR', x: .8, y: .2, at: 1.0 },
      { id: 'hk', label: 'SOMEONE OUTSIDE', x: .5, y: .62, at: 2.4 }],
      links: [{ a: 'pc', b: 'cr', at: .8, pk: 'HDMI' }, { a: 'cr', b: 'mo', at: 1.2, pk: 'HDMI', bend: -.2 }, { a: 'cr', b: 'hk', at: 2.6, pk: 'LIVE' }] }), { in: W }),
    face(20.0, 29.4, { in: W }),
    card(29.4, 36.0, wordCard({ y: .34, title: 'A HIDDEN SD CARD SAVES', word: 'YOUR SCREEN', at: .25, px: 150, sub: 'way more footage than you would imagine', subAt: 2.4 })),
    face(36.0, 40.165, { in: W }),
    card(40.165, 46.0, wordCard({ y: .34, title: 'THE TRICK: ONE STICKY NOTE', word: '"DO NOT UNPLUG"', at: 1.5, px: 140, sub: 'IT use only', subAt: .4 }), { in: W }),
    face(46.0, 56.515, { in: W }),
    card(56.515, 64.189, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'CHECK BEHIND YOUR SCREEN', t: .3 }, { text: 'UNKNOWN BOX? UNPLUG IT', t: 2.3 }, { text: 'TELL YOUR IT TEAM', t: 4.4 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(15.6), hit(29.75, .14), hit(41.8, .14), tick(56.8), tick(58.8), tick(60.9) ],
});
