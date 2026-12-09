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
