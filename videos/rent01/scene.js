// rent01: Michael Cembalest (JP Morgan) on DOAC — "why not just the Mamdani approach?" NYC's 2019 rent-cap law vs the
// numbers: a $150k renovation takes a landlord 23-27 years to earn back, so building improvements fell off a cliff.
// DOAC context boxes (clip 1.25-10.5 and 87.75-100.5) are hidden: framed face layout, then a card.
import { listCard, wordCard, counterCard, barsCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 130.8, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['socialism', 'mamdani', 'numbers', 'capped', 'landlord', 'dilapidated', 'payback', 'cliff', 'supply', 'demand', 'unclear', 'tenants'],
  joins: [1.75, 6.625],
  shots: [
    face(0, 10.6, { in: null, framed: { crop: .58, y: .17 }, overlay: hookOverlay(['Why not just try', 'SOCIALISM?'], 10.5, { key: 1, big: 3.4, pill: 'WHAT RENT CAPS DID TO NEW YORK' }) }),
    face(10.6, 19.0, { in: W }),
    { kind: '2d', t0: 19.0, t1: 27.2, in: WC, draw: wordCard({ y: .36, title: 'NEW YORK CITY PASSED A RULE', word: '2019', at: 20.1 - 19 - .15, px: 220,
      sub: 'capping rent increases', subAt: 24.7 - 19 }) },
    face(27.2, 41.8, { in: W }),
    { kind: '2d', t0: 41.8, t1: 49.0, in: WC, draw: listCard({ title: 'ONE OLD NYC APARTMENT', y: .25, gap: 225, items: [
      { t: 42.0 - 41.8, text: 'NEW BATHROOM', px: 70 }, { t: 43.1 - 41.8, text: 'NEW KITCHEN', px: 70 },
      { t: 45.7 - 41.8, text: 'OLD & DILAPIDATED', px: 64, sub: 'really in rotten shape' }] }) },
    { kind: '2d', t0: 49.0, t1: 55.0, in: { type: 'zoomin', dur: .3 }, draw: counterCard({ label: 'TO MAKE IT HABITABLE', pre: '$', to: 150000, at: 50.1 - 49, dur: 1.1, px: 210, y: .35,
      sub: 'of improvements', subAt: 51.8 - 49 }) },
    face(55.0, 62.6, { in: W }),
    { kind: '2d', t0: 62.6, t1: 68.8, in: WC, draw: wordCard({ y: .36, title: 'TO EARN THAT BACK', word: '23-27 YEARS', at: 64.1 - 62.6, px: 170,
      sub: 'with rent increases capped', subAt: 65.6 - 62.6 }) },
    { kind: '2d', t0: 68.8, t1: 77.3, in: { type: 'zoomin', dur: .3 }, draw: barsCard({ title: 'NYC APARTMENT IMPROVEMENTS', y: .16, bars: [
      { label: 'BEFORE 2019', v: .92, t: 69.8 - 68.8 }, { label: 'AFTER THE 2019 BILL', v: .1, t: 73.2 - 68.8, hot: true, note: 'fell off a cliff' }] }) },
    face(77.3, 87.6, { in: W }),
    { kind: '2d', t0: 87.6, t1: 100.6, in: WC, draw: listCard({ title: 'WHAT HE SEES HAPPENING', y: .25, gap: 235, items: [
      { t: 90.7 - 87.6, text: 'NOT THE IMPACT THEY HOPED', px: 54 },
      { t: 97.5 - 87.6, text: 'BUILDINGS STAY DILAPIDATED', px: 54 },
      { t: 99.3 - 87.6, text: "LANDLORDS DON'T INVEST", px: 56 }] }) },
    face(100.6, 111.6, { in: W }),
    { kind: '2d', t0: 111.6, t1: 118.8, in: WC, draw: wordCard({ y: .36, title: 'WHO PAYS TO FIX THEM?', word: 'UNCLEAR', at: 113.8 - 111.6, px: 190,
      sub: 'seized, then gifted to tenants', subAt: .3 }) },
    face(118.8, 126.8, { in: W }),
    { kind: '2d', t0: 126.8, t1: 130.8, in: WC, draw: wordCard({ y: .36, title: 'THE REAL FIX FOR NEW YORK', word: 'MORE SUPPLY', at: 129.9 - 126.8, px: 170,
      pill: "TAKEAWAY: CAPS DON'T BUILD HOMES", pillAt: .4 }) },
  ],
  lockups: [],
  sfx: [
    { n: 'impact_big', t: 1.9, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 50.1, g: .18, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 64.1, g: .18, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 129.9, g: .2, align: 'start', max: 1.1 },
  ],
});
