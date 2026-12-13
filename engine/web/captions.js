// Word-by-word captions (owner 2026-12-09: every spoken word gets a caption). This account only.
// Words come from videos/<v>/words.json [{w,s,e}]. Shown in short chunks (1-3 words); the word being spoken pops
// in amber; keywords (scene.keywords + the words of old-style lockups marked hl/bo/sc/b) are drawn a bit larger.
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eOut = k => 1 - Math.pow(1 - clamp(k), 3);
const eBack = k => { k = clamp(k); const c = 1.8; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const norm = w => w.toLowerCase().replace(/[^a-z0-9%$]/g, '');

export function buildChunks(words, o = {}) {
  // merge tokens the ASR split off ("-taking", "%", "'s")
  const ws = [];
  for (const x of words) {
    const w = String(x.w).trim(); if (!w) continue;
    if (ws.length && /^[-%']/.test(w) && x.s - ws[ws.length - 1].e < .5) { const p = ws[ws.length - 1]; p.w += w; p.e = x.e; continue; }
    ws.push({ w, s: x.s + (o.shift ?? 0), e: x.e + (o.shift ?? 0) });
  }
  const maxW = o.maxWords ?? 3, maxC = o.maxChars ?? 17, chunks = []; let cur = [];
  const flush = () => { if (cur.length) chunks.push(cur); cur = []; };
  for (let i = 0; i < ws.length; i++) {
    const x = ws[i], prev = cur[cur.length - 1];
    const len = cur.reduce((a, y) => a + y.w.length + 1, 0) + x.w.length;
    if (cur.length && (cur.length >= maxW || len > maxC || x.s - prev.e > .45 || /[.?!,;:]$/.test(prev.w))) flush();
    cur.push(x);
  }
  flush();
  return chunks.map((c, i) => {
    const nx = chunks[i + 1];
    const t0 = c[0].s - .06, end = c[c.length - 1].e + .3;
    return { words: c, t0, t1: nx ? Math.min(Math.max(end, c[c.length - 1].e + .05), nx[0].s - .06) : end };
  });
}

export function keywordSet(SC) {
  const set = new Set((SC.keywords || []).map(norm));
  for (const L of SC.lockups || []) for (const r of L.lines.flat()) if (['hl', 'bo', 'sc', 'b'].includes(r.k)) for (const w of String(r.w).split(/\s+/)) {
    const n = norm(w); if (n.length > 3 && !STOP.has(n)) set.add(n);
  }
  return set;
}
const STOP = new Set(['that', 'this', 'with', 'from', 'they', 'their', 'there', 'have', 'what', 'when', 'into', 'about', 'were', 'than', 'your', 'some', 'been', 'just', 'like', 'them', 'then', 'will', 'would', 'could']);

let mctx;
export function drawCaptions(ctx, t, chunks, kw, { W, H, y }) {
  const c = chunks.find(ch => t >= ch.t0 && t < ch.t1); if (!c) return;
  if (!mctx) mctx = document.createElement('canvas').getContext('2d');
  const PX = 80, gap = 30;
  const items = c.words.map(x => {
    const key = kw.has(norm(x.w)); const txt = x.w.replace(/[,;:]$/, '').replace(/\.$/, '').toUpperCase();
    const px = PX * (key ? 1.14 : 1); mctx.font = `800 ${px}px Pop`;
    return { x, key, txt, px, w: mctx.measureText(txt).width };
  });
  let total = items.reduce((a, it) => a + it.w, 0) + gap * (items.length - 1);
  const maxW = W * .8, fit = Math.min(1, maxW / total); total *= fit;
  const kin = eBack((t - c.t0) / .16), a = clamp((t - c.t0) / .08);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, y); ctx.scale(fit * (.86 + .14 * kin), fit * (.86 + .14 * kin)); ctx.translate(-W / 2, -y);
  let x = W / 2 - total / fit / 2;
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  for (let i = 0; i < items.length; i++) {
    const it = items[i], nx = items[i + 1];
    const active = t >= it.x.s - .04 && (nx ? t < nx.x.s - .04 : true);
    const said = t >= it.x.s - .04;
    const pop = active ? 1 + .07 * (1 - eOut((t - it.x.s) / .2)) + .03 : 1;
    ctx.save(); ctx.translate(x + it.w / 2, y - it.px * .32); ctx.scale(pop, pop); ctx.translate(-(x + it.w / 2), -(y - it.px * .32));
    ctx.font = `800 ${it.px}px Pop`;
    // dark outline + soft shadow for readability over any shot
    ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 22; ctx.shadowOffsetY = 6;
    ctx.lineWidth = 14; ctx.strokeStyle = 'rgba(10,6,2,.92)'; ctx.strokeText(it.txt, x, y);
    ctx.shadowColor = 'transparent';
    if (active) {
      const g = ctx.createLinearGradient(0, y - it.px * .8, 0, y + it.px * .1); g.addColorStop(0, '#ffe7a0'); g.addColorStop(.45, '#ffb238'); g.addColorStop(1, '#ff7a10');
      ctx.save(); ctx.shadowColor = 'rgba(255,106,0,.85)'; ctx.shadowBlur = 30; ctx.fillStyle = g; ctx.fillText(it.txt, x, y); ctx.restore();
    } else {
      ctx.fillStyle = it.key ? '#ffd49a' : (said ? '#fffaf2' : 'rgba(255,250,242,.82)'); ctx.fillText(it.txt, x, y);
    }
    ctx.restore();
    x += it.w + gap;
  }
  ctx.restore();
}

// ---------- v2 (owner 2026-12-10): keep the ORIGINAL lockup caption style, but cover every spoken word ----------
// Each spoken phrase becomes a lockup like the hand-made ones: small white lead words, one big emphasis word/pair
// (orange bold / white bold / orange highlight box / brush script), small tail words. Small words appear one by one
// exactly when spoken. Phrases never cross a shot cut.
const LEAD = new Set(['the', 'so', 'and', 'but', 'why', 'what', 'when', 'well', 'now', 'that', 'this', 'there', 'it', "it's", 'a', 'in',
  'of', 'to', 'you', 'we', 'they', 'he', 'she', 'if', 'or', 'how', 'yeah', 'yes', 'right', 'okay', 'because', 'let', "let's", 'is', 'are']);
const WEAK = new Set([...STOP, ...LEAD, 'i', "i'm", "don't", 'be', 'was', 'an', 'at', 'on', 'for', 'by', 'as', 'do', 'can', 'not', 'no', 'all',
  'just', 'very', 'really', 'going', 'gonna', 'get', 'got', 'kind', 'sort', 'mean', 'know', 'think', 'say', 'said', 'thing', 'things',
  'which', 'who', 'its', 'our', 'my', 'me', 'him', 'his', 'her', 'us', 'more', 'much', 'other', 'those', 'these', 'any', 'one', 'out', 'up', 'had', 'has']);
export function buildLockups(words, SC) {
  const kw = keywordSet(SC);
  const ws = [];
  for (const x of words) {
    const w = String(x.w).trim(); if (!w) continue;
    if (ws.length && (/^[-%',]|^\.\d/.test(w) || /^\.?[A-Z]\.$/.test(w) && /^[A-Z]$/.test(ws[ws.length - 1].w)) && x.s - ws[ws.length - 1].e < .5) { const p = ws[ws.length - 1]; p.w += w; p.e = x.e; continue; }
    ws.push({ w, s: x.s, e: x.e });
  }
  const cuts = SC.shots.map(s => s.t0).slice(1);
  const shotOf = t => SC.shots.find(s => t >= s.t0 - .02 && t < s.t1) || SC.shots[SC.shots.length - 1];
  const maxW = SC.capWords ?? 6, maxC = SC.capChars ?? 32;
  const phrases = []; let cur = [];
  const flush = () => { if (cur.length) phrases.push(cur); cur = []; };
  for (const x of ws) {
    const prev = cur[cur.length - 1];
    const len = cur.reduce((a, y) => a + y.w.length + 1, 0) + x.w.length;
    const crossesCut = prev && cuts.some(c => prev.s < c - .05 && x.s >= c - .05);
    if (prev && (cur.length >= maxW || len > maxC || x.s - prev.e > .5 || /[.?!;]$/.test(prev.w) || (/,$/.test(prev.w) && cur.length >= 2) || crossesCut)) flush();
    cur.push(x);
  }
  flush();
  // merge a lone short word into its neighbour phrase when it is in the same shot and close in time
  for (let i = phrases.length - 1; i > 0; i--) {
    const p = phrases[i], q = phrases[i - 1];
    if (p.length === 1 && q.length < maxW && p[0].s - q[q.length - 1].e < .35 && shotOf(p[0].s) === shotOf(q[0].s) && !/[.?!]$/.test(q[q.length - 1].w)) { q.push(...p); phrases.splice(i, 1); }
  }
  const clean = (w, i) => {
    let t = w.replace(/[,;:]+$/, '').replace(/\.+$/, '').replace(/^["“]|["”]$/g, '');
    if (i === 0 && /^[A-Z][a-z']+$/.test(t) && LEAD.has(t.toLowerCase())) t = t.toLowerCase();
    return t;
  };
  const isNum = w => /\d/.test(w);
  const score = w => { const n = norm(w); if (!n || WEAK.has(n)) return isNum(w) ? 6 : 0; return (kw.has(n) ? 4 : 0) + (isNum(w) ? 5 : 0) + Math.min(3, n.length / 3) + (/^[A-Z]/.test(w) ? .5 : 0); };
  const KINDS = SC.capKinds || ['bo', 'b', 'bo', 'hl', 'bo', 'sc', 'b', 'bo', 'hl', 'b'];
  const out = [];
  phrases.forEach((p, pi) => {
    const txt = p.map((x, i) => clean(x.w, i));
    // pick the emphasis span: best single word, extended to a pair when the neighbour is also strong and short
    let bi = 0, bs = -1; txt.forEach((w, i) => { const s = score(w) + (i === txt.length - 1 ? .6 : 0); if (s > bs) { bs = s; bi = i; } });
    let a = bi, b = bi;
    const chars = (i0, i1) => txt.slice(i0, i1 + 1).join(' ').length;
    if (bs <= 0) { a = b = txt.length - 1; }
    if (b + 1 < txt.length && score(txt[b + 1]) > 1.5 && chars(a, b + 1) <= 15) b++;
    else if (a > 0 && score(txt[a - 1]) > 1.5 && chars(a - 1, b) <= 15) a--;
    if (txt.length <= 2 && chars(0, txt.length - 1) <= 14) { a = 0; b = txt.length - 1; }
    const em = txt.slice(a, b + 1).join(' ');
    let k = KINDS[pi % KINDS.length];
    if (isNum(em)) k = em.length <= 12 ? 'hl' : 'bo';
    if (k === 'sc' && (em.length > 12 || /[\d$%?]/.test(em))) k = 'bo';
    if (k === 'gi' && (em.length > 16 || /[\d$%]/.test(em))) k = 'bo';
    if (k === 'hl' && em.length > 14) k = 'bo';
    const sh = shotOf(p[0].s), face = sh.kind === 'face' && !sh.framed, fr = !!sh.framed;
    const small = (i0, i1) => p.slice(i0, i1).map((x, j) => ({ w: txt[i0 + j], k: 's', at: x.s - .03 }));
    const big = (k === 'hl' || k === 'sc' || k === 'gi') ? [{ w: em, k, at: p[a].s - .05 }] : p.slice(a, b + 1).map((x, j) => ({ w: txt[a + j], k, at: x.s - .05 }));
    const lines = [small(0, a), big, small(b + 1, p.length)].filter(r => r.length);
    const nx = phrases[pi + 1];
    const lastE = p[p.length - 1].e;
    const nextT0 = nx ? nx[0].s - .08 : 1e9;
    let t1 = Math.min(lastE + .9, nextT0 - .14, sh.t1 - .14);
    t1 = Math.max(t1, Math.min(lastE - .05, nextT0 - .1, sh.t1 - .1));
    const exit = Math.max(.05, Math.min(.2, nextT0 - t1 - .02, sh.t1 - t1));
    out.push({ t0: p[0].s - .08, t1, exit, lines, auto: true,
      y: face ? (SC.capY ?? .64) : fr ? .83 : (SC.capYCard ?? .83), yMax: face ? .68 : .87, maxW: face ? .78 : .82, maxScale: face ? .86 : fr ? .8 : .72,
      emph: p[a].s });
  });
  return out;
}
