// now01: 15 s style-v3 ("warm-dark cinematic") sample. Eckhart Tolle on the Huberman Lab Podcast:
// "Honor this moment, because that's all there ever is... Nothing has ever happened in the past. It happened in the now.
// Nothing will ever happen in the future. It will happen in the now. And you remember the past, you remember it now?"
import { hookOverlay, lowerThird, overlays, nowCard } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const C0 = 5.95, C1 = 12.05;   // the NOW card
export default async () => ({
  duration: 14.41, faceFps: 30, vignette: .5, leak: .2, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  capY: .67,
  capKinds: ['gi', 'b', 'gi', 'bo', 'gi', 'hl', 'gi', 'b'],     // v3: mostly the glowing serif keyword
  keywords: ['moment', 'ever', 'life', 'past', 'now', 'future', 'remember', 'nothing'],
  shots: [
    face(0, C0, { in: null, overlay: overlays(
      hookOverlay(['There is', 'ONLY NOW'], C0 - .1, { key: 1, big: 2.9, pill: 'ECKHART TOLLE ON THE PRESENT' }),
      lowerThird('Eckhart Tolle', 'on the Huberman Lab Podcast', 3.3, C0 - .35)) }),
    { kind: '2d', t0: C0, t1: C1, in: WC, draw: nowCard({ pastAt: 7.52 - C0, nowAt: 8.52 - C0, futureAt: 10.32 - C0, mergeAt: 10.95 - C0,
      sub: 'all there ever is', subAt: 11.3 - C0 }) },
    face(C1, 14.41, { in: W }),
  ],
  lockups: [],
  sfx: [
    { n: 'ding/bell_ding_d47443', t: 7.55, g: .1, align: 'start', max: .6 },
    { n: 'boom/boom_sfx_air_effect_1_0fc411', t: 8.5, g: .16, align: 'start', max: 1.4 },
    { n: 'ding/bell_ding_d47443', t: 10.35, g: .1, align: 'start', max: .6 },
    { n: 'whoosh/deep_whoosh_1_eab8a6', t: 11.2, g: .18, max: 1.0 },
  ],
});
