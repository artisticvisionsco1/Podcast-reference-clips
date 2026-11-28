// cam01: Ryan Montgomery ("0day") on The Diary Of A CEO — cheap (and expensive) cameras exposed to the internet with
// default passwords; sites list open cameras by city; covering the laptop webcam is smart; what a Trojan can see.
import { listCard, wordCard, camGridCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const G = 69.4, L = 97.5;
export default async () => ({
  duration: 127.083, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [6.5],
  shots: [
    face(0, 6.5, { in: null, punch: [{ t: 1.48, s: 1.08 }, { t: 5.86, s: 1.1 }], overlay: bannerOverlay('STRANGERS CAN WATCH YOUR CAMERA', 6.45) }),
    face(6.5, 17.5, { in: { type: 'whip', dur: .35 }, punch: [{ t: 10.8 - 6.5, s: 1.08 }, { t: 15.1 - 6.5, s: 1.08 }] }),
    { kind: '2d', t0: 17.5, t1: 24.5, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'THE WAY IN, MOST OF THE TIME', word: 'DEFAULT PASSWORDS', at: 19.42 - 17.5, px: 120,
      sub: 'admin / admin · 1234 · password', subAt: 2.6, pill: 'CHANGE IT ON DAY ONE', pillAt: 4.4 }), { n: 'camera', at: .5, y: .64, s: 2.3 }) },
    face(24.5, 35.5, { in: { type: 'whip', dur: .35 }, punch: [{ t: 26.34 - 24.5, s: 1.08 }, { t: 30.78 - 24.5, s: 1.08 }] }),
    face(35.5, 46.4, { punch: [{ t: 37.56 - 35.5, s: 1.08 }, { t: 41.26 - 35.5, s: 1.1 }] }),
    face(46.4, 55.5, { punch: [{ t: 48.42 - 46.4, s: 1.08 }, { t: 53.16 - 46.4, s: 1.08 }] }),
    face(55.5, 62.0, { punch: [{ t: 57.58 - 55.5, s: 1.08 }] }),
    face(62.0, G, { in: null, punch: [{ t: 63.7 - 62.0, s: 1.08 }, { t: 67.88 - 62.0, s: 1.1 }] }),
    { kind: '2d', t0: G, t1: 84.0, in: { type: 'whip', dur: .4 }, draw: camGridCard({ title: 'SITES THAT LIST OPEN CAMERAS', query: 'your city, your state', at: 75.22 - G,
      tiles: ['FRONT DOOR', 'LIVING ROOM', 'DRIVEWAY', 'HOME OFFICE', 'BACK DOOR', 'STREET'].map((label, i) => ({ label, t: 77.98 - G + i * .32, scene: [0, 1, 2, 3, 0, 2][i] })),
      stamp: 'WATCHED BY STRANGERS', stampAt: 82.12 - G }) },
    face(84.0, 93.8, { in: { type: 'whip', dur: .35 }, punch: [{ t: 89.52 - 84.0, s: 1.08 }, { t: 91.12 - 84.0, s: 1.1 }] }),
    face(93.8, L, { punch: [{ t: 97.18 - 93.8, s: 1.08 }] }),
    { kind: '2d', t0: L, t1: 118.5, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'WITH A TROJAN, HE COULD', y: .17, gap: 185, check: false, items: [
      { t: 98.18 - L, text: 'WATCH YOUR WEBCAM', px: 62 }, { t: 99.2 - L, text: 'LISTEN TO YOUR MIC', px: 62 },
      { t: 101.98 - L, text: 'SEE EVERY KEY YOU TYPE', px: 58, sub: 'even the typos you delete' }, { t: 112.44 - L, text: 'READ ALL YOUR FILES', px: 62 },
      { t: 116.14 - L, text: 'FAKE YOUR DELETES', px: 62, sub: 'it looks gone, it stays' }] }), { n: 'laptop', at: .6, y: .8, s: 1.9 }) },
    face(118.5, 127.083, { in: { type: 'whip', dur: .35 }, punch: [{ t: 122.9 - 118.5, s: 1.08 }, { t: 125.26 - 118.5, s: 1.1 }] }),
  ],
  lockups: [
    { t0: 0, t1: 3.38, lines: [[{ w: "it'll show you", k: 's', at: .32 }], [{ w: 'open cameras', k: 'sc', at: 1.48 }], [{ w: 'facing the world', k: 's', at: 2.64 }]] },
    { t0: 3.42, t1: 6.5, lines: [[{ w: 'people have no idea', k: 's', at: 3.5 }], [{ w: "they're being watched", k: 'bo', at: 4.38 }], [{ w: 'by strangers', k: 'hl', at: 5.86 }]] },
    { t0: 6.55, t1: 12.9, lines: [[{ w: 'a camera like this', k: 's', at: 8.54 }], [{ w: 'some cheap product', k: 'sc', at: 10.8 }]] },
    { t0: 12.95, t1: 17.5, lines: [[{ w: 'exposing itself', k: 'bo', at: 15.1 }], [{ w: 'to the internet', k: 's', at: 16.32 }]] },
    { t0: 24.55, t1: 29.5, lines: [[{ w: 'get on the network', k: 's', at: 25.78 }], [{ w: 'every device', k: 'bo', at: 27.54 }]] },
    { t0: 29.55, t1: 35.5, lines: [[{ w: 'try all the default', k: 's', at: 29.8 }], [{ w: 'credentials', k: 'sc', at: 30.78 }]] },
    { t0: 35.55, t1: 39.9, lines: [[{ w: 'a lot of them', k: 's', at: 36.2 }], [{ w: 'end up being cameras', k: 'bo', at: 37.56 }]] },
    { t0: 39.95, t1: 46.4, lines: [[{ w: 'go on your phone', k: 's', at: 40.42 }], [{ w: 'watch the live feed', k: 'hl', at: 41.26 }]] },
    { t0: 46.45, t1: 50.5, lines: [[{ w: 'say I have a doorbell', k: 's', at: 46.96 }], [{ w: 'at my front door', k: 'bo', at: 48.96 }]] },
    { t0: 50.55, t1: 55.5, lines: [[{ w: 'you can watch it', k: 's', at: 52.92 }], [{ w: 'from your phone', k: 'bo', at: 53.16 }]] },
    { t0: 55.55, t1: 62.0, lines: [[{ w: 'from a', k: 's', at: 57.4 }], [{ w: 'remote location', k: 'sc', at: 57.58 }]] },
    { t0: 62.05, t1: 64.6, lines: [[{ w: 'websites that index', k: 's', at: 62.56 }], [{ w: 'that information', k: 'bo', at: 63.7 }]] },
    { t0: 64.65, t1: G, lines: [[{ w: "I don't want to name them", k: 's', at: 65.38 }], [{ w: "look into people's houses", k: 'bo', at: 67.88 }]] },
    { t0: 84.05, t1: 90.8, lines: [[{ w: 'people even cover up', k: 's', at: 88.28 }], [{ w: 'the camera on their laptop', k: 'bo', at: 89.52 }]] },
    { t0: 90.85, t1: 93.8, lines: [[{ w: "that's smart", k: 'hl', at: 91.12 }]] },
    { t0: 93.85, t1: L, lines: [[{ w: 'what that looks like', k: 's', at: 96.54 }], [{ w: 'for an attacker', k: 'bo', at: 97.18 }]] },
    { t0: 118.55, t1: 123.4, lines: [[{ w: 'the possibilities', k: 's', at: 122.18 }], [{ w: 'are endless', k: 'hl', at: 122.9 }]] },
    { t0: 123.45, t1: 130, keep: true, lines: [[{ w: 'with a Trojan', k: 's', at: 124.36 }], [{ w: 'on your machine', k: 'bo', at: 125.26 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 1.48, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 19.42, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 77.98, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 91.12, g: .2, align: 'start', max: 1.1 },
  ],
});
