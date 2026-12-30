// npd01: Ryan Montgomery on The Diary Of A CEO. National Public Data breach: 2.8 billion records, your SSN in full is out
// there; check if you're in it, freeze your credit. v6 + 4K native crop, no music. Hook opens on the number.
import { listCard, wordCard, flowCard, counterCard, toggleCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, noBreaks: true, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 68.115,
  keywords: ['2.8', 'billion', 'exposed', '300', "everybody's", 'affected,', '30', 'address', 'phone', 'social', 'security', 'full', 'credit', 'impersonate', 'identity.', 'free.', 'freeze', 'credit.', 'cards', 'loans', 'mortgages', 'name.'],
  joins: [4.0411, 23.1633, 32.3287],
  shots: [
    face(0, 4.041, { in: null, overlay: typeHook('Is your Social Security number already leaked?', 6.0, { instant: true }) }),
    card(4.041, 11.2, counterCard({ label: 'RECORDS EXPOSED ONLINE', to: 2.8, dec: 1, suf: ' BILLION', at: .2, dur: .9, px: 150, y: .32, sub: 'only 300 million Americans', subAt: 2.6 }), { in: W }),
    face(11.2, 16.4, { in: W }),
    card(16.4, 23.163, listCard({ title: "OVER 30? THIS IS ONLINE:", y: .2, items: [
      { text: 'EVERY ADDRESS YOU LIVED AT', t: 2.0 }, { text: 'YOUR PHONE NUMBER', t: 3.4 }, { text: 'YOUR FULL SSN', t: 4.3 }] }), { in: W }),
    face(23.163, 25.9, { in: W }),
    card(25.9, 32.329, listCard({ title: 'WHAT THEY CAN DO WITH IT', y: .2, items: [
      { text: 'CREDIT CARDS IN YOUR NAME', t: .4 }, { text: 'IMPERSONATE YOU', t: 3.0 }, { text: 'STEAL YOUR IDENTITY', t: 4.3 }] }), { in: W }),
    face(32.329, 35.9, { in: W }),
    card(35.9, 40.4, wordCard({ title: "CHECK IF YOU'RE IN IT (FREE)", word: 'npd.pentester.com', at: .3, px: 92, y: .3 }), { in: W }),
    face(40.4, 49.7, { in: W }),
    card(49.7, 54.6, wordCard({ title: 'IF YOU WERE LEAKED:', word: 'FREEZE YOUR CREDIT', at: .4, px: 112, y: .3 }), { in: W }),
    face(54.6, 61.0, { in: W }),
    card(61.0, 68.115, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'CHECK IF YOU WERE LEAKED', t: .3 }, { text: 'FREEZE YOUR CREDIT (FREE)', t: 1.6 }, { text: 'NO FAKE CARDS OR LOANS', t: 3.6 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(4.3), tick(18.4), tick(19.8), hit(20.7, .16), tick(26.3), tick(28.9), tick(30.2), hit(36.2, .14), hit(50.1), tick(61.3), tick(62.6), tick(64.6) ],
});
