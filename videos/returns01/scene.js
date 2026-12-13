// returns01: Michael Cembalest (JP Morgan) on DOAC: savers "should budget a rate of accrual that's around half of what we've
// had over the last decade". S&P 500 in 2027: lucky to get 5-8%. In an unconstrained-AI world owners of capital earn
// disproportionate returns while returns on labor are at post-war lows, so 2028 politics will push back; the 11-14% a year
// since 2019 will slow, so 401k savers should plan for about half. No DOAC boxes in this clip.
import { listCard, wordCard, counterCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
export default async () => ({
  duration: 145.2, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['half', 'decade', 'lucky', 'return', 'political', 'capital', 'disproportionate', 'labor', 'lowest', 'outsized', 'slow', '401k', 'budget', 'ai'],
  joins: [7.458, 27.25, 75.625],
  shots: [
    face(0, 7.458, { in: null, overlay: typeHook('Will stocks only earn half from now on?', 7.35) }),
    face(7.458, 19.6, { in: W }),
    { kind: '2d', t0: 19.6, t1: 27.25, in: WC, draw: wordCard({ y: .34, title: 'S&P 500 IN 2027: LUCKY TO GET', word: '5-8%', at: 21.96 - 19.6, px: 170, sub: 'on a diversified portfolio', subAt: 24.7 - 19.6 }) },
    face(27.25, 46.4, { in: W }),
    { kind: '2d', t0: 46.4, t1: 52.4, in: WC, draw: wordCard({ y: .34, title: 'THE BIG RISK FOR STOCKS', word: '2028 POLITICS', at: 46.85 - 46.4, px: 150, sub: 'elections could slow the gains', subAt: 48.7 - 46.4 }) },
    face(52.4, 59.0, { in: W }),
    { kind: '2d', t0: 59.0, t1: 75.625, in: WC, draw: barsCard({ title: 'WHO WINS IN AN AI WORLD?', y: .22, bars: [
      { label: 'OWNERS OF CAPITAL', v: .92, t: 62.05 - 59.0, note: 'OUTSIZED RETURNS', hot: true },
      { label: 'WORKERS (LABOR)', v: .16, t: 69.83 - 59.0, note: 'LOWEST SINCE WWII' }] }) },
    face(75.625, 77.6, { in: W }),
    { kind: '2d', t0: 77.6, t1: 90.4, in: WC, draw: counterCard({ label: 'STOCK RETURNS PER YEAR', pre: '11-', to: 14, suf: '%', at: 78.41 - 77.6, dur: .8, px: 230, y: .32,
      sub: '"outsized" returns', subAt: 79.6 - 77.6, sub2: 'SINCE ABOUT 2019', sub2At: 88.36 - 77.6 }) },
    face(90.4, 92.9, { in: W }),
    { kind: '2d', t0: 92.9, t1: 100.6, in: WC, draw: wordCard({ y: .34, title: 'THAT PACE IS PROBABLY GOING TO', word: 'SLOW DOWN', at: 93.55 - 92.9, px: 170, sub: "politics won't let capital win this fast", subAt: 96.0 - 92.9 }) },
    face(100.6, 122.8, { in: W }),
    { kind: '2d', t0: 122.8, t1: 135.4, in: WC, draw: wordCard({ y: .34, title: 'SAVING IN YOUR 401k? BUDGET FOR', word: 'HALF', at: 131.53 - 122.8, px: 180,
      sub: "of the last decade's returns", subAt: 132.6 - 122.8, pill: '401k / LONG-TERM SAVERS', pillAt: 123.53 - 122.8 }) },
    face(135.4, 137.0, { in: W }),
    { kind: '2d', t0: 137.0, t1: 145.2, in: WC, draw: barsCard({ title: 'TAKEAWAY: PLAN FOR LOWER RETURNS', y: .22, bars: [
      { label: 'LAST DECADE', v: .9, t: 137.31 - 137.0, note: '11-14% A YEAR' },
      { label: 'NEXT FEW YEARS?', v: .45, t: 143.8 - 137.0, note: 'MAYBE HALF', hot: true }] }) },
  ],
  lockups: [],
  sfx: [
    hit(22.0), hit(46.9, .14), hit(62.1, .16), tick(69.9), tick(73.3), hit(78.5), tick(88.4),
    hit(93.6, .14), tick(123.6), hit(131.6), tick(137.4), hit(143.9),
  ],
});
