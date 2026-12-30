// karr01: Ryan Montgomery on The Diary Of A CEO. KARR car alarm: dealers pre-install it, an old app left a master key,
// 2.2 million US cars can be unlocked / immobilized. Fix: check the app or windshield logo, update firmware. v6 + 4K, no music.
import { listCard, wordCard, flowCard, counterCard, toggleCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, noBreaks: true, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 73.989,
  keywords: ['2.2', 'million', 'cars', 'alarm', 'dealership,', 'already', 'installed', 'researchers', 'never', 'paying', 'full', 'control', 'unlocking', 'immobilizing', 'horn,', 'trunk,', 'everything.', 'mistake.', 'master', 'key', 'plain', 'only', 'patch', 'Bluetooth,', 'app', 'logo', 'windshield,', 'firmware,'],
  joins: [2.9579, 12.1649, 42.2855, 54.4921],
  shots: [
    face(0, 2.958, { in: null, overlay: typeHook('Does your car have this hidden alarm?', 6.0, { instant: true }) }),
    card(2.958, 7.4, counterCard({ label: 'US CARS AFFECTED', to: 2.2, dec: 1, suf: ' MILLION', at: .2, dur: .9, px: 150, y: .32, sub: 'KARR car alarm system', subAt: .5 }), { in: W }),
    face(7.4, 12.8, { in: W }),
    card(12.8, 21.2, flowCard({ title: "HOW IT GOT IN YOUR CAR ↓", nodes: [
      { id: 'd', label: 'DEALER', sub: 'installs it anyway', x: .5, y: .2, at: .3 },
      { id: 'c', label: 'YOUR CAR', sub: 'alarm hidden inside', x: .5, y: .38, at: 3.0, hot: true },
      { id: 'r', label: 'RESEARCHERS', sub: 'find the attack', x: .5, y: .56, at: 6.6 }],
      links: [{ a: 'd', b: 'c', at: 3.1, pk: 'KARR' }, { a: 'c', b: 'r', at: 6.7, pk: '!' }] }), { in: W }),
    face(21.2, 25.6, { in: W }),
    card(25.6, 29.5, wordCard({ title: 'NEVER INSTALLED IT? NOT PAYING?', word: 'STILL HACKABLE', at: 2.4, px: 120, y: .3 }), { in: W }),
    face(29.5, 32.0, { in: W }),
    card(32.0, 42.0, toggleCard({ title: 'A HACKER CAN', y: .15, rows: [
      { text: 'UNLOCK YOUR CAR', t: 1.15 }, { text: 'IMMOBILIZE IT', t: 2.55 }, { text: 'HONK YOUR HORN', t: 6.85 }, { text: 'OPEN YOUR TRUNK', t: 8.1 }] }), { in: W }),
    face(42.0, 46.8, { in: W }),
    card(46.8, 54.492, wordCard({ title: 'LEFT IN AN OLD APP, IN PLAIN TEXT:', word: 'A MASTER KEY', at: .4, px: 120, y: .3 }), { in: W }),
    face(54.492, 63.9, { in: W }),
    card(63.9, 73.989, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'CHECK THE KARR APP', t: 1.2 }, { text: 'LOOK FOR THE WINDSHIELD LOGO', t: 5.6 }, { text: 'UPDATE THE FIRMWARE', t: 9.0 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(3.2), tick(13.1), hit(15.9, .14), tick(19.5), hit(28.1), tick(33.15), tick(34.55), tick(38.85), tick(40.1), hit(47.2), tick(64.9), tick(69.5), tick(72.9) ],
});
