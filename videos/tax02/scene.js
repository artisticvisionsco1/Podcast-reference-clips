// tax02: Michael Cembalest (JP Morgan) on DOAC — with nothing left to cut, the fix is taxes on the wealthy: means-tested
// Medicare (higher co-pays and deductibles for people like him), no pre-tax 401(k) at his income, and a payroll-tax
// "donut hole" that taxes income again above $400k. Rich first, then median-income people.
import { listCard, wordCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const tick = t => ({ n: 'es_tick_glass', t, g: .12, align: 'start', max: .5 });
export default async () => ({
  duration: 135.4, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['wealthy', 'unpopular', 'cutting', 'taxes', 'medicare', 'means', 'co-pays', 'deductibles', 'payroll', 'donut', 'infinity', 'median'],
  joins: [1.75, 88.2917],
  shots: [
    face(0, 8.4, { in: null, overlay: hookOverlay(['Should the rich', 'PAY MORE TAX?'], 8.3, { key: 1, big: 3.4, pill: 'JP MORGAN: THE RICH WILL PAY MORE' }) }),
    { kind: '2d', t0: 8.4, t1: 16.0, in: WC, draw: wordCard({ y: .36, title: 'LEFT TO CUT IN THE BUDGET', word: 'NOTHING', at: 9.9 - 8.4, px: 190,
      sub: 'cut again and again for 15 years', subAt: 12.7 - 8.4 }) },
    face(16.0, 30.2, { in: W }),
    { kind: '2d', t0: 30.2, t1: 37.5, in: WC, draw: wordCard({ y: .36, title: 'FIRST UP: MEDICARE', word: 'MEANS TESTING', at: 32.9 - 30.2, px: 150,
      sub: 'what does that mean?', subAt: 36.6 - 30.2 }) },
    face(37.5, 56.5, { in: W }),
    { kind: '2d', t0: 56.5, t1: 66.0, in: WC, draw: listCard({ title: 'FOR WEALTHY PEOPLE LIKE HIM', y: .25, gap: 235, items: [
      { t: 57.8 - 56.5, text: 'HIGHER CO-PAYS', px: 68 }, { t: 59.7 - 56.5, text: 'BIGGER DEDUCTIBLES', px: 66 },
      { t: 62.7 - 56.5, text: 'NO ACCESS TO SOME CARE', px: 58, sub: 'certain medicines or procedures' }] }) },
    face(66.0, 75.3, { in: W }),
    { kind: '2d', t0: 75.3, t1: 88.2, in: WC, draw: wordCard({ y: .36, title: 'HIS PRE-TAX 401(K) BREAK?', word: 'NOT FOR HIM', at: 77.3 - 75.3, px: 160,
      sub: 'built for median-income savers', subAt: 83.9 - 75.3 }) },
    { kind: '2d', t0: 88.2, t1: 94.0, in: { type: 'zoomin', dur: .3 }, draw: wordCard({ y: .36, title: 'NEXT: A PAYROLL TAX', word: 'DONUT HOLE', at: 90.6 - 88.2, px: 170 }) },
    face(94.0, 108.9, { in: W }),
    { kind: '2d', t0: 108.9, t1: 123.0, in: WC, draw: listCard({ title: 'THE PAYROLL TAX DONUT', y: .25, gap: 245, check: false, items: [
      { t: 113.6 - 108.9, text: 'UP TO $130K: TAXED', px: 66 },
      { t: 116.5 - 108.9, text: '$130K-$400K: NO TAX', px: 66 },
      { t: 119.4 - 108.9, text: '$400K+: TAXED AGAIN', px: 66, sub: 'all the way to infinity' }] }) },
    face(123.0, 131.2, { in: W }),
    { kind: '2d', t0: 131.2, t1: 135.4, in: WC, draw: wordCard({ y: .36, title: 'THE ORDER HE EXPECTS', word: 'RICH FIRST', at: 131.4 - 131.2, px: 180,
      sub: 'then median-income people', subAt: 133.9 - 131.2, pill: 'TAKEAWAY: EXPECT HIGHER TOP TAXES', pillAt: 134.4 - 131.2 }) },
  ],
  lockups: [],
  sfx: [
    { n: 'impact_big', t: 1.5, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 9.9, g: .18, align: 'start', max: 1.1 },
    tick(57.8), tick(59.7), tick(62.7),
    { n: 'impact_big', t: 77.3, g: .16, align: 'start', max: 1.1 },
    tick(113.6), tick(116.5), tick(119.4),
    { n: 'impact_big', t: 131.4, g: .18, align: 'start', max: 1.1 },
  ],
});
