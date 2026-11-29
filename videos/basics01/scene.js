// basics01: Ryan Montgomery ("0day") on The Diary Of A CEO — the cheap basics: a VPN, antivirus (yes, even on a Mac:
// "Mac is not unhackable"), and what he turns on himself: Advanced Data Protection, lockdown mode, a YubiKey.
import { listCard, wordCard, toggleCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const T = 81.3;
export default async () => ({
  duration: 118.0, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [6.875],
  shots: [
    face(0, 6.875, { in: null, punch: [{ t: 2.57, s: 1.08 }, { t: 5.57, s: 1.1 }], overlay: bannerOverlay('YOUR MAC CAN BE HACKED TOO', 6.8) }),
    face(6.875, 20.6, { in: { type: 'whip', dur: .35 }, punch: [{ t: 12.11 - 6.875, s: 1.08 }, { t: 17.29 - 6.875, s: 1.08 }] }),
    face(20.6, 25.4, { punch: [{ t: 24.87 - 20.6, s: 1.1 }] }),
    { kind: '2d', t0: 25.4, t1: 36.2, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'STEP 1: A VPN', y: .2, gap: 210, items: [
      { t: 27.4 - 25.4, text: 'A VIRTUAL PRIVATE NETWORK', px: 56 },
      { t: 28.99 - 25.4, text: 'HIDES YOUR IP ADDRESS', px: 62 },
      { t: 33.29 - 25.4, text: "YOUR ISP CAN'T TRACK YOU", px: 58, sub: 'or sell what you browse' }] }), { n: 'shield', at: .6, y: .72, s: 2.0 }) },
    face(36.2, 47.6, { in: { type: 'whip', dur: .35 }, punch: [{ t: 41.19 - 36.2, s: 1.08 }, { t: 45.67 - 36.2, s: 1.08 }] }),
    { kind: '2d', t0: 47.6, t1: 56.0, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'STEP 2', word: 'ANTIVIRUS', at: 49.83 - 47.6, px: 160,
      sub: 'Steven: "even on a Mac?"', subAt: 52.43 - 47.6, pill: 'YES, EVEN ON A MAC', pillAt: 53.69 - 47.6 }), { n: 'laptop', at: .6, y: .66, s: 2.1 }) },
    face(56.0, 61.4, { in: { type: 'whip', dur: .35 }, punch: [{ t: 58.03 - 56.0, s: 1.08 }] }),
    face(61.4, 72.2, { punch: [{ t: 63.95 - 61.4, s: 1.08 }, { t: 67.69 - 61.4, s: 1.1 }] }),
    face(72.2, T, { punch: [{ t: 74.13 - 72.2, s: 1.08 }, { t: 77.49 - 72.2, s: 1.08 }] }),
    // covers a DOAC context box (~81.5–93.5 s)
    { kind: '2d', t0: T, t1: 97.0, in: { type: 'whip', dur: .4 }, draw: toggleCard({ title: 'WHAT RYAN TURNS ON', y: .17, gap: 200, rows: [
      { text: 'ADVANCED DATA PROTECTION', sub: 'end-to-end encrypted iCloud', t: 81.75 - T },
      { text: 'LOCKDOWN MODE', sub: 'on his social accounts too', t: 88.11 - T },
      { text: 'A HARDWARE KEY', sub: 'a YubiKey, wherever it is allowed', t: 93.87 - T }], pill: 'UK: NO ADP FOR NEW USERS SINCE 2025', pillAt: 4.2 }) },
    face(97.0, 118.0, { in: { type: 'whip', dur: .35 }, punch: [{ t: 99.75 - 97.0, s: 1.08 }, { t: 110.61 - 97.0, s: 1.08 }, { t: 117.09 - 97.0, s: 1.1 }] }),
  ],
  lockups: [
    { t0: 0, t1: 2.5, lines: [[{ w: 'just because they say', k: 's', at: .07 }], [{ w: "it's unhackable", k: 'bo', at: 1.87 }]] },
    { t0: 2.55, t1: 6.875, lines: [[{ w: 'Mac is not unhackable', k: 'hl', at: 2.57 }], [{ w: "it's just attacked differently", k: 's', at: 4.09 }]] },
    { t0: 6.93, t1: 12.9, lines: [[{ w: 'so what can I do?', k: 's', at: 10.33 }], [{ w: 'the basics', k: 'bo', at: 12.11 }]] },
    { t0: 12.95, t1: 20.6, lines: [[{ w: 'getting more secure', k: 's', at: 13.79 }], [{ w: 'online and offline', k: 'sc', at: 17.29 }]] },
    { t0: 20.65, t1: 25.4, lines: [[{ w: 'the simple, cheap things', k: 's', at: 22.95 }], [{ w: 'get a VPN', k: 'hl', at: 24.87 }]] },
    { t0: 36.25, t1: 42.4, lines: [[{ w: 'websites connecting you', k: 's', at: 37.21 }], [{ w: 'by your IP address', k: 'bo', at: 41.19 }]] },
    { t0: 42.45, t1: 47.6, lines: [[{ w: 'a layer of privacy', k: 's', at: 43.73 }], [{ w: 'on public networks', k: 'bo', at: 45.67 }]] },
    { t0: 56.05, t1: 61.4, lines: [[{ w: 'ways to remotely access', k: 's', at: 56.85 }], [{ w: 'a Mac computer', k: 'sc', at: 58.03 }]] },
    { t0: 61.45, t1: 66.5, lines: [[{ w: 'Mac is a different', k: 's', at: 61.63 }], [{ w: 'attack surface', k: 'bo', at: 63.95 }]] },
    { t0: 66.55, t1: 72.2, lines: [[{ w: 'Mac is not unhackable', k: 'hl', at: 67.69 }], [{ w: "it's just attacked differently", k: 's', at: 69.21 }]] },
    { t0: 72.25, t1: 76.9, lines: [[{ w: 'what do you do that', k: 's', at: 72.35 }], [{ w: "most people don't?", k: 'bo', at: 74.13 }]] },
    { t0: 76.95, t1: T, lines: [[{ w: 'is your phone in', k: 's', at: 77.03 }], [{ w: 'lockdown mode?', k: 'sc', at: 77.49 }], [{ w: 'yes', k: 'hl', at: 78.37 }]] },
    { t0: 97.05, t1: 103.9, lines: [[{ w: 'a ton of surveillance', k: 's', at: 98.29 }], [{ w: 'at my house', k: 'bo', at: 99.75 }]] },
    { t0: 103.95, t1: 109.3, lines: [[{ w: 'to identify new people', k: 's', at: 105.81 }], [{ w: 'showing up', k: 'sc', at: 106.93 }]] },
    { t0: 109.35, t1: 113.1, lines: [[{ w: 'I run a', k: 's', at: 110.27 }], [{ w: 'security company', k: 'bo', at: 110.61 }]] },
    { t0: 113.15, t1: 122, keep: true, lines: [[{ w: 'knock on wood', k: 's', at: 113.17 }], [{ w: 'never been hacked', k: 'hl', at: 117.09 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 2.57, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 24.87, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 53.69, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 81.75, g: .2, align: 'start', max: 1.1 },
  ],
});
