// water01: Professor Jiang on DOAC: "The main issue we will face in the next 20 years is not oil. It's actually water."
// Red on the water-scarcity map = where wars erupt: the US West (Colorado River), the Middle East, India vs China,
// North-East Asia. Map close-ups are camera shots of his screen (kept); the DOAC Colorado River insert (clip 45.3-52.0)
// is covered by cards (noBreaks).
import { listCard, wordCard, counterCard, flowCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const NB = { noBreaks: true };
export default async () => ({
  duration: 103.25, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['oil', 'water', 'flashpoints', 'flashpoint', 'red', 'scarcity', 'wars', 'erupt', 'colorado', 'river', 'dynamite', 'explode', 'india', 'china', 'shortages', 'war', 'japan', 'korea', 'years'],
  joins: [5.042],
  shots: [
    face(0, 5.042, { in: null, overlay: typeHook('Will the next wars be over water?', 4.95) }),
    face(5.042, 7.6, { in: W }),
    card(7.6, 16.6, wordCard({ y: .34, title: 'THIS MAP SHOWS THE NEXT', word: 'FLASHPOINTS', at: 4.84, px: 140, sub: 'where conflict is most likely', subAt: 5.8 })),
    face(16.6, 24.0, { in: W }),
    card(24.0, 31.5, wordCard({ y: .34, title: 'WHERE THERE IS NO WATER...', word: 'WARS ERUPT', at: 4.22, px: 160, pill: 'RED = WATER SCARCITY', pillAt: .5 })),
    face(31.5, 37.0, { in: W }),
    card(37.0, 51.0, wordCard({ y: .34, title: 'FLASHPOINT 1 · THE US WEST', word: 'COLORADO RIVER', at: 8.06, px: 120, sub: 'supplies most of the water', subAt: 11.14, pill: 'CALIFORNIA · ARIZONA · COLORADO', pillAt: 3.0 }), NB),
    card(51.0, 58.8, wordCard({ y: .34, title: 'FLASHPOINT 2', word: 'MIDDLE EAST', at: .48, px: 150, sub: '"a dynamite ready to explode"', subAt: 6.22 }), { ...NB, in: W }),
    face(58.8, 64.2, { in: W }),
    card(64.2, 71.2, flowCard({ title: 'FLASHPOINT 3', nodes: [
      { id: 'in', label: 'INDIA', x: .27, y: .3, at: .56, hot: true },
      { id: 'cn', label: 'CHINA', x: .73, y: .3, at: 5.52 }],
      links: [{ a: 'in', b: 'cn', at: 5.6, pk: 'WATER', label: 'WATER SHORTAGES', hot: true }, { a: 'cn', b: 'in', at: 5.8, pk: 'WATER', n: 2 }],
      pill: 'INDIA vs CHINA', pillAt: 3.1, pillY: .52 })),
    face(71.2, 77.0, { in: W }),
    card(77.0, 86.4, counterCard({ label: 'WAR IS MOST LIKELY HERE IN THE NEXT', to: 20, suf: ' YEARS', at: 7.9, dur: .8, px: 190, y: .32, sub: 'war · conflict · political violence', subAt: 4.5 })),
    card(86.4, 97.4, flowCard({ title: 'FLASHPOINT 4 · NORTH-EAST ASIA', nodes: [
      { id: 'jp', label: 'JAPAN', x: .27, y: .3, at: 5.48 },
      { id: 'nk', label: 'N. KOREA', x: .73, y: .3, at: 7.16, hot: true }],
      links: [{ a: 'nk', b: 'jp', at: 7.3, pk: '!', label: 'TENSION', hot: true, n: 2 }],
      pill: 'ANOTHER MAJOR FLASHPOINT', pillAt: 9.6, pillY: .52 }), { in: W }),
    card(97.4, 103.25, listCard({ title: 'THE NEXT 20 YEARS: WATER FLASHPOINTS', y: .17, items: [
      { text: 'THE US WEST', t: .4 }, { text: 'THE MIDDLE EAST', t: .9 }, { text: 'INDIA vs CHINA', t: 1.4 }, { text: 'NORTH-EAST ASIA', t: 1.9 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [
    hit(12.44), tick(24.5), hit(28.2), tick(40.0), hit(45.1), tick(48.1), hit(51.5), tick(57.2), hit(64.8), tick(67.3), hit(69.7, .14),
    hit(85.0), tick(91.9), hit(93.6, .14), tick(97.8), tick(98.3), tick(98.8), tick(99.3),
  ],
});
