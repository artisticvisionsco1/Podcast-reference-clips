// cookie01: Ryan Montgomery ("0day") on The Diary Of A CEO — a YubiKey + text code + password is strong, but a stolen
// session cookie (from a breach or an infected PC) logs you in with no password at all: it skips the YubiKey and 2FA.
// Takeaway: sign out of all devices, change the password, avoid cracked software (how info-stealers get in).
import { listCard, wordCard, bypassCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const C = 74.5, B = 96.9;
export default async () => ({
  duration: 118.083, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [6.5833],
  shots: [
    face(0, 6.5833, { in: null, punch: [{ t: 1.23, s: 1.08 }, { t: 5.73, s: 1.1 }], overlay: bannerOverlay('NO PASSWORD. NO 2FA. STILL IN.', 6.5) }),
    face(6.5833, 12.9, { in: { type: 'whip', dur: .35 }, punch: [{ t: 10.36 - 6.5833, s: 1.08 }] }),
    { kind: '2d', t0: 12.9, t1: 20.9, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'A HARDWARE KEY CALLED A', word: 'YUBIKEY', at: .2, px: 170,
      sub: 'a new code every press', subAt: 1.0, pill: 'APPLE SUGGESTS ONE', pillAt: 16.78 - 12.9 }), { n: 'key', at: .6, y: .66, s: 2.2 }) },
    face(20.9, 34.6, { in: { type: 'whip', dur: .35 }, punch: [{ t: 21.9 - 20.9, s: 1.08 }, { t: 26.5 - 20.9, s: 1.08 }, { t: 33.3 - 20.9, s: 1.08 }] }),
    face(34.6, 40.4, { punch: [{ t: 36.96 - 34.6, s: 1.08 }] }),
    { kind: '2d', t0: 40.4, t1: 46.9, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'TO GET IN, YOU NEED ALL 3', y: .2, gap: 200, items: [
      { t: 40.88 - 40.4, text: 'A TEXT MESSAGE CODE', px: 60 }, { t: 42.52 - 40.4, text: 'YOUR PASSWORD', px: 62 },
      { t: 43.3 - 40.4, text: 'THE YUBIKEY', px: 62 }] }), { n: 'lock', at: .6, y: .72, s: 1.9 }) },
    face(46.9, 57.2, { in: { type: 'whip', dur: .35 }, punch: [{ t: 50.76 - 46.9, s: 1.08 }, { t: 55.52 - 46.9, s: 1.1 }] }),
    face(57.2, 69.4, { punch: [{ t: 60.68 - 57.2, s: 1.08 }, { t: 68.6 - 57.2, s: 1.1 }] }),
    face(69.4, C, { punch: [{ t: 71.54 - 69.4, s: 1.08 }] }),
    { kind: '2d', t0: C, t1: 89.3, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'WHY YOU STAY LOGGED IN', y: .2, gap: 200, check: false, items: [
      { t: 75.1 - C, text: 'CLOSE THE BROWSER', px: 62 }, { t: 81.72 - C, text: 'OPEN IT AGAIN', px: 62 },
      { t: 85.02 - C, text: 'STILL LOGGED IN', px: 66, sub: 'that is a session cookie' }] }), { n: 'cookie', at: 86.54 - C, y: .72, s: 1.9 }) },
    face(89.3, B, { in: { type: 'whip', dur: .35 }, punch: [{ t: 91.84 - 89.3, s: 1.08 }, { t: 95.76 - 89.3, s: 1.1 }] }),
    { kind: '2d', t0: B, t1: 112.6, in: { type: 'whip', dur: .4 }, draw: bypassCard({ title: 'SWAP IN A STOLEN SESSION', token: 'YOUR COOKIE', at: .3, gates: [
      { text: 'PASSWORD', t: 104.62 - B }, { text: 'YUBIKEY', t: 106.94 - B }, { text: 'TWO-FACTOR', t: 108.32 - B }], stamp: 'LOGGED IN AS YOU', stampAt: 109.14 - B }) },
    { kind: '2d', t0: 112.6, t1: 118.083, in: { type: 'whip', dur: .4 }, draw: listCard({ title: 'IF YOUR ACCOUNT LEAKED', y: .2, gap: 230, items: [
      { t: .35, text: 'SIGN OUT OF ALL DEVICES', px: 58, sub: 'this kills stolen sessions' },
      { t: 1.5, text: 'THEN CHANGE THE PASSWORD', px: 56, sub: 'on a clean computer' },
      { t: 2.7, text: 'NO CRACKED SOFTWARE', px: 60, sub: "that's how cookie stealers get in" }] }) },
  ],
  lockups: [
    { t0: 0, t1: 2.5, lines: [[{ w: "I'll be logged in as you", k: 's', at: .03 }], [{ w: 'with no password', k: 'hl', at: 1.23 }]] },
    { t0: 2.55, t1: 6.5833, lines: [[{ w: 'that avoids a YubiKey', k: 's', at: 2.77 }], [{ w: 'avoids two-factor', k: 's', at: 4.43 }], [{ w: 'avoids everything', k: 'bo', at: 5.73 }]] },
    { t0: 6.66, t1: 12.9, lines: [[{ w: 'every time you press it', k: 's', at: 8.62 }], [{ w: 'a unique key', k: 'bo', at: 10.86 }]] },
    { t0: 20.95, t1: 25.6, lines: [[{ w: 'you need this', k: 's', at: 21.28 }], [{ w: 'physical device', k: 'bo', at: 21.9 }]] },
    { t0: 25.65, t1: 29.4, lines: [[{ w: 'is that a', k: 's', at: 26.26 }], [{ w: 'fingerprint scanner?', k: 'sc', at: 26.5 }]] },
    { t0: 29.45, t1: 34.6, lines: [[{ w: 'tap it with your finger', k: 's', at: 32.02 }], [{ w: 'it makes the number', k: 'bo', at: 33.3 }]] },
    { t0: 34.65, t1: 38.2, lines: [[{ w: 'it changes every time', k: 's', at: 35.8 }], [{ w: 'you press the button', k: 'bo', at: 36.96 }]] },
    { t0: 38.25, t1: 40.4, lines: [[{ w: 'in conjunction with', k: 'bo', at: 38.6 }]] },
    { t0: 46.95, t1: 53.0, lines: [[{ w: 'know what credentials', k: 's', at: 49.98 }], [{ w: 'are out there', k: 'bo', at: 50.76 }]] },
    { t0: 53.05, t1: 57.2, lines: [[{ w: 'are you familiar with', k: 's', at: 54.84 }], [{ w: 'sessions and cookies?', k: 'hl', at: 55.52 }]] },
    { t0: 57.25, t1: 62.9, lines: [[{ w: 'when a computer', k: 's', at: 59.94 }], [{ w: 'gets infected', k: 'bo', at: 60.68 }]] },
    { t0: 62.95, t1: 69.4, lines: [[{ w: 'not just your passwords', k: 's', at: 63.12 }], [{ w: 'session cookies', k: 'sc', at: 68.6 }]] },
    { t0: 69.45, t1: C, lines: [[{ w: 'the way you stay', k: 's', at: 70.86 }], [{ w: 'logged into Facebook', k: 'bo', at: 71.54 }]] },
    { t0: 89.35, t1: 93.7, lines: [[{ w: 'in data breaches', k: 's', at: 90.48 }], [{ w: 'infected computers', k: 'bo', at: 91.84 }]] },
    { t0: 93.75, t1: B, lines: [[{ w: 'could include', k: 's', at: 94.64 }], [{ w: 'those sessions', k: 'sc', at: 95.76 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 1.23, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 13.1, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 104.62, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 109.14, g: .22, align: 'start', max: 1.1 },
  ],
});
