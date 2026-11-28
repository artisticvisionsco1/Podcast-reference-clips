// foot01: Ryan Montgomery ("0day") on The Diary Of A CEO — his mom never used a computer, yet a pharmacy and a casino
// breach (MGM, 10.6M guests) gave data brokers her name, birthday and address. One photo at a kid's game can identify a
// dad and his family. The fix: Google "Results about you" + data-broker opt-outs.
import { listCard, iconed, counterCard, profileCard, faceIdCard, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const FIELDS = (s, pre = false) => [
  { k: 'NAME', v: 'M•••  M•••••••••', t: pre ? -9 : 34.56 - s }, { k: 'DATE OF BIRTH', v: '••/••/19••', t: pre ? -9 : 35.68 - s },
  { k: 'HOME ADDRESS', v: '••  ••••••• ST, PA', t: pre ? -9 : 36.72 - s }, { k: 'PHONE NUMBER', v: '(•••) •••-••12', t: 26.0 - s },
  { k: 'EMAIL', v: 'm•••••@aol.com', t: 28.02 - s }];
const stands = (o) => faceIdCard({ title: "ONE PHOTO AT A KID'S GAME", at: .2, score: "THAT'S HIM", ...o });
export default async () => ({
  duration: 109.417, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [9.6667],
  shots: [
    face(0, 9.6667, { in: null, punch: [{ t: 2.61, s: 1.08 }, { t: 7.87, s: 1.1 }], overlay: bannerOverlay('SHE NEVER USED A COMPUTER', 9.6) }),
    face(9.6667, 20.0, { in: { type: 'whip', dur: .35 }, punch: [{ t: 10.54 - 9.6667, s: 1.08 }, { t: 16.7 - 9.6667, s: 1.1 }] }),
    { kind: '2d', t0: 20.0, t1: 29.9, in: { type: 'whip', dur: .4 }, draw: profileCard({ title: "HIS MOM'S FILE, NO COMPUTER NEEDED", fields: FIELDS(20.0),
      srcs: [{ text: 'PHARMACY CHECKOUT', t: 24.84 - 20.0 }] }) },
    { kind: '2d', t0: 29.9, t1: 33.4, in: { type: 'whip', dur: .35 }, draw: counterCard({ label: 'GUESTS IN THE MGM HACK', to: 10.6, dec: 1, suf: 'M', at: .24, dur: .9, y: .3,
      sub: 'NAMES, PHONES, ADDRESSES', subAt: 1.2, sub2: 'BREACHED 2019, LEAKED ONLINE 2020', sub2At: 2.0 }) },
    { kind: '2d', t0: 33.4, t1: 38.6, in: { type: 'whip', dur: .35 }, draw: profileCard({ title: "HIS MOM'S FILE, NO COMPUTER NEEDED", fields: FIELDS(33.4),
      srcs: [{ text: 'PHARMACY CHECKOUT', t: -9 }, { text: 'CASINO HACK (MGM)', t: .1 }], stamp: 'SHE NEVER USED A COMPUTER', stampAt: 3.6 }) },
    face(38.6, 47.2, { in: { type: 'whip', dur: .35 }, punch: [{ t: 41.28 - 38.6, s: 1.08 }, { t: 45.24 - 38.6, s: 1.1 }] }),
    face(47.2, 55.6, { punch: [{ t: 51.26 - 47.2, s: 1.08 }, { t: 54.28 - 47.2, s: 1.1 }] }),
    face(55.6, 66.5, { punch: [{ t: 62.04 - 55.6, s: 1.08 }] }),
    face(66.5, 77.2, { in: null, punch: [{ t: 68.54 - 66.5, s: 1.08 }, { t: 75.72 - 66.5, s: 1.08 }] }),
    face(77.2, 82.5, { punch: [{ t: 78.46 - 77.2, s: 1.08 }] }),
    { kind: '2d', t0: 82.5, t1: 90.2, in: { type: 'whip', dur: .4 }, draw: stands({ matchAt: 85.94 - 82.5 }) },
    face(90.2, 98.2, { in: { type: 'whip', dur: .35 }, punch: [{ t: 93.24 - 90.2, s: 1.08 }] }),
    { kind: '2d', t0: 98.2, t1: 104.0, in: { type: 'whip', dur: .4 }, draw: stands({ matchAt: -5, links: [
      { text: 'WHO HE IS', t: .26 }, { text: 'HIS KIDS', t: 100.86 - 98.2 }, { text: 'THEIR SCHOOL', t: 102.08 - 98.2 }, { text: 'WHERE THEY LIVE', t: 103.06 - 98.2 }] }) },
    { kind: '2d', t0: 104.0, t1: 109.417, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'TAKE YOURS DOWN', y: .2, gap: 260, items: [
      { t: .35, text: 'GOOGLE "RESULTS ABOUT YOU"', px: 58, sub: 'hides your phone, address, email' },
      { t: 1.9, text: 'OPT OUT OF DATA BROKERS', px: 60, sub: 'site by site, or a removal service' }] }), { n: 'eye', at: .5, y: .62, s: 2.4 }) },
  ],
  lockups: [
    { t0: 0, t1: 3.5, lines: [[{ w: 'my mom, not even knowing it', k: 's', at: .09 }], [{ w: 'has a digital footprint', k: 'hl', at: 2.61 }]] },
    { t0: 3.55, t1: 6.85, lines: [[{ w: 'data brokers', k: 'sc', at: 3.91 }], [{ w: 'sell that data', k: 's', at: 4.39 }]] },
    { t0: 6.89, t1: 9.6667, lines: [[{ w: 'now anyone can find', k: 's', at: 7.11 }], [{ w: 'where you live', k: 'bo', at: 7.87 }]] },
    { t0: 9.75, t1: 14.6, lines: [[{ w: "let's say you had", k: 's', at: 10.08 }], [{ w: 'no digital footprint', k: 'bo', at: 10.54 }]] },
    { t0: 14.65, t1: 20.0, lines: [[{ w: "my mom's", k: 's', at: 16.36 }], [{ w: 'never used a computer', k: 'sc', at: 16.7 }]] },
    { t0: 38.65, t1: 43.8, lines: [[{ w: 'data brokers', k: 'sc', at: 41.28 }], [{ w: 'sell that data', k: 's', at: 41.76 }]] },
    { t0: 43.85, t1: 47.2, lines: [[{ w: 'anyone can find', k: 's', at: 44.7 }], [{ w: 'where you live', k: 'bo', at: 45.24 }]] },
    { t0: 47.25, t1: 53.9, lines: [[{ w: 'does the average person', k: 's', at: 47.36 }], [{ w: 'think they are', k: 's', at: 50.66 }], [{ w: 'secure online?', k: 'bo', at: 51.26 }]] },
    { t0: 53.95, t1: 55.6, lines: [[{ w: 'absolutely', k: 'hl', at: 54.28 }]] },
    { t0: 55.65, t1: 59.3, lines: [[{ w: "that's why I'm trying", k: 's', at: 56.94 }], [{ w: 'to get this across', k: 'bo', at: 58.26 }]] },
    { t0: 59.35, t1: 63.9, lines: [[{ w: 'I explain', k: 's', at: 61.42 }], [{ w: 'the predator part', k: 'sc', at: 62.04 }]] },
    { t0: 63.95, t1: 67.0, lines: [[{ w: 'how they hide', k: 's', at: 64.3 }], [{ w: 'how I find them', k: 'bo', at: 65.62 }]] },
    { t0: 67.05, t1: 71.2, lines: [[{ w: 'this is how you can', k: 's', at: 67.96 }], [{ w: 'protect yourself', k: 'hl', at: 68.54 }]] },
    { t0: 71.25, t1: 77.2, lines: [[{ w: "people don't think", k: 's', at: 73.72 }], [{ w: 'they have much out there', k: 'bo', at: 75.72 }]] },
    { t0: 77.25, t1: 80.2, lines: [[{ w: 'using the reverse', k: 's', at: 77.58 }], [{ w: 'facial recognition', k: 'sc', at: 78.46 }]] },
    { t0: 80.25, t1: 82.5, lines: [[{ w: 'he has a kid', k: 's', at: 81.84 }], [{ w: 'that plays sports', k: 'bo', at: 82.38 }]] },
    { t0: 90.25, t1: 94.4, lines: [[{ w: "he'd have never known", k: 's', at: 92.12 }], [{ w: 'that photo existed', k: 'bo', at: 93.24 }]] },
    { t0: 94.45, t1: 98.2, lines: [[{ w: 'unless he searched it', k: 's', at: 94.45 }], [{ w: 'and found it', k: 'sc', at: 95.62 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 2.61, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 30.14, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 85.94, g: .2, align: 'start', max: 1.1 },
  ],
});
