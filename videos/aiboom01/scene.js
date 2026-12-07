// aiboom01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — the AI capital spending boom is the biggest since
// the 1880s railroads; it starves other sectors and the Treasury now competes with hyperscalers for money. Tech capex
// went from ~3-4% to about a third of US GDP growth, past the 1999 peak; big tech now spends other people's money.
// Source overlays (DOAC box clip 11.25-24.0, full-screen growth chart 52.5-68.5) are covered by cards.
import { listCard, wordCard, barsCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 130.417, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [5.4583, 50.125, 84.0833],
  shots: [
    face(0, 5.4583, { in: null, punch: [{ t: .66, s: 1.08 }, { t: 2.48, s: 1.1 }], overlay: bannerOverlay('BIGGEST BOOM SINCE THE RAILROADS', 5.35) }),
    face(5.4583, 11.0, { in: W, punch: [{ t: 10.1 - 5.4583, s: 1.08 }] }),
    { kind: '2d', t0: 11.0, t1: 15.0, in: WC, draw: iconed(wordCard({ title: 'CAPITAL SPENDING MEANS', word: 'BUILDING', at: .2, px: 180,
      sub: 'data centres, chips, power', subAt: .9 }), { n: 'ai', at: .5, y: .62, s: 1.9 }) },
    { kind: '2d', t0: 15.0, t1: 24.3, in: WC, draw: listCard({ title: 'A BOOM THIS BIG', y: .2, gap: 220, items: [
      { t: .3, text: 'AI SPENDING, RIGHT NOW', px: 58 },
      { t: 20.36 - 15.0, text: 'LAST SEEN: THE 1880s', px: 62 },
      { t: 23.16 - 15.0, text: 'THE RAILROADS', px: 66 }] }) },
    face(24.3, 33.0, { in: W, punch: [{ t: 27.14 - 24.3, s: 1.08 }, { t: 30.46 - 24.3, s: 1.08 }] }),
    { kind: '2d', t0: 33.0, t1: 40.9, in: WC, draw: listCard({ title: 'MONEY POURED INTO ONE THING', y: .2, gap: 220, check: false, items: [
      { t: 33.92 - 33.0, text: 'STARVES OTHER SECTORS', px: 58 },
      { t: 36.68 - 33.0, text: 'MAKES BORROWING PRICIER', px: 56 },
      { t: 38.38 - 33.0, text: 'FOR EVERY OTHER INDUSTRY', px: 54 }] }) },
    face(40.9, 50.5, { in: W, punch: [{ t: 42.4 - 40.9, s: 1.08 }, { t: 46.02 - 40.9, s: 1.1 }, { t: 49.44 - 40.9, s: 1.08 }] }),
    { kind: '2d', t0: 50.5, t1: 68.9, in: WC, draw: barsCard({ title: "TECH SHARE OF US GDP GROWTH", y: .16, bars: [
      { label: '2023', v: 4 / 36, t: 51.04 - 50.5, note: '~4%' }, { label: '2024', v: 8 / 36, t: 58.58 - 50.5, note: '~8%' },
      { label: '2025', v: 30 / 36, t: 62.5 - 50.5, note: '~30%', hot: true }, { label: 'EARLY 2026', v: 34 / 36, t: 64.18 - 50.5, note: '~34%', hot: true }] }) },
    face(68.9, 74.6, { in: W, punch: [{ t: 71.7 - 68.9, s: 1.08 }, { t: 72.52 - 68.9, s: 1.1 }] }),
    face(74.6, 84.0833, { punch: [{ t: 75.86 - 74.6, s: 1.1 }, { t: 79.68 - 74.6, s: 1.08 }] }),
    face(84.0833, 95.5, { in: W, punch: [{ t: 85.56 - 84.0833, s: 1.08 }, { t: 87.02 - 84.0833, s: 1.08 }, { t: 90.2 - 84.0833, s: 1.08 }] }),
    { kind: '2d', t0: 95.5, t1: 106.4, in: WC, draw: listCard({ title: 'HOW BIG TECH PAYS FOR IT', y: .2, gap: 220, check: false, items: [
      { t: .3, text: 'BEFORE: ITS OWN CASH', px: 60 },
      { t: 100.9 - 95.5, text: "NOW: OTHER PEOPLE'S MONEY", px: 52 },
      { t: 102.74 - 95.5, text: 'FREE CASH FLOW FALLS', px: 58, sub: 'so they borrow in the debt markets' }] }) },
    face(106.4, 116.0, { in: W, punch: [{ t: 107.08 - 106.4, s: 1.08 }, { t: 112.48 - 106.4, s: 1.08 }] }),
    face(116.0, 124.4, { punch: [{ t: 119.1 - 116.0, s: 1.08 }, { t: 121.06 - 116.0, s: 1.1 }] }),
    { kind: '2d', t0: 124.4, t1: 130.417, in: WC, draw: listCard({ title: 'HE SEES IT BEHIND THIS YEAR’S', y: .2, gap: 220, items: [
      { t: 126.94 - 124.4, text: 'VOLATILITY', px: 66 }, { t: 128.52 - 124.4, text: 'CORRECTIONS', px: 66 },
      { t: 129.4 - 124.4, text: "DON'T GO AI-ONLY", px: 62, sub: 'his advice: diversify' }] }) },
  ],
  lockups: [
    { t0: 0, t1: 2.4, lines: [[{ w: 'now the treasury', k: 's', at: .25 }], [{ w: 'has to compete', k: 'bo', at: 1.36 }]] },
    { t0: 2.45, t1: 5.4583, lines: [[{ w: 'with hyperscalers', k: 'hl', at: 2.48 }], [{ w: 'for money', k: 's', at: 4.38 }]] },
    { t0: 5.52, t1: 11.0, lines: [[{ w: 'hard to escape', k: 's', at: 6.58 }], [{ w: 'the AI spending boom', k: 'bo', at: 10.1 }]] },
    { t0: 24.35, t1: 28.4, lines: [[{ w: 'as an investor', k: 's', at: 24.82 }], [{ w: 'pay very close attention', k: 'bo', at: 26.22 }]] },
    { t0: 28.45, t1: 33.0, lines: [[{ w: 'that much capital', k: 's', at: 28.1 + .4 }], [{ w: 'on one thing', k: 'hl', at: 32.0 }]] },
    { t0: 40.95, t1: 44.6, lines: [[{ w: 'implications for', k: 's', at: 41.66 }], [{ w: 'the treasury', k: 'bo', at: 43.94 }]] },
    { t0: 44.65, t1: 50.45, lines: [[{ w: 'compete with hyperscalers', k: 'hl', at: 46.02 }], [{ w: 'for money', k: 's', at: 49.06 }]] },
    { t0: 68.95, t1: 74.6, lines: [[{ w: 'long since surpassed', k: 's', at: 70.92 }], [{ w: 'the 1999 peak', k: 'sc', at: 72.28 }]] },
    { t0: 74.65, t1: 84.0833, lines: [[{ w: 'we are in', k: 's', at: 74.68 }], [{ w: 'uncharted waters', k: 'hl', at: 75.86 }]] },
    { t0: 84.15, t1: 88.3, lines: [[{ w: "I've been doing this", k: 's', at: 84.68 }], [{ w: 'for 38 years', k: 'sc', at: 85.4 }]] },
    { t0: 88.35, t1: 95.5, lines: [[{ w: 'the most profitable', k: 'bo', at: 89.9 }], [{ w: 'companies in the market', k: 's', at: 90.82 }]] },
    { t0: 106.45, t1: 111.7, lines: [[{ w: 'people', k: 's', at: 106.8 }], [{ w: 'underappreciate', k: 'hl', at: 107.08 }]] },
    { t0: 111.75, t1: 116.0, lines: [[{ w: 'the risk of', k: 's', at: 113.08 }], [{ w: 'what happens', k: 'bo', at: 113.88 }]] },
    { t0: 116.05, t1: 124.4, lines: [[{ w: 'the largest companies', k: 's', at: 115.36 + .7 }], [{ w: "using other people's money", k: 'hl', at: 120.66 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 2.48, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 23.16, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 62.5, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 100.9, g: .22, align: 'start', max: 1.1 },
  ],
});
