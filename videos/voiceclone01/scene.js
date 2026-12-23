// voiceclone01: Pierogi (Scammer Payback) on The Shawn Ryan Show #347. Scammers rip your family's voices from social
// media videos and clone them with AI for fake "I'm in trouble" calls to grandma. v6 format, no music.
import { listCard, wordCard, flowCard, counterCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const BASE = { faceFps: 24, vignette: .3, leak: .12, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1 };
export default async () => ({
  ...BASE, duration: 67.059,
  keywords: ['trouble', 'panicked', 'voice', 'AI', 'online', '20,000', '10,000', 'scammers', 'stories', 'video', 'ripping', 'audio', 'ElevenLabs', 'constantly', '12', 'grandchildren', 'names', 'live', 'disgusting', 'daughter', 'captive', 'money', 'private'],
  joins: [8.049, 10.009, 20.393, 33.613, 45.915, 56.174],
  shots: [
    face(0, 8.049, { in: null, overlay: typeHook("That panicked call from your kid? It's AI", 8.0, { instant: true }) }),
    face(8.049, 12.2, { in: W }),
    card(12.2, 20.393, counterCard({ label: 'OUT OF 20,000 FOLLOWERS', to: 10000, at: 2.4, dur: .9, px: 170, y: .32, sub: 'are probably scammers', subAt: 3.5 }), { in: W, noBreaks: true }),
    face(20.393, 21.3, { in: W }),
    card(21.3, 31.4, flowCard({ title: "HERE'S HOW IT WORKS ↓", nodes: [
      { id: 'p', label: 'VIDEO', sub: 'you post', x: .5, y: .2, at: .5 },
      { id: 'r', label: 'AUDIO', sub: 'they rip it', x: .5, y: .37, at: 1.3 },
      { id: 'c', label: 'AI CLONE', sub: 'of your voice', x: .5, y: .54, at: 6.9, hot: true },
      { id: 'f', label: 'FAKE CALL', sub: 'to your family', x: .5, y: .71, at: 8.8 }],
      links: [{ a: 'p', b: 'r', at: 1.4, pk: 'MP3' }, { a: 'r', b: 'c', at: 7.0, pk: 'AI' }, { a: 'c', b: 'f', at: 8.9, pk: 'HELP!' }] }), { in: W, noBreaks: true }),
    face(31.4, 38.2, { in: W }),
    card(38.2, 45.915, listCard({ title: 'WHAT YOUR POSTS GIVE THEM', y: .2, items: [
      { text: 'THEIR NAMES', t: .4 }, { text: 'THEIR FACES', t: 1.3 }, { text: 'WHERE THEY LIVE', t: 3.4 }, { text: 'THEIR VOICES', t: 5.1 }] }), { in: W, noBreaks: true }),
    face(45.915, 60.5, { in: W }),
    card(60.5, 67.059, listCard({ title: 'DO THIS TODAY', y: .2, items: [
      { text: 'MAKE PROFILES PRIVATE', t: .3 }, { text: 'SET A FAMILY CODE WORD', t: 1.6 }, { text: 'HANG UP, CALL THEM BACK', t: 2.9 }] }), { in: W, noBreaks: true }),
  ],
  lockups: [],
  sfx: [ hit(14.7), tick(21.8), tick(22.6), hit(28.2), hit(30.1, .14), tick(38.6), tick(39.5), tick(41.6), tick(43.3), tick(60.8), tick(62.1), tick(63.4) ],
});
