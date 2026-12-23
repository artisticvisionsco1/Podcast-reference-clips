// callback01: Pierogi (Scammer Payback) on The Shawn Ryan Show #347. Live on the show: one command crashes a scam
// call-centre PC (gummy bears), then they call the scammer in Delhi. Phone numbers + mocking skipped. v6, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 72.271,
  keywords: ['last', 'chance', 'virus', 'computer', 'nuke', 'Shawn.exe.', 'bear.', 'enter.', 'screen', 'freaking', 'spinning', 'gummy', 'David,', 'scamming', 'internet.', 'Delhi.', 'five', 'friends,', 'spare', 'Ryan', 'mess', 'luck.', 'watching'],
  joins: [5.213, 14.638, 18.474, 29.776, 41.578, 59.135, 64.64, 69.227],
  shots: [
    face(0, 5.213, { in: null, overlay: typeHook("They crashed a scammer's PC live", 5.2, { instant: true }) }),
    face(5.213, 14.638, { in: W }),
    face(14.638, 18.474, { in: W }),
    face(18.474, 23.4, { in: W, zoom: { from: 1.0, to: 1.0 } }),
    card(23.4, 29.776, wordCard({ title: "THE SCAMMER'S SCREEN RIGHT NOW", word: 'CRASHING', at: 1.4, px: 150, y: .3, sub: 'gummy bears eat his CPU', subAt: 2.6 }), { in: W, noBreaks: true }),
    face(29.776, 41.578, { in: W }),
    face(41.578, 44.5, { in: W }),
    card(44.5, 50.6, flowCard({ title: "HERE'S HOW THEY GOT IN ↓", nodes: [
      { id: 's', label: 'SCAMMER', sub: 'remotes in', x: .5, y: .2, at: .3 },
      { id: 'f', label: 'FLIPPED', sub: 'access reversed', x: .5, y: .37, at: 1.5, hot: true },
      { id: 'w', label: 'HIS SCREEN', sub: 'they watch it', x: .5, y: .54, at: 2.9 },
      { id: 'c', label: 'CRASH', sub: 'one command', x: .5, y: .71, at: 4.3 }],
      links: [{ a: 's', b: 'f', at: 1.6, pk: 'PC' }, { a: 'f', b: 'w', at: 3.0, pk: 'EYES' }, { a: 'w', b: 'c', at: 4.4, pk: '.EXE' }] }), { in: W, noBreaks: true }),
    face(50.6, 59.135, { in: W }),
    face(59.135, 64.64, { in: W }),
    face(64.64, 69.227, { in: W }),
    card(69.227, 72.271, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'NO STRANGER REMOTES IN', t: .2 }, { text: 'TECH SUPPORT NEVER CALLS', t: 1.2 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(17.9), hit(20.3, .14), hit(24.8), hit(44.8, .14), hit(46.0), tick(47.4), tick(48.8), tick(69.4), tick(70.4) ],
});
