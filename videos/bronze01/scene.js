// bronze01: Professor Jiang on DOAC: "I would argue the closest historical analogy that we have to today is a Bronze
// Age collapse." Bronze needed copper + tin from different places -> a globalized world -> inequality, debt,
// polarization -> collapse; Steven reads: within just 50 years almost every city in the Eastern Mediterranean was
// destroyed; climate change -> famine -> migration (the Sea Peoples) -> order lost -> civilization disappears.
// Source here is camera only (no DOAC graphics).
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
export default async () => ({
  duration: 148.417, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['bronze', 'collapse', 'analogy', 'globalized', 'copper', 'tin', 'integration', 'inequality', 'debt', 'polarization', 'collapsed', '50', 'destroyed', 'rebuilt', 'crises', 'climate', 'famine', 'migrate', 'egypt', 'anatolia', 'order', 'sea', 'peoples', 'civilization'],
  joins: [7.75, 53.375, 74.5],
  shots: [
    face(0, 7.75, { in: null, overlay: typeHook('Is history about to repeat itself?', 7.7) }),
    face(7.75, 14.4, { in: W }),
    card(14.4, 22.6, wordCard({ y: .34, title: 'IN THE BRONZE AGE THE WHOLE WORLD WAS', word: 'GLOBALIZED', at: 7.38, px: 150, sub: 'just like today', subAt: 3.8 })),
    card(22.6, 31.5, flowCard({ title: 'TO MAKE BRONZE YOU NEEDED BOTH', nodes: [
      { id: 'cu', label: 'COPPER', x: .22, y: .2, at: 2.2 },
      { id: 'sn', label: 'TIN', x: .78, y: .2, at: 3.06 },
      { id: 'br', label: 'BRONZE', x: .5, y: .46, at: .9, hot: true }],
      links: [{ a: 'cu', b: 'br', at: 2.4, pk: 'Cu' }, { a: 'sn', b: 'br', at: 3.2, pk: 'Sn', bend: -.2 }],
      pill: 'FOUND IN DIFFERENT PLACES', pillAt: 4.4, pillY: .66 }), { in: W }),
    card(31.5, 41.3, listCard({ title: 'GLOBAL INTEGRATION LED TO', y: .2, items: [
      { text: 'MASSIVE INEQUALITY', t: 6.36 }, { text: 'DEBT', t: 7.78 }, { text: 'POLARIZATION', t: 8.38 }] })),
    face(41.3, 53.375, { in: W }),
    face(53.375, 56.0, { in: W }),
    card(56.0, 65.4, flowCard({ title: 'BEFORE THE COLLAPSE: HEAVILY GLOBALISED', nodes: [
      { id: 'eg', label: 'EGYPT', x: .22, y: .2, at: 1.22, hot: true },
      { id: 'an', label: 'ANATOLIA', x: .78, y: .2, at: 1.6 },
      { id: 'gr', label: 'GREECE', x: .5, y: .48, at: 1.9 }],
      links: [{ a: 'eg', b: 'an', at: 5.3, pk: 'TRADE', bend: -.2 }, { a: 'an', b: 'gr', at: 6.9, pk: 'TIN' }, { a: 'gr', b: 'eg', at: 8.6, pk: 'GOODS' }],
      pill: 'DIPLOMACY · ROYAL MARRIAGES · TRADE', pillAt: 5.3, pillY: .66 })),
    card(65.4, 74.5, counterCard({ label: 'WITHIN JUST', to: 50, suf: ' YEARS', at: .88, dur: .8, px: 200, y: .32, sub: 'almost every major city destroyed', subAt: 5.2, sub2: 'MANY WERE NEVER REBUILT', sub2At: 7.24 }), { in: W }),
    face(74.5, 85.4, { in: W }),
    card(85.4, 93.5, wordCard({ y: .34, title: 'A PERFECT SERIES OF CRISES', word: 'SYSTEMIC COLLAPSE', at: 6.66, px: 120, sub: 'one crisis triggers the next', subAt: 1.0 })),
    card(93.5, 114.5, flowCard({ title: 'HOW IT UNFOLDED', nodes: [
      { id: 'c', label: 'CLIMATE', x: .22, y: .2, at: 4.58 },
      { id: 'f', label: 'FAMINE', x: .78, y: .2, at: 7.28, hot: true },
      { id: 'm', label: 'MIGRATION', x: .5, y: .48, at: 14.42, r: 100 }],
      links: [{ a: 'c', b: 'f', at: 7.4, pk: 'DROUGHT', bend: -.2 }, { a: 'f', b: 'm', at: 14.5, pk: 'HUNGER', n: 3 }],
      pill: 'PRIMARILY IN EUROPE', pillAt: 9.8, pillY: .66 }), { in: W }),
    card(114.5, 127.6, flowCard({ title: 'WHERE DID THEY GO?', nodes: [
      { id: 'eu', label: 'EUROPE', x: .5, y: .16, at: .2 },
      { id: 'an', label: 'ANATOLIA', x: .22, y: .46, at: 2.74 },
      { id: 'eg', label: 'EGYPT', x: .78, y: .46, at: 4.08, hot: true }],
      links: [{ a: 'eu', b: 'an', at: 2.8, pk: 'PEOPLE', n: 3 }, { a: 'eu', b: 'eg', at: 4.2, pk: 'PEOPLE', n: 3, bend: -.2 }],
      pill: 'THEIR SYSTEMS ARE OVERWHELMED', pillAt: 7.4, pillY: .66 }), { in: W }),
    face(127.6, 135.8, { in: W }),
    card(135.8, 143.0, wordCard({ y: .34, title: 'THESE MIGRANTS WERE CALLED', word: 'THE SEA PEOPLES', at: .8, px: 140, sub: 'destroying hierarchies & authorities', subAt: 2.64 })),
    card(143.0, 148.417, wordCard({ y: .34, title: 'THEN THE FUNDAMENTALS OF', word: 'CIVILIZATION', at: 3.38, px: 140, sub: 'disappeared', subAt: 3.84 }), { in: W }),
  ],
  lockups: [],
  sfx: [
    hit(22.0), tick(24.8), tick(25.7), hit(26.96, .14), tick(37.9), tick(39.3), hit(39.9),
    tick(57.2), tick(61.3), tick(62.9), hit(64.6, .14), hit(66.3), tick(70.6), hit(72.6, .14),
    hit(92.1), tick(98.1), hit(100.8), tick(103.3), hit(107.9, .14), tick(117.2), hit(118.6), tick(121.9),
    hit(136.6), tick(138.4), hit(146.4),
  ],
});
