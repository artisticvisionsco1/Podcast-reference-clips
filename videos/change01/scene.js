// change01: Michael Cembalest (JP Morgan) on DOAC: "Humans were not built to absorb change this quickly." The US went from
// 30-35% of people in agriculture to ~2.5-3%, but over decades; AI is moving far faster. Steven: a spiritual crisis
// (uncertainty, grief, AI relationships, working more). Cembalest: those moments breed suspicion, distrust and social
// experiments that don't work so well. DOAC context boxes (36.1-51.3, 94.3-102.6) are covered by cards.
import { listCard, wordCard, counterCard, barsCard, hookOverlay } from '/web/cards2d.js';
const face = (t0, t1, o = {}) => ({ kind: 'face', t0, t1, src: t0, zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 }, in: o.in ?? { type: 'zoomin', dur: .3 }, ...o });
const W = { type: 'whip', dur: .35 }, WC = { type: 'whip', dur: .4 };
const tick = t => ({ n: 'es_tick_glass', t, g: .12, align: 'start', max: .5 });
const hit = (t, g = .18) => ({ n: 'impact_big', t, g, align: 'start', max: 1.1 });
export default async () => ({
  duration: 123.5, faceFps: 24, vignette: .38, leak: .3, grain: 0, cardFx: 2, captions: 'lockup', punchToggle: true, autoPunch: true, handheld: 1,
  keywords: ['humans', 'absorb', 'change', 'quickly', 'ai', 'agriculture', 'decades', 'nervous', 'speed', 'crisis', 'grief', 'addicted', 'suspicion', 'distrust', 'history'],
  joins: [4.042],
  shots: [
    face(0, 4.042, { in: null, overlay: hookOverlay(['Is AI moving', 'TOO FAST FOR HUMANS?'], 3.95, { key: 1, big: 3.0, pill: 'FARMS TOOK DECADES. AI TAKES YEARS' }) }),
    face(4.042, 13.0, { in: W }),
    { kind: '2d', t0: 13.0, t1: 19.7, in: WC, draw: listCard({ title: 'AI ON THIS PODCAST', y: .26, gap: 230, items: [
      { t: .15, text: 'FIRST 3 YEARS: NOBODY SAID IT', px: 56 },
      { t: 15.94 - 13.0, text: 'NOW: EVERY DAY, EVERYWHERE', px: 58 }] }) },
    face(19.7, 32.0, { in: W }),
    { kind: '2d', t0: 32.0, t1: 38.6, in: WC, draw: barsCard({ title: 'AMERICANS WORKING ON FARMS', y: .22, bars: [
      { label: 'THEN', v: .35, t: 33.14 - 32.0, note: '30-35%' },
      { label: 'NOW', v: .03, t: 36.94 - 32.0, note: '~2.5-3%', hot: true }] }) },
    { kind: '2d', t0: 38.6, t1: 51.6, in: WC, draw: wordCard({ y: .36, title: 'THAT SHIFT TOOK', word: 'DECADES', at: 39.32 - 38.6, px: 200,
      sub: 'as farms got electrified', subAt: 40.9 - 38.6, pill: "AI: HE'S NERVOUS ABOUT THE SPEED", pillAt: 48.0 - 38.6 }) },
    face(51.6, 58.7, { in: W }),
    { kind: '2d', t0: 58.7, t1: 65.0, in: WC, draw: counterCard({ label: 'A MATH PROBLEM UNSOLVED FOR', to: 150, suf: ' YEARS', at: 59.56 - 58.7, dur: .9, px: 190, y: .36,
      sub: 'cracked this week, Steven says', subAt: 60.6 - 58.7 }) },
    face(65.0, 71.5, { in: W }),
    { kind: '2d', t0: 71.5, t1: 78.4, in: WC, draw: wordCard({ y: .36, title: 'STEVEN SEES A', word: 'SPIRITUAL CRISIS', at: 71.94 - 71.5, px: 130,
      sub: 'and maybe we\'re at the start of it', subAt: 75.4 - 71.5 }) },
    face(78.4, 83.4, { in: W }),
    { kind: '2d', t0: 83.4, t1: 103.6, in: WC, draw: listCard({ title: 'WHAT PEOPLE ARE FEELING', y: .22, gap: 200, items: [
      { t: 83.74 - 83.4, text: 'GREAT UNCERTAINTY', px: 66 }, { t: 88.86 - 83.4, text: 'GRIEF', px: 70 },
      { t: 91.7 - 83.4, text: 'HOOKED ON AI RELATIONSHIPS', px: 56 }, { t: 99.38 - 83.4, text: 'WORKING EVEN MORE', px: 64, sub: '"like the slot machine"' }] }) },
    face(103.6, 113.4, { in: W }),
    { kind: '2d', t0: 113.4, t1: 123.5, in: WC, draw: listCard({ title: 'WHAT FAST CHANGE BREEDS', y: .24, gap: 220, items: [
      { t: 116.74 - 113.4, text: 'SUSPICION', px: 74 }, { t: 118.1 - 113.4, text: 'DISTRUST', px: 74 },
      { t: 120.0 - 113.4, text: 'FAILED SOCIAL EXPERIMENTS', px: 58, sub: '"not precursors to great moments in history"' }] }) },
  ],
  lockups: [],
  sfx: [
    hit(1.6, .2), tick(13.15), tick(15.94),
    hit(33.2, .16), hit(37.0), hit(39.4, .16),
    hit(59.6, .16), hit(72.0, .16),
    tick(83.74), tick(88.86), tick(91.7), tick(99.38),
    tick(116.74), tick(118.1), tick(120.0),
  ],
});
