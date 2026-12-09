// motive01: Michael Cembalest (JP Morgan) on DOAC — "I don't buy any of that altruistic stuff": AI labs build for money,
// power and status, then a comms team retrofits a humanity story. Law firms are already shrinking associate hiring
// classes. The ATM/bank-teller comparison (tellers didn't vanish) may not hold forever. Dark source frames
// (clip ~8.1-12.8, ~72.3-74.3) are covered by cards.
import { listCard, wordCard, counterCard, barsCard, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const L = (t0, t1, a, ka, ta, b, kb, tb) => ({ t0, t1, lines: [[{ w: a, k: ka, at: ta }], [{ w: b, k: kb, at: tb }]] });
export default async () => ({
  duration: 141.5, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: true, captions: true, punchToggle: true,
  joins: [6.6667],
  shots: [
    face(0, 6.6667, { in: null, punch: [{ t: 1.02, s: 1.06 }, { t: 5.76, s: 1.07 }], overlay: bannerOverlay('WHY AI LABS REALLY BUILD AI', 6.5) }),
    { kind: '2d', t0: 6.6667, t1: 17.0, in: WC, draw: listCard({ title: 'IF AI KEEPS ITS PROMISE', y: .2, gap: 210, items: [
      { t: 9.32 - 6.6667, text: 'FRONTIER LABS DELIVER', px: 58 },
      { t: 13.76 - 6.6667, text: 'AN AGE OF ABUNDANCE', px: 58 },
      { t: 15.72 - 6.6667, text: 'AI DOES ALL THE WORK', px: 58 }] }) },
    face(17.0, 26.6, { in: W, punch: [{ t: 20.68 - 17, s: 1.06 }, { t: 24.14 - 17, s: 1.07 }] }),
    face(26.6, 41.9, { punch: [{ t: 27.66 - 26.6, s: 1.06 }, { t: 32.4 - 26.6, s: 1.07 }, { t: 38.16 - 26.6, s: 1.06 }] }),
    { kind: '2d', t0: 41.9, t1: 51.9, in: WC, draw: listCard({ title: 'HOW HE SAYS IT GETS SOLD', y: .2, gap: 220, check: false, items: [
      { t: .3, text: 'BUILD A WEALTH MACHINE', px: 58 },
      { t: 47.16 - 41.9, text: 'ADD A "HUMANITY" STORY', px: 58 },
      { t: 49.34 - 41.9, text: '...AFTER THE FACT', px: 62 }] }) },
    face(51.9, 62.0, { in: W, punch: [{ t: 54.5 - 51.9, s: 1.06 }, { t: 61.02 - 51.9, s: 1.07 }] }),
    face(62.0, 71.2, { punch: [{ t: 66.82 - 62, s: 1.06 }, { t: 68.64 - 62, s: 1.07 }] }),
    { kind: '2d', t0: 71.2, t1: 84.4, in: WC, draw: listCard({ title: 'THE REAL MOTIVES', y: .2, gap: 200, items: [
      { t: 72.54 - 71.2, text: 'MONEY', px: 74 }, { t: 73.74 - 71.2, text: 'POWER', px: 74 }, { t: 75.68 - 71.2, text: 'STATUS', px: 74 },
      { t: 79.76 - 71.2, text: 'A COMMS TEAM SELLS IT', px: 56, sub: 'to make it palatable to the public' }] }) },
    face(84.4, 94.2, { in: W, punch: [{ t: 87.18 - 84.4, s: 1.06 }, { t: 93.22 - 84.4, s: 1.07 }] }),
    { kind: '2d', t0: 94.2, t1: 112.6, in: WC, draw: listCard({ title: 'LAW FIRMS ARE ALREADY ADJUSTING', y: .2, gap: 210, items: [
      { t: 97.6 - 94.2, text: 'SMALLER JUNIOR HIRING CLASSES', px: 50 },
      { t: 103.48 - 94.2, text: 'AI DRAFTS PLEADINGS', px: 58 },
      { t: 107.22 - 94.2, text: 'AND SUMMARY JUDGMENTS', px: 58 },
      { t: 109.7 - 94.2, text: 'FEWER JUNIORS FIX THE MISTAKES', px: 48 }] }) },
    face(112.6, 130.4, { in: W, punch: [{ t: 118.56 - 112.6, s: 1.06 }, { t: 121.6 - 112.6, s: 1.07 }, { t: 128.5 - 112.6, s: 1.06 }] }),
    { kind: '2d', t0: 130.4, t1: 141.5, in: WC, draw: wordCard({ title: 'THE FAMOUS COMEBACK', word: 'ATMs', at: 132.3 - 130.4 - .2, px: 180,
      sub: "didn't kill bank teller jobs", subAt: 133.3 - 130.4, pill: 'TAKEAWAY: LEARN THE AI TOOLS NOW', pillAt: 136.92 - 130.4 }) },
  ],
  lockups: [
    L(0, 3.9, 'can I say something', 's', .54, 'really cynical?', 'bo', 1.02),
    L(3.95, 6.6667, "I don't buy", 's', 4.56, 'the altruistic stuff', 'hl', 5.76),
    L(17.05, 22.6, 'the opposite end', 's', 18.78, 'that also benefits?', 'bo', 20.68),
    L(22.65, 26.6, 'poles rise', 'hl', 24.14, 'at the same time', 's', 25.46),
    L(26.65, 30.6, 'can I say something', 's', 27.18, 'really cynical?', 'bo', 27.66),
    L(30.65, 33.6, "I don't buy", 's', 31.18, 'the altruistic stuff', 'hl', 32.4),
    L(33.65, 41.9, 'incredible productivity', 's', 38.16, 'wealth-enhancing tool', 'hl', 40.64),
    L(51.95, 57.4, "I don't really accept", 's', 54.18, 'that notion', 'bo', 55.68),
    L(59.7, 62.0, 'why are they', 's', 59.72, 'building these?', 'bo', 61.02),
    L(63.7, 71.2, 'a technological leap', 'hl', 66.82, 'whatever the consequences', 's', 68.64),
    L(84.45, 90.1, 'every industry does that', 's', 84.74, 'but especially this one', 'bo', 87.18),
    L(90.15, 94.2, 'the tools are getting', 's', 92.66, 'very powerful', 'bo', 93.22),
    L(113.25, 119.55, 'change the way', 's', 117.82, 'society functions', 'bo', 118.56),
    L(119.6, 127.1, 'other industries', 'hl', 121.6, 'absorb the employment', 's', 124.86),
    L(127.15, 130.4, 'there have been times', 's', 127.56, "when that's happened", 'bo', 128.84),
  ],
  sfx: [
    { n: 'impact_big', t: 5.76, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 72.54, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 99.7, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 132.1, g: .2, align: 'start', max: 1.1 },
  ],
});
