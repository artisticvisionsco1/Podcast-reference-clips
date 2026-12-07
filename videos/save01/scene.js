// save01: Michael Cembalest (JP Morgan) on The Diary Of A CEO — the AI-only portfolio era is over, diversify; the
// default 3% 401(k) auto-enrollment + 1.5% match is only enough if nothing goes wrong. Save 5-7% of pre-tax pay.
// Takeaway (live calculator, illustrative math: $60k pay, 35 years, 6%/yr): 4.5% total -> ~$301k, 8.5% -> ~$568k.
import { listCard, wordCard, counterCard, calcCard, iconed, bannerOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.04, to: 1.1 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
export default async () => ({
  duration: 135.417, faceFps: 24, vignette: .38, leak: .3, grain: 8, cardFx: true,
  joins: [6.9167],
  shots: [
    face(0, 6.9167, { in: null, punch: [{ t: .74, s: 1.08 }, { t: 4.44, s: 1.1 }], overlay: bannerOverlay("3% WON'T BE ENOUGH", 6.8) }),
    face(6.9167, 15.6, { in: W, punch: [{ t: 11.32 - 6.9167, s: 1.08 }] }),
    { kind: '2d', t0: 15.6, t1: 23.3, in: WC, draw: iconed(wordCard({ title: 'AN AI-ONLY PORTFOLIO', word: 'ERA OVER', at: 18.02 - 15.6, px: 150,
      sub: 'it worked from 2023 to the end of 2025', subAt: 21.32 - 15.6 }), { n: 'ai', at: .3, y: .66, s: 2.0 }) },
    face(23.3, 33.4, { in: W, punch: [{ t: 25.16 - 23.3, s: 1.08 }, { t: 29.4 - 23.3, s: 1.1 }] }),
    { kind: '2d', t0: 33.4, t1: 44.5, in: WC, draw: listCard({ title: 'HIS VIEW NOW', y: .2, gap: 210, items: [
      { t: 34.42 - 33.4, text: 'GO MORE DIVERSIFIED', px: 62 },
      { t: 41.28 - 33.4, text: 'KEEP SOME IN STOCKS', px: 62, sub: 'the long-term benefit has not changed' },
      { t: 43.92 - 33.4, text: 'EXPECT BIGGER SWINGS', px: 62 }] }) },
    face(44.5, 59.2, { in: W, punch: [{ t: 47.32 - 44.5, s: 1.08 }, { t: 52.46 - 44.5, s: 1.08 }, { t: 56.14 - 44.5, s: 1.08 }] }),
    { kind: '2d', t0: 59.2, t1: 66.9, in: WC, draw: counterCard({ label: 'DEFAULT 401(K) AUTO-ENROLLMENT', to: 3, suf: '%', px: 240, at: 61.2 - 59.2, dur: .8,
      sub: 'of your income, off the top', subAt: 62.76 - 59.2, sub2: 'the most common default in the US', sub2At: 65.2 - 59.2 }) },
    face(66.9, 76.0, { in: W, punch: [{ t: 68.26 - 66.9, s: 1.1 }, { t: 74.26 - 66.9, s: 1.08 }] }),
    { kind: '2d', t0: 76.0, t1: 84.4, in: WC, draw: listCard({ title: 'THE USUAL SETUP', y: .2, gap: 220, items: [
      { t: 76.76 - 76.0, text: 'YOU PUT IN 3%', px: 66 },
      { t: 79.06 - 76.0, text: 'COMPANY ADDS 1.5%', px: 64, sub: 'they match half of what you put in' },
      { t: 83.2 - 76.0, text: '= 4.5% A YEAR', px: 70 }] }) },
    face(84.4, 89.8, { in: W, punch: [{ t: 86.24 - 84.4, s: 1.1 }] }),
    { kind: '2d', t0: 89.8, t1: 98.3, in: WC, draw: listCard({ title: 'IF SOMETHING GOES WRONG', y: .2, gap: 190, check: false, items: [
      { t: 90.06 - 89.8, text: "ALZHEIMER'S", px: 64 }, { t: 91.08 - 89.8, text: 'A DIVORCE', px: 64 },
      { t: 92.4 - 89.8, text: 'A WAYWARD CHILD', px: 64 }, { t: 93.82 - 89.8, text: 'A CAR ACCIDENT', px: 64 }] }) },
    face(98.3, 106.4, { in: W, punch: [{ t: 99.98 - 98.3, s: 1.08 }, { t: 103.68 - 98.3, s: 1.1 }] }),
    { kind: '2d', t0: 106.4, t1: 120.4, in: WC, draw: calcCard({ title: 'SAME $60K SALARY, 35 YEARS', sub: 'illustrative: 6% a year growth', at: .4, dur: 4.5, years: 35,
      rows: [{ label: '3% + 1.5% MATCH', pot: 300868 }, { label: '7% + 1.5% MATCH', pot: 568294, hot: true, t: 113.72 - 106.4 - .4 }],
      pill: 'NEARLY DOUBLE', pillAt: 118.3 - 106.4 }) },
    face(120.4, 129.0, { in: W, punch: [{ t: 121.3 - 120.4, s: 1.1 }, { t: 126.32 - 120.4, s: 1.08 }] }),
    { kind: '2d', t0: 129.0, t1: 135.417, in: WC, draw: listCard({ title: 'DO THIS TODAY', y: .2, gap: 230, items: [
      { t: 130.92 - 129.0, text: 'LIVE ON 93% OF YOUR PAY', px: 56, sub: 'not 95%' },
      { t: 133.4 - 129.0, text: 'RAISE 3% TO 5-7%', px: 64, sub: 'in your 401(k) settings' }] }) },
  ],
  lockups: [
    { t0: 0, t1: 3.15, lines: [[{ w: 'a 3% savings rate', k: 's', at: .74 }], [{ w: 'with a 1.5% match', k: 'bo', at: 3.22 }]] },
    { t0: 3.2, t1: 6.9167, lines: [[{ w: "won't be enough money", k: 'hl', at: 4.44 }], [{ w: 'in retirement', k: 's', at: 5.34 }]] },
    { t0: 6.97, t1: 11.2, lines: [[{ w: 'for the average person', k: 's', at: 7.2 }], [{ w: 'listening', k: 'bo', at: 7.74 }]] },
    { t0: 11.25, t1: 15.6, lines: [[{ w: '$10,000 saved up', k: 'sc', at: 11.32 }], [{ w: 'what do you do with it?', k: 's', at: 14.3 }]] },
    { t0: 23.35, t1: 29.0, lines: [[{ w: 'build a portfolio', k: 's', at: 24.06 }], [{ w: 'of AI only', k: 'bo', at: 25.16 }]] },
    { t0: 29.05, t1: 33.4, lines: [[{ w: "that cycle's done", k: 'hl', at: 29.4 }], [{ w: 'more headwinds', k: 's', at: 31.22 }]] },
    { t0: 44.55, t1: 48.9, lines: [[{ w: "it's not just", k: 's', at: 46.52 }], [{ w: 'about investing', k: 'bo', at: 47.32 }]] },
    { t0: 48.95, t1: 53.5, lines: [[{ w: 'the average person', k: 's', at: 49.78 }], [{ w: 'listening to this', k: 'bo', at: 50.84 }]] },
    { t0: 53.55, t1: 59.2, lines: [[{ w: 'works for a company', k: 's', at: 53.96 }], [{ w: 'in the US', k: 'bo', at: 56.14 }]] },
    { t0: 66.95, t1: 71.3, lines: [[{ w: 'we did this', k: 's', at: 67.26 }], [{ w: 'massive study', k: 'hl', at: 68.26 }]] },
    { t0: 71.35, t1: 76.0, lines: [[{ w: 'years of data', k: 's', at: 71.72 }], [{ w: 'from our clients', k: 'bo', at: 74.12 }]] },
    { t0: 84.45, t1: 89.8, lines: [[{ w: "you'll be okay", k: 's', at: 84.58 }], [{ w: 'if nothing goes wrong', k: 'hl', at: 86.24 }]] },
    { t0: 98.35, t1: 103.6, lines: [[{ w: 'a 3% savings rate', k: 's', at: 99.98 }], [{ w: 'with a 1.5% match', k: 'bo', at: 102.48 }]] },
    { t0: 103.65, t1: 106.4, lines: [[{ w: "won't be enough", k: 'hl', at: 103.68 }]] },
    { t0: 120.45, t1: 124.0, lines: [[{ w: 'that takes', k: 's', at: 120.9 }], [{ w: 'discipline', k: 'hl', at: 121.3 }]] },
    { t0: 124.05, t1: 129.0, lines: [[{ w: 'living on your own', k: 's', at: 124.44 }], [{ w: 'acclimate yourself', k: 'bo', at: 126.32 }]] },
  ],
  sfx: [
    { n: 'impact_big', t: .74, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 61.2, g: .2, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 118.3, g: .22, align: 'start', max: 1.1 },
    { n: 'impact_big', t: 130.92, g: .2, align: 'start', max: 1.1 },
  ],
});
