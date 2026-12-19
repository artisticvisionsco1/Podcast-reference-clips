// rejection01: Joe Hudson on DOAC. He paid his barber $2,000 to collect 50 rejections in 3 months; the barber got
// 20 rejections and 3 galleries. Flip what failure means and the habenula stops making you quit.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
// v5 (owner 2026-12-18): 61+ s, one idea, face-heavy (cards only on the key word/number), hook question readable at frame 0
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 64.5416,
  keywords: ['grand', '50', 'rejections', 'paintings', 'rejecting', '20', 'gallery', 'galleries', 'failure', 'winning', 'rejection', 'habenula'],
  joins: [4.3333, 43.4583],
  shots: [
    face(0, 4.3333, { in: null, overlay: typeHook('What if rejection paid you $2,000?', 4.3, { instant: true }) }),
    face(4.3333, 22.0, { in: W }),
    card(22.0, 27.2, counterCard({ label: 'THE DEAL: COLLECT', to: 50, at: 2.9, dur: .7, px: 260, y: .32, sub: 'rejections in 3 months', subAt: 3.6, sub2: 'AND EARN $2,000', sub2At: .9 })),
    card(27.2, 37.0, listCard({ title: 'WHAT ACTUALLY HAPPENED', y: .22, items: [
      { text: '20 REJECTIONS', t: .6 }, { text: '1 GALLERY SAID YES', t: 3.6 }, { text: '→ 3 GALLERIES', t: 7.8 }] }), { in: W }),
    face(37.0, 44.5, { in: W }),
    card(44.5, 52.2, flowCard({ title: 'HE FLIPPED WHAT FAILURE MEANS', nodes: [
      { id: 'r', label: 'NO', x: .22, y: .26, at: .4 },
      { id: 'w', label: '+1', x: .78, y: .26, at: 6.2, hot: true }],
      links: [{ a: 'r', b: 'w', at: 3.4, pk: 'REJECTED', bend: -.2 }],
      pill: 'EVERY "NO" = A WIN', pillAt: 6.4, pillY: .5 })),
    face(52.2, 60.0, { in: W }),
    card(60.0, 64.5416, wordCard({ y: .34, title: 'FLIP THE MEANING, AND YOUR', word: 'HABENULA', at: 3.35, px: 150, sub: "stops telling you to quit", subAt: 3.9 }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(24.98), tick(27.8), tick(30.8), hit(35.0, .14), hit(47.9, .14), hit(50.7), hit(63.4) ],
});
