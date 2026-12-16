// supply01: Professor Jiang on DOAC: "The North might lose access to fancy wireless smartphones. The South will face
// famine." Supply chains work both ways: China makes ~70% of silicon and rare earths but imports helium to cool its
// chip fabs; Spruce Pine, North Carolina controls ~90% of high-quality quartz; the North makes most fertilizer and
// ammonia, the South imports it. Full-screen map inserts (clip 13.3-17.0, 35.8-39.3, 53.0-56.5, 77.3-83.8,
// 105.3-115.0, 122.5-132.3, 141.3-147.8) are covered by cards (noBreaks); the hook uses a back-view shot of him at the
// screen (src 27.5) because its own frames are a map insert.
import { listCard, wordCard, flowCard, counterCard, gaugeCard, typeHook } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const card = (t0, t1, draw, o = {}) => ({ kind: '2d', t0, t1, in: WC, draw, ...o });
let hn = 0; const tick = t => ({ n: 'ov_tick1', t, g: .22, align: 'start', max: .2 });
const hit = (t, g = .18) => ({ n: `ov_hit${(hn++ % 3) + 1}`, t, g: g * 1.15, align: 'start', max: 1.6 });
const NB = { noBreaks: true };
export default async () => ({
  duration: 150.042, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 3, cardBreaks: 4.5, sfx3: true, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['smartphones', 'famine', 'china', 'elements', 'silicon', 'rare', 'earths', '70%', 'both', 'helium', 'cools', 'monopoly', 'quartz', '90%', 'spruce', 'trading', 'progress', 'food', 'north', 'south', 'fertilizer', 'ammonia'],
  joins: [6.75],
  shots: [
    face(0, 6.75, { in: null, src: 27.5, overlay: typeHook('What happens if global trade stops?', 6.7) }),
    face(6.75, 12.0, { in: W }),
    card(12.0, 21.6, gaugeCard({ title: "CHINA'S SHARE OF THE WORLD", sub: 'production', items: [
      { label: 'SILICON', v: .7, txt: '70%', at: 2.23 }, { label: 'RARE EARTHS', v: .7, txt: '70%', at: 8.75 }] }), NB),
    face(21.6, 25.2, { in: W }),
    card(25.2, 33.6, flowCard({ title: 'IT WORKS BOTH WAYS', nodes: [
      { id: 'cn', label: 'CHINA', x: .18, y: .3, at: .2, hot: true },
      { id: 'w', label: 'WORLD', x: .82, y: .3, at: .4 }],
      links: [{ a: 'cn', b: 'w', at: 2.57, pk: 'SILICON', bend: -.35 }, { a: 'w', b: 'cn', at: 7.61, pk: 'HELIUM', bend: -.35, hot: true }],
      pill: 'CHINA NEEDS HELIUM', pillAt: 7.61, pillY: .6 })),
    card(33.6, 40.2, wordCard({ y: .34, title: 'TO MAKE CHIPS, CHINA MUST IMPORT', word: 'HELIUM', at: .2, px: 200, sub: 'it cools the semiconductors', subAt: 5.9 }), { ...NB, in: W }),
    face(40.2, 48.9, { in: W }),
    card(48.9, 58.5, flowCard({ title: 'THE OTHER MONOPOLY', nodes: [
      { id: 'cn', label: 'CHINA', x: .18, y: .26, at: 4.27, sub: 'RARE EARTHS' },
      { id: 'us', label: 'USA', x: .82, y: .26, at: 6.17, sub: 'QUARTZ', hot: true }],
      links: [{ a: 'us', b: 'cn', at: 6.4, pk: 'QUARTZ', bend: -.35 }, { a: 'cn', b: 'us', at: 6.7, pk: 'REE', bend: -.35 }],
      pill: 'SPRUCE PINE, NORTH CAROLINA', pillAt: 7.99, pillY: .56 }), NB),
    face(58.5, 66.3, { in: W }),
    card(66.3, 76.5, counterCard({ label: 'SPRUCE PINE CONTROLS ABOUT', to: 90, suf: '%', at: 2.21, dur: .8, px: 230, y: .32, sub: "of the world's high-quality quartz", subAt: 3.7, sub2: 'NEEDED TO MAKE SILICON', sub2At: 7.23 })),
    card(76.5, 84.0, wordCard({ y: .34, title: 'IF NATIONS STOP TRADING, TECH WOULD', word: 'CEASE TO PROGRESS', at: 5.69, px: 120, sub: 'chips need both sides', subAt: 1.6 }), { ...NB, in: W }),
    face(84.0, 90.9, { in: W }),
    card(90.9, 95.3, wordCard({ y: .34, title: 'NOT JUST CHIPS:', word: 'FOOD', at: .2, px: 220, sub: 'depends on the global supply chain', subAt: 2.9 })),
    face(95.3, 100.6, { in: W }),
    card(100.6, 109.0, wordCard({ y: .34, title: "THE NORTH PRODUCES MOST OF THE WORLD'S", word: 'FERTILIZER', at: 6.83, px: 150, sub: 'stark contrast: North vs South', subAt: .6 }), NB),
    card(109.0, 119.0, flowCard({ title: 'THE SOUTH IMPORTS IT', nodes: [
      { id: 'n', label: 'THE NORTH', x: .5, y: .15, at: .2, hot: true, r: 100 },
      { id: 'af', label: 'AFRICA', x: .18, y: .46, at: 2.69 },
      { id: 'me', label: 'MID EAST', x: .5, y: .52, at: 3.85 },
      { id: 'sa', label: 'S. AMERICA', x: .82, y: .46, at: 5.29, r: 92 }],
      links: [{ a: 'n', b: 'af', at: 6.23, pk: 'NPK' }, { a: 'n', b: 'me', at: 6.4, pk: 'NPK' }, { a: 'n', b: 'sa', at: 6.6, pk: 'NPK', bend: -.2 }] }), { ...NB, in: W }),
    card(119.0, 125.0, wordCard({ y: .34, title: 'THE KEY INGREDIENT OF FERTILIZER', word: 'AMMONIA', at: 1.45, px: 190, sub: 'made in big production plants', subAt: 6.4 }), { ...NB, in: W }),
    card(125.0, 132.6, listCard({ title: 'MOST AMMONIA PLANTS ARE IN THE NORTH', y: .17, items: [
      { text: 'CANADA', t: 3.35 }, { text: 'UNITED STATES', t: 3.83 }, { text: 'EUROPE', t: 4.85 }, { text: 'CHINA', t: 5.53 }, { text: 'RUSSIA', t: 6.45 }] }), { ...NB, in: W }),
    face(132.6, 138.8, { in: W }),
    card(138.8, 150.042, listCard({ title: 'WHEN SUPPLY CHAINS BREAK DOWN', y: .2, items: [
      { text: 'THE NORTH: NO FANCY PHONES', t: 4.75 }, { text: 'THE SOUTH: FAMINE', t: 9.47 }] }), { ...NB, in: W }),
  ],
  lockups: [],
  sfx: [
    hit(14.2), hit(20.7, .14), tick(27.8), hit(32.8, .14), hit(33.8), tick(39.5), tick(53.2), hit(55.1), tick(56.9),
    hit(68.5), tick(70.0), tick(73.5), hit(82.2), hit(91.1), tick(101.2), hit(107.4), tick(111.7), tick(112.9), tick(114.3), hit(115.2, .14),
    hit(120.5), tick(128.4), tick(128.8), tick(129.9), tick(130.5), tick(131.5), hit(143.6), hit(148.3),
  ],
});
