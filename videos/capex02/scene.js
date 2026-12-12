// capex02: Michael Cembalest (JP Morgan) on DOAC: "Debt markets bring out the worst in everyone." 38 years in finance, he
// has never seen the most profitable companies switch to financing the AI build-out with other people's money: pension
// plans, insurers, structured credit, off balance sheet. Not like pets.com, but 2008 taught him every bad thing comes out
// of debt. The DOAC cold open (5.6-24.9, burned-in graphics) and the context box (67.2-80.3) are covered by cards.
// Continues after aiboom01 (whose body ends at 320.35 s); no body overlap.
import { listCard, wordCard, counterCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const tick = t => ({ n: 'es_tick_glass', t, g: .12, align: 'start', max: .5 });
const hit = (t, g = .18) => ({ n: 'impact_big', t, g, align: 'start', max: 1.1 });
export default async () => ({
  duration: 151.2, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['debt', 'worst', 'spending', 'boom', 'profitable', 'money', 'precedence', 'magnitude', 'pension', 'insurance', 'balance', 'horrifying', 'subprime', 'nervous', 'unsustainable', 'correction', 'recession'],
  joins: [5.583, 14.792, 24.875],
  shots: [
    face(0, 5.583, { in: null, overlay: hookOverlay(['Big Tech is funding AI', "WITH YOUR PENSION?"], 5.45, { key: 1, big: 3.4, pill: '38 YEARS IN FINANCE. NEVER SEEN THIS' }) }),
    { kind: '2d', t0: 5.583, t1: 14.792, in: WC, draw: counterCard({ label: 'IN THE FINANCIAL SYSTEM', to: 38, suf: ' YEARS', at: 7.26 - 5.583, dur: .9, px: 200, y: .38,
      sub: 'and right now: an AI spending boom', subAt: 9.0 - 5.583, sub2: 'THE CAPITAL SPENDING BOOM', sub2At: 10.0 - 5.583 }) },
    { kind: '2d', t0: 14.792, t1: 24.875, in: WC, draw: listCard({ title: "WHAT HE'S NEVER SEEN BEFORE", y: .24, gap: 230, items: [
      { t: 17.8 - 14.792, text: 'THE MOST PROFITABLE COMPANIES', px: 54 },
      { t: 21.28 - 14.792, text: 'FINANCING AI AT THE SAME PACE', px: 54 },
      { t: 24.0 - 14.792, text: "WITH OTHER PEOPLE'S MONEY", px: 58 }] }) },
    face(24.875, 28.1, { in: W }),
    { kind: '2d', t0: 28.1, t1: 38.4, in: WC, draw: listCard({ title: 'ONLY LITTLE SNIPPETS BEFORE', y: .22, gap: 180, items: [
      { t: 28.38 - 28.1, text: 'AIRLINES', px: 70 }, { t: 29.32 - 28.1, text: 'CASINOS', px: 70 }, { t: 30.34 - 28.1, text: 'CABLE', px: 70 },
      { t: 31.38 - 28.1, text: 'NATURAL GAS', px: 70, sub: '"nothing anywhere close to this magnitude"' }] }) },
    face(38.4, 64.6, { in: W }),
    { kind: '2d', t0: 64.6, t1: 75.0, in: WC, draw: wordCard({ y: .36, title: 'THE DOT-COM BOOM RAN ON', word: 'PETS.COM', at: 69.18 - 64.6, px: 170,
      sub: 'Big Tech today: extremely profitable', subAt: 73.0 - 64.6 }) },
    { kind: '2d', t0: 75.0, t1: 89.6, in: WC, draw: listCard({ title: 'NOW THEY BORROW FROM', y: .22, gap: 200, items: [
      { t: 79.78 - 75.0, text: 'PENSION PLANS', px: 68 }, { t: 81.5 - 75.0, text: 'INSURANCE COMPANIES', px: 64 },
      { t: 83.02 - 75.0, text: 'STRUCTURED CREDIT', px: 66 }, { t: 85.64 - 75.0, text: 'OFF BALANCE SHEET', px: 66, sub: '"it breeds behaviors that aren\'t so good"' }] }) },
    face(89.6, 93.7, { in: W }),
    { kind: '2d', t0: 93.7, t1: 100.4, in: WC, draw: wordCard({ y: .36, title: 'THE FINANCIAL CRISIS', word: '2008', at: 94.08 - 93.7, px: 220,
      sub: '"it was horrifying"', subAt: 95.3 - 93.7 }) },
    face(100.4, 114.3, { in: W }),
    { kind: '2d', t0: 114.3, t1: 129.8, in: WC, draw: listCard({ title: "WHAT NOBODY KNEW IN 2007", y: .22, gap: 230, items: [
      { t: 114.72 - 114.3, text: 'HIDDEN OTC DERIVATIVES', px: 62 },
      { t: 120.92 - 114.3, text: 'FANNIE & FREDDIE IN SUBPRIME', px: 56, sub: '"even though they said they weren\'t"' },
      { t: 128.18 - 114.3, text: 'PUT INTO CONSERVATORSHIP', px: 58 }] }) },
    face(129.8, 140.6, { in: W }),
    { kind: '2d', t0: 140.6, t1: 149.0, in: WC, draw: wordCard({ y: .36, title: "EVERY BAD THING HE'S SEEN CAME FROM", word: 'DEBT', at: 146.32 - 140.6, px: 240,
      sub: 'Big Tech is now borrowing for AI', subAt: 141.2 - 140.6, pill: 'TAKEAWAY: WATCH WHO IS BORROWING', pillAt: 147.2 - 140.6 }) },
    face(149.0, 151.2, { in: W }),
  ],
  lockups: [],
  sfx: [
    hit(2.0, .2), hit(7.3, .16), tick(17.8), tick(21.3), tick(24.0),
    tick(28.4), tick(29.3), tick(30.3), tick(31.4),
    hit(69.2, .16), tick(79.8), tick(81.5), tick(83.0), tick(85.6),
    hit(94.1), tick(114.7), tick(120.9), tick(128.2),
    hit(146.4, .2),
  ],
});
