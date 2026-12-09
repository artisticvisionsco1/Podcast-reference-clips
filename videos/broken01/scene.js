// broken01: Michael Cembalest (JP Morgan) on DOAC — the best time to invest is usually after something is broken.
// Two 40%+ equity crashes in 9 years (S&P 500 peak-to-trough: -49% 2000-02, -57% 2007-09) bred a doomsayer industry.
// March 2009: bank stocks bottomed when only ~10% of the bank failures had happened (FDIC: 140 failed in 2009,
// 157 in 2010). Markets bottom first. Source DOAC box (clip ~25.4-38.2) is covered by a card.
import { listCard, wordCard, counterCard, barsCard, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const L = (t0, t1, a, ka, ta, b, kb, tb) => ({ t0, t1, lines: [[{ w: a, k: ka, at: ta }], [{ w: b, k: kb, at: tb }]] });
export default async () => ({
  duration: 142.5, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: true, captions: true, punchToggle: true,
  joins: [8.75],
  shots: [
    face(0, 8.75, { in: null, punch: [{ t: 4.58, s: 1.06 }, { t: 7.36, s: 1.07 }], overlay: bannerOverlay('BUY WHEN THINGS ARE BROKEN', 8.6) }),
    face(8.75, 12.9, { in: W, punch: [{ t: 11.22 - 8.75, s: 1.06 }] }),
    { kind: '2d', t0: 12.9, t1: 25.3, in: WC, draw: listCard({ title: 'TWO 40%+ STOCK CRASHES', y: .2, gap: 220, items: [
      { t: 17.56 - 12.9, text: '2000-2002', px: 66, sub: 'S&P 500 fell 49%' },
      { t: 21.34 - 12.9, text: '2007-2009', px: 66, sub: 'S&P 500 fell 57%' },
      { t: 23.38 - 12.9, text: 'FIRST SINCE THE 1930s', px: 56 }] }) },
    { kind: '2d', t0: 25.3, t1: 38.4, in: WC, draw: listCard({ title: 'WHAT 2 CRASHES CREATED', y: .2, gap: 220, check: false, items: [
      { t: 27.66 - 25.3, text: '2 CRASHES IN 9 YEARS', px: 60 },
      { t: 33.06 - 25.3, text: 'TREMENDOUS FEAR', px: 64 },
      { t: 36.6 - 25.3, text: 'AN INDUSTRY OF DOOMSAYERS', px: 52 }] }) },
    face(38.4, 47.8, { in: W, punch: [{ t: 41.1 - 38.4, s: 1.06 }, { t: 46.0 - 38.4, s: 1.07 }] }),
    { kind: '2d', t0: 47.8, t1: 57.8, in: WC, draw: wordCard({ title: 'EVERY 5-12% DIP, THEY POP UP LIKE', word: 'CICADAS', at: 53.88 - 47.8 - .2, px: 160,
      sub: 'insects that emerge every 17 years', subAt: 56.7 - 47.8 }) },
    face(57.8, 75.8, { in: W, punch: [{ t: 62.4 - 57.8, s: 1.06 }, { t: 65.2 - 57.8, s: 1.07 }, { t: 68.66 - 57.8, s: 1.06 }, { t: 72.14 - 57.8, s: 1.06 }] }),
    { kind: '2d', t0: 75.8, t1: 88.0, in: WC, draw: counterCard({ label: 'BANK FAILURES THAT HAD HAPPENED', from: 0, to: 10, suf: '%', pre: 'ONLY ', at: 79.34 - 75.8, dur: 1.2, px: 150, y: .32,
      sub: 'when bank stocks hit bottom (2009)', subAt: 84.44 - 75.8, sub2: 'FDIC: 140 BANKS FAILED IN 2009, 157 IN 2010', sub2At: 85.6 - 75.8 }) },
    face(88.0, 103.0, { in: W, punch: [{ t: 89.18 - 88, s: 1.06 }, { t: 94.32 - 88, s: 1.07 }, { t: 99.24 - 88, s: 1.06 }] }),
    { kind: '2d', t0: 103.0, t1: 124.4, in: WC, draw: listCard({ title: 'TWO WAYS TO PLAY A CRASH', y: .2, gap: 220, items: [
      { t: 105.12 - 103, text: 'PREDICT IT IN ADVANCE', px: 56, sub: 'hard: even his record is 50-50' },
      { t: 114.52 - 103, text: 'OR, ONCE IT BLOWS UP...', px: 56 },
      { t: 118.2 - 103, text: 'PUT CAPITAL AT RISK', px: 60, sub: 'while the news is still negative' }] }) },
    face(124.4, 137.5, { in: W, punch: [{ t: 126.7 - 124.4, s: 1.06 }, { t: 133.66 - 124.4, s: 1.06 }, { t: 135.26 - 124.4, s: 1.07 }] }),
    { kind: '2d', t0: 137.5, t1: 142.5, in: WC, draw: wordCard({ title: 'THE STOCK MARKET ALWAYS', word: 'BOTTOMS FIRST', at: .2, px: 120,
      pill: 'TAKEAWAY: KEEP CASH READY FOR THE PANIC', pillAt: 139.4 - 137.5 }) },
  ],
  lockups: [
    L(0, 4.5, 'important for', 's', .78, 'investors to realize', 'bo', 1.24),
    L(4.55, 8.75, 'the best time to invest', 's', 4.58, 'after something is broken', 'hl', 7.36),
    L(8.8, 12.9, 'these little', 's', 10.96, 'mini sell-offs', 'bo', 11.22),
    L(38.45, 44.6, 'Nouriel Roubini', 'hl', 41.1, 'everybody knows who he is', 's', 42.9),
    L(44.65, 47.8, 'cottage industry', 's', 46.0, 'of doomsayers', 'bo', 47.18),
    L(57.85, 63.8, 'important for', 's', 58.6, 'the best time to invest', 'bo', 62.4),
    L(63.85, 66.9, 'after something', 's', 65.2, 'is broken', 'hl', 65.96),
    L(66.95, 75.8, 'March of 2009', 'bo', 67.38, 'adding US bank stocks', 'hl', 71.24),
    L(88.05, 92.5, 'the Great Depression', 's', 89.18, 'the S&L crisis', 'bo', 91.0),
    L(92.55, 97.0, 'equity markets', 's', 93.04, 'tend to bottom', 'bo', 94.32),
    L(97.05, 103.0, 'next several months', 's', 97.96, 'all bad news', 'hl', 99.24),
    L(124.45, 130.0, 'industrial production', 's', 126.7, 'housing, payrolls', 'bo', 127.78),
    L(130.05, 137.5, "they don't start", 's', 134.64, 'improving until later', 'hl', 135.26),
  ],
  sfx: [
    { n: 'impact_big', t: 7.36, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 21.34, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 53.68, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 79.34, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 137.7, g: .2, align: 'start', max: 1.1 },
  ],
});
