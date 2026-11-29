// pegasus01: Ryan Montgomery ("0day") on The Diary Of A CEO — iPhone vs Android, zero-days, and NSO Group's Pegasus:
// put in a phone number, hit enter, full access with no sign. Fact: the 2021 Pegasus Project leak listed 50,000+ numbers.
// Takeaway: Apple's Lockdown Mode (built against mercenary spyware) and fast updates.
import { listCard, wordCard, counterCard, toggleCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const A = 96.6, Z = 106.3;
export default async () => ({
  duration: 110.375, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [5.5833, 58.2083],
  shots: [
    face(0, 5.5833, { in: null, punch: [{ t: 1.84, s: 1.08 }, { t: 4.78, s: 1.1 }], overlay: bannerOverlay('ONE PHONE NUMBER = FULL ACCESS', 5.5) }),
    face(5.5833, 18.4, { in: { type: 'whip', dur: .35 }, punch: [{ t: 6.31 - 5.5833, s: 1.08 }, { t: 10.97 - 5.5833, s: 1.1 }] }),
    { kind: '2d', t0: 18.4, t1: 26.9, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'A ZERO-DAY IS A HOLE THAT', word: 'NOBODY KNOWS', at: .15, px: 130,
      sub: 'not even Apple, so there is no fix yet', subAt: .8, pill: 'ONE COMPANY KEEPS FINDING THEM', pillAt: 20.77 - 18.4 }), { n: 'phone', at: .6, y: .66, s: 2.0 }) },
    face(26.9, 47.5, { in: { type: 'whip', dur: .35 }, punch: [{ t: 29.17 - 26.9, s: 1.08 }, { t: 39.43 - 26.9, s: 1.08 }, { t: 44.27 - 26.9, s: 1.1 }] }),
    face(47.5, 58.2083, { punch: [{ t: 50.83 - 47.5, s: 1.08 }, { t: 57.29 - 47.5, s: 1.1 }] }),
    face(58.2083, 66.0, { in: { type: 'whip', dur: .35 }, punch: [{ t: 60.12 - 58.2083, s: 1.08 }, { t: 61.7 - 58.2083, s: 1.1 }] }),
    { kind: '2d', t0: 66.0, t1: 72.8, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'A COMPANY IN ISRAEL CALLED', word: 'NSO GROUP', at: .2, px: 150,
      sub: 'they sell one famous spyware', subAt: 1.6, pill: 'PEGASUS', pillAt: 70.8 - 66.0 }), { n: 'eye', at: .5, y: .64, s: 2.2 }) },
    { kind: '2d', t0: 72.8, t1: 77.4, in: { type: 'whip', dur: .35 }, draw: counterCard({ label: 'NUMBERS ON A LEAKED TARGET LIST', to: 50000, suf: '+', px: 200, at: .3, dur: 1.0, y: .3,
      sub: 'THE PEGASUS PROJECT, 2021', subAt: 1.4, sub2: 'JOURNALISTS, ACTIVISTS, LEADERS', sub2At: 2.4 }) },
    face(77.4, 84.0, { in: { type: 'whip', dur: .35 }, punch: [{ t: 78.86 - 77.4, s: 1.08 }, { t: 83.62 - 77.4, s: 1.1 }] }),
    face(84.0, A, { punch: [{ t: 87.48 - 84.0, s: 1.08 }, { t: 92.78 - 84.0, s: 1.1 }] }),
    { kind: '2d', t0: A, t1: Z, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'ONCE PEGASUS IS ON YOUR PHONE', y: .17, gap: 175, check: false, items: [
      { t: 97.2 - A, text: 'IT RUNS BEHIND THE SCENES', px: 54, sub: "you won't see a thing" }, { t: 101.28 - A, text: 'LOOK THROUGH YOUR CAMERA', px: 54 },
      { t: 102.1 - A, text: 'READ YOUR TEXTS', px: 62 }, { t: 103.24 - A, text: 'DOWNLOAD YOUR PHOTOS', px: 58 },
      { t: 105.8 - A, text: 'LISTEN TO YOUR CALLS', px: 58 }] }), { n: 'phone', at: .6, y: .8, s: 1.6 }) },
    { kind: '2d', t0: Z, t1: 110.375, in: { type: 'whip', dur: .4 }, draw: iconed(toggleCard({ title: 'IF YOU COULD BE A TARGET', y: .2, gap: 220, rows: [
      { text: 'LOCKDOWN MODE', sub: 'Settings → Privacy & Security', t: 1.0 },
      { text: 'UPDATE iOS RIGHT AWAY', sub: 'updates close these holes', t: 2.3 }] }), { n: 'shield', at: .5, y: .62, s: 2.0 }) },
  ],
  lockups: [
    { t0: 0, t1: 2.78, lines: [[{ w: 'Pegasus is', k: 's', at: .02 }], [{ w: 'you put in', k: 's', at: 1.08 }], [{ w: 'a phone number', k: 'hl', at: 1.84 }]] },
    { t0: 2.82, t1: 5.5833, lines: [[{ w: 'you put in a phone number', k: 's', at: 3.8 }], [{ w: 'you hit enter', k: 'bo', at: 4.78 }]] },
    { t0: 5.63, t1: 9.1, lines: [[{ w: 'iPhones are', k: 's', at: 5.63 }], [{ w: 'a little different', k: 'bo', at: 6.31 }]] },
    { t0: 9.15, t1: 14.5, lines: [[{ w: 'unless you have a', k: 's', at: 9.17 }], [{ w: 'zero-day exploit', k: 'hl', at: 10.97 }]] },
    { t0: 14.55, t1: 18.4, lines: [[{ w: 'no one knows', k: 's', at: 14.61 }], [{ w: 'it exists yet', k: 'sc', at: 15.19 }]] },
    { t0: 26.95, t1: 33.0, lines: [[{ w: 'Apple does a great job', k: 's', at: 27.63 }], [{ w: 'encrypting data', k: 'bo', at: 29.17 }]] },
    { t0: 33.05, t1: 42.9, lines: [[{ w: 'when Apple gets subpoenaed', k: 's', at: 33.89 }], [{ w: "they can't give", k: 's', at: 37.63 }], [{ w: "what's encrypted", k: 'sc', at: 39.43 }]] },
    { t0: 42.95, t1: 47.5, lines: [[{ w: 'they call it a', k: 's', at: 43.49 }], [{ w: 'secure enclave', k: 'bo', at: 44.27 }]] },
    { t0: 47.55, t1: 52.8, lines: [[{ w: "I'd be lying if I said", k: 's', at: 47.95 }], [{ w: 'your phone is safe', k: 'bo', at: 50.83 }]] },
    { t0: 52.85, t1: 56.8, lines: [[{ w: 'less likely to be attacked', k: 's', at: 53.81 }], [{ w: 'with an iPhone', k: 'sc', at: 55.61 }]] },
    { t0: 56.85, t1: 58.2083, lines: [[{ w: 'everything', k: 's', at: 57.29 }], [{ w: 'can be hacked', k: 'hl', at: 57.57 }]] },
    { t0: 58.28, t1: 61.4, lines: [[{ w: 'if powerful people want in', k: 's', at: 58.72 }], [{ w: "they're going to get in", k: 'bo', at: 60.12 }]] },
    { t0: 61.45, t1: 66.0, lines: [[{ w: 'that is', k: 's', at: 61.48 }], [{ w: 'absolutely true', k: 'hl', at: 61.7 }]] },
    { t0: 77.45, t1: 80.9, lines: [[{ w: "for those that don't know", k: 's', at: 77.92 }], [{ w: 'Pegasus is', k: 'bo', at: 78.86 }]] },
    { t0: 80.95, t1: 84.0, lines: [[{ w: 'you put in a phone number', k: 's', at: 82.64 }], [{ w: 'you hit enter', k: 'hl', at: 83.62 }]] },
    { t0: 84.05, t1: 90.7, lines: [[{ w: 'whoever has access', k: 's', at: 85.06 }], [{ w: 'to Pegasus', k: 'bo', at: 87.48 }]] },
    { t0: 90.75, t1: 94.3, lines: [[{ w: 'now they have', k: 's', at: 92.16 }], [{ w: 'full access', k: 'hl', at: 92.78 }]] },
    { t0: 94.35, t1: A, lines: [[{ w: "you won't have", k: 's', at: 94.62 }], [{ w: 'any indication', k: 'bo', at: 95.08 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 1.84, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 70.8, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 73.1, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 92.78, g: .2, align: 'start', max: 1.1 },
  ],
});
