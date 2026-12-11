// waymo01: Michael Cembalest (JP Morgan) on DOAC — Elon says Europe is "killing people" by not adopting full self-driving;
// Cembalest: "Elon is a fact-checking factory". One crash derails a robotaxi project for years; insurers expect premiums to
// plummet; the 400-800% claims are lab miles; Waymo's own (self-reported) stats: 95% fewer serious-injury crashes, but in
// sunny places, no rain, mostly daytime. DOAC b-roll (clip 9.8-22) and context box (26-38.75) and a near-black shot
// (98-106) are covered by cards.
import { listCard, wordCard, counterCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const tick = t => ({ n: 'es_tick_glass', t, g: .12, align: 'start', max: .5 });
export default async () => ({
  duration: 113.6, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['elon', 'europe', 'killing', 'factory', 'autonomous', 'crash', 'dies', 'waymo', 'derailed', 'insurance', 'plummet', 'safer', 'careful', 'sunny', 'rain'],
  joins: [7.25],
  shots: [
    face(0, 7.25, { in: null, overlay: hookOverlay(['Elon: Europe is', 'KILLING PEOPLE?'], 7.1, { key: 1, big: 3.4, pill: 'ARE ROBOTAXIS REALLY SAFER?' }) }),
    face(7.25, 9.8, { in: W }),
    { kind: '2d', t0: 9.8, t1: 22.4, in: WC, draw: listCard({ title: 'THE COST OF GETTING IT WRONG', y: .25, gap: 235, items: [
      { t: 14.3 - 9.8, text: 'ONE CRASH IN A TESLA CAB', px: 58 },
      { t: 18.6 - 9.8, text: '...AND SOMEONE DIES', px: 64 },
      { t: 19.5 - 9.8, text: 'ONE CRASH, ANYWHERE', px: 64 }] }) },
    face(22.4, 25.3, { in: W }),
    { kind: '2d', t0: 25.3, t1: 39.25, in: WC, draw: listCard({ title: 'WHAT HAPPENED TO GM & WAYMO', y: .25, gap: 235, items: [
      { t: 26.8 - 25.3, text: 'ONE FATAL ACCIDENT', px: 64 },
      { t: 28.7 - 25.3, text: 'PROJECT DERAILED FOR YEARS', px: 56 },
      { t: 31.2 - 25.3, text: 'WE FORGIVE MACHINES LESS', px: 56, sub: '"a higher human aversion function"' }] }) },
    face(39.25, 47.0, { in: W }),
    { kind: '2d', t0: 47.0, t1: 55.0, in: WC, draw: wordCard({ y: .36, title: 'INSURERS EXPECT PREMIUMS TO', word: 'PLUMMET', at: 49.5 - 47, px: 190,
      sub: 'once robot cars share the road', subAt: 51.6 - 47 }) },
    face(55.0, 60.4, { in: W }),
    { kind: '2d', t0: 60.4, t1: 67.4, in: WC, draw: counterCard({ label: 'SAFER PER MILE? (THE CLAIM)', to: 800, suf: '%', at: 63.3 - 60.4, dur: 1.0, px: 220, y: .35,
      sub: '"400 to 800%"... he asks', subAt: 64.6 - 60.4 }) },
    face(67.4, 76.0, { in: W }),
    { kind: '2d', t0: 76.0, t1: 91.4, in: WC, draw: listCard({ title: 'CAREFUL WITH THOSE NUMBERS', y: .25, gap: 235, items: [
      { t: 81.0 - 76.0, text: 'LAB-SETTING MILES', px: 66 },
      { t: 84.9 - 76.0, text: 'CONTROLLED, COMPUTERIZED', px: 58 },
      { t: 89.4 - 76.0, text: 'READ HOW THEY WERE MEASURED', px: 50 }] }) },
    face(91.4, 97.6, { in: W }),
    { kind: '2d', t0: 97.6, t1: 106.0, in: WC, draw: counterCard({ label: "WAYMO'S OWN NUMBERS", to: 95, suf: '%', at: 97.6 - 97.6 + .1, dur: .9, px: 240, y: .35,
      sub: 'fewer serious-injury crashes', subAt: 98.3 - 97.6, sub2: 'ABOUT 20x FEWER', sub2At: 104.5 - 97.6 }) },
    face(106.0, 108.8, { in: W }),
    { kind: '2d', t0: 108.8, t1: 113.6, in: WC, draw: listCard({ title: 'THE CATCH', y: .25, gap: 225, items: [
      { t: 108.9 - 108.8, text: 'SUNNY PLACES', px: 70 }, { t: 110.2 - 108.8, text: 'NO RAIN', px: 70 },
      { t: 111.1 - 108.8, text: 'MOSTLY DAYTIME', px: 70, sub: 'so far, so good' }] }) },
  ],
  lockups: [],
  sfx: [
    { n: 'impact_big', t: 2.0, g: .2, align: 'start', max: 1.1 },
    tick(14.3), tick(18.6), tick(19.5), tick(26.8), tick(28.7), tick(31.2),
    { n: 'impact_big', t: 49.5, g: .16, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 64.3, g: .18, align: 'start', max: 1.1 },
    tick(81.0), tick(84.9), tick(89.4),
    { n: 'impact_big', t: 98.5, g: .2, align: 'start', max: 1.1 },
    tick(108.9), tick(110.2), tick(111.1),
  ],
});
