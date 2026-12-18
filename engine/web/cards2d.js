// Animated 2D info cards for the warm cinematic style (this account only).
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const eOut = k => 1 - Math.pow(1 - clamp(k), 3), eIO = k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; };
function glowLine(ctx, pts, k, w = 8, col = '#ffb347') {
  const n = Math.max(2, Math.floor(pts.length * k)); ctx.save(); ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath(); pts.slice(0, n).forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = w * .35; ctx.stroke(); ctx.restore();
  return pts[n - 1];
}
function dot(ctx, x, y, r = 16) { ctx.save(); ctx.shadowColor = '#ff7a10'; ctx.shadowBlur = 50; ctx.fillStyle = '#fff1d0'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore(); }
function grid(ctx, x0, y0, w, h, a) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,200,150,.12)'; ctx.lineWidth = 2; for (let i = 0; i <= 6; i++) { const y = y0 + h * i / 6; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x0 + w, y); ctx.stroke(); } ctx.restore(); }
const label = (ctx, t, x, y, px = 40, a = 1, al = 'center', w = 600) => { ctx.save(); ctx.globalAlpha = a; ctx.font = `${w} ${px}px Inter`; { const mw = ctx.canvas.width - 100, tw = ctx.measureText(t).width; if (al === 'center' && tw > mw) ctx.font = `${w} ${Math.floor(px * mw / tw)}px Inter`; } ctx.textAlign = al; ctx.fillStyle = '#f6e6d2'; ctx.fillText(t, x, y); ctx.restore(); };

// blood-sugar curve that draws on, then spikes after "poor sleep"
export function glucoseCard(ctx, lt, { W, H, warmBg }) {
  warmBg(ctx, .5, .4, 1.1);
  const x0 = 120, w = W - 240, y0 = H * .2, h = H * .32, a = eOut(lt / .4);
  grid(ctx, x0, y0, w, h, a);
  label(ctx, 'BLOOD SUGAR', x0, y0 - 30, 34, a, 'left', 700);
  const pts = []; for (let i = 0; i <= 120; i++) { const u = i / 120; let y = .62 + .05 * Math.sin(u * 14); if (u > .55) y -= .5 * eOut((u - .55) / .3) - .04 * Math.sin(u * 40); pts.push([x0 + u * w, y0 + h * y]); }
  const end = glowLine(ctx, pts, eIO(lt / 2.6)); dot(ctx, ...end);
  const sp = clamp((lt - 1.9) / .3); if (sp > 0) { ctx.save(); ctx.globalAlpha = sp; ctx.font = '800 64px "Inter Display"'; ctx.fillStyle = '#ffb347'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30; ctx.textAlign = 'right'; ctx.fillText('↑ SPIKE', x0 + w, y0 + h * .05); ctx.restore(); }
}
// one path splits into two: clear choice vs foggy choice
export function forkCard(ctx, lt, { W, H, warmBg }) {
  warmBg(ctx, .5, .45, 1.1);
  const cx = W / 2, yb = H * .62, yt = H * .16, k = eIO(lt / 1.6);
  const stem = []; for (let i = 0; i <= 40; i++) stem.push([cx, yb - (yb - H * .42) * i / 40]);
  glowLine(ctx, stem, clamp(k * 2.2), 10);
  if (k > .45) {
    const kk = (k - .45) / .55;
    const L = [], R = []; for (let i = 0; i <= 60; i++) { const u = i / 60; L.push([cx - 320 * Math.sin(u * 1.4) , H * .42 - (H * .42 - yt) * u]); R.push([cx + 320 * Math.sin(u * 1.4), H * .42 - (H * .42 - yt) * u]); }
    const e1 = glowLine(ctx, L, kk, 10); ctx.save(); ctx.globalAlpha = .45; const e2 = glowLine(ctx, R, kk, 10, '#b07a50'); ctx.restore();
    dot(ctx, ...e1); dot(ctx, ...e2, 10);
    label(ctx, 'clear', e1[0], e1[1] - 40, 46, kk, 'center', 700); label(ctx, 'foggy', e2[0], e2[1] - 40, 46, kk * .6, 'center', 700);
  }
  dot(ctx, cx, yb, 18);
}
// 8-hour hypnogram; a marker sweeps to 5.5 h; later deep-sleep blocks glow
export function hypnoCard(ctx, lt, { W, H, warmBg }, opt = {}) {
  warmBg(ctx, .5, .4, 1.1);
  const x0 = 110, w = W - 220, y0 = H * .2, h = H * .26, a = eOut(lt / .35);
  grid(ctx, x0, y0, w, h, a);
  const stages = ['AWAKE', 'REM', 'LIGHT', 'DEEP'];
  stages.forEach((s, i) => label(ctx, s, x0 - 8, y0 + h * (i / 3) + 12, 26, a * .7, 'left', 600));
  const seq = [0, 2, 3, 2, 1, 2, 2, 3, 2, 1, 2, 3, 3, 2, 1, 2, 3, 3, 3, 1, 0];
  const pts = []; seq.forEach((s, i) => { const xa = x0 + 110 + (w - 110) * i / seq.length, xb = x0 + 110 + (w - 110) * (i + 1) / seq.length, y = y0 + h * s / 3; pts.push([xa, y], [xb, y]); });
  glowLine(ctx, pts, eIO(lt / 1.4), 7);
  for (let i = 0; i <= 8; i++) label(ctx, String(i), x0 + 110 + (w - 110) * i / 8, y0 + h + 60, 32, a * .8, 'center', 600);
  label(ctx, 'HOURS ASLEEP', x0 + 110 + (w - 110) / 2, y0 + h + 110, 30, a * .6, 'center', 700);
  const target = opt.target ?? 5.5, mk = eIO((lt - .3) / 1.6), hrs = target * mk, mx = x0 + 110 + (w - 110) * hrs / 8;
  if (lt > .3) { ctx.save(); ctx.strokeStyle = 'rgba(255,190,120,.9)'; ctx.lineWidth = 4; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(mx, y0 - 30); ctx.lineTo(mx, y0 + h + 20); ctx.stroke(); ctx.restore(); dot(ctx, mx, y0 - 30, 14);
    ctx.save(); ctx.font = '800 120px "Inter Display"'; ctx.textAlign = 'center'; const g = ctx.createLinearGradient(0, y0 - 220, 0, y0 - 110); g.addColorStop(0, '#ffe7a0'); g.addColorStop(1, '#ff7a00'); ctx.fillStyle = g; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40;
    ctx.fillText(hrs.toFixed(1) + ' h', W / 2, y0 - 110); ctx.restore(); }
  if (opt.deep) { const k = clamp((lt - .2) / .6); seq.forEach((s, i) => { if (s === 3 && i > 10) { const xa = x0 + 110 + (w - 110) * i / seq.length, xb = x0 + 110 + (w - 110) * (i + 1) / seq.length; ctx.save(); ctx.globalAlpha = .35 * k * (.8 + .2 * Math.sin(lt * 6)); ctx.fillStyle = '#ff8a1a'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.fillRect(xa, y0 + h * .78, xb - xa, h * .3); ctx.restore(); } }); }
}

// ---------- sugar01 cards ----------
const orangeGrad = (ctx, y0, y1) => { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, '#ffe7a0'); g.addColorStop(.5, '#ffb238'); g.addColorStop(1, '#ff6a00'); return g; };
function bigNum(ctx, txt, x, y, px, a = 1, al = 'center') {
  ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${px}px "Inter Display"`; ctx.textAlign = al;
  ctx.shadowColor = 'rgba(255,106,0,.9)'; ctx.shadowBlur = 50; ctx.fillStyle = '#ff7a10'; ctx.fillText(txt, x, y);
  ctx.shadowBlur = 0; ctx.fillStyle = orangeGrad(ctx, y - px * .8, y); ctx.fillText(txt, x, y); ctx.restore();
}
function pill(ctx, txt, x, y, k, hot = false) {
  if (k <= 0) return; const s = .6 + .4 * (1 + 2.7 * Math.pow(clamp(k) - 1, 3) + 1.7 * Math.pow(clamp(k) - 1, 2));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp(k * 3);
  ctx.font = '700 44px Inter'; const w = ctx.measureText(txt).width + 64, h = 84;
  ctx.shadowColor = hot ? 'rgba(255,106,0,.9)' : 'rgba(255,190,120,.35)'; ctx.shadowBlur = hot ? 50 : 24;
  ctx.fillStyle = hot ? orangeGrad(ctx, -h / 2, h / 2) : 'rgba(40,26,16,.9)'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 42); ctx.fill();
  ctx.shadowBlur = 0; ctx.lineWidth = 3; ctx.strokeStyle = hot ? 'rgba(255,240,210,.8)' : 'rgba(255,190,120,.5)'; ctx.stroke();
  ctx.fillStyle = hot ? '#2a1204' : '#f6e6d2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); ctx.restore();
}
// one teaspoon of sugar: a glowing spoon head with a white heap; k = pop-in progress
export function spoon(ctx, x, y, r, k, dim = false) {
  ctx.save(); ctx.translate(x, y);
  ctx.globalAlpha = dim ? .28 : 1;
  const s = dim ? 1 : .55 + .45 * (1 + 2.7 * Math.pow(clamp(k) - 1, 3) + 1.7 * Math.pow(clamp(k) - 1, 2));
  ctx.scale(s, s);
  ctx.strokeStyle = dim ? 'rgba(255,190,120,.6)' : '#ffd08a'; ctx.lineWidth = r * .14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(r * .55, r * .55); ctx.lineTo(r * 1.5, r * 1.5); ctx.stroke();       // handle
  ctx.beginPath(); ctx.ellipse(0, 0, r * .78, r * .62, -Math.PI / 4, 0, 7);
  if (!dim) { ctx.shadowColor = 'rgba(255,120,20,.9)'; ctx.shadowBlur = r * 1.1; ctx.fillStyle = orangeGrad(ctx, -r, r); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#fff8ee'; ctx.beginPath(); ctx.ellipse(0, -r * .08, r * .56, r * .38, -Math.PI / 4, 0, 7); ctx.fill(); }
  else ctx.stroke();
  ctx.restore();
}
export function spoonRow(ctx, n, x0, y, gap, r, filled, at = []) {
  for (let i = 0; i < n; i++) spoon(ctx, x0 + i * gap, y, r, at[i] ?? 1, i >= filled);
}
// balance: vitamin C + fiber on the left can't offset 8 tsp of sugar on the right
export function scaleCard(ctx, lt, { W, H, warmBg }, o = {}) {
  warmBg(ctx, .5, .4, 1.1);
  const a = eOut(lt / .35), cx = W / 2, py = H * .2;
  const tilt = .28 * eOut((lt - (o.tip ?? 2.6)) / .9) + .04 * Math.sin(lt * 2) * (1 - eOut((lt - (o.tip ?? 2.6)) / .9));
  ctx.save(); ctx.globalAlpha = a;
  // post
  ctx.fillStyle = 'rgba(255,190,120,.25)'; ctx.fillRect(cx - 6, py, 12, H * .3);
  ctx.beginPath(); ctx.moveTo(cx - 120, py + H * .3); ctx.lineTo(cx + 120, py + H * .3); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(255,190,120,.35)'; ctx.stroke();
  dot(ctx, cx, py, 16);
  const L = 290, ends = [-1, 1].map(s => [cx + s * L * Math.cos(tilt), py + s * L * Math.sin(tilt)]);
  glowLine(ctx, [ends[0], [cx, py], ends[1]], 1, 9);
  ctx.restore();
  // pans hang from the ends
  const [lx, ly] = ends[0], [rx, ry] = ends[1];
  const pan = (x, y) => { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,200,150,.45)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 125, y + 230); ctx.moveTo(x, y); ctx.lineTo(x + 125, y + 230); ctx.stroke();
    glowLine(ctx, [[x - 150, y + 230], [x + 150, y + 230]], 1, 8); ctx.restore(); };
  pan(lx, ly); pan(rx, ry);
  pill(ctx, 'VITAMIN C', lx, ly + 180, (lt - (o.vc ?? .1)) / .3);
  pill(ctx, 'FIBER', lx, ly + 90, (lt - (o.fb ?? 1.2)) / .3);
  const sk = clamp((lt - .25) / .5);
  for (let i = 0; i < 8; i++) spoon(ctx, rx - 100 + (i % 4) * 64, ry + 200 - Math.floor(i / 4) * 60, 24, sk * 8 - i);
  label(ctx, '8 TSP SUGAR', rx, ry + 290, 38, sk, 'center', 800);
}
// counting teaspoons on top of footage (overlay); times: when spoon n is filled
export function countOverlay(times) {
  return (ctx, lt, { W, H }) => {
    const n = times.filter(t => lt >= t).length; if (!n) return;
    const y = H * .14, r = 30, gap = 104, x0 = W / 2 - gap * 3.5;
    ctx.save(); const g = ctx.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .3); ctx.restore();
    spoonRow(ctx, 8, x0, y, gap, r, n, times.map(t => (lt - t) / .3));
    const last = times[n - 1]; const pk = clamp((lt - last) / .35);
    ctx.save(); ctx.translate(W / 2, y + 190); const s = 1.25 - .25 * eOut(pk); ctx.scale(s, s); bigNum(ctx, String(n), 0, 0, 150); ctx.restore();
    label(ctx, 'TEASPOONS', W / 2, y + 250, 34, 1, 'center', 800);
  };
}
// OJ (8 tsp) vs a can of soda (10 tsp); o.oj / o.soda: per-spoon pop times (local s)
export function sodaCard(ctx, lt, { W, H, warmBg }, o = {}) {
  warmBg(ctx, .5, .4, 1.1);
  const a = eOut(lt / .3), gap = 92, r = 26, x0 = W / 2 - gap * 4.5;
  const row = (name, y, times, ra) => {
    ctx.save(); ctx.globalAlpha = ra;
    label(ctx, name, x0 - r, y - 70, 40, 1, 'left', 800);
    let n = 0;
    for (let i = 0; i < 10; i++) { const t = times[i]; const on = t != null && lt >= t; if (on) n++; spoon(ctx, x0 + i * gap, y, r, on ? (lt - t) / .28 : 0, !on); }
    const last = times[n - 1] ?? 0, pk = clamp((lt - last) / .3);
    ctx.save(); ctx.translate(x0 + gap * 9 + r, y - 50); const s = 1.2 - .2 * eOut(pk); ctx.scale(s, s); bigNum(ctx, String(n), 0, 0, 96, 1, 'right'); ctx.restore();
    ctx.restore();
  };
  row('ORANGE JUICE', H * .2, o.oj, a);
  const st = o.soda[0] - .2; if (lt > st) row('CAN OF SODA', H * .36, o.soda, eOut((lt - st) / .3));
}
// sauce label: a bottle whose sugar gauge fills to pct; big % counter; optional "FAT-FREE" badge
export function labelCard(name, lo, hi, o = {}) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), cx = W / 2, top = H * .1, bw = 300, bh = 520, by = top + 150;
    ctx.save(); ctx.globalAlpha = a;
    // bottle outline
    const path = () => { ctx.beginPath(); ctx.moveTo(cx - 50, top + 20); ctx.lineTo(cx + 50, top + 20); ctx.lineTo(cx + 50, top + 110); ctx.quadraticCurveTo(cx + bw / 2, top + 140, cx + bw / 2, by + 40); ctx.lineTo(cx + bw / 2, by + bh); ctx.quadraticCurveTo(cx + bw / 2, by + bh + 20, cx + bw / 2 - 30, by + bh + 20); ctx.lineTo(cx - bw / 2 + 30, by + bh + 20); ctx.quadraticCurveTo(cx - bw / 2, by + bh + 20, cx - bw / 2, by + bh); ctx.lineTo(cx - bw / 2, by + 40); ctx.quadraticCurveTo(cx - bw / 2, top + 140, cx - 50, top + 110); ctx.closePath(); };
    const fk = eIO((lt - .25) / 1.4), pct = lo + (hi - lo) * .5, fillTop = by + bh + 20 - (bh + 20) * (pct / 100) * fk;
    ctx.save(); path(); ctx.clip(); ctx.fillStyle = 'rgba(60,30,14,.9)'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, fillTop, 0, by + bh + 20); g.addColorStop(0, '#fff6e6'); g.addColorStop(.15, '#ffd9a0'); g.addColorStop(1, '#ff9a30'); ctx.fillStyle = g;
    ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.fillRect(0, fillTop + Math.sin(lt * 5) * 3, W, H); ctx.restore();
    path(); ctx.lineWidth = 6; ctx.strokeStyle = '#ffd08a'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30; ctx.stroke(); ctx.shadowBlur = 0;
    // label band
    ctx.fillStyle = 'rgba(20,12,8,.82)'; ctx.fillRect(cx - bw / 2 + 14, by + 120, bw - 28, 150);
    ctx.font = '800 34px Inter'; ctx.fillStyle = '#f6e6d2'; ctx.textAlign = 'center';
    name.split('\n').forEach((s, i, arr) => ctx.fillText(s, cx, by + 195 - (arr.length - 1) * 20 + i * 42));
    // dashed level line + pct
    ctx.setLineDash([12, 10]); ctx.strokeStyle = 'rgba(255,220,170,.8)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + bw / 2 + 10, fillTop); ctx.lineTo(cx + bw / 2 + 90, fillTop); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    const v = fk; const txt = lo === hi ? `${Math.round(lo * v)}%` : `${Math.round(lo * v)}–${Math.round(hi * v)}%`;
    bigNum(ctx, txt, cx, by + bh + 190, 150, a);
    label(ctx, 'SUGAR', cx, by + bh + 250, 40, a * clamp((lt - .6) / .3), 'center', 800);
    if (o.badge) { const bk = (lt - (o.badgeAt ?? .5)) / .3; if (bk > 0) { ctx.save(); ctx.translate(cx - bw / 2 - 20, by + 60); ctx.rotate(-.18); pill(ctx, o.badge, 0, 0, bk, true); ctx.restore(); }
      if (o.cross != null && lt > o.cross) { const ck = eOut((lt - o.cross) / .25); ctx.save(); ctx.translate(cx - bw / 2 - 20, by + 60); ctx.rotate(-.18); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.shadowColor = '#000'; ctx.shadowBlur = 12; ctx.beginPath(); ctx.moveTo(-150, 0); ctx.lineTo(-150 + 300 * ck, 0); ctx.stroke(); ctx.restore(); } }
  };
}
// A1C gauge: normal < 5.7 %, prediabetes 5.7–6.4 %, diabetes >= 6.5 % (American Diabetes Association)
export function a1cCard(ctx, lt, { W, H, warmBg }) {
  warmBg(ctx, .5, .4, 1.1);
  const a = eOut(lt / .3), x0 = 110, w = W - 220, y = H * .3, lo = 4, hi = 9;
  const X = v => x0 + w * (v - lo) / (hi - lo);
  label(ctx, 'A1C BLOOD TEST', W / 2, H * .1, 46, a, 'center', 800);
  label(ctx, 'your average blood sugar · last 3 months', W / 2, H * .1 + 56, 32, a * .75, 'center', 500);
  const zones = [[lo, 5.7, 'rgba(255,220,170,.25)', 'NORMAL'], [5.7, 6.5, 'rgba(255,160,60,.55)', 'PRE-'], [6.5, hi, 'rgba(255,90,10,.85)', 'DIABETES']];
  zones.forEach(([s, e, c, n], i) => { const k = clamp((lt - .15 - i * .2) / .35); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = c; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = i ? 30 : 0; ctx.beginPath(); ctx.roundRect(X(s) + 3, y, X(e) - X(s) - 6, 46, 23); ctx.fill(); ctx.restore();
    label(ctx, n, (X(s) + X(e)) / 2, y + 110, 30, k, 'center', 800); });
  label(ctx, 'DIABETES', (X(5.7) + X(6.5)) / 2, y + 146, 24, clamp((lt - .55) / .35) * .9, 'center', 700);
  [5.7, 6.5].forEach((v, i) => label(ctx, v + '%', X(v), y - 22, 34, clamp((lt - .5 - i * .2) / .3), 'center', 800));
  const mk = eIO((lt - .9) / 1.6), v = 5.0 + 1.8 * mk, mx = X(v);
  if (lt > .9) { ctx.save(); ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.moveTo(mx, y - 70); ctx.lineTo(mx, y + 70); ctx.stroke(); ctx.restore(); dot(ctx, mx, y - 70, 16);
    bigNum(ctx, v.toFixed(1) + '%', W / 2, y + 330, 150); }
}

// ---------- podcast02 (Bernie Sanders) generic cards ----------

// cardFx 3 details (owner 2026-12-14): underline that draws under a big word/number, a shimmer across it
const FX3 = () => (globalThis.SCFX ?? 0) >= 3;
function underline(ctx, cx, y, w, k, lt) {
  if (k <= 0) return; const kk = eOut(k), hw = w / 2 * kk;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = orangeGrad(ctx, y - 4, y + 4); ctx.lineWidth = 8; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 24;
  ctx.beginPath(); ctx.moveTo(cx - hw, y); ctx.lineTo(cx + hw, y); ctx.stroke();
  ctx.fillStyle = '#fff1d0'; ctx.beginPath(); ctx.arc(cx + hw, y, 7 + 2 * Math.sin(lt * 4), 0, 7); ctx.arc(cx - hw, y, 5, 0, 7); ctx.fill(); ctx.restore();
}
function shimmer(ctx, cx, cy, w, h, lt, per = 2.6) {
  const k = (lt % per) / per; if (k > .45) return; const kk = k / .45, x = cx - w / 2 - 120 + (w + 240) * kk;
  ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(x, cy); ctx.rotate(-.35);
  const g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, 'rgba(255,240,210,0)'); g.addColorStop(.5, `rgba(255,240,210,${.35 * Math.sin(Math.PI * kk)})`); g.addColorStop(1, 'rgba(255,240,210,0)');
  ctx.fillStyle = g; ctx.fillRect(-60, -h, 120, h * 2); ctx.restore();
}
const eBk = k => { k = clamp(k); return 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2); };
// pictogram person (male silhouette: round head + shoulders), lit = glowing orange, else dim outline
export function person2d(ctx, x, y, s, lit, k = 1) {
  ctx.save(); ctx.translate(x, y); const sc = lit ? .7 + .3 * eBk(k) : 1; ctx.scale(s * sc, s * sc);
  ctx.beginPath(); ctx.arc(0, -46, 22, 0, 7); ctx.moveTo(-40, 30); ctx.quadraticCurveTo(-40, -16, 0, -16); ctx.quadraticCurveTo(40, -16, 40, 30); ctx.closePath();
  if (lit) { ctx.shadowColor = 'rgba(255,106,0,.9)'; ctx.shadowBlur = 40; ctx.fillStyle = orangeGrad(ctx, -70, 30); ctx.fill(); }
  else { ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,200,150,.35)'; ctx.stroke(); }
  ctx.restore();
}
// counter: number counts up with ease-out; o = {to, at, dur, pre, suf, dec, label, sub, y}
export function counterCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), k = eOut((lt - (o.at ?? .1)) / (o.dur ?? 1.2)), y = H * (o.y ?? .3);
    if (o.label) label(ctx, o.label, W / 2, y - 230, 50, a, 'center', 800);
    const v = (o.from ?? 0) + (o.to - (o.from ?? 0)) * k;
    const txt = (o.pre ?? '') + (o.dec ? v.toFixed(o.dec) : Math.round(v).toLocaleString('en-US')) + (o.suf ?? '');
    const pk = clamp((lt - (o.at ?? .1) - (o.dur ?? 1.2)) / .3);
    const ap = clamp((lt - (o.at ?? .1) + .15) / .25);  // number appears when it is said (no idle $0)
    if (ap > 0) { ctx.save(); ctx.translate(W / 2, y); const s = (1 + .08 * Math.sin(pk * Math.PI)) * (.7 + .3 * eBk(ap)); ctx.scale(s, s); bigNum(ctx, txt, 0, 0, o.px ?? 240, a * ap);
      if (FX3()) { const P = o.px ?? 240; ctx.font = `800 ${P}px "Inter Display"`; const ww = ctx.measureText(txt).width; shimmer(ctx, 0, -P * .35, ww, P * .6, lt - (o.at ?? .1) - (o.dur ?? 1.2));
        underline(ctx, 0, 26, ww * .9, (lt - (o.at ?? .1) - (o.dur ?? 1.2)) / .5, lt); }
      ctx.restore(); }
    if (o.sub) label(ctx, o.sub, W / 2, y + 90, 50, clamp((lt - (o.subAt ?? 1)) / .3), 'center', 700);
    if (o.sub2) { const k2 = clamp((lt - o.sub2At) / .35); ctx.save(); ctx.globalAlpha = k2; pill(ctx, o.sub2, W / 2, y + 190, k2 * 1.2, true); ctx.restore(); }
    if (o.dots) dotsField(ctx, lt, W, H, o.dots);
  };
}
// a field of dots with a few lit ones (e.g. 2,000 billionaires among everyone)
function dotsField(ctx, lt, W, H, o) {
  const cols = 26, rows = o.rows ?? 9, gx = (W - 160) / (cols - 1), y0 = H * (o.y ?? .44), a = clamp((lt - (o.at ?? .4)) / .5);
  let sd = 11; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const lit = rnd() < .012; ctx.save(); ctx.globalAlpha = a * (lit ? 1 : .35);
    ctx.fillStyle = lit ? '#ffb238' : 'rgba(255,220,190,.5)'; if (lit) { ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 24; }
    ctx.beginPath(); ctx.arc(80 + c * gx, y0 + r * gx, lit ? 11 : 6, 0, 7); ctx.fill(); ctx.restore(); }
}
// list: rows appear at their time; o.tag = stamp text per row (e.g. 'BASED ON A LIE'); o.check = tick icons
export function listCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), x0 = 130, gap = o.gap ?? 150, y0 = H * (o.y ?? .17);
    if (o.title) label(ctx, o.title, W / 2, y0 - 40, 50, a, 'center', 800);
    o.items.forEach((it, i) => {
      const k = (lt - it.t) / .35; if (k <= 0) { if (o.ghost) { ctx.save(); ctx.globalAlpha = .18 * a; ctx.font = '800 54px "Inter Display"'; ctx.fillStyle = '#f6e6d2'; ctx.fillText(it.text, x0 + 90, y0 + 60 + i * gap); ctx.restore(); } return; }
      const y = y0 + 60 + i * gap + (o.float === false ? 0 : Math.sin(lt * 1.1 + i * 1.3) * 5 * clamp(k - 1)), ke = eOut(k);
      // a thin glowing rail draws from the previous check to this one
      if (i > 0 && o.check !== false && o.rail !== false) { const rk = eOut(k / 1.2); ctx.save(); ctx.globalAlpha = .55 * rk; ctx.strokeStyle = '#ffb347'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 14; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x0 + 30, y - gap + 20); ctx.lineTo(x0 + 30, y - gap + 20 + (gap - 76) * rk); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = ke; ctx.translate((1 - ke) * 60, 0);
      if (o.check !== false) { ctx.save(); ctx.translate(x0 + 30, y - 18); ctx.scale(eBk(k), eBk(k)); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fillStyle = orangeGrad(ctx, -30, 30); ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30; ctx.fill();
        ctx.shadowBlur = 0; ctx.strokeStyle = '#2a1204'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(-3, 10); ctx.lineTo(14, -10); ctx.stroke(); ctx.restore(); }
      const newest = !o.items[i + 1] || lt < o.items[i + 1].t; if (newest) { const pu = .5 + .5 * Math.sin(lt * 3); ctx.save(); ctx.globalCompositeOperation = 'screen'; const gg = ctx.createRadialGradient(x0 + 300, y - 20, 0, x0 + 300, y - 20, 420); gg.addColorStop(0, `rgba(255,140,40,${.10 + .06 * pu})`); gg.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = gg; ctx.fillRect(0, y - 200, W, 360); ctx.restore(); }
      ctx.font = `800 ${it.px ?? 64}px "Inter Display"`; { const mw = W - x0 - 140, tw = ctx.measureText(it.text).width; if (tw > mw) ctx.font = `800 ${Math.floor((it.px ?? 64) * mw / tw)}px "Inter Display"`; } ctx.fillStyle = '#fffaf2'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 16; ctx.fillText(it.text, x0 + 90, y);
      if (it.sub) { ctx.font = `600 ${Math.max(34, Math.round((it.px ?? 64) * .5))}px Inter`; ctx.fillStyle = 'rgba(255,220,180,.8)'; ctx.fillText(it.sub, x0 + 90, y + (it.px ?? 64) * .72); }
      ctx.restore();
      if (o.tag && it.tagAt != null) { const tk = (lt - it.tagAt) / .3; if (tk > 0) { const P = it.px ?? 64; ctx.save(); if (o.tagBelow) ctx.translate(x0 + 90 + 210, y + (it.sub ? P * 1.75 : P * 1.25)); else ctx.translate(W - 210, y - 18); ctx.rotate(-.06); pill(ctx, o.tag, 0, 0, tk, true); ctx.restore(); } }
    });
  };
}
// horizontal bars (relative, no numbers unless given)
export function barsCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), x0 = 110, w = W - 220, y0 = H * (o.y ?? .16);
    if (o.title) label(ctx, o.title, W / 2, y0, 50, a, 'center', 800);
    o.bars.forEach((b, i) => {
      const k = eIO((lt - (b.t ?? 0)) / .6), y = y0 + 110 + i * 230;
      let lpx = 58; if (b.note) { ctx.save(); ctx.font = '700 34px Inter'; const nw = ctx.measureText(b.note).width; ctx.font = '800 58px Inter'; const lw = ctx.measureText(b.label).width; ctx.restore(); if (lw > w - nw - 40) lpx = Math.max(34, Math.floor(58 * (w - nw - 40) / lw)); }
      label(ctx, b.label, x0, y, lpx, clamp((lt - (b.t ?? 0)) / .25), 'left', 800);
      ctx.save(); ctx.fillStyle = 'rgba(255,200,150,.1)'; ctx.beginPath(); ctx.roundRect(x0, y + 30, w, 76, 38); ctx.fill();
      ctx.fillStyle = b.hot ? orangeGrad(ctx, y + 30, y + 106) : 'rgba(255,230,200,.75)'; if (b.hot) { ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 36; }
      const bwid = Math.max(76, w * b.v * k); ctx.beginPath(); ctx.roundRect(x0, y + 30, bwid, 76, 38); ctx.fill(); ctx.restore();
      if (FX3() && k > 0) { ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y + 30, bwid, 76, 38); ctx.clip(); const sx = x0 + ((lt * 260 + i * 200) % (bwid + 300)) - 150;
        const g = ctx.createLinearGradient(sx - 80, 0, sx + 80, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,250,235,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(sx - 80, y + 30, 160, 76); ctx.restore();
        ctx.save(); ctx.globalCompositeOperation = 'screen'; const tx = x0 + bwid - 38, ty = y + 68, pr = 30 + 6 * Math.sin(lt * 5 + i); const rg = ctx.createRadialGradient(tx, ty, 0, tx, ty, pr * 2.2); rg.addColorStop(0, 'rgba(255,230,180,.9)'); rg.addColorStop(.3, 'rgba(255,150,50,.45)'); rg.addColorStop(1, 'rgba(255,120,30,0)');
        ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(tx, ty, pr * 2.2, 0, 7); ctx.fill(); ctx.restore();
        // scale ticks under the bar
        ctx.save(); ctx.globalAlpha = .35 * clamp((lt - (b.t ?? 0)) / .4); ctx.strokeStyle = '#ffd1a0'; ctx.lineWidth = 2; for (let q = 0; q <= 10; q++) { const xx = x0 + w * q / 10; ctx.beginPath(); ctx.moveTo(xx, y + 118); ctx.lineTo(xx, y + (q % 5 ? 128 : 138)); ctx.stroke(); } ctx.restore(); }
      if (b.note) label(ctx, b.note, x0 + w, y, 34, clamp((lt - (b.t ?? 0) - .5) / .3), 'right', 700);
    });
  };
}
// row of person pictograms that light up one by one; o = {n, times:[...], labels?, hot?:index, title}
export function peopleRowCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), n = o.n, M = o.margin ?? 170, gap = (W - 2 * M) / (n - 1), y = H * (o.y ?? .3);
    if (o.title) label(ctx, o.title, W / 2, y - 150, 42, a, 'center', 800);
    for (let i = 0; i < n; i++) { const t = o.times[i]; const lit = t != null && lt >= t && !(o.off && o.off[i] != null && lt >= o.off[i]); ctx.save(); ctx.globalAlpha = a; person2d(ctx, M + i * gap, y, o.s ?? 1.1, lit, lit ? (lt - t) / .3 : 0); ctx.restore();
      if (o.labels && o.labels[i] && lit) label(ctx, o.labels[i], M + i * gap, y + 80, 30, clamp((lt - t) / .3), 'center', 800); }
    if (o.hot != null && lt > o.hotAt) { const k = clamp((lt - o.hotAt) / .3); const x = M + o.hot * gap; ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(x, y - 16, 90 * (1.3 - .3 * eOut(k)), 0, 7); ctx.stroke(); ctx.restore();
      if (o.hotLabel) pill(ctx, o.hotLabel, x, y + 150, k * 1.3, true); }
  };
}
// two nodes linked by a pulsing line (A vs B); o = {a, b, link, at, years?}
export function nodesCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .34, 1.1);
    const al = eOut(lt / .3), y = H * .28, xa = W * .24, xb = W * .76;
    const node = (x, txt, k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(x, y); ctx.scale(eBk(k), eBk(k));
      ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); ctx.fillStyle = 'rgba(40,24,14,.9)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#ffb347'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.stroke();
      ctx.shadowBlur = 0; ctx.font = '800 50px "Inter Display"'; const fz = Math.min(50, 50 * 200 / Math.max(1, ctx.measureText(txt).width)); ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`; ctx.fillStyle = '#fffaf2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 2); ctx.restore(); };
    node(xa, o.a, (lt - .1) / .35); node(xb, o.b, (lt - (o.bAt ?? .5)) / .35);
    const lk = eIO((lt - (o.at ?? .9)) / .6);
    if (lk > 0) { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([xa + 125 + (xb - xa - 250) * u, y + Math.sin(u * Math.PI * 6 + lt * 8) * 10 * lk]); } glowLine(ctx, pts, lk, 7);
      if (o.link) label(ctx, o.link, W / 2, y - 170, 40, lk, 'center', 800); }
    if (o.years != null) { const yk = eOut((lt - o.yearsAt) / 1.0); if (lt > o.yearsAt) { bigNum(ctx, Math.round(o.years * yk) + ' YEARS', W / 2, y + 330, 150, clamp((lt - o.yearsAt) / .3)); } }
  };
}
// highway: a truck rolls down a glowing road; empty cab with 'NO DRIVER'
export function truckCard(ctx, lt, { W, H, warmBg }) {
  warmBg(ctx, .5, .4, 1.1);
  const a = eOut(lt / .3), hz = H * .2, by = H * .5;
  ctx.save(); ctx.globalAlpha = a;
  for (const s of [-1, 1]) glowLine(ctx, [[W / 2 + s * 40, hz], [W / 2 + s * 470, by]], 1, 5, '#b07a50');
  for (let i = 0; i < 8; i++) { const u = ((i / 8 + lt * .35) % 1), y = hz + (by - hz) * u * u, h = 8 + 50 * u * u; ctx.fillStyle = `rgba(255,190,110,${.25 + .6 * u})`; ctx.fillRect(W / 2 - 3 - u * 4, y, 6 + u * 8, h); }
  ctx.restore();
  // truck (front view) grows as it approaches
  const u = clamp(.25 + lt * .12, 0, .75), s = .35 + u * 1.1, ty = hz + (by - hz) * u * u + 10;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(W / 2, ty); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(30,18,10,.95)'; ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30;
  ctx.beginPath(); ctx.roundRect(-150, -260, 300, 250, 24); ctx.fill(); ctx.stroke();                 // cab
  ctx.fillStyle = 'rgba(255,200,140,.12)'; ctx.beginPath(); ctx.roundRect(-120, -235, 240, 100, 12); ctx.fill(); ctx.stroke(); // windshield (empty)
  ctx.shadowBlur = 50; ctx.fillStyle = '#fff1d0'; for (const s2 of [-1, 1]) { ctx.beginPath(); ctx.arc(s2 * 95, -60, 22, 0, 7); ctx.fill(); }
  ctx.restore();
  const k = (lt - .8) / .3; if (k > 0) pill(ctx, 'NO DRIVER', W / 2, H * .1, k, true);
}

// hook headline banner pinned at the top (overlay on any shot)
export function bannerOverlay(text, t1, t0 = 0) {
  return (ctx, lt, { W, H }) => {
    const k = (lt - t0) / .35, out = clamp((lt - t1 + .3) / .3); if (k <= 0 || out >= 1) return;
    ctx.save(); ctx.globalAlpha = 1 - out;
    const g = ctx.createLinearGradient(0, 0, 0, H * .22); g.addColorStop(0, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .22);
    ctx.font = '800 58px "Inter Display"'; const w = Math.min(W - 80, ctx.measureText(text).width + 80);
    ctx.translate(W / 2, H * .1); const s = .7 + .3 * eBk(k); ctx.scale(s, s);
    ctx.shadowColor = 'rgba(255,106,0,.85)'; ctx.shadowBlur = 50; ctx.fillStyle = orangeGrad(ctx, -50, 50); ctx.beginPath(); ctx.roundRect(-w / 2, -52, w, 104, 22); ctx.fill();
    ctx.shadowBlur = 0; ctx.fillStyle = '#1e0d03'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const fit = Math.min(1, (w - 60) / ctx.measureText(text).width); ctx.font = `800 ${Math.floor(58 * fit)}px "Inter Display"`; ctx.fillText(text, 0, 3);
    ctx.restore();
  };
}

// phone chat: messages [{t, text, me}] pop in as bubbles; typing dots before each bot reply (o.typing: [t0,t1])
export function chatCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .35), pw = 700, ph = o.ph ?? 1000, px = (W - pw) / 2, py = H * .06 + (1 - a) * 80;
    ctx.save(); ctx.globalAlpha = a;
    ctx.shadowColor = 'rgba(255,106,0,.5)'; ctx.shadowBlur = 60; ctx.fillStyle = 'rgba(22,14,9,.96)'; ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 70); ctx.fill();
    ctx.shadowBlur = 0; ctx.lineWidth = 6; ctx.strokeStyle = '#ffb347'; ctx.stroke();
    ctx.fillStyle = 'rgba(255,200,150,.12)'; ctx.fillRect(px + 6, py + 120, pw - 12, 2);
    ctx.beginPath(); ctx.arc(px + 90, py + 64, 34, 0, 7); ctx.fillStyle = orangeGrad(ctx, py + 30, py + 98); ctx.fill();
    ctx.font = '800 30px "Inter Display"'; ctx.fillStyle = '#2a1204'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(o.avatar ?? 'AI', px + 90, py + 66);
    ctx.textAlign = 'left'; ctx.font = '700 38px Inter'; ctx.fillStyle = '#f6e6d2'; ctx.fillText(o.name ?? 'AI Companion', px + 145, py + 52);
    ctx.font = '500 26px Inter'; ctx.fillStyle = 'rgba(255,200,150,.7)'; ctx.fillText(o.status ?? 'online', px + 145, py + 88);
    let y = py + 170;
    const wrap = (txt, maxw) => { ctx.font = '600 40px Inter'; const words = txt.split(' '), lines = []; let cur = ''; for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxw && cur) { lines.push(cur); cur = w; } else cur = t; } if (cur) lines.push(cur); return lines; };
    for (const m of o.msgs) {
      const k = (lt - m.t) / .3; if (k <= 0) continue;
      const lines = wrap(m.text, pw - 260), bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 56, bh = lines.length * 50 + 34;
      const bx = m.me ? px + pw - 40 - bw : px + 40, s = .8 + .2 * eBk(k);
      ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.translate(bx + (m.me ? bw : 0), y + bh); ctx.scale(s, s); ctx.translate(-(bx + (m.me ? bw : 0)), -(y + bh));
      ctx.fillStyle = m.me ? orangeGrad(ctx, y, y + bh) : 'rgba(255,230,205,.14)'; if (m.me) { ctx.shadowColor = 'rgba(255,106,0,.6)'; ctx.shadowBlur = 30; }
      ctx.beginPath(); ctx.roundRect(bx, y, bw, bh, 34); ctx.fill(); ctx.shadowBlur = 0;
      ctx.font = '600 40px Inter'; ctx.fillStyle = m.me ? '#2a1204' : '#fffaf2'; ctx.textBaseline = 'top'; lines.forEach((l, i) => ctx.fillText(l, bx + 28, y + 18 + i * 50));
      ctx.restore(); y += bh + 26;
    }
    if (o.typing && lt > o.typing[0] && lt < o.typing[1]) { const bx = px + 40; ctx.fillStyle = 'rgba(255,230,205,.14)'; ctx.beginPath(); ctx.roundRect(bx, y, 150, 80, 34); ctx.fill();
      for (let i = 0; i < 3; i++) { const b = .5 + .5 * Math.sin(lt * 9 - i * .9); ctx.fillStyle = `rgba(255,200,140,${.4 + .6 * b})`; ctx.beginPath(); ctx.arc(bx + 42 + i * 33, y + 40 - b * 6, 10, 0, 7); ctx.fill(); } }
    ctx.restore();
  };
}
// a word with a red/orange ban sign drawn across it at o.at
export function banCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .34, 1.1);
    const a = eOut(lt / .3), cy = H * .3;
    if (o.title) label(ctx, o.title, W / 2, cy - 430, 46, a, 'center', 800);
    ctx.save(); ctx.globalAlpha = a; ctx.font = '800 92px "Inter Display"'; const fz = Math.min(92, 92 * (W - 220) / ctx.measureText(o.word).width);
    ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#fffaf2'; ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20; ctx.fillText(o.word, W / 2, cy); ctx.restore();
    const k = eOut((lt - o.at) / .45); if (lt <= o.at) return;
    const R = 360;
    ctx.save(); ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.strokeStyle = '#ff5a1a'; ctx.shadowColor = 'rgba(255,70,0,.95)'; ctx.shadowBlur = 60;
    ctx.beginPath(); ctx.arc(W / 2, cy, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k); ctx.stroke();
    const k2 = eOut((lt - o.at - .35) / .3); if (k2 > 0) { const d = R * .707; ctx.beginPath(); ctx.moveTo(W / 2 - d, cy - d); ctx.lineTo(W / 2 - d + 2 * d * k2, cy - d + 2 * d * k2); ctx.stroke(); }
    ctx.restore();
    if (o.sub) label(ctx, o.sub, W / 2, cy + R + 90, 44, clamp((lt - o.at - .6) / .3), 'center', 800);
  };
}

// vertical dependency chain: boxes light up top→down with glowing links; at o.breakAt they go dark one by one
// (falling, tilted, red) and o.end stamps a pill; o = {title, levels:[{text, t, sub?}], breakAt?, end?, endAt?, y?, gap?}
export function chainCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), gap = o.gap ?? 225, y0 = H * (o.y ?? .12), bw = W - 180, bh = 150;
    if (o.title) label(ctx, o.title, W / 2, y0 - 20, 46, a, 'center', 800);
    o.levels.forEach((L, i) => {
      const k = (lt - L.t) / .35; if (k <= 0) return;
      const y = y0 + 40 + i * gap, ke = eOut(k);
      const bk = o.breakAt != null ? clamp((lt - o.breakAt - i * .22) / .5) : 0, bke = eIO(bk);
      if (i > 0) { const prevOn = lt > o.levels[i - 1].t; if (prevOn) { const pts = []; for (let j = 0; j <= 20; j++) pts.push([W / 2, y - gap + bh + (gap - bh) * j / 20]); ctx.save(); ctx.globalAlpha = ke * (1 - bke); glowLine(ctx, pts, ke, 6); ctx.restore(); } }
      ctx.save(); ctx.globalAlpha = ke * (1 - .55 * bke); ctx.translate(W / 2, y + bh / 2 + bke * 60); ctx.rotate(bke * (i % 2 ? .07 : -.07)); const s = .85 + .15 * eOut(k); ctx.scale(s, s);
      ctx.fillStyle = bk > 0 ? `rgba(${40 + 60 * bke},14,10,.92)` : 'rgba(40,24,14,.92)'; ctx.strokeStyle = bk > 0 ? '#ff4a2a' : '#ffb347'; ctx.lineWidth = 5;
      ctx.shadowColor = bk > 0 ? 'rgba(255,40,0,.8)' : '#ff6a00'; ctx.shadowBlur = 36 * (1 - .5 * bke); ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 66px "Inter Display"'; const fz = Math.min(66, 66 * (bw - 70) / ctx.measureText(L.text).width);
      ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`; ctx.fillStyle = bk > 0 ? 'rgba(255,220,210,.75)' : '#fffaf2'; ctx.fillText(L.text, 0, L.sub ? -16 : 3);
      if (L.sub) { ctx.font = '600 34px Inter'; ctx.fillStyle = 'rgba(255,210,170,.8)'; ctx.fillText(L.sub, 0, 40); }
      ctx.restore();
    });
    if (o.end && lt > o.endAt) { const k = (lt - o.endAt) / .3; const yl = y0 + 40 + o.levels.length * gap + 20; ctx.save(); ctx.translate(W / 2, Math.min(yl, H * .62)); ctx.rotate(-.05); pill(ctx, o.end, 0, 0, k * 1.5, true); ctx.restore(); }
  };
}
// one big word with a small title above and a sub line below (both timed)
export function wordCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .34, 1.1);
    const a = eOut(lt / .3), cy = H * (o.y ?? .3);
    if (o.title) label(ctx, o.title, W / 2, cy - 170, 48, a, 'center', 800);
    const k = (lt - (o.at ?? .1)) / .3;
    if (k > 0) { ctx.save(); ctx.translate(W / 2, cy); const s = (.7 + .3 * eBk(clamp(k))) * (1 + .025 * Math.sin(Math.max(0, lt - (o.at ?? .1) - .3) * 1.6)); ctx.scale(s, s); ctx.font = `800 ${o.px ?? 150}px "Inter Display"`;
      const fz = Math.min(o.px ?? 150, (o.px ?? 150) * (W - 140) / ctx.measureText(o.word).width); bigNum(ctx, o.word, 0, 0, fz, clamp(k * 2));
      if (FX3()) { ctx.font = `800 ${fz}px "Inter Display"`; const ww = ctx.measureText(o.word).width; shimmer(ctx, 0, -fz * .35, ww, fz * .6, lt - (o.at ?? .1) - .4); underline(ctx, 0, fz * .32, ww * .9, (k - 1.2) / 1.6, lt); }
      ctx.restore(); }
    if (o.sub) label(ctx, o.sub, W / 2, cy + 150, 50, clamp((lt - (o.subAt ?? 1)) / .3), 'center', 700);
    if (o.pill) { const k2 = (lt - o.pillAt) / .3; if (k2 > 0) pill(ctx, o.pill, W / 2, cy + 270, k2 * 1.3, true); }
  };
}
// flat-then-vertical line chart (e.g. world GDP per person, year 0 → today). The line draws flat until o.flatEnd, then
// shoots up from o.spikeAt over o.spikeDur. o = {title, sub?, at, flatEnd, spikeAt, spikeDur?, x0Label, kneeLabel, endLabel, knee (0..1), pill?, pillAt?}
export function hockeyCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .4, 1.1);
    const a = eOut(lt / .3), L = 120, R = W - 110, T = H * .17, B = H * .5, knee = o.knee ?? .82;
    if (o.title) label(ctx, o.title, W / 2, T - 70, 50, a, 'center', 800);
    if (o.sub) label(ctx, o.sub, W / 2, T - 18, 34, a * .8, 'center', 600);
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,220,190,.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(L, T + 20); ctx.lineTo(L, B); ctx.lineTo(R, B); ctx.stroke(); ctx.restore();
    const p1 = clamp((lt - o.at) / (o.flatEnd - o.at)), p2 = clamp((lt - o.spikeAt) / (o.spikeDur ?? 1.4));
    const p = p1 * knee + eIO(p2) * (1 - knee);
    const f = x => x <= knee ? .025 + .015 * x / knee : .04 + .96 * Math.pow((x - knee) / (1 - knee), 2.2);
    const X = x => L + (R - L) * x, Y = v => B - (B - T - 40) * v;
    if (p > 0) { ctx.save(); ctx.beginPath(); for (let i = 0; i <= 200; i++) { const x = p * i / 200; i ? ctx.lineTo(X(x), Y(f(x))) : ctx.moveTo(X(x), Y(f(x))); }
      ctx.strokeStyle = orangeGrad(ctx, T, B); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.stroke();
      ctx.beginPath(); ctx.arc(X(p), Y(f(p)), 14, 0, 7); ctx.fillStyle = '#fff3e0'; ctx.fill(); ctx.restore(); }
    label(ctx, o.x0Label ?? 'YEAR 0', L, B + 60, 38, a, 'left', 800);
    label(ctx, o.kneeLabel ?? '1830', X(knee), B + 60, 38, clamp((lt - o.flatEnd + .4) / .3), 'center', 800);
    label(ctx, o.endLabel ?? '2022', R - 34, T + 40, 38, clamp((lt - o.spikeAt - .6) / .3), 'right', 800);
    if (o.pill) { const k2 = (lt - o.pillAt) / .3; if (k2 > 0) pill(ctx, o.pill, W / 2, B + 150, k2 * 1.3, true); }
  };
}

// ---------- line icons (glowing outline props that draw on, then float) ----------
// Each icon is drawn in a 200x200 box centred on 0,0. k = draw-on progress (0..1).
const ICONS = {
  phone: c => { c.roundRect(-55, -95, 110, 190, 22); c.moveTo(-18, -78); c.lineTo(18, -78); c.moveTo(-8, 76); c.lineTo(8, 76); },
  cable: c => { c.roundRect(-30, -95, 60, 70, 10); c.moveTo(-12, -95); c.lineTo(-12, -115); c.moveTo(12, -95); c.lineTo(12, -115);
    c.moveTo(0, -25); c.bezierCurveTo(0, 30, -70, 20, -60, 70); c.bezierCurveTo(-52, 105, 40, 110, 60, 70); },
  car: c => { c.moveTo(-95, 30); c.lineTo(-95, -5); c.lineTo(-60, -15); c.lineTo(-35, -55); c.lineTo(40, -55); c.lineTo(68, -15); c.lineTo(95, -5); c.lineTo(95, 30); c.lineTo(-95, 30);
    c.moveTo(-50, 30); c.arc(-50, 30, 20, 0, Math.PI * 2); c.moveTo(70, 30); c.arc(50, 30, 20, 0, Math.PI * 2); c.moveTo(-28, -15); c.lineTo(58, -15); },
  gift: c => { c.rect(-80, -20, 160, 110); c.rect(-90, -50, 180, 30); c.moveTo(0, -50); c.lineTo(0, 90);
    c.moveTo(0, -50); c.bezierCurveTo(-30, -100, -75, -75, -40, -50); c.moveTo(0, -50); c.bezierCurveTo(30, -100, 75, -75, 40, -50); },
  pin: c => { c.moveTo(0, 95); c.bezierCurveTo(-30, 40, -70, 0, -70, -35); c.arc(0, -35, 70, Math.PI, 0); c.bezierCurveTo(70, 0, 30, 40, 0, 95); c.moveTo(25, -35); c.arc(0, -35, 25, 0, Math.PI * 2); },
  shield: c => { c.moveTo(0, -95); c.lineTo(75, -65); c.lineTo(70, 10); c.bezierCurveTo(60, 55, 25, 80, 0, 95); c.bezierCurveTo(-25, 80, -60, 55, -70, 10); c.lineTo(-75, -65); c.lineTo(0, -95);
    c.moveTo(-30, 0); c.lineTo(-8, 24); c.lineTo(34, -24); },
  eye: c => { c.moveTo(-95, 0); c.bezierCurveTo(-50, -60, 50, -60, 95, 0); c.bezierCurveTo(50, 60, -50, 60, -95, 0); c.moveTo(30, 0); c.arc(0, 0, 30, 0, Math.PI * 2); },
  lock: c => { c.roundRect(-65, -15, 130, 105, 14); c.moveTo(-40, -15); c.lineTo(-40, -50); c.arc(0, -50, 40, Math.PI, 0); c.lineTo(40, -15); c.moveTo(0, 25); c.lineTo(0, 50); },
  chat: c => { c.roundRect(-90, -70, 180, 115, 26); c.moveTo(-40, 45); c.lineTo(-55, 85); c.lineTo(-5, 45); c.moveTo(-50, -25); c.lineTo(50, -25); c.moveTo(-50, 5); c.lineTo(20, 5); },
  key: c => { c.moveTo(-30, 0); c.arc(-55, 0, 25, 0, Math.PI * 2); c.moveTo(-30, 0); c.lineTo(90, 0); c.lineTo(90, 25); c.moveTo(60, 0); c.lineTo(60, 22); },
  camera: c => { c.roundRect(-85, -45, 130, 70, 14); c.moveTo(45, -25); c.lineTo(85, -40); c.lineTo(85, 10); c.lineTo(45, -5);
    c.moveTo(-20, 25); c.lineTo(-20, 70); c.lineTo(-70, 70); c.moveTo(-40, -10); c.arc(-50, -10, 10, 0, Math.PI * 2); },
  card: c => { c.roundRect(-90, -60, 180, 120, 16); c.roundRect(-65, -30, 45, 36, 6); c.moveTo(-65, 35); c.lineTo(20, 35);
    c.moveTo(40, -20); c.arc(30, -20, 10, 0, Math.PI * 2); c.moveTo(55, -32); c.arc(30, -20, 25, -.6, .6); },
  cookie: c => { c.arc(0, 0, 80, 0, Math.PI * 2); c.moveTo(-18, -30); c.arc(-28, -30, 10, 0, 7); c.moveTo(40, -10); c.arc(30, -10, 10, 0, 7);
    c.moveTo(-10, 35); c.arc(-20, 35, 10, 0, 7); c.moveTo(42, 40); c.arc(35, 40, 7, 0, 7); },
  laptop: c => { c.roundRect(-75, -70, 150, 100, 10); c.moveTo(-100, 45); c.lineTo(100, 45); c.lineTo(85, 60); c.lineTo(-85, 60); c.lineTo(-100, 45);
    c.moveTo(6, -55); c.arc(0, -55, 6, 0, 7); },
  ai: c => { c.roundRect(-75, -60, 150, 120, 30); c.moveTo(-28, -5); c.arc(-35, -5, 7, 0, 7); c.moveTo(42, -5); c.arc(35, -5, 7, 0, 7); c.moveTo(-25, 30); c.lineTo(25, 30); c.moveTo(0, -60); c.lineTo(0, -90); c.moveTo(8, -95); c.arc(0, -95, 8, 0, 7); },
};
export function lineIcon(ctx, name, x, y, s, k, a = 1) {
  if (k <= 0) return; const L = 1400;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a; ctx.lineJoin = ctx.lineCap = 'round';
  ctx.beginPath(); ICONS[name](ctx); ctx.setLineDash([L * eOut(k), L]);
  ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 46 / s; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 9 / s * 1.4; ctx.stroke();
  ctx.shadowBlur = 0; ctx.strokeStyle = '#fff3d6'; ctx.lineWidth = 3.2 / s * 1.4; ctx.stroke(); ctx.restore();
}
// wrap any card with a big floating icon in its empty lower area. ic = {n, at, y (0..1 of H), s, x?}
export function iconed(draw, ic) {
  return (ctx, lt, env) => {
    draw(ctx, lt, env);
    const list = Array.isArray(ic) ? ic : [ic];
    for (const i of list) { const k = (lt - (i.at ?? .2)) / (i.dur ?? .9); if (k <= 0) continue;
      const fl = Math.sin(lt * 1.3 + (i.x ?? .5) * 5) * 10, sc = (i.s ?? 2.2) * (.85 + .15 * eOut(k * 1.5));
      lineIcon(ctx, i.n, env.W * (i.x ?? .5), env.H * (i.y ?? .66) + fl, sc, k, clamp(k * 3) * (i.a ?? .95)); }
  };
}
// a phone screen where text types at a given speed, with a live chars/sec counter (e.g. the OMG cable demo)
export function typeCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .4, 1.1);
    const a = eOut(lt / .3); if (o.title) label(ctx, o.title, W / 2, H * .12, 48, a, 'center', 800);
    const pw = 560, ph = o.ph ?? 700, px = W / 2 - pw / 2, py = H * .17, ML = Math.floor((ph - 210) / 50);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(20,12,6,.95)'; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40;
    ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 60); ctx.fill(); ctx.stroke(); ctx.restore();
    const n = Math.max(0, Math.floor((lt - o.at) * (o.cps ?? 300))), txt = o.text.slice(0, n);
    ctx.save(); ctx.beginPath(); ctx.rect(px + 30, py + 90, pw - 60, ph - 150); ctx.clip(); ctx.font = '600 40px Inter'; ctx.fillStyle = '#fffaf2';
    const words = txt.split(' '); let line = '', y = py + 150; const lines = [];
    for (const w of words) { const t = line ? line + ' ' + w : w; if (ctx.measureText(t).width > pw - 90) { lines.push(line); line = w; } else line = t; } lines.push(line);
    const top = Math.max(0, lines.length - ML); lines.slice(top).forEach((l, i) => ctx.fillText(l, px + 45, y + i * 50));
    if (lt > o.at && Math.floor(lt * 3) % 2 === 0) { const lw = ctx.measureText(lines[lines.length - 1]).width; ctx.fillStyle = '#ffb347'; ctx.fillRect(px + 48 + lw, y + (Math.min(lines.length, ML) - 1) * 50 - 34, 4, 42); }
    ctx.restore();
    if (o.counter && lt > o.at) { const k = clamp((lt - o.at) / .6); ctx.save(); ctx.translate(W / 2, py + ph + 190); ctx.scale(.8 + .2 * eOut(k), .8 + .2 * eOut(k));
      bigNum(ctx, String(Math.round((o.cps ?? 300) * eOut(clamp((lt - o.at) / 1.2)))), 0, 0, 150, k); ctx.restore();
      label(ctx, o.counter, W / 2, py + ph + 270, 44, k, 'center', 800); }
  };
}
// an abstract city map: a phone dot moves around, leaves pings, the pings sell as dots to a broker; then hotspots glow
// o = {title, at, hotAt, hot:[{x,y,label}], brokerAt?, broker?}
export function mapCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .42, 1.1);
    const a = eOut(lt / .3); if (o.title) label(ctx, o.title, W / 2, H * .12, 48, a, 'center', 800);
    const mx = 90, my = H * .16, mw = W - 180, mh = 900;
    ctx.save(); ctx.globalAlpha = a * .9; ctx.strokeStyle = 'rgba(255,200,150,.16)'; ctx.lineWidth = 3;
    let sd = 5; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 9; i++) { const y = my + mh * (i + .5) / 9 + (rnd() - .5) * 30; ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + mw, y + (rnd() - .5) * 60); ctx.stroke(); }
    for (let i = 0; i < 7; i++) { const x = mx + mw * (i + .5) / 7 + (rnd() - .5) * 30; ctx.beginPath(); ctx.moveTo(x, my); ctx.lineTo(x + (rnd() - .5) * 60, my + mh); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(255,180,90,.35)'; ctx.lineWidth = 4; ctx.strokeRect(mx, my, mw, mh); ctx.restore();
    const path = o.hot.map(h => [mx + mw * h.x, my + mh * h.y]); path.push(path[0]);
    const pos = u => { const seg = u * (path.length - 1), i = Math.min(path.length - 2, Math.floor(seg)), f = seg - i; return [path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f]; };
    const tm = lt - o.at; if (tm > 0) {
      const loops = tm / (o.loop ?? 4.5);
      for (let j = 0; j < Math.min(60, Math.floor(tm * 8)); j++) { const u = ((j / 8) / (o.loop ?? 4.5)) % 1, [x, y] = pos(u); ctx.save(); ctx.globalAlpha = .55 * a; ctx.fillStyle = '#ffb238'; ctx.beginPath(); ctx.arc(x + Math.sin(j * 7) * 8, y + Math.cos(j * 5) * 8, 7, 0, 7); ctx.fill(); ctx.restore(); }
      const [x, y] = pos(loops % 1); dot(ctx, x, y, 20);
    }
    o.hot.forEach((h, i) => { const k = (lt - (h.at ?? o.hotAt + i * .5)) / .4; if (k <= 0) return; const x = mx + mw * h.x, y = my + mh * h.y;
      ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, 130 * eOut(k)); g.addColorStop(0, 'rgba(255,120,20,.65)'); g.addColorStop(1, 'rgba(255,90,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 130, 0, 7); ctx.fill(); ctx.restore();
      ctx.save(); ctx.translate(x, y - 70); ctx.rotate(-.04); pill(ctx, h.label, 0, 0, k * 1.3, true); ctx.restore(); });
    if (o.broker && lt > o.brokerAt) { const k = clamp((lt - o.brokerAt) / .35); ctx.save(); ctx.translate(W / 2, my + mh + 110); ctx.rotate(-.03); pill(ctx, o.broker, 0, 0, k * 1.3, true); ctx.restore(); }
  };
}

// ---------- batch 3 cards ----------
// a "data dossier": a pictogram in a frame, fields fill in one by one (redacted bars that resolve into text),
// the sources that leaked each one pop in as small pills, then a stamp. o = {title, fields:[{k, v, t}], srcs:[{text, t}], stamp, stampAt}
export function profileCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), x0 = 80, y0 = H * (o.y ?? .14), cw = W - 160, ch = 150 + o.fields.length * 140;
    if (o.title) label(ctx, o.title, W / 2, y0 - 30, 48, a, 'center', 800);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(24,15,9,.94)'; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40;
    ctx.beginPath(); ctx.roundRect(x0, y0, cw, ch, 40); ctx.fill(); ctx.stroke(); ctx.restore();
    // photo frame + person
    ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(255,200,150,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x0 + 40, y0 + 60, 220, 280, 24); ctx.stroke(); ctx.restore();
    const lit = o.fields.filter(f => lt > f.t).length / o.fields.length;
    ctx.save(); ctx.globalAlpha = a; person2d(ctx, x0 + 150, y0 + 230, 2.1, lit > 0, clamp(lt / .5)); ctx.restore();
    if (lit > 0) { const sy = y0 + 50 + 260 * ((lt * .45) % 1); ctx.save(); ctx.globalAlpha = .5 * a; ctx.fillStyle = '#ffb347'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 20; ctx.fillRect(x0 + 44, sy, 212, 3); ctx.restore(); }
    o.fields.forEach((f, i) => {
      const y = y0 + 95 + i * 140, fx = x0 + 300, k = (lt - f.t) / .45;
      label(ctx, f.k, fx, y, 34, a * .75, 'left', 700);
      const bw = cw - 340;
      if (k <= 0) { ctx.save(); ctx.globalAlpha = .22 * a; ctx.fillStyle = '#f6e6d2'; ctx.beginPath(); ctx.roundRect(fx, y + 22, bw * .8, 48, 10); ctx.fill(); ctx.restore(); return; }
      const n = Math.ceil(f.v.length * clamp(k)); ctx.save(); ctx.font = '800 62px "Inter Display"'; const fz = Math.min(62, 62 * bw / ctx.measureText(f.v).width);
      ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`; ctx.fillStyle = '#fffaf2'; ctx.shadowColor = 'rgba(255,106,0,.7)'; ctx.shadowBlur = k < 1 ? 30 : 10; ctx.fillText(f.v.slice(0, n), fx, y + 72); ctx.restore();
    });
    (o.srcs || []).forEach((s, i) => { const k = (lt - s.t) / .35; if (k <= 0) return; ctx.save(); ctx.translate(W / 2 + (i % 2 ? 1 : -1) * 0, y0 + ch + 90 + i * 105); ctx.rotate(i % 2 ? .025 : -.025); pill(ctx, s.text, 0, 0, k * 1.2, false); ctx.restore(); });
    if (o.stamp && lt > o.stampAt) { const k = (lt - o.stampAt) / .3, n = (o.srcs || []).length; ctx.save(); ctx.translate(W / 2, y0 + ch + 90 + n * 105 + 20); ctx.rotate(-.05); pill(ctx, o.stamp, 0, 0, k * 1.4, true); ctx.restore(); }
  };
}
// a search bar types a city name, then a grid of live camera tiles pops in (abstract line-art rooms, LIVE dots)
// o = {title, query, at, tiles:[{label, t, scene}], stamp, stampAt}
export function camGridCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .4, 1.1);
    const a = eOut(lt / .3); if (o.title) label(ctx, o.title, W / 2, H * .1, 48, a, 'center', 800);
    const sy = H * .13, sw = W - 200;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(30,19,11,.95)'; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 4; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.roundRect(100, sy, sw, 100, 50); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(160, sy + 46, 18, 0, 7); ctx.moveTo(173, sy + 59); ctx.lineTo(188, sy + 74); ctx.stroke();
    const q = o.query.slice(0, Math.max(0, Math.floor((lt - (o.at ?? .3)) * 14))); ctx.font = '600 44px Inter'; ctx.fillStyle = '#fffaf2'; ctx.textBaseline = 'middle'; ctx.fillText(q, 220, sy + 52);
    if (Math.floor(lt * 3) % 2 === 0) { ctx.fillStyle = '#ffb347'; ctx.fillRect(224 + ctx.measureText(q).width, sy + 30, 4, 44); }
    ctx.restore();
    const tw = 420, th = 300, gx = (W - 2 * tw) / 3, y0 = sy + 150;
    o.tiles.forEach((T, i) => {
      const k = (lt - T.t) / .35; if (k <= 0) return; const ke = eOut(k), c = i % 2, r = Math.floor(i / 2), x = gx + c * (tw + gx), y = y0 + r * (th + 40);
      ctx.save(); ctx.globalAlpha = ke; ctx.translate(x + tw / 2, y + th / 2); const s = .85 + .15 * eBk(k); ctx.scale(s, s); ctx.translate(-tw / 2, -th / 2);
      ctx.fillStyle = 'rgba(14,10,7,.96)'; ctx.beginPath(); ctx.roundRect(0, 0, tw, th, 18); ctx.fill(); ctx.save(); ctx.clip();
      ctx.strokeStyle = 'rgba(255,200,150,.42)'; ctx.lineWidth = 4; ctx.beginPath(); const sc = T.scene ?? i % 4;
      if (sc === 0) { ctx.rect(150, 70, 120, 230); ctx.moveTo(250, 190); ctx.arc(245, 190, 5, 0, 7); ctx.moveTo(0, 300); ctx.lineTo(420, 300); }               // front door
      else if (sc === 1) { ctx.moveTo(60, 230); ctx.lineTo(60, 170); ctx.lineTo(360, 170); ctx.lineTo(360, 230); ctx.rect(40, 200, 340, 60); ctx.rect(250, 50, 120, 80); } // couch + window
      else if (sc === 2) { ctx.moveTo(0, 250); ctx.lineTo(420, 210); ctx.rect(80, 120, 70, 110); ctx.rect(260, 100, 90, 120); ctx.moveTo(300, 100); ctx.lineTo(305, 60); } // street
      else { ctx.rect(70, 160, 280, 90); ctx.moveTo(70, 160); ctx.lineTo(110, 110); ctx.lineTo(390, 110); ctx.lineTo(350, 160); ctx.moveTo(390, 110); ctx.lineTo(390, 200); ctx.lineTo(350, 250); } // desk
      ctx.stroke();
      for (let j = 0; j < th; j += 6) { ctx.fillStyle = `rgba(255,200,150,${.025 + .02 * Math.sin(j * .3 + lt * 8)})`; ctx.fillRect(0, j, tw, 2); }
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,180,90,.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(0, 0, tw, th, 18); ctx.stroke();
      const bl = .55 + .45 * Math.sin(lt * 6 + i); ctx.fillStyle = `rgba(255,60,30,${bl})`; ctx.shadowColor = '#ff3a10'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(34, 34, 11, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
      ctx.font = '800 28px Inter'; ctx.fillStyle = '#fffaf2'; ctx.textBaseline = 'middle'; ctx.fillText('LIVE', 54, 35);
      if (T.label) { ctx.font = '700 26px Inter'; ctx.fillStyle = 'rgba(255,225,190,.85)'; ctx.textAlign = 'right'; ctx.fillText(T.label, tw - 20, th - 26); }
      ctx.restore();
    });
    if (o.stamp && lt > o.stampAt) { const k = (lt - o.stampAt) / .3, rows = Math.ceil(o.tiles.length / 2); ctx.save(); ctx.translate(W / 2, y0 + rows * (th + 40) + 50); ctx.rotate(-.04); pill(ctx, o.stamp, 0, 0, k * 1.4, true); ctx.restore(); }
  };
}
// a settings screen: rows with switches; each switch flips ON at its time (glow + pop). o = {title, head?, rows:[{text, sub?, t}], y?, gap?}
export function toggleCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), x0 = 90, w = W - 180, gap = o.gap ?? 190, y0 = H * (o.y ?? .15), ph = 70 + o.rows.length * gap;
    if (o.title) label(ctx, o.title, W / 2, y0 - 30, 48, a, 'center', 800);
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(24,15,9,.94)'; ctx.strokeStyle = 'rgba(255,180,90,.7)'; ctx.lineWidth = 4; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 30;
    ctx.beginPath(); ctx.roundRect(x0, y0, w, ph, 40); ctx.fill(); ctx.stroke(); ctx.restore();
    o.rows.forEach((R, i) => {
      const y = y0 + 35 + i * gap + gap / 2, ra = a * clamp((lt - (R.show ?? 0)) / .3), on = eIO((lt - R.t) / .3), pop = lt > R.t ? Math.sin(clamp((lt - R.t) / .35) * Math.PI) : 0;
      if (i) { ctx.save(); ctx.globalAlpha = a * .5; ctx.fillStyle = 'rgba(255,200,150,.18)'; ctx.fillRect(x0 + 40, y - gap / 2, w - 80, 2); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = ra; ctx.font = '800 50px "Inter Display"'; const tw = w - 300, fz = Math.min(50, 50 * tw / ctx.measureText(R.text).width); ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`;
      ctx.fillStyle = on > .5 ? '#fffaf2' : 'rgba(246,230,210,.7)'; ctx.textBaseline = 'middle'; ctx.fillText(R.text, x0 + 50, R.sub ? y - 20 : y);
      if (R.sub) { ctx.font = '600 32px Inter'; ctx.fillStyle = 'rgba(255,210,170,.75)'; ctx.fillText(R.sub, x0 + 50, y + 32); }
      const sx = x0 + w - 190, sw = 140, sh = 76; ctx.translate(sx + sw / 2, y); ctx.scale(1 + .12 * pop, 1 + .12 * pop); ctx.translate(-sw / 2, -sh / 2);
      ctx.fillStyle = on > 0 ? `rgba(${40 + 215 * on},${30 + 110 * on},${20 - 10 * on},1)` : 'rgba(80,60,48,.9)'; if (on > 0) { ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40 * on; }
      ctx.beginPath(); ctx.roundRect(0, 0, sw, sh, sh / 2); ctx.fill(); ctx.shadowBlur = 0;
      ctx.fillStyle = '#fff6ea'; ctx.beginPath(); ctx.arc(sh / 2 + (sw - sh) * on, sh / 2, sh / 2 - 7, 0, 7); ctx.fill();
      ctx.restore();
    });
    if (o.pill && lt > o.pillAt) { ctx.save(); ctx.translate(W / 2, y0 + ph + 90); ctx.rotate(-.04); pill(ctx, o.pill, 0, 0, (lt - o.pillAt) / .3 * 1.3, true); ctx.restore(); }
  };
}
// a token slides down through a stack of security gates; each gate is struck through as it passes
// o = {title, token, at, gates:[{text, t}], stamp, stampAt}
export function bypassCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), y0 = H * .14, gap = 230, gw = W - 240;
    if (o.title) label(ctx, o.title, W / 2, y0 - 20, 48, a, 'center', 800);
    const gy = i => y0 + 190 + i * gap;
    o.gates.forEach((g, i) => {
      const y = gy(i), passed = clamp((lt - g.t) / .35), ap = a * clamp((lt - (o.at ?? 0) - i * .15) / .3);
      ctx.save(); ctx.globalAlpha = ap; ctx.fillStyle = 'rgba(30,19,11,.94)'; ctx.strokeStyle = passed > 0 ? 'rgba(255,120,60,.55)' : '#ffb347'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.roundRect(W / 2 - gw / 2, y - 70, gw, 140, 34); ctx.fill(); ctx.stroke();
      ctx.font = '800 64px "Inter Display"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = passed > 0 ? 'rgba(246,230,210,.55)' : '#fffaf2'; ctx.fillText(g.text, W / 2 + 30, y + 2);
      lineIcon(ctx, 'lock', W / 2 - gw / 2 + 90, y, .5, 1, passed > 0 ? .45 : 1);
      if (passed > 0) { const tw = ctx.measureText(g.text).width + 60; ctx.strokeStyle = '#ff5a1a'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.shadowColor = '#ff3a00'; ctx.shadowBlur = 30;
        ctx.beginPath(); ctx.moveTo(W / 2 + 30 - tw / 2, y + 4); ctx.lineTo(W / 2 + 30 - tw / 2 + tw * eOut(passed), y + 4); ctx.stroke(); }
      ctx.restore();
    });
    // token position: between gates, by time
    const ts = [o.at ?? 0, ...o.gates.map(g => g.t)], ys = [y0 + 60, ...o.gates.map((g, i) => gy(i))];
    let ty = ys[0]; for (let i = 1; i < ts.length; i++) { if (lt >= ts[i]) ty = ys[i]; else { const k = eIO((lt - ts[i - 1]) / (ts[i] - ts[i - 1])); ty = ys[i - 1] + (ys[i] - ys[i - 1]) * clamp(k); break; } }
    if (lt > ts[ts.length - 1]) ty = ys[ys.length - 1] + Math.min(1, (lt - ts[ts.length - 1]) / .6) * 150;
    if (lt > (o.at ?? 0)) { ctx.save(); ctx.translate(W - 150, ty); lineIcon(ctx, o.icon ?? 'cookie', 0, 0, .7, clamp((lt - (o.at ?? 0)) / .6)); ctx.restore();
      if (o.token) label(ctx, o.token, W - 150, ty + 100, 30, a, 'center', 800); }
    if (o.stamp && lt > o.stampAt) { ctx.save(); ctx.translate(W / 2, gy(o.gates.length) + 80); ctx.rotate(-.04); pill(ctx, o.stamp, 0, 0, (lt - o.stampAt) / .3 * 1.4, true); ctx.restore(); }
  };
}
// a crowd in the stands; a face-recognition box sweeps across, locks on one man ("MATCH"), then links fan out to pills
// o = {title, at, matchAt, hot?, links:[{text, t}], score?}
export function faceIdCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .34, 1.1);
    const a = eOut(lt / .3), y0 = H * .2; if (o.title) label(ctx, o.title, W / 2, y0 - 60, 48, a, 'center', 800);
    const P = []; for (let r = 0; r < 3; r++) for (let c = 0; c < 6 - (r % 2); c++) P.push([140 + c * 160 + (r % 2) * 80, y0 + 120 + r * 215]);
    const hot = o.hot ?? 8, matched = lt > o.matchAt;
    P.forEach(([x, y], i) => { ctx.save(); ctx.globalAlpha = a * (matched && i !== hot ? .55 : 1); person2d(ctx, x, y, 1.55, matched && i === hot, clamp((lt - o.matchAt) / .3)); ctx.restore(); });
    // scanning box: wanders over faces until the match, then snaps to the hot one
    const [hx, hy] = P[hot]; let bx, by;
    if (!matched) { const u = Math.max(0, lt - (o.at ?? .3)) * 1.6, j = Math.floor(u) % P.length, f = eIO(u % 1), [x1, y1] = P[j], [x2, y2] = P[(j + 5) % P.length]; bx = x1 + (x2 - x1) * f; by = y1 + (y2 - y1) * f; }
    else { const k = eOut((lt - o.matchAt) / .3); bx = hx; by = hy; }
    if (lt > (o.at ?? .3)) { const s = matched ? 1 + .25 * (1 - eOut((lt - o.matchAt) / .4)) : 1, bw = 160 * s, by0 = by - 62;
      ctx.save(); ctx.strokeStyle = matched ? '#ffd08a' : 'rgba(255,190,120,.8)'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = matched ? 40 : 18;
      const L = 30; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const cx = bx + sx * bw / 2, cy = by0 + sy * bw / 2; ctx.beginPath(); ctx.moveTo(cx - sx * L, cy); ctx.lineTo(cx, cy); ctx.lineTo(cx, cy - sy * L); ctx.stroke(); });
      ctx.restore();
      if (matched) pill(ctx, o.score ?? 'MATCH', hx, by0 - bw / 2 - 50, (lt - o.matchAt) / .3 * 1.2, true); }
    const ly = y0 + 120 + 3 * 215 + 60;
    (o.links || []).forEach((L, i) => { const k = (lt - L.t) / .35; if (k <= 0) return; const tx = W / 2, ty = ly + i * 115;
      const pts = []; for (let j = 0; j <= 20; j++) { const u = j / 20; pts.push([hx + (tx - 260 - hx) * u, hy + 40 + (ty - hy - 40) * u]); } ctx.save(); ctx.globalAlpha = .7; glowLine(ctx, pts, eOut(k), 4); ctx.restore();
      pill(ctx, L.text, tx, ty, k * 1.2, i === o.links.length - 1); });
  };
}

// ---------- batch 4 cards (finance) ----------
// two lines draw on across years, then a marker where they cross. o = {title, sub?, at, dur, years:[y0,y1], max,
// a:{label, pts:[[year,v]...]}, b:{label, pts}, crossYear?, crossAt?, cross?:'pill text', unit?}
export function lineChartCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), L = 130, R = W - 90, T = H * (o.top ?? .2), B = T + 760;
    if (o.title) label(ctx, o.title, W / 2, T - 90, 50, a, 'center', 800);
    if (o.sub) label(ctx, o.sub, W / 2, T - 36, 32, a * .8, 'center', 600);
    grid(ctx, L, T, R - L, B - T, a);
    const [y0, y1] = o.years, X = y => L + (R - L) * (y - y0) / (y1 - y0), Y = v => B - (B - T) * v / o.max;
    for (let i = 0; i <= 4; i++) label(ctx, `${Math.round(o.max * i / 4)}${o.unit ?? '%'}`, L - 18, Y(o.max * i / 4) + 12, 30, a * .8, 'right', 700);
    label(ctx, String(y0), L, B + 56, 34, a, 'left', 800); label(ctx, String(y1), R, B + 56, 34, a, 'right', 800);
    const k = eIO((lt - o.at) / o.dur), ye = y0 + (y1 - y0) * k;
    const path = s => { const out = []; for (let i = 0; i < s.pts.length - 1; i++) { const [ya, va] = s.pts[i], [yb, vb] = s.pts[i + 1];
      for (let j = 0; j < 12; j++) { const yy = ya + (yb - ya) * j / 12; if (yy > ye) return out; out.push([X(yy), Y(va + (vb - va) * j / 12)]); } }
      const [yl, vl] = s.pts[s.pts.length - 1]; if (yl <= ye) out.push([X(yl), Y(vl)]); return out; };
    if (k > 0) {
      const pb = path(o.b); if (pb.length > 1) { ctx.save(); ctx.globalAlpha = .9; ctx.lineJoin = ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,240,220,.85)'; ctx.lineWidth = 7;
        ctx.beginPath(); pb.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); ctx.restore();
        const [bx, by] = pb[pb.length - 1]; label(ctx, o.b.label, Math.min(bx, R - 10), by - 30, 34, 1, 'right', 800); }
      const pa = path(o.a); if (pa.length > 1) { const [ax, ay] = glowLine(ctx, pa, 1, 10); dot(ctx, ax, ay, 13); label(ctx, o.a.label, Math.min(ax, R - 10), ay + 62, 34, 1, 'right', 800); }
    }
    if (o.crossYear && lt > o.crossAt) { const kk = clamp((lt - o.crossAt) / .4), x = X(o.crossYear), y = Y(o.crossV ?? o.max * .6);
      ctx.save(); ctx.globalAlpha = kk; ctx.strokeStyle = '#ffd08a'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 40; ctx.setLineDash([14, 12]);
      ctx.beginPath(); ctx.moveTo(x, T); ctx.lineTo(x, B); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.arc(x, y, 60 * (1.4 - .4 * eOut(kk)), 0, 7); ctx.stroke(); ctx.restore();
      if (o.cross) { ctx.save(); ctx.translate(W / 2, B + 160); ctx.rotate(-.03); pill(ctx, o.cross, 0, 0, kk * 1.3, true); ctx.restore(); } }
  };
}
// a live savings calculator: two rows (rate -> pot) whose pots count up as years tick by, with a bar each.
// o = {title, sub, at, dur, years, rows:[{label, pct, pot, hot?}], pill?, pillAt?}
export function calcCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3), x0 = 110, w = W - 220, y0 = H * (o.y ?? .15);
    if (o.title) label(ctx, o.title, W / 2, y0, 50, a, 'center', 800);
    if (o.sub) label(ctx, o.sub, W / 2, y0 + 54, 32, a * .85, 'center', 600);
    const lastT = Math.max(0, ...o.rows.map(r => lt - o.at >= (r.t ?? 0) ? (r.t ?? 0) : 0)), k = clamp((lt - o.at - lastT) / o.dur), yr = Math.round(o.years * k), max = Math.max(...o.rows.map(r => r.pot));
    const g = o.growth ?? .06, f = n => n <= 0 ? 0 : (Math.pow(1 + g, n) - 1) / (Math.pow(1 + g, o.years) - 1);
    label(ctx, `YEAR ${yr}`, W / 2, y0 + 150, 44, clamp((lt - o.at + .2) / .3), 'center', 800);
    o.rows.forEach((r, i) => { const t0 = o.at + (r.t ?? 0), y = y0 + 260 + i * 300, ka = clamp((lt - t0 + .4) / .3); if (ka <= 0) return;
      const pot = r.pot * f(o.years * clamp((lt - t0) / o.dur));
      label(ctx, r.label, x0, y, 54, ka, 'left', 800);
      ctx.save(); ctx.globalAlpha = ka; ctx.fillStyle = 'rgba(255,200,150,.1)'; ctx.beginPath(); ctx.roundRect(x0, y + 30, w, 80, 40); ctx.fill();
      ctx.fillStyle = r.hot ? orangeGrad(ctx, y + 30, y + 110) : 'rgba(255,230,200,.75)'; if (r.hot) { ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 36; }
      ctx.beginPath(); ctx.roundRect(x0, y + 30, Math.max(80, w * pot / max), 80, 40); ctx.fill(); ctx.restore();
      ctx.save(); ctx.globalAlpha = ka; ctx.translate(x0 + w, y + 200); bigNum(ctx, '$' + Math.round(pot).toLocaleString('en-US'), 0, 0, 92, 1, 'right'); ctx.restore(); });
    if (o.pill && lt > o.pillAt) { const kk = clamp((lt - o.pillAt) / .3); ctx.save(); ctx.translate(W / 2, y0 + 260 + o.rows.length * 300 + 40); ctx.rotate(-.03); pill(ctx, o.pill, 0, 0, kk * 1.3, true); ctx.restore(); }
  };
}
// Earth with satellites on rings; at o.crashAt two collide and debris multiplies (the Kessler effect)
// o = {title, at, n?, crashAt, stamp?, stampAt?, rows?:[{text,t}]}
export function orbitCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), cx = W / 2, cy = H * (o.y ?? .4), R0 = 150;
    if (o.title) label(ctx, o.title, W / 2, H * .12, 50, a, 'center', 800);
    ctx.save(); ctx.globalAlpha = a; const g = ctx.createRadialGradient(cx - 40, cy - 40, 10, cx, cy, R0); g.addColorStop(0, 'rgba(255,190,120,.55)'); g.addColorStop(1, 'rgba(120,50,10,.25)');
    ctx.fillStyle = g; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 5; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 50; ctx.beginPath(); ctx.arc(cx, cy, R0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
    const rings = [[260, .1], [330, -.35], [400, .25]];
    rings.forEach(([r, tilt]) => { ctx.save(); ctx.globalAlpha = a * .35; ctx.strokeStyle = '#ffd8a8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(cx, cy, r, r * .42, tilt, 0, 7); ctx.stroke(); ctx.restore(); });
    const n = o.n ?? 26, ka = clamp((lt - o.at) / 1.5); let sd = 3; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const crash = o.crashAt != null ? lt - o.crashAt : -1;
    for (let i = 0; i < n; i++) { if (i / n > ka) break; const [r, tilt] = rings[i % 3], ph = rnd() * 7, sp = (.25 + rnd() * .2) * (i % 2 ? 1 : -1);
      const th = ph + lt * sp, ex = Math.cos(th) * r, ey = Math.sin(th) * r * .42, x = cx + ex * Math.cos(tilt) - ey * Math.sin(tilt), y = cy + ex * Math.sin(tilt) + ey * Math.cos(tilt);
      ctx.save(); ctx.fillStyle = '#fff1d0'; ctx.shadowColor = '#ff7a10'; ctx.shadowBlur = 20; ctx.fillRect(x - 7, y - 4, 14, 8); ctx.restore(); }
    if (crash > 0) { const px = cx + 230, py = cy - 110, kk = clamp(crash / .25);
      ctx.save(); ctx.globalAlpha = 1 - clamp((crash - .3) / .6); const fl = ctx.createRadialGradient(px, py, 0, px, py, 120 * kk); fl.addColorStop(0, 'rgba(255,240,200,.95)'); fl.addColorStop(1, 'rgba(255,90,0,0)'); ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(px, py, 120, 0, 7); ctx.fill(); ctx.restore();
      const m = Math.min(160, Math.floor(8 * Math.pow(2.2, crash))); let s2 = 9; const r2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
      for (let j = 0; j < m; j++) { const ang = r2() * 7, sp = 60 + r2() * 260, life = crash - (j / 8) * .15; if (life <= 0) continue;
        const d = sp * Math.min(life, 4), x = px + Math.cos(ang) * d - life * 40, y = py + Math.sin(ang) * d * .7 + life * 20;
        ctx.save(); ctx.globalAlpha = .9; ctx.fillStyle = j % 5 ? '#ffb347' : '#fff1d0'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 14; ctx.fillRect(x - 5, y - 5, 10, 10); ctx.restore(); } }
    (o.rows ?? []).forEach((r, i) => label(ctx, r.text, W / 2, cy + 600 + i * 80, i ? 44 : 52, clamp((lt - r.t) / .3), 'center', 800));
    if (o.stamp && lt > o.stampAt) { const kk = clamp((lt - o.stampAt) / .3); ctx.save(); ctx.translate(W / 2, cy + 470 - 30); ctx.rotate(-.04); pill(ctx, o.stamp, 0, 0, kk * 1.3, true); ctx.restore(); }
  };
}

// v2 text hook (owner 2026-12-10): the first seconds carry a BIG two-line hook (question / controversial claim) over the
// face, white with one orange key phrase, then it shrinks into the top pill and stays until t1.
// lines: ['line one', 'LINE TWO'] ; key: index of the orange line
export function hookOverlay(lines, t1, o = {}) {
  const big = o.big ?? 3.2;
  return (ctx, lt, { W, H }) => {
    const k = lt / .45, out = clamp((lt - t1 + .3) / .3); if (k <= 0 || out >= 1) return;
    const m = eIO(clamp((lt - big) / .5));              // 0 = big hook, 1 = small pill
    ctx.save(); ctx.globalAlpha = 1 - out;
    const g = ctx.createLinearGradient(0, 0, 0, H * (.36 - .14 * m)); g.addColorStop(0, `rgba(0,0,0,${.7 - .1 * m})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .4);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (m < 1) {
      ctx.save(); ctx.globalAlpha *= 1 - m; const cy = H * (.15 - .05 * m);
      lines.forEach((ln, i) => {
        const ki = clamp((lt - i * .22) / .4); if (ki <= 0) return;
        const isKey = i === (o.key ?? lines.length - 1); let px = isKey ? 96 : 70;
        ctx.font = `800 ${px}px "Inter Display"`; const tw = ctx.measureText(ln).width; if (tw > W * .88) { px = Math.floor(px * W * .88 / tw); ctx.font = `800 ${px}px "Inter Display"`; }
        const y = cy + (i - (lines.length - 1) / 2) * 112 + (1 - eOut(ki)) * 40, sc = .8 + .2 * eBk(ki) + .015 * Math.sin(lt * 4);
        ctx.save(); ctx.translate(W / 2, y); ctx.scale(sc, sc); ctx.globalAlpha *= clamp(ki * 2);
        ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 8; ctx.lineJoin = 'round'; ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(20,8,2,.85)'; ctx.strokeText(ln, 0, 0);
        ctx.shadowOffsetY = 0;
        if (isKey) { ctx.shadowColor = 'rgba(255,106,0,.9)'; ctx.shadowBlur = 44; ctx.fillStyle = orangeGrad(ctx, -px * .5, px * .5); }
        else { ctx.shadowColor = 'rgba(255,190,120,.35)'; ctx.shadowBlur = 18; ctx.fillStyle = '#fffaf2'; }
        ctx.fillText(ln, 0, 0); ctx.restore();
      });
      ctx.restore();
    }
    if (m > 0) {
      const text = o.pill ?? lines.join(' ').toUpperCase();
      ctx.font = '800 58px "Inter Display"'; const w = Math.min(W - 80, ctx.measureText(text).width + 80);
      ctx.translate(W / 2, H * .1); const s = .7 + .3 * eBk(m); ctx.scale(s, s); ctx.globalAlpha *= m;
      ctx.shadowColor = 'rgba(255,106,0,.85)'; ctx.shadowBlur = 50; ctx.fillStyle = orangeGrad(ctx, -50, 50); ctx.beginPath(); ctx.roundRect(-w / 2, -52, w, 104, 22); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = '#1e0d03';
      const fit = Math.min(1, (w - 60) / ctx.measureText(text).width); ctx.font = `800 ${Math.floor(58 * fit)}px "Inter Display"`; ctx.fillText(text, 0, 3);
    }
    ctx.restore();
  };
}

// v3 hook (owner 2026-12-13): ONE text only, the question typed into a single orange pill (no second pill / no big two-liner).
// typeHook('Is NVIDIA a buy at this price?', t1, {y, px, cps})
export function typeHook(text, t1, o = {}) {
  // o.instant (owner 2026-12-18): the full question is readable from frame 0 (no empty pill), with a small pop
  const px0 = o.px ?? 76, cps = o.cps ?? 22, y0 = o.y ?? .08, t0 = o.instant ? 0 : (o.at ?? .15);
  const fn = (ctx, lt, { W, H }) => {
    const out = clamp((lt - t1 + .3) / .3); if (lt < t0 || out >= 1) return;
    const n = o.instant ? text.length : Math.min(text.length, Math.floor((lt - t0 - .25) * cps) + 1), shown = n > 0 ? text.slice(0, n) : '';
    const done = n >= text.length, k = o.instant ? 1 + .06 * Math.exp(-lt * 6) * Math.sin(lt * 18) : eBk(clamp((lt - t0) / .35));
    ctx.save(); ctx.globalAlpha = 1 - out;
    const g = ctx.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .3);
    // wrap the FULL text to fix the pill size, then fill it with the typed part
    let px = px0; ctx.font = `800 ${px}px "Inter Display"`;
    const maxW = W * .82, words = text.split(' '), lines = []; let cur = '';
    for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (ctx.measureText(tr).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tr; }
    lines.push(cur);
    const lh = px * 1.18, bw = Math.max(...lines.map(l => ctx.measureText(l).width)) + 90, bh = lines.length * lh + 54;
    const cy = H * y0 + bh / 2, br = .012 * Math.sin(lt * 3.2);
    ctx.translate(W / 2, cy); ctx.scale((.6 + .4 * k) * (1 + br), (.6 + .4 * k) * (1 + br)); ctx.rotate(.006 * Math.sin(lt * 1.7));
    ctx.shadowColor = 'rgba(255,106,0,.9)'; ctx.shadowBlur = 60 + 20 * Math.sin(lt * 4); ctx.fillStyle = orangeGrad(ctx, -bh / 2, bh / 2);
    ctx.beginPath(); ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 30); ctx.fill(); ctx.shadowBlur = 0;
    ctx.fillStyle = '#1e0d03'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    let left = shown, lastX = 0, lastY = 0;
    lines.forEach((l, i) => {
      const part = left.slice(0, l.length); left = left.slice(l.length + 1);
      const lw = ctx.measureText(l).width, x = -lw / 2, y = -bh / 2 + 27 + lh * (i + .5) + 2;
      if (part) { ctx.fillText(part, x, y); lastX = x + ctx.measureText(part).width; lastY = y; }
      else if (!lastY) { lastX = x; lastY = y; }
    });
    if (!o.instant && (!done || Math.floor(lt * 2.2) % 2 === 0)) { ctx.fillRect(lastX + 6, lastY - px * .42, 7, px * .84); }  // caret
    ctx.restore();
  };
  // key times (local) for the typing sfx: one real keystroke per visible character
  fn.typing = o.instant ? [] : [...text].map((c, i) => c === ' ' ? null : t0 + .25 + i / cps).filter(t => t != null && t < t1 - .3);
  return fn;
}

// ---------- podcast06 (owner 2026-12-14: more detailed motion graphics) ----------
// flowCard: countries/actors as glowing nodes; curved links draw on and then carry flowing packets ($, chip, oil...)
// o = {title, sub?, nodes:[{id,label,x,y,at,r?,hot?}], links:[{a,b,at,label?,pk?:'$',bend?:.25,back?:bool}], pill?, pillAt?}
export function flowCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .38, 1.1);
    const a = eOut(lt / .3);
    if (o.title) label(ctx, o.title, W / 2, H * (o.ty ?? .1), 48, a, 'center', 800);
    if (o.sub) label(ctx, o.sub, W / 2, H * (o.ty ?? .1) + 52, 32, a * .85, 'center', 600);
    const N = {}; for (const n of o.nodes) N[n.id] = { ...n, X: W * n.x, Y: H * n.y, R: n.r ?? 96 };
    const arc = (A, B, bend) => { const mx = (A.X + B.X) / 2, my = (A.Y + B.Y) / 2, dx = B.X - A.X, dy = B.Y - A.Y; return [mx - dy * bend, my + dx * bend]; };
    const qpt = (A, C, B, u) => [(1 - u) ** 2 * A.X + 2 * (1 - u) * u * C[0] + u * u * B.X, (1 - u) ** 2 * A.Y + 2 * (1 - u) * u * C[1] + u * u * B.Y];
    // links under nodes
    for (const [li, L] of o.links.entries()) {
      const A = N[L.a], B = N[L.b], k = eIO((lt - L.at) / .7); if (k <= 0) continue;
      const C = arc(A, B, L.bend ?? .22), u0 = A.R / Math.hypot(B.X - A.X, B.Y - A.Y), u1 = 1 - B.R / Math.hypot(B.X - A.X, B.Y - A.Y);
      const pts = []; for (let i = 0; i <= 40; i++) pts.push(qpt(A, C, B, u0 + (u1 - u0) * i / 40 * k));
      ctx.save(); ctx.setLineDash([18, 14]); ctx.lineDashOffset = -lt * 60; glowLine(ctx, pts, 1, 5); ctx.restore();
      if (k >= 1) {  // arrow head + flowing packets
        const [ex, ey] = qpt(A, C, B, u1), [px, py] = qpt(A, C, B, u1 - .03), ang = Math.atan2(ey - py, ex - px);
        ctx.save(); ctx.translate(ex, ey); ctx.rotate(ang); ctx.fillStyle = '#ffd08a'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.moveTo(4, 0); ctx.lineTo(-22, -13); ctx.lineTo(-22, 13); ctx.fill(); ctx.restore();
        const np = L.n ?? 3;
        for (let j = 0; j < np; j++) { let u = ((lt - L.at - .7) * .45 + j / np) % 1; if (L.back) u = 1 - u; const [x, y] = qpt(A, C, B, u0 + (u1 - u0) * u), fade = Math.sin(Math.PI * u);
          ctx.save(); ctx.globalAlpha = fade; ctx.translate(x, y); ctx.fillStyle = '#2a1204'; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 3; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 24;
          ctx.font = '800 26px Inter'; const pw = Math.max(52, ctx.measureText(L.pk ?? '$').width + 28); ctx.beginPath(); ctx.roundRect(-pw / 2, -20, pw, 40, 10); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0; ctx.fillStyle = '#ffe1a8'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(L.pk ?? '$', 0, 1); ctx.restore(); }
      }
      if (L.label) { const [mx, my] = qpt(A, C, B, .5); const lk = clamp((lt - L.at - .4) / .3); ctx.save(); ctx.translate(mx, my - 34); ctx.rotate(-.03); pill(ctx, L.label, 0, 0, lk * 1.2, !!L.hot); ctx.restore(); }
    }
    for (const n of Object.values(N)) {
      const k = (lt - n.at) / .4; if (k <= 0) continue;
      // ripple on appear
      const rk = clamp((lt - n.at) / .8); if (rk < 1) { ctx.save(); ctx.globalAlpha = (1 - rk) * .8; ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(n.X, n.Y, n.R * (1 + rk * .9), 0, 7); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.translate(n.X, n.Y + Math.sin(lt * 1.2 + n.x * 9) * 6); const s = eBk(clamp(k)); ctx.scale(s, s);
      ctx.beginPath(); ctx.arc(0, 0, n.R, 0, 7); ctx.fillStyle = n.hot ? orangeGrad(ctx, -n.R, n.R) : 'rgba(40,24,14,.92)'; ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = n.hot ? 60 : 36; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffb347'; ctx.stroke(); ctx.shadowBlur = 0;
      // slow rotating tick ring
      ctx.save(); ctx.rotate(lt * .4); ctx.strokeStyle = 'rgba(255,190,110,.45)'; ctx.lineWidth = 3; ctx.setLineDash([4, 12]); ctx.beginPath(); ctx.arc(0, 0, n.R + 16, 0, 7); ctx.stroke(); ctx.restore();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 44px "Inter Display"'; const fz = Math.min(44, 44 * (n.R * 1.7) / ctx.measureText(n.label).width);
      ctx.font = `800 ${Math.floor(fz)}px "Inter Display"`; ctx.fillStyle = n.hot ? '#2a1204' : '#fffaf2'; ctx.fillText(n.label, 0, n.sub ? -12 : 2);
      if (n.sub) { ctx.font = '700 24px Inter'; ctx.fillStyle = n.hot ? '#3a1a06' : 'rgba(255,210,170,.85)'; ctx.fillText(n.sub, 0, 26); }
      ctx.restore();
    }
    if (o.pill && lt > o.pillAt) { const kk = clamp((lt - o.pillAt) / .3); ctx.save(); ctx.translate(W / 2, H * (o.pillY ?? .62)); ctx.rotate(-.03); pill(ctx, o.pill, 0, 0, kk * 1.3, true); ctx.restore(); }
  };
}
// gaugeCard: ring gauges that fill and count up (e.g. share of world supply). o = {title, sub?, items:[{label, v:0..1, txt, at}], y?, pill?, pillAt?}
export function gaugeCard(o) {
  return (ctx, lt, { W, H, warmBg }) => {
    warmBg(ctx, .5, .36, 1.1);
    const a = eOut(lt / .3), n = o.items.length, y = H * (o.y ?? .3), R = o.r ?? (n > 2 ? 128 : 170);
    if (o.title) label(ctx, o.title, W / 2, y - R - 110, 48, a, 'center', 800);
    if (o.sub) label(ctx, o.sub, W / 2, y - R - 62, 32, a * .85, 'center', 600);
    o.items.forEach((it, i) => {
      const cx = W * (i + .5) / n, k = (lt - it.at) / .35; if (k <= 0) { ctx.save(); ctx.globalAlpha = .15 * a; ctx.strokeStyle = '#ffd1a0'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, y, R, 0, 7); ctx.stroke(); ctx.restore(); return; }
      const f = eIO((lt - it.at) / 1.1), cy = y + Math.sin(lt * 1.1 + i) * 5;
      ctx.save(); ctx.globalAlpha = clamp(k * 2);
      ctx.strokeStyle = 'rgba(255,200,150,.14)'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
      ctx.lineCap = 'round'; ctx.strokeStyle = orangeGrad(ctx, cy - R, cy + R); ctx.shadowColor = '#ff6a00'; ctx.shadowBlur = 34; ctx.beginPath(); ctx.arc(cx, cy, R, -1.5708, -1.5708 + 6.283 * it.v * f); ctx.stroke();
      // glowing head
      const ha = -1.5708 + 6.283 * it.v * f; ctx.fillStyle = '#fff1d0'; ctx.beginPath(); ctx.arc(cx + R * Math.cos(ha), cy + R * Math.sin(ha), 13 + 3 * Math.sin(lt * 5), 0, 7); ctx.fill();
      // outer tick ring
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(255,190,110,.35)'; ctx.lineWidth = 2; for (let q = 0; q < 40; q++) { const an = q / 40 * 6.283 + lt * .1; ctx.beginPath(); ctx.moveTo(cx + (R + 24) * Math.cos(an), cy + (R + 24) * Math.sin(an)); ctx.lineTo(cx + (R + (q % 5 ? 32 : 40)) * Math.cos(an), cy + (R + (q % 5 ? 32 : 40)) * Math.sin(an)); ctx.stroke(); }
      const txt = it.txt.replace(/\d+/g, m => String(Math.round(+m * f)));
      ctx.font = `800 ${Math.round(R * .62)}px "Inter Display"`; const fz = Math.min(R * .62, R * .62 * R * 1.55 / ctx.measureText(it.txt).width);
      bigNum(ctx, txt, cx, cy + fz * .36, fz, 1);
      ctx.restore();
      label(ctx, it.label, cx, cy + R + 84, n > 2 ? 40 : 48, clamp(k * 2), 'center', 800);
      if (it.sub) label(ctx, it.sub, cx, cy + R + 126, 28, clamp(k * 2) * .85, 'center', 600);
    });
    if (o.pill && lt > o.pillAt) { const kk = clamp((lt - o.pillAt) / .3); ctx.save(); ctx.translate(W / 2, y + R + 230); ctx.rotate(-.03); pill(ctx, o.pill, 0, 0, kk * 1.3, true); ctx.restore(); }
  };
}
