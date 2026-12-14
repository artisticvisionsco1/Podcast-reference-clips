// dollar01: Professor Jiang on DOAC: how the petrodollar system was built. 1945: the US makes goods for a destroyed
// Europe and Japan and lends them the dollars to buy them (pay back in gold); the US becomes a debtor nation; 1971
// Nixon unpegs the dollar from gold and has to create demand: Saudi oil only in dollars, China's goods in dollars,
// Japan's savings into US treasuries (Plaza Accord). "The US dollar is a contract. It's a promise."
// DOAC map graphics at clip 3.25-36.5, 38.5-46.5, 77.5-91.5, 95.5-117.5 are covered by cards (noBreaks).
import { listCard, wordCard, flowCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const NB = { noBreaks: true };
export default async () => ({
  duration: 142.583, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['contract', 'promise', 'promises', '1945', 'dominant', 'destroyed', 'gold', 'complacent', 'debtor', '1971', 'nixon', 'value', 'demand', 'petrodollar', 'oil', 'dollars', 'china', 'japan', 'treasuries', 'savings'],
  joins: [3.25],
  shots: [
    face(0, 3.25, { in: null, overlay: typeHook('What really backs the US dollar?', 3.15) }),
    card(3.25, 10.0, wordCard({ y: .34, title: 'THE END OF WORLD WAR II', word: '1945', at: 1.05, px: 210, sub: 'and the US is dominant', subAt: 6.0 }), NB),
    card(10.0, 20.9, flowCard({ title: 'THE US MAKES, THE WORLD BUYS', nodes: [
      { id: 'us', label: 'USA', x: .5, y: .2, at: .1, hot: true, sub: 'FACTORIES' },
      { id: 'eu', label: 'EUROPE', x: .2, y: .44, at: 6.0, sub: 'DESTROYED' },
      { id: 'jp', label: 'JAPAN', x: .8, y: .44, at: 7.28, sub: 'DESTROYED' }],
      links: [{ a: 'us', b: 'eu', at: 6.3, pk: 'GOODS' }, { a: 'us', b: 'jp', at: 7.55, pk: 'GOODS', bend: -.22 }],
      pill: 'IT MANUFACTURES THE GOODS', pillAt: 2.9 }), NB),
    card(20.9, 36.6, flowCard({ title: '"WE\'LL LEND YOU THE DOLLARS"', nodes: [
      { id: 'us', label: 'USA', x: .5, y: .2, at: .1, hot: true },
      { id: 'eu', label: 'EUROPE', x: .2, y: .44, at: .2 },
      { id: 'jp', label: 'JAPAN', x: .8, y: .44, at: .3 }],
      links: [{ a: 'us', b: 'eu', at: 2.5, pk: '$' }, { a: 'us', b: 'jp', at: 2.7, pk: '$', bend: -.22 },
        { a: 'eu', b: 'us', at: 12.06, pk: 'GOLD', n: 2 }, { a: 'jp', b: 'us', at: 12.3, pk: 'GOLD', bend: .22, n: 2 }],
      pill: 'THE PROMISE: PAY BACK IN GOLD', pillAt: 10.94 }), NB),
    face(36.6, 38.5, { in: W }),
    card(38.5, 46.6, wordCard({ y: .34, title: 'THE US WENT FROM A CREDIT NATION TO A', word: 'DEBTOR NATION', at: 4.32, px: 150, sub: "spending money it shouldn't have", subAt: 5.2 }), NB),
    face(46.6, 49.0, { in: W }),
    card(49.0, 55.6, wordCard({ y: .34, title: '1971: NIXON UNPEGS THE DOLLAR FROM', word: 'GOLD', at: 4.46, px: 210, sub: '"the Nixon shock"', subAt: 5.3 })),
    face(55.6, 60.5, { in: W }),
    card(60.5, 68.5, wordCard({ y: .34, title: 'SO WHAT IS A DOLLAR WORTH NOW?', word: 'CREATE DEMAND', at: 5.18, px: 140, sub: 'Nixon had to make the world need dollars', subAt: 6.0 })),
    face(68.5, 77.0, { in: W }),
    card(77.0, 92.4, flowCard({ title: 'STEP 1: THE PETRODOLLAR', nodes: [
      { id: 'sa', label: 'SAUDI ARABIA', x: .3, y: .2, at: 1.84, hot: true, r: 110 },
      { id: 'gulf', label: 'GULF STATES', x: .78, y: .22, at: 4.6, r: 86 },
      { id: 'w', label: 'THE WORLD', x: .5, y: .5, at: 2.0, sub: 'EVERY BUYER' }],
      links: [{ a: 'sa', b: 'w', at: 7.7, pk: 'OIL', label: 'ONLY IN US $', hot: true }, { a: 'gulf', b: 'w', at: 7.9, pk: 'OIL', bend: -.22 },
        { a: 'w', b: 'sa', at: 9.64, pk: '$', n: 4 }],
      pill: 'WANT OIL? YOU NEED DOLLARS', pillAt: 14.14, pillY: .64 }), NB),
    face(92.4, 95.3, { in: W }),
    card(95.3, 104.0, flowCard({ title: 'STEP 2: CHINA, LATE 70s-80s', nodes: [
      { id: 'cn', label: 'CHINA', x: .5, y: .2, at: .05, hot: true },
      { id: 'w', label: 'THE WORLD', x: .5, y: .5, at: .3 }],
      links: [{ a: 'cn', b: 'w', at: 3.34, pk: 'GOODS', label: 'CHEAP GOODS' }, { a: 'w', b: 'cn', at: 6.46, pk: '$', n: 4 }],
      pill: 'PAY IN US DOLLARS', pillAt: 6.6, pillY: .64 }), NB),
    card(104.0, 117.7, flowCard({ title: 'STEP 3: MID-80s, THE PLAZA ACCORD', nodes: [
      { id: 'us', label: 'USA', x: .8, y: .3, at: .2, sub: 'TREASURIES' },
      { id: 'jp', label: 'JAPAN', x: .2, y: .3, at: 3.86, hot: true }],
      links: [{ a: 'jp', b: 'us', at: 9.06, pk: '$', label: 'ALL ITS SAVINGS', n: 4, bend: .3 }],
      pill: 'BUYS US TREASURIES', pillAt: 12.04, pillY: .5 }), { ...NB, in: W }),
    face(117.7, 127.0, { in: W }),
    card(127.0, 139.0, listCard({ title: "IT'S ALL BASED ON PROMISES", y: .17, items: [
      { text: 'US DOLLAR = A CONTRACT', t: 1.4 }, { text: 'CHINA PROMISES GOODS', t: 4.38 }, { text: 'SAUDI ARABIA PROMISES OIL', t: 8.72 }] })),
    face(139.0, 142.583, { in: W }),
  ],
  lockups: [],
  sfx: [
    hit(4.3), tick(16.0), tick(17.3), hit(23.4), tick(31.9), hit(33.0, .14), hit(42.8), tick(45.3), hit(53.5), hit(65.7, .14),
    hit(78.8), tick(81.6), hit(84.7, .14), tick(91.1), hit(95.4), tick(98.6), hit(101.8, .14), hit(107.9), tick(113.1), hit(116.0),
    tick(128.4), tick(131.4), tick(135.7),
  ],
});
