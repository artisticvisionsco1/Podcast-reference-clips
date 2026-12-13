// france01: Michael Cembalest (JP Morgan) on DOAC: "Every time you see a country plateauing with a 1% growth rate, bad things happen."
// Europe's choices (CEO pay caps vs median income, keeping inequality down) have a price. France grows ~1%: not enough for
// entrepreneurship, children, a lively corporate sector; last time it grew that slowly was the late 1800s; as growth fell over
// 25 years the National Front vote share rose almost one for one. DOAC context boxes (0-5 hook, 11-23.75, 48.5-61.25)
// are hidden by the framed hook and by cards (cardBreaks show the speaker framed).
import { listCard, wordCard, counterCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
export default async () => ({
  duration: 110.92, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['growth', 'dangerous', 'bad', 'europe', 'ceo', 'founders', 'choices', 'inequality', 'price', 'france', 'entrepreneurship', 'children', 'stagnation', '1800s', 'national', 'trapped'],
  joins: [5.042],
  shots: [
    face(0, 5.042, { in: null, framed: { crop: .6, y: .2, zoom: 1.05 }, overlay: typeHook('Why is 1% growth so dangerous?', 4.95, { y: .035 }) }),
    face(5.042, 9.2, { in: W }),
    { kind: '2d', t0: 9.2, t1: 24.4, in: WC, draw: listCard({ title: "EUROPE'S CHOICES", y: .2, gap: 200, items: [
      { t: 9.4 - 9.2, text: 'CAP CEO PAY', px: 72, sub: 'relative to median incomes' },
      { t: 17.3 - 9.2, text: 'SOME FOUNDERS LEAVE', px: 64, sub: '"they move their companies outside Europe"' },
      { t: 22.1 - 9.2, text: "THAT'S A CHOICE", px: 72 }] }) },
    face(24.4, 28.2, { in: W }),
    { kind: '2d', t0: 28.2, t1: 34.0, in: WC, draw: wordCard({ y: .34, title: 'EUROPE IS TRYING TO KEEP DOWN', word: 'INEQUALITY', at: 28.54 - 28.2, px: 150, sub: 'the "Gini coefficient"', subAt: 29.2 - 28.2 }) },
    face(34.0, 47.6, { in: W }),
    { kind: '2d', t0: 47.6, t1: 62.0, in: WC, draw: counterCard({ label: "FRANCE'S GROWTH PER YEAR", to: 1, suf: '%', at: 48.3 - 47.6, dur: .6, px: 260, y: .32,
      sub: '"a dangerous growth rate"', subAt: 50.4 - 47.6, sub2: 'EVERY TIME: BAD THINGS HAPPEN', sub2At: 60.3 - 47.6 }) },
    face(62.0, 64.6, { in: W }),
    { kind: '2d', t0: 64.6, t1: 78.4, in: WC, draw: listCard({ title: 'WHY 1% IS NOT ENOUGH', y: .2, gap: 200, items: [
      { t: 65.16 - 64.6, text: 'NO SPARK FOR FOUNDERS', px: 64, sub: 'entrepreneurship stalls' },
      { t: 72.34 - 64.6, text: 'FEWER CHILDREN', px: 72 },
      { t: 75.26 - 64.6, text: 'CORPORATE STAGNATION', px: 64 }] }) },
    face(78.4, 81.2, { in: W }),
    { kind: '2d', t0: 81.2, t1: 90.6, in: WC, draw: wordCard({ y: .34, title: 'LAST TIME FRANCE GREW THIS SLOWLY', word: 'LATE 1800s', at: 82.02 - 81.2, px: 170,
      sub: '100+ years of faster growth (except the world wars)', subAt: 84.6 - 81.2 }) },
    face(90.6, 96.0, { in: W }),
    { kind: '2d', t0: 96.0, t1: 104.6, in: WC, draw: barsCard({ title: 'FRANCE, LAST 25 YEARS', y: .22, bars: [
      { label: 'ECONOMIC GROWTH', v: .22, t: .3, note: 'DOWN' },
      { label: 'NATIONAL FRONT VOTE', v: .85, t: 97.34 - 96.0, note: 'UP, ONE FOR ONE', hot: true }] }) },
    face(104.6, 106.9, { in: W }),
    { kind: '2d', t0: 106.9, t1: 110.92, in: WC, draw: wordCard({ y: .34, title: 'TRAPPED IN A', word: 'LOW GROWTH', at: 107.84 - 106.9, px: 170,
      sub: 'cycle, "those are the things that can happen"', subAt: 108.6 - 106.9, pill: 'TAKEAWAY: GROWTH KEEPS A COUNTRY STABLE', pillAt: 109.4 - 106.9 }) },
  ],
  lockups: [],
  sfx: [
    tick(9.4), tick(17.3), tick(22.1), hit(28.6, .14), hit(48.3), hit(50.4, .12), hit(60.4, .16),
    tick(65.2), tick(72.3), tick(75.3), hit(82.0, .16), tick(96.3), hit(97.4), hit(107.9, .16),
  ],
});
