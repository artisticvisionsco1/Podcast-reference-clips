// hotel01: Ryan Montgomery ("0day") on The Diary Of A CEO — a keychain RFID/NFC reader (Chameleon Ultra) copies door fobs
// and hotel keys with one tap, even through a wallet; Steven's "RFID-blocking" wallet fails the live test.
import { listCard, wordCard, banCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
export default async () => ({
  duration: 127.708, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [7.0833, 39.625, 88.375],
  shots: [
    face(0, 7.0833, { in: null, punch: [{ t: 3.55, s: 1.08 }, { t: 6.33, s: 1.1 }], overlay: bannerOverlay('ONE TAP COPIES YOUR KEY CARD', 7.0) }),
    face(7.0833, 9.2, { in: { type: 'whip', dur: .35 } }),
    { kind: '2d', t0: 9.2, t1: 16.5, in: { type: 'whip', dur: .4 }, draw: iconed(wordCard({ title: 'A KEYCHAIN GADGET CALLED', word: 'CHAMELEON ULTRA', at: .1, px: 120,
      sub: 'reads, copies and fakes RFID cards', subAt: 1.66, pill: 'DOOR FOBS · HOTEL KEYS', pillAt: 5.2 }), { n: 'card', at: .6, y: .66, s: 2.2 }) },
    face(16.5, 31.0, { in: { type: 'whip', dur: .35 }, punch: [{ t: 21.08 - 16.5, s: 1.08 }, { t: 25.62 - 16.5, s: 1.1 }] }),
    face(31.0, 39.625, { punch: [{ t: 34.34 - 31.0, s: 1.08 }, { t: 37.12 - 31.0, s: 1.1 }] }),
    { kind: '2d', t0: 39.625, t1: 52.0, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'ONE TAP EACH, IT READ:', y: .19, gap: 190, items: [
      { t: 42.2 - 39.625, text: 'A MIFARE DOOR FOB', px: 62 }, { t: 45.94 - 39.625, text: 'A VISA CARD', px: 62 },
      { t: 47.94 - 39.625, text: 'A HOTEL KEY', px: 62 }, { t: 50.28 - 39.625, text: 'ANOTHER HOTEL KEY', px: 62, sub: 'from last night' }] }), { n: 'card', at: .6, y: .76, s: 1.8 }) },
    face(52.0, 65.4, { in: { type: 'whip', dur: .35 }, punch: [{ t: 53.76 - 52.0, s: 1.08 }, { t: 64.42 - 52.0, s: 1.1 }] }),
    // covers a DOAC context box (~65.6–76.1 s); 4 beats instead of one static word
    { kind: '2d', t0: 65.4, t1: 79.4, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'HOW HE GETS INTO YOUR ROOM', y: .19, gap: 200, items: [
      { t: 66.1 - 65.4, text: 'SOME KEYS NEED A CRACK', px: 60 }, { t: 68.3 - 65.4, text: 'A FAST PC DOES IT QUICKLY', px: 56 },
      { t: 72.4 - 65.4, text: 'HE BRUSHES PAST YOUR CARD', px: 56 }, { t: 76.6 - 65.4, text: 'YOUR HOTEL ROOM OPENS', px: 58, sub: 'Ryan: "yeah, definitely"' }] }), { n: 'key', at: .6, y: .8, s: 1.8 }) },
    face(79.4, 88.375, { in: { type: 'whip', dur: .35 }, punch: [{ t: 80.44 - 79.4, s: 1.08 }, { t: 87.5 - 79.4, s: 1.1 }] }),
    // covers a DOAC context box (~89.5–100 s)
    { kind: '2d', t0: 88.375, t1: 98.9, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'LIVE TEST ON CAMERA', y: .19, gap: 200, check: false, items: [
      { t: 90.0 - 88.375, text: 'STEVEN\'S "RFID-BLOCKING" WALLET', px: 50 }, { t: 94.6 - 88.375, text: 'A CREDIT CARD GOES INSIDE', px: 56 },
      { t: 96.3 - 88.375, text: 'ONE TAP...', px: 66 }] }), { n: 'card', at: .6, y: .74, s: 1.9 }) },
    { kind: '2d', t0: 98.9, t1: 101.3, in: { type: 'whip', dur: .3 }, draw: banCard({ title: 'THE WALLET', word: 'BLOCKS READERS', at: .15, sub: 'IT READ RIGHT THROUGH IT' }) },
    face(101.3, 113.4, { in: { type: 'whip', dur: .35 }, punch: [{ t: 102.74 - 101.3, s: 1.08 }, { t: 108.43 - 101.3, s: 1.1 }] }),
    { kind: '2d', t0: 113.4, t1: 127.708, in: { type: 'whip', dur: .4 }, draw: iconed(listCard({ title: 'PROTECT YOUR CARDS', y: .19, gap: 220, items: [
      { t: 115.15 - 113.4, text: 'GET A REAL RFID WALLET', px: 60, sub: 'a metal lining blocks readers' },
      { t: 120.98 - 113.4, text: 'TEST IT WITH A CARD', px: 60, sub: 'his one failed on camera' },
      { t: 123.4 - 113.4, text: 'BANK CARDS ARE SAFER', px: 60, sub: 'each tap makes a one-time code' }] }), { n: 'shield', at: .6, y: .74, s: 1.9 }) },
  ],
  lockups: [
    { t0: 0, t1: 4.55, lines: [[{ w: 'I could enter the building', k: 's', at: 1.93 }], [{ w: 'as Steven Bartlett', k: 'hl', at: 3.55 }]] },
    { t0: 4.6, t1: 7.0833, lines: [[{ w: 'the device would think', k: 's', at: 5.37 }], [{ w: "I'm Steven Bartlett", k: 'bo', at: 6.33 }]] },
    { t0: 7.14, t1: 9.2, lines: [[{ w: 'this is called a', k: 's', at: 7.28 }], [{ w: 'Chameleon Ultra', k: 'sc', at: 8.54 }]] },
    { t0: 16.55, t1: 21.45, lines: [[{ w: 'a pool in your community', k: 's', at: 18.26 }], [{ w: 'or this building', k: 'bo', at: 21.08 }]] },
    { t0: 21.5, t1: 26.5, lines: [[{ w: 'it could read that fob', k: 's', at: 23.98 }], [{ w: 'duplicate it', k: 'hl', at: 25.62 }]] },
    { t0: 26.55, t1: 31.0, lines: [[{ w: 'emulate it', k: 'sc', at: 27.68 }], [{ w: 'or write it onto another card', k: 's', at: 29.16 }]] },
    { t0: 31.05, t1: 35.3, lines: [[{ w: 'I could enter the building', k: 's', at: 32.72 }], [{ w: 'as Steven Bartlett', k: 'hl', at: 34.34 }]] },
    { t0: 35.35, t1: 39.625, lines: [[{ w: 'the device would think', k: 's', at: 36.16 }], [{ w: "I'm Steven Bartlett", k: 'bo', at: 37.12 }]] },
    { t0: 52.05, t1: 58.4, lines: [[{ w: 'saving all of those', k: 's', at: 52.7 }], [{ w: 'credentials', k: 'sc', at: 53.76 }]] },
    { t0: 58.45, t1: 65.4, lines: [[{ w: "some need what's called", k: 's', at: 62.44 }], [{ w: 'a crack', k: 'hl', at: 64.42 }]] },
    { t0: 79.45, t1: 85.2, lines: [[{ w: 'even through', k: 's', at: 80.12 }], [{ w: 'a wallet', k: 'bo', at: 80.44 }]] },
    { t0: 85.25, t1: 88.375, lines: [[{ w: "there's a MasterCard", k: 's', at: 85.24 }], [{ w: 'read through my wallet', k: 'sc', at: 87.5 }]] },
    { t0: 101.35, t1: 105.2, lines: [[{ w: "it's not", k: 's', at: 101.62 }], [{ w: 'blocking it', k: 'bo', at: 102.74 }]] },
    { t0: 105.25, t1: 109.6, lines: [[{ w: "maybe it's", k: 's', at: 105.31 }], [{ w: 'a fake one', k: 'sc', at: 108.43 }]] },
    { t0: 109.65, t1: 113.4, lines: [[{ w: "let's assume", k: 's', at: 110.7 }], [{ w: "it's a fake", k: 'bo', at: 111.35 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: 3.55, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 25.62, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 76.6, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 98.98, g: .22, align: 'start', max: 1.1 },
  ],
});
