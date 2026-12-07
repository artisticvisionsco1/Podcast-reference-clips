// debt01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — Medicare/Medicaid were created when 1 in 3 people in
// their 60s lived in poverty; back then entitlement spending = spending on the young (infrastructure, training,
// transport). Now it's 3.5x bigger, and by ~2031 his projection has ALL federal revenue going to entitlements + interest.
// Real checkable fact: US net interest (~$880B) passed defense spending in fiscal 2024.
// The source's full-screen "REVENUE VS MANDATORY SPENDING" panel (clip ~112.4-130) is covered by cards.
import { listCard, wordCard, counterCard, barsCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 149.1667, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [10.25, 16.7917, 40.2917, 52.875],
  shots: [
    face(0, 10.25, { in: null, punch: [{ t: .78, s: 1.08 }, { t: 7.2, s: 1.1 }], overlay: bannerOverlay('BY 2031: EVERY TAX DOLLAR IS GONE', 10.1) }),
    face(10.25, 16.7917, { in: W, punch: [{ t: 12.08 - 10.25, s: 1.08 }] }),
    face(16.7917, 21.3, { in: W, punch: [{ t: 17.26 - 16.7917, s: 1.08 }] }),
    { kind: '2d', t0: 21.3, t1: 31.9, in: WC, draw: wordCard({ title: 'IN THE 1960s, PEOPLE IN THEIR 60s', word: '1 IN 3', at: 21.96 - 21.3, px: 190,
      sub: 'lived in poverty', subAt: 24.76 - 21.3, pill: 'NO SAFETY NET YET', pillAt: 26.34 - 21.3 }) },
    face(31.9, 40.2917, { in: W, punch: [{ t: 35.42 - 31.9, s: 1.08 }, { t: 38.52 - 31.9, s: 1.1 }] }),
    { kind: '2d', t0: 40.2917, t1: 52.875, in: WC, draw: barsCard({ title: 'WHEN MEDICARE STARTED (1965)', y: .2, bars: [
      { label: 'POOR & ELDERLY', v: .28, t: 44.46 - 40.2917, note: 'entitlements' },
      { label: 'THE YOUNG', v: .28, t: 49.3 - 40.2917, note: 'roughly the same', hot: true }] }) },
    face(52.875, 64.0, { in: W, punch: [{ t: 56.52 - 52.875, s: 1.08 }, { t: 62.52 - 52.875, s: 1.1 }] }),
    { kind: '2d', t0: 64.0, t1: 75.6, in: WC, draw: listCard({ title: 'SPENDING ON THE YOUNG', y: .2, gap: 190, items: [
      { t: 68.6 - 64.0, text: 'INFRASTRUCTURE', px: 64 }, { t: 70.12 - 64.0, text: 'JOB TRAINING', px: 64 },
      { t: 72.14 - 64.0, text: 'PRODUCTIVITY', px: 64 }, { t: 73.04 - 64.0, text: 'TRANSPORT', px: 64, sub: '"that\'s the future"' }] }) },
    face(75.6, 89.9, { in: W, punch: [{ t: 78.66 - 75.6, s: 1.08 }, { t: 84.46 - 75.6, s: 1.08 }, { t: 87.56 - 75.6, s: 1.1 }] }),
    { kind: '2d', t0: 89.9, t1: 99.3, in: WC, draw: barsCard({ title: 'TODAY', y: .2, bars: [
      { label: 'POOR & ELDERLY', v: .98, t: 90.22 - 89.9, note: '3.5x', hot: true },
      { label: 'THE YOUNG', v: .28, t: 96.34 - 89.9, note: 'the future' }] }) },
    face(99.3, 109.0, { in: W, punch: [{ t: 100.58 - 99.3, s: 1.1 }, { t: 105.86 - 99.3, s: 1.08 }] }),
    { kind: '2d', t0: 109.0, t1: 120.7, in: WC, draw: counterCard({ label: 'OF US FEDERAL REVENUE', to: 100, suf: '%', px: 240, at: 117.6 - 109.0 - 1.2, dur: 1.4,
      sub: 'to entitlements + interest', subAt: 118.58 - 109.0, sub2: 'BY 2031, HIS PROJECTION', sub2At: 111.2 - 109.0 }) },
    { kind: '2d', t0: 120.7, t1: 131.0, in: WC, draw: listCard({ title: 'EVERYTHING ELSE = BORROWED', y: .2, gap: 220, check: false, items: [
      { t: 121.3 - 120.7, text: 'DEFENSE', px: 70, sub: 'interest already passed it in 2024' },
      { t: 124.24 - 120.7, text: 'ROADS & SCHOOLS', px: 66 },
      { t: 127.28 - 120.7, text: 'EVERYTHING ELSE', px: 66, sub: '"a country can\'t just spend all of its money"' }] }) },
    face(131.0, 138.9, { in: W, punch: [{ t: 133.7 - 131.0, s: 1.08 }, { t: 137.2 - 131.0, s: 1.1 }] }),
    { kind: '2d', t0: 138.9, t1: 143.1, in: WC, draw: listCard({ title: 'A RECKONING', y: .2, gap: 220, check: false, items: [
      { t: 139.92 - 138.9, text: 'HIGHER TAXES', px: 70 }, { t: 140.84 - 138.9, text: 'SPENDING CUTS', px: 70 }] }) },
    face(143.1, 149.1667, { in: W, punch: [{ t: 145.12 - 143.1, s: 1.08 }, { t: 148.24 - 143.1, s: 1.12 }] }),
  ],
  lockups: [
    { t0: 0, t1: 3.8, lines: [[{ w: 'by 2031', k: 'sc', at: .78 }], [{ w: 'or 2030', k: 's', at: 2.28 }]] },
    { t0: 3.85, t1: 7.15, lines: [[{ w: 'all of US federal', k: 's', at: 3.86 }], [{ w: 'government revenue', k: 'bo', at: 6.0 }]] },
    { t0: 7.2, t1: 10.25, lines: [[{ w: 'will be consumed', k: 'hl', at: 7.02 }], [{ w: 'by entitlements & interest', k: 's', at: 8.18 }]] },
    { t0: 10.3, t1: 16.7917, lines: [[{ w: 'in 2031', k: 's', at: 11.92 }], [{ w: 'tough decisions?', k: 'bo', at: 14.34 }]] },
    { t0: 16.85, t1: 21.3, lines: [[{ w: 'in the 1960s', k: 's', at: 17.06 }], [{ w: 'no safety net', k: 'hl', at: 20.34 }]] },
    { t0: 31.95, t1: 37.0, lines: [[{ w: 'the consensus', k: 's', at: 32.48 }], [{ w: 'finally gathered', k: 'bo', at: 34.56 }]] },
    { t0: 37.05, t1: 40.2917, lines: [[{ w: 'Medicare and Medicaid', k: 'sc', at: 38.52 }]] },
    { t0: 52.93, t1: 58.1, lines: [[{ w: 'spending the', k: 's', at: 55.24 }], [{ w: 'same amount', k: 'bo', at: 56.52 }]] },
    { t0: 58.15, t1: 64.0, lines: [[{ w: 'on the poor & elderly', k: 's', at: 59.48 }], [{ w: 'as on the young', k: 'hl', at: 61.18 }]] },
    { t0: 75.65, t1: 83.2, lines: [[{ w: 'no controls', k: 'hl', at: 78.66 }], [{ w: 'were put on it', k: 's', at: 79.84 }]] },
    { t0: 83.25, t1: 89.9, lines: [[{ w: 'every time somebody tried', k: 's', at: 84.46 }], [{ w: 'it kept going up', k: 'bo', at: 87.38 }]] },
    { t0: 99.35, t1: 102.0, lines: [[{ w: "this isn't", k: 's', at: 99.54 }], [{ w: 'sustainable', k: 'hl', at: 100.58 }]] },
    { t0: 102.05, t1: 106.2, lines: [[{ w: 'everybody hates this chart', k: 's', at: 102.24 }], [{ w: 'very painful', k: 'bo', at: 105.52 }]] },
    { t0: 106.25, t1: 109.0, lines: [[{ w: 'the crossover point', k: 'bo', at: 109.14 - .5 }]] },
    { t0: 131.05, t1: 134.1, lines: [[{ w: 'expect everything', k: 's', at: 132.32 }], [{ w: 'to turn out okay', k: 'bo', at: 133.16 }]] },
    { t0: 134.15, t1: 138.9, lines: [[{ w: 'there has to be', k: 's', at: 135.42 }], [{ w: 'a reckoning', k: 'hl', at: 137.2 }]] },
    { t0: 143.15, t1: 149.1667, lines: [[{ w: 'you have to have', k: 's', at: 146.46 }], [{ w: 'a train wreck in the bond market', k: 'hl', at: 148.24 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: .78, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 21.96, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 90.22, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 117.6, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 148.24, g: .22, align: 'start', max: 1.1 },
  ],
});
