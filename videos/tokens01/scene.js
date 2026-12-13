// tokens01: Michael Cembalest (JP Morgan) on DOAC: AI token demand "is not organic, it's not fake, but it's not organic corporate demand".
// Frontier labs have the best models but are expensive; open-weight models are 60-70% as good at 20% of the cost, so enterprises
// build token routers (Kimi, GLM, Nemotron). Most tokens are burned by VC-funded startups spending limited-partner money,
// not Fortune 500 companies spending their earnings. DOAC context box (18-30.75) is covered by a card (+ framed break).
import { listCard, wordCard, counterCard, barsCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
export default async () => ({
  duration: 144.40, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['organic', 'fake', 'demand', 'frontier', 'models', 'money', 'open', 'cost', 'tokens', 'routing', 'fortune', 'venture', 'partner', 'podcast', 'success', 'amazing'],
  joins: [4.0, 62.75, 126.917],
  shots: [
    face(0, 4.0, { in: null, overlay: typeHook('Is the AI boom real demand?', 3.9) }),
    face(4.0, 10.8, { in: W }),
    { kind: '2d', t0: 10.8, t1: 16.2, in: WC, draw: wordCard({ y: .34, title: 'THE 2 BIG FRONTIER LABS HAVE THE', word: 'BEST MODELS', at: 11.79 - 10.8, px: 160, sub: 'but they cost a lot of money to use', subAt: 13.37 - 10.8 }) },
    { kind: '2d', t0: 16.2, t1: 31.4, in: WC, draw: barsCard({ title: 'OPEN-WEIGHT MODELS vs THE BEST', y: .22, bars: [
      { label: 'HOW GOOD', v: .65, t: 21.83 - 16.2, note: '60-70% AS GOOD' },
      { label: 'HOW MUCH THEY COST', v: .2, t: 24.3 - 16.2, note: '20% OF THE PRICE', hot: true }] }) },
    face(31.4, 45.2, { in: W }),
    { kind: '2d', t0: 45.2, t1: 57.0, in: WC, draw: listCard({ title: 'SEND THE CHEAP TASKS TO', y: .2, gap: 175, items: [
      { t: 45.77 - 45.2, text: 'KIMI', px: 72 }, { t: 46.67 - 45.2, text: 'GLM', px: 72 }, { t: 47.65 - 45.2, text: 'NEMOTRON', px: 72 },
      { t: 54.69 - 45.2, text: 'TOKEN ROUTERS', px: 72, sub: 'big companies are building them now' }] }) },
    face(57.0, 68.8, { in: W }),
    { kind: '2d', t0: 68.8, t1: 74.4, in: WC, draw: wordCard({ y: .34, title: 'THE NEW AI METRIC', word: 'TOKENS USED', at: 69.37 - 68.8, px: 160, sub: 'how much AI is really being consumed', subAt: 70.4 - 68.8 }) },
    face(74.4, 78.2, { in: W }),
    { kind: '2d', t0: 78.2, t1: 95.6, in: WC, draw: barsCard({ title: 'WHO IS BURNING THE TOKENS?', y: .22, bars: [
      { label: 'FORTUNE 500 COMPANIES', v: .14, t: 86.23 - 78.2, note: 'A LITTLE BIT' },
      { label: 'VC-FUNDED STARTUPS', v: .9, t: 91.21 - 78.2, note: 'MOST OF IT', hot: true }] }) },
    face(95.6, 101.2, { in: W }),
    { kind: '2d', t0: 101.2, t1: 107.4, in: WC, draw: wordCard({ y: .34, title: "THEY'RE STILL SPENDING", word: 'INVESTOR MONEY', at: 101.69 - 101.2, px: 150, sub: '"the limited partner money raised up front"', subAt: 103.0 - 101.2 }) },
    face(107.4, 117.6, { in: W }),
    { kind: '2d', t0: 117.6, t1: 124.6, in: WC, draw: wordCard({ y: .34, title: 'LIKE A PODCAST "SUCCESS" PAID WITH', word: 'YOUR MONEY', at: 118.4 - 117.6, px: 170, sub: 'not with its own ad sales', subAt: 120.83 - 117.6 }) },
    face(124.6, 133.0, { in: W }),
    { kind: '2d', t0: 133.0, t1: 144.40, in: WC, draw: wordCard({ y: .34, title: 'THE TOKEN CHARTS LOOK AMAZING, BUT', word: 'NOT ORGANIC', at: 136.12 - 133.0, px: 170,
      sub: 'not companies spending money they make', subAt: 140.4 - 133.0, pill: "TAKEAWAY: ASK WHO'S PAYING FOR THE AI", pillAt: 143.0 - 133.0 }) },
  ],
  lockups: [],
  sfx: [
    hit(11.8, .14), hit(21.9, .14), hit(24.4), tick(45.8), tick(46.7), tick(47.7), tick(54.7),
    hit(69.4, .14), tick(86.3), hit(91.3), hit(101.7, .16), hit(118.5, .14), hit(136.2), tick(143.0),
  ],
});
