// nvidia01: Michael Cembalest (JP Morgan) on DOAC: "NVIDIA is one of those stocks where it's a question of price."
// 85% revenue share through 2025, but only 30-35% of the frontier labs' new compute deals; the rest goes to AMD, Broadcom,
// Google, Amazon, Cerebras. Switching off NVIDIA used to take 6-12 months, now 3 days with AI. Its PEG ratio was below
// Amazon, Meta, AMD, Broadcom, Google, Microsoft, Oracle. DOAC context box (15-28.3) and the P/E-vs-PEG graphic (~114-121)
// are covered by cards.
import { listCard, wordCard, counterCard, barsCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const tick = t => ({ n: 'es_tick_glass', t, g: .12, align: 'start', max: .5 });
const hit = (t, g = .18) => ({ n: 'impact_big', t, g, align: 'start', max: 1.1 });
export default async () => ({
  duration: 144.75, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['nvidia', 'price', 'market', 'share', 'frontier', 'margins', 'alternatives', 'scary', 'months', 'days', 'bullish', 'peg', 'cheaper', 'priced', 'invest'],
  joins: [3.958, 102.875, 106.917, 117.792],
  shots: [
    face(0, 3.958, { in: null, overlay: hookOverlay(['Is NVIDIA a buy', 'AT THIS PRICE?'], 3.85, { key: 1, big: 3.0, pill: "JP MORGAN ON NVIDIA'S MOAT" }) }),
    face(3.958, 10.9, { in: W }),
    { kind: '2d', t0: 10.9, t1: 29.3, in: WC, draw: barsCard({ title: "NVIDIA'S SHARE OF AI CHIPS", y: .22, bars: [
      { label: 'REVENUE, THROUGH 2025', v: .85, t: 11.5 - 10.9, note: '85%' },
      { label: "LABS' NEW COMPUTE DEALS", v: .33, t: 27.45 - 10.9, note: '30-35%', hot: true }] }) },
    { kind: '2d', t0: 29.3, t1: 39.2, in: WC, draw: listCard({ title: 'WHERE THE REST IS GOING', y: .2, gap: 175, items: [
      { t: 30.84 - 29.3, text: 'AMD', px: 72 }, { t: 32.2 - 29.3, text: 'BROADCOM', px: 72 }, { t: 33.0 - 29.3, text: 'GOOGLE', px: 72 },
      { t: 34.9 - 29.3, text: 'AMAZON', px: 72 }, { t: 36.6 - 29.3, text: 'CEREBRAS', px: 72, sub: '"a little bit"' }] }) },
    face(39.2, 46.6, { in: W }),
    { kind: '2d', t0: 46.6, t1: 55.2, in: WC, draw: wordCard({ y: .36, title: 'NVIDIA\'S HUGE MARGINS PUSHED LABS TO BUILD', word: 'ALTERNATIVES', at: 53.8 - 46.6, px: 150,
      sub: '"massive margins" = incentive', subAt: 47.4 - 46.6 }) },
    face(55.2, 66.2, { in: W }),
    { kind: '2d', t0: 66.2, t1: 84.6, in: WC, draw: barsCard({ title: 'TIME TO SWITCH AWAY FROM NVIDIA', y: .22, bars: [
      { label: 'BEFORE', v: 1, t: 67.6 - 66.2, note: '6-12 MONTHS' },
      { label: 'NOW, USING AI', v: .02, t: 82.95 - 66.2, note: '3 DAYS', hot: true }] }) },
    face(84.6, 102.875, { in: W }),
    face(102.875, 106.917, { in: W }),
    face(106.917, 111.0, { in: W }),
    { kind: '2d', t0: 111.0, t1: 121.3, in: WC, draw: wordCard({ y: .36, title: 'LAST FRIDAY: AN UNBELIEVABLY LOW', word: 'PEG RATIO', at: 116.7 - 111.0, px: 180,
      sub: 'P/E ÷ growth. Lower = cheaper', subAt: 118.4 - 111.0 }) },
    { kind: '2d', t0: 121.3, t1: 131.3, in: WC, draw: listCard({ title: "NVIDIA'S PEG WAS WAY BELOW", y: .22, gap: 200, items: [
      { t: 124.6 - 121.3, text: 'AMAZON & META', px: 68 }, { t: 126.2 - 121.3, text: 'AMD & BROADCOM', px: 68 },
      { t: 127.5 - 121.3, text: 'GOOGLE & MICROSOFT', px: 64 }, { t: 129.1 - 121.3, text: 'ORACLE', px: 68, sub: '"bad news priced in"' }] }) },
    face(131.3, 138.6, { in: W }),
    { kind: '2d', t0: 138.6, t1: 144.75, in: WC, draw: counterCard({ label: 'NVIDIA THAT DAY', pre: '+', to: 20, suf: '%', at: 142.38 - 138.6, dur: .8, px: 240, y: .35,
      sub: 'after the bad news was priced in', subAt: .4, sub2: "TAKEAWAY: IT'S A QUESTION OF PRICE", sub2At: 143.3 - 138.6 }) },
  ],
  lockups: [],
  sfx: [
    hit(2.0, .2), hit(11.6, .16), hit(27.5),
    tick(30.84), tick(32.2), tick(33.0), tick(34.9), tick(36.6),
    hit(53.8, .16), hit(67.7, .16), hit(83.0),
    hit(116.8, .16), tick(124.6), tick(126.2), tick(127.5), tick(129.1),
    hit(142.4, .2),
  ],
});
