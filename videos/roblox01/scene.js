// roblox01: Shawn Ryan + Ryan Montgomery. Roblox has 75 million daily users; parents hand over the iPad thinking it's harmless.
// Ryan's two things to do: a monitoring app like Bark, and know the dangers so your kid feels safe coming to you. v6 format.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 66.65,
  keywords: ['phone', 'world', 'kid', 'little', '75', 'million', 'largest', 'iPad', 'Roblox', 'cartoon', 'harm', 'two', 'monitoring', 'Bark', 'bullying', 'suicidal', 'important', 'aware', 'research', 'conversation', 'comfortable', 'tell'],
  joins: [5.047, 15.974, 24.483, 45.629, 50.384],
  shots: [
    face(0, 5.047, { in: null, overlay: typeHook('Does your kid play Roblox?', 5.0, { instant: true }) }),
    face(5.047, 7.0, { in: W }),
    card(7.0, 15.974, counterCard({ label: 'ROBLOX DAILY USERS', to: 75, at: .55, dur: 1.0, suf: ' MILLION', px: 150, y: .32, sub: "THE WORLD'S BIGGEST KIDS' GAME", subAt: 7.0 })),
    face(15.974, 33.3, { in: W }),
    card(33.3, 45.629, listCard({ title: 'TIP 1: AN APP LIKE BARK FLAGS', y: .2, items: [
      { text: 'BULLYING', t: 6.44 }, { text: 'GROOMING SIGNS', t: 7.57 }, { text: 'SELF-HARM TALK', t: 10.43 }] }), { in: W }),
    face(45.629, 55.0, { in: W }),
    card(55.0, 66.65, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'ASK WHO THEY CHAT WITH', t: .4 }, { text: 'LIMIT CHAT IN SETTINGS', t: 2.6 }, { text: 'MAKE IT SAFE TO TELL YOU', t: 8.1 }] }), { in: W }),
  ],
  lockups: [],
  sfx: [ hit(7.6), tick(39.8), tick(40.9), tick(43.8), tick(55.5), tick(57.7), tick(63.2) ],
});
