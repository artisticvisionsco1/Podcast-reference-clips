// career02: Michael Cembalest (JP Morgan) on The Diary Of A CEO — for a white-collar career, learn AI tools, vibe
// coding, Python and prompting or get replaced. His own start: a French & Russian lit major at JP Morgan in 1987 who
// wrote down everything he didn't understand. Takeaway: his manual learning system + the skills he hires for.
import { listCard, wordCard, counterCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 127.042, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [7.2917],
  shots: [
    face(0, 7.2917, { in: null, punch: [{ t: 2.34, s: 1.08 }, { t: 4.1, s: 1.1 }], overlay: bannerOverlay('HE READS 2,000 PAGES A WEEK', 7.2) }),
    face(7.2917, 14.9, { in: W, punch: [{ t: 10.28 - 7.2917, s: 1.08 }] }),
    face(14.9, 24.3, { punch: [{ t: 17.88 - 14.9, s: 1.08 }, { t: 21.3 - 14.9, s: 1.08 }] }),
    face(24.3, 33.0, { in: W, punch: [{ t: 30.48 - 24.3, s: 1.1 }] }),
    { kind: '2d', t0: 33.0, t1: 37.9, in: WC, draw: listCard({ title: 'BUSINESS SERVICES JOBS', y: .2, gap: 200, items: [
      { t: 33.82 - 33.0, text: 'INSURANCE', px: 70 }, { t: 34.72 - 33.0, text: 'FINANCE', px: 70 }, { t: 35.46 - 33.0, text: 'REAL ESTATE', px: 70 }] }) },
    face(37.9, 46.4, { in: W, punch: [{ t: 38.9 - 37.9, s: 1.08 }, { t: 40.58 - 37.9, s: 1.1 }, { t: 43.74 - 37.9, s: 1.08 }] }),
    { kind: '2d', t0: 46.4, t1: 56.7, in: WC, draw: iconed(listCard({ title: 'A BRUTAL COMPETITION', y: .2, gap: 220, check: false, items: [
      { t: 47.52 - 46.4, text: 'STAY AHEAD OF THE WAVE', px: 56 },
      { t: 53.68 - 46.4, text: 'THE ONES USING AI', px: 62, sub: 'rather than' },
      { t: 55.5 - 46.4, text: 'OR REPLACED BY IT', px: 62 }] }), { n: 'ai', at: 1.0, y: .74, s: 1.9 }) },
    face(56.7, 67.0, { in: W, punch: [{ t: 60.74 - 56.7, s: 1.08 }, { t: 62.68 - 56.7, s: 1.1 }] }),
    { kind: '2d', t0: 67.0, t1: 77.0, in: WC, draw: wordCard({ title: 'HE JOINED JP MORGAN IN', word: '1987', at: .3, px: 180,
      sub: 'a French & Russian literature major', subAt: 1.2, pill: 'EVERYONE TALKED INTEREST RATES', pillAt: 76.06 - 67.0 }) },
    face(77.0, 91.4, { in: W, punch: [{ t: 81.52 - 77.0, s: 1.1 }, { t: 88.04 - 77.0, s: 1.08 }] }),
    { kind: '2d', t0: 91.4, t1: 101.0, in: WC, draw: listCard({ title: 'HIS MANUAL SYSTEM', y: .2, gap: 220, items: [
      { t: .4, text: "WRITE DOWN WHAT YOU DON'T GET", px: 50 },
      { t: 2.6, text: 'ASK SOMEONE OR READ UP', px: 56, sub: 'that same week or month' },
      { t: 96.22 - 91.4, text: 'REPEAT FOR YEARS', px: 62, sub: 'no formal training needed' }] }) },
    { kind: '2d', t0: 101.0, t1: 108.4, in: WC, draw: iconed(counterCard({ label: 'PAGES OF RESEARCH, EVERY WEEK', from: 0, to: 2000, px: 260, at: 104.06 - 101.0 - .6, dur: 1.2,
      sub: 'between 1,500 and 2,000', subAt: 103.32 - 101.0, sub2: 'still, decades into the job', sub2At: 105.6 - 101.0 }), { n: 'laptop', at: .3, y: .7, s: 1.8 }) },
    face(108.4, 113.8, { in: W, punch: [{ t: 111.64 - 108.4, s: 1.1 }] }),
    { kind: '2d', t0: 113.8, t1: 120.3, in: WC, draw: listCard({ title: 'WHAT HE WANTS FROM HIRES', y: .2, gap: 210, items: [
      { t: .2, text: 'PYTHON', px: 72 }, { t: 117.34 - 113.8, text: 'RUNNING ANALYSES', px: 64 },
      { t: 118.56 - 113.8, text: 'PROPER PROMPTING', px: 64 }] }) },
    face(120.3, 127.042, { in: W, punch: [{ t: 120.48 - 120.3 + .1, s: 1.08 }, { t: 124.86 - 120.3, s: 1.1 }] }),
  ],
  lockups: [
    { t0: 0, t1: 3.8, lines: [[{ w: 'I still read', k: 's', at: .62 }], [{ w: '1,500 to 2,000 pages', k: 'sc', at: 2.34 }]] },
    { t0: 3.85, t1: 7.2917, lines: [[{ w: 'of research', k: 's', at: 3.84 }], [{ w: 'every week', k: 'hl', at: 4.3 }]] },
    { t0: 7.35, t1: 11.9, lines: [[{ w: 'if you were going to', k: 's', at: 7.74 }], [{ w: 'university today', k: 'bo', at: 10.28 }]] },
    { t0: 11.95, t1: 14.9, lines: [[{ w: 'would you pick', k: 's', at: 12.06 }], [{ w: 'a different subject?', k: 'bo', at: 12.76 }]] },
    { t0: 14.95, t1: 24.3, lines: [[{ w: 'skills that reap', k: 's', at: 18.62 }], [{ w: 'a greater return', k: 'hl', at: 21.04 }]] },
    { t0: 24.35, t1: 33.0, lines: [[{ w: 'a traditional', k: 's', at: 30.06 }], [{ w: 'white collar job', k: 'bo', at: 30.48 }]] },
    { t0: 37.95, t1: 41.1, lines: [[{ w: 'learn these AI tools', k: 'hl', at: 38.28 }], [{ w: 'learn to vibe code', k: 'bo', at: 40.1 }]] },
    { t0: 41.15, t1: 46.4, lines: [[{ w: 'use all of', k: 's', at: 42.92 }], [{ w: 'these tools', k: 'bo', at: 43.74 }]] },
    { t0: 56.75, t1: 61.5, lines: [[{ w: "it's worth", k: 's', at: 57.62 }], [{ w: 'all of the time', k: 'bo', at: 58.24 }]] },
    { t0: 61.55, t1: 67.0, lines: [[{ w: 'French and Russian', k: 's', at: 62.68 }], [{ w: 'literature major', k: 'bo', at: 63.44 }]] },
    { t0: 77.05, t1: 84.6, lines: [[{ w: 'the only way to survive', k: 's', at: 78.82 }], [{ w: 'write everything down', k: 'hl', at: 81.52 }]] },
    { t0: 84.65, t1: 91.4, lines: [[{ w: 'find somebody', k: 's', at: 88.04 }], [{ w: 'to explain it to me', k: 'bo', at: 88.76 }]] },
    { t0: 108.45, t1: 113.8, lines: [[{ w: 'for young people', k: 's', at: 109.02 }], [{ w: 'learn these tools', k: 'hl', at: 111.64 }]] },
    { t0: 120.35, t1: 124.4, lines: [[{ w: 'everybody that I hire', k: 'bo', at: 120.48 }], [{ w: 'needs to do these things', k: 's', at: 121.78 }]] },
    { t0: 124.45, t1: 127.042, lines: [[{ w: 'really well', k: 'hl', at: 123.92 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 2.34, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 38.28, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 67.3, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 104.06, g: .22, align: 'start', max: 1.1 },
  ],
});
