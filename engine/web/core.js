// Podcast-clip engine core (this account only). 1080x1920 canvas compositor.
// A video = list of shots + text lockups + transitions, defined in videos/<name>/scene.js.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { drawLockup } from '/web/lockup.js';
import { buildChunks, keywordSet, drawCaptions, buildLockups } from '/web/captions.js';

export const W = 1080, H = 1920, FPS = 30;
export const C = { bg0: '#0b0703', bg1: '#2e1c07', amber: '#ff9a1f', glow: '#ff6a00', white: '#fff6ea' };

// ---------- math ----------
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const ease = {
  out: k => 1 - Math.pow(1 - clamp(k), 3),
  in: k => Math.pow(clamp(k), 3),
  inOut: k => { k = clamp(k); return k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2; },
  back: k => { k = clamp(k); const c = 1.4; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
};
export const prog = (t, t0, dur) => clamp((t - t0) / dur);

// ---------- canvases ----------
const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
const out = document.getElementById('out'), octx = out.getContext('2d');
const bufA = mk(), bufB = mk(), tmp = mk();

// ---------- three ----------
let renderer, composer, bloom, renderPass, pmrem, envTex;
function initThree() {
  const glc = document.createElement('canvas'); glc.width = W; glc.height = H;
  renderer = new THREE.WebGLRenderer({ canvas: glc, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.9;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  pmrem = new THREE.PMREMGenerator(renderer);
  envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  composer = new EffectComposer(renderer);
  renderPass = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera());
  bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), 0.9, 0.55, 0.72);
  composer.addPass(renderPass); composer.addPass(bloom); composer.addPass(new OutputPass());
}
export function three() { return { THREE, env: envTex, renderer }; }

// A 3D shot: build(ctx) returns {scene, camera, update(localT), bloom?:{strength,radius,threshold}}
const built = new Map();
function render3d(shot, lt, ctx) {
  if (!built.has(shot)) built.set(shot, shot.build({ THREE, env: envTex }));
  const b = built.get(shot);
  const h = b.hero, u = h?.userData, o = u?.off;
  // undo last frame's entry offset first, so offsets never accumulate when update() leaves the pose alone
  if (o) { h.position.x -= o.x; h.position.y -= o.y; h.rotation.y -= o.ry; h.rotation.z -= o.rz; h.scale.setScalar(u.s0); }
  b.update(lt);
  const en = shot.enter ?? 'rise';
  if (h && en) {
    const k = clamp(lt / (shot.enterDur ?? .7)), kb = ease.back(k), ko = ease.out(k);
    const sc0 = u.s0 ?? (u.s0 = h.scale.x);
    const n = { x: en === 'side' ? (1 - ko) * 3.2 : 0, y: en === 'rise' ? (1 - ko) * -1.6 : 0,
                ry: en === 'rise' ? (1 - ko) * 2.4 : 0, rz: en === 'side' ? (1 - ko) * -.6 : 0 };
    h.position.x += n.x; h.position.y += n.y; h.rotation.y += n.ry; h.rotation.z += n.rz;
    h.scale.setScalar(sc0 * lerp(.3, 1, kb)); u.off = n;
  }
  renderPass.scene = b.scene; renderPass.camera = b.camera;
  const bl = b.bloom || {}; bloom.strength = bl.strength ?? .9; bloom.radius = bl.radius ?? .55; bloom.threshold = bl.threshold ?? .72;
  composer.render();
  ctx.drawImage(renderer.domElement, 0, 0, W, H);
}

// ---------- footage ----------
const imgCache = new Map();
function loadImg(src) {
  if (imgCache.has(src)) return imgCache.get(src);
  const p = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  imgCache.set(src, p);
  if (imgCache.size > 40) imgCache.delete(imgCache.keys().next().value);
  return p;
}
// shot.kind 'face': frames pre-extracted (graded, 1080x1920) by engine/prep.py into videos/<v>/frames/
// zoom: {from,to} slow push; punch: [{t, s}] instant scale steps
async function renderFace(V, shot, lt, ctx) {
  const srcT = (shot.src ?? 0) + lt;
  const ff = SC.faceFps; const n = Math.max(1, ff ? Math.floor(srcT * ff + 1e-4) + 1 : Math.round(srcT * FPS) + 1);
  const img = await loadImg(`/videos/${V}/frames/${String(n).padStart(5, '0')}.jpg`);
  let s = lerp(shot.zoom?.from ?? 1, shot.zoom?.to ?? 1.06, ease.inOut(lt / (shot.t1 - shot.t0)));
  if (SC.punchToggle) {  // punch in, next punch back out: max extra zoom = one punch
    const ps = (shot.punch || []).filter(p => lt >= p.t);
    if (ps.length) { const p = ps[ps.length - 1], pk = ease.out(clamp((lt - p.t) / .12)); const inn = ps.length % 2 === 1;
      const prevS = ps.length > 1 ? (inn ? 1 : ps[ps.length - 2].s) : 1; s *= lerp(prevS, inn ? p.s : 1, pk); }
  } else for (const p of shot.punch || []) if (lt >= p.t) { const pk = ease.out(clamp((lt - p.t) / .12)); s *= lerp(1, p.s, pk); }
  const fx = shot.focus?.x ?? .5, fy = shot.focus?.y ?? .4;
  ctx.save();
  if (SC.handheld) {  // slow organic camera float so a face shot is never a frozen frame (owner 2026-12-10)
    const hh = SC.handheld, T = srcT + shot.t0 * .37;
    const dx = (Math.sin(T * .53) * .6 + Math.sin(T * 1.31 + 1.7) * .4) * 9 * hh, dy = (Math.sin(T * .41 + .6) * .6 + Math.sin(T * 1.13 + 2.9) * .4) * 7 * hh;
    const rot = (Math.sin(T * .37 + 2.1) * .7 + Math.sin(T * .9) * .3) * .0035 * hh;
    s *= 1 + .012 * hh; ctx.translate(W / 2 + dx, H / 2 + dy); ctx.rotate(rot); ctx.translate(-W / 2, -H / 2);
  }
  ctx.translate(W * fx, H * fy); ctx.scale(s, s); ctx.translate(-W * fx, -H * fy);
  if (shot.framed) {  // framed layout: only the top part of the source (hides burned-in boxes below), as a rounded card
    ctx.restore(); ctx.save(); warmBg(ctx, .5, .4, 1.1); ambient(ctx, lt, shot.t0);
    const fr = shot.framed, crop = fr.crop ?? .66, fw = W * (fr.w ?? .92), fh = fw * (H * crop) / W, fxp = (W - fw) / 2, fyp = H * (fr.y ?? .07);
    const ki = ease.out(clamp(lt / .5)), fl = 1 + .006 * Math.sin(srcT * .8);
    ctx.translate(W / 2, fyp + fh / 2 + (1 - ki) * 40); ctx.scale(fl, fl); ctx.translate(-W / 2, -(fyp + fh / 2));
    ctx.shadowColor = 'rgba(255,106,0,.45)'; ctx.shadowBlur = 70; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.roundRect(fxp, fyp, fw, fh, 46); ctx.fill(); ctx.shadowBlur = 0;
    ctx.save(); ctx.beginPath(); ctx.roundRect(fxp, fyp, fw, fh, 46); ctx.clip();
    const sc = s * (fr.zoom ?? 1), cw = W / sc, ch = H * crop / sc, sx = (W - cw) * (fr.fx ?? .5), sy = (H * crop - ch) * (fr.fy ?? .3);
    ctx.drawImage(img, sx, sy, cw, ch, fxp, fyp, fw, fh); ctx.restore();
    ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,200,140,.55)'; ctx.beginPath(); ctx.roundRect(fxp, fyp, fw, fh, 46); ctx.stroke();
    ctx.restore(); lightLeak(ctx, srcT, shot.leak ?? -1); return;
  }
  ctx.drawImage(img, 0, 0, W, H); ctx.restore();
  lightLeak(ctx, srcT, shot.leak ?? -1);
}

function lightLeak(ctx, t, side = -1) {
  ctx.save(); ctx.globalCompositeOperation = 'screen';
  const x = W * (side < 0 ? .08 : .92) + Math.sin(t * .4) * 60, y = H * (.22 + .04 * Math.sin(t * .3));
  const g = ctx.createRadialGradient(x, y, 0, x, y, H * .42);
  const lk = SC?.leak ?? .5;  // v2: subtler leak (old one washed the blacks)
  g.addColorStop(0, `rgba(255,150,50,${.42 * lk})`); g.addColorStop(.45, `rgba(255,100,20,${.16 * lk})`); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const x2 = W * (side < 0 ? .95 : .05), y2 = H * (.08 + .03 * Math.sin(t * .5 + 1));
  const g2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, H * .28);
  g2.addColorStop(0, `rgba(255,120,30,${.22 * lk})`); g2.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g2; ctx.fillRect(0, 0, W, H);
  ctx.restore();
}
// b-roll frames: videos/<v>/broll/<dir>/00001.jpg (30 fps)
async function brollImg(dir, lt, speed = 1, n0 = 1) {
  const list = brollCount[dir]; const n = Math.min(list ?? 9999, n0 + Math.floor(lt * FPS * speed));
  try { return await loadImg(`/videos/${V}/broll/${dir}/${String(Math.max(1, n)).padStart(5, '0')}.jpg`); }
  catch { brollCount[dir] = n - 1; return loadImg(`/videos/${V}/broll/${dir}/${String(Math.max(1, n - 1)).padStart(5, '0')}.jpg`); }
}
const brollCount = {};
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
// stack of rounded b-roll cards sliding in from alternating sides (reference: Scrolling / Working / Learning)
async function renderStack(ctx, shot, lt) {
  warmBg(ctx, .5, .5, 1.1);
  const cw = shot.cw ?? 800, ch = shot.ch ?? 450, gap = 70, n = shot.cards.length, y0 = H * (shot.cy ?? .44) - (n * ch + (n - 1) * gap) / 2;
  for (let i = 0; i < n; i++) {
    const c = shot.cards[i]; const k = clamp((lt - c.at) / .42); if (k <= 0) continue;
    const side = i % 2 ? 1 : -1, e = ease.back(k);
    const x = W / 2 - cw / 2 + side * (1 - e) * (W * .9) + Math.sin(lt * .8 + i) * 6, y = y0 + i * (ch + gap) - lt * 10;
    const img = await brollImg(c.dir, Math.max(0, lt - c.at), c.speed ?? 1);
    ctx.save(); ctx.globalAlpha = clamp(k * 2.5);
    ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14; rrect(ctx, x, y, cw, ch, 34); ctx.fillStyle = '#000'; ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.save(); rrect(ctx, x, y, cw, ch, 34); ctx.clip(); ctx.drawImage(img, x - 20, y - 11, cw + 40, ch + 22);
    const g = ctx.createLinearGradient(0, y, 0, y + ch); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,.45)'); ctx.fillStyle = g; ctx.fillRect(x, y, cw, ch); ctx.restore();
    rrect(ctx, x, y, cw, ch, 34); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,220,180,.55)'; ctx.stroke();
    if (c.label) { ctx.font = '700 92px Pop'; ctx.textAlign = 'center'; ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 24; ctx.fillText(c.label, x + cw / 2, y + ch / 2 + 32); }
    ctx.restore();
  }
}
// full-screen b-roll clip with slow push
async function renderClip(ctx, shot, lt) {
  const img = await brollImg(shot.dir, lt, shot.speed ?? 1);
  const s = lerp(shot.zoom?.from ?? 1.04, shot.zoom?.to ?? 1.14, ease.inOut(lt / (shot.t1 - shot.t0)));
  ctx.save(); ctx.translate(W / 2, H * .45); ctx.scale(s, s); ctx.translate(-W / 2, -H * .45); ctx.drawImage(img, 0, 0, W, H); ctx.restore();
}
// rotating outline frames + $ style ornaments over 3D/2D cards (reference: "than your bank account")
function frames2d(ctx, lt, f) {
  ctx.save(); ctx.translate(W / 2, H * (f.cy ?? .42));
  for (let i = 0; i < 2; i++) {
    const k = ease.out(clamp((lt - .05 - i * .12) / .6)); const sz = (f.size ?? 620) * (i ? .92 : 1);
    ctx.save(); ctx.rotate((i ? .3 : -.16) + (1 - k) * (i ? .9 : -.9) + lt * (i ? -.06 : .05)); ctx.scale(.6 + .4 * k, .6 + .4 * k);
    ctx.globalAlpha = .6 * k; ctx.strokeStyle = '#f0c08a'; ctx.lineWidth = 3; ctx.shadowColor = 'rgba(255,140,40,.8)'; ctx.shadowBlur = 16;
    ctx.strokeRect(-sz / 2, -sz / 2, sz, sz); ctx.restore();
  }
  ctx.restore();
}

// ---------- 2D backgrounds ----------
const pushIn = (c, lt) => {
  if (SC?.cardFx >= 2) {  // v2: continuous push + slow sway, card is never a still frame (owner 2026-12-10)
    const s = 1 + .07 * (1 - Math.exp(-lt / 6)) + .012 * Math.sin(lt * .7), r = .006 * Math.sin(lt * .45), dx = 10 * Math.sin(lt * .33), dy = 8 * Math.sin(lt * .51 + 1);
    let kick = 0; for (const e of CUR?._ev || []) if (lt >= e) kick = Math.exp(-(lt - e) / .45) * Math.min(1, (lt - e) / .08);  // push kick on each reveal
    const s2 = s * (1 + .035 * kick), dy2 = dy - 14 * kick;
    c.translate(W / 2 + dx, H * .36 + dy2); c.rotate(r); c.scale(s2, s2); c.translate(-W / 2, -H * .36); return;
  }
  const s = 1 + Math.min(.05, lt * .006); c.translate(W / 2, H * .36); c.scale(s, s); c.translate(-W / 2, -H * .36); };
// v2 card light: a soft warm beam sweeps across every ~3.2 s + a glint line (screen blend)
function beam(c, lt, seed) {
  const P = 3.2, k = ((lt + seed * .7) % P) / P, x = lerp(-.4, 1.4, ease.inOut(k)) * W;
  c.save(); c.globalCompositeOperation = 'screen'; c.translate(x, H * .4); c.rotate(-.35);
  const g = c.createLinearGradient(-260, 0, 260, 0); g.addColorStop(0, 'rgba(255,150,60,0)'); g.addColorStop(.5, `rgba(255,170,90,${.10 * Math.sin(Math.PI * k)})`); g.addColorStop(1, 'rgba(255,150,60,0)');
  c.fillStyle = g; c.fillRect(-260, -H, 520, H * 2); c.restore();
}
// slow warm dust + two thin rotating outline squares (from the reference's card backgrounds)
function ambient(c, lt, seed) {
  let sd = 7 + Math.floor(seed * 13) % 97; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  c.save();
  for (let i = 0; i < 38; i++) {
    const x0 = rnd() * W, y0 = rnd() * H, sp = 14 + rnd() * 26, r = 1.5 + rnd() * 3.5, ph = rnd() * 6.28;
    const y = ((y0 - lt * sp) % H + H) % H, x = x0 + Math.sin(lt * .4 + ph) * 18;
    c.globalAlpha = (.18 + .22 * Math.sin(lt * .9 + ph) ** 2) * Math.min(1, lt / .5);
    c.fillStyle = '#ffc787'; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.globalAlpha = .09 * Math.min(1, lt / .6); c.strokeStyle = '#ffb347'; c.lineWidth = 3;
  for (const [cx, cy, sz, dir] of [[W * .86, H * .8, 260, 1], [W * .12, H * .9, 180, -1]]) {
    c.save(); c.translate(cx, cy - lt * 6); c.rotate(dir * (lt * .18 + .5)); c.strokeRect(-sz / 2, -sz / 2, sz, sz);
    c.rotate(.4); c.strokeRect(-sz * .32, -sz * .32, sz * .64, sz * .64); c.restore();
  }
  c.restore();
}
export function warmBg(ctx, cx = .5, cy = .45, r = 1.0, a = 1) {
  const g = ctx.createRadialGradient(W * cx, H * cy, 0, W * cx, H * cy, H * .75 * r);
  g.addColorStop(0, `rgba(70,42,12,${a})`); g.addColorStop(.55, `rgba(30,18,6,${a})`); g.addColorStop(1, `rgba(8,5,2,${a})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
function vignette(ctx, k = .55) {
  const g = ctx.createRadialGradient(W / 2, H * .46, H * .25, W / 2, H * .5, H * .78);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
}
let grainC;
function grain(ctx, t) {
  if ((SC?.grain ?? 9) <= 0) return;
  if (!grainC) { grainC = []; for (let i = 0; i < 6; i++) { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); const d = x.createImageData(W, H); const ga = SC?.grain ?? 9; for (let j = 0; j < d.data.length; j += 4) { const v = 128 + (Math.random() + Math.random() - 1) * 127; d.data[j] = d.data[j + 1] = d.data[j + 2] = v; d.data[j + 3] = ga; } x.putImageData(d, 0, 0); grainC.push(c); } }
  ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.drawImage(grainC[Math.floor(t * FPS) % 6], 0, 0, W, H); ctx.restore();
}


// ---------- cardFx 3 (owner 2026-12-14: more detailed motion graphics on cards) ----------
// soft out-of-focus warm discs drifting slowly (depth layer behind the dust)
function bokeh(c, lt, seed) {
  let sd = 11 + Math.floor(seed * 17) % 89; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  c.save(); c.globalCompositeOperation = 'screen';
  for (let i = 0; i < 9; i++) {
    const x = rnd() * W + Math.sin(lt * .21 + i) * 40, y = ((rnd() * H - lt * (6 + rnd() * 8)) % H + H) % H, r = 40 + rnd() * 90;
    const g = c.createRadialGradient(x, y, 0, x, y, r); const a = (.05 + .05 * Math.sin(lt * .6 + i) ** 2) * Math.min(1, lt / .8);
    g.addColorStop(0, `rgba(255,170,80,${a})`); g.addColorStop(.7, `rgba(255,140,50,${a * .5})`); g.addColorStop(1, 'rgba(255,140,50,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  }
  c.restore();
}
// HUD layer: corner brackets that draw in, a slow dashed orbit ring with a travelling dot, a scan line and tick rulers
function hud(c, lt, shot) {
  const k = ease.out(clamp(lt / .7)), cy = H * (shot.hudY ?? .36);
  c.save(); c.strokeStyle = '#ffb347'; c.lineCap = 'round';
  // corner brackets (frame the content area), breathing slightly
  const bw = W * .86 + 10 * Math.sin(lt * 1.1), bh = H * .5 + 12 * Math.sin(lt * .9), x0 = (W - bw) / 2, y0 = cy - bh / 2, L = 70 * k;
  c.globalAlpha = .55 * k; c.lineWidth = 4; c.shadowColor = 'rgba(255,140,40,.9)'; c.shadowBlur = 14;
  for (const [x, y, sx, sy] of [[x0, y0, 1, 1], [x0 + bw, y0, -1, 1], [x0, y0 + bh, 1, -1], [x0 + bw, y0 + bh, -1, -1]]) {
    c.beginPath(); c.moveTo(x + sx * L, y); c.lineTo(x, y); c.lineTo(x, y + sy * L); c.stroke();
  }
  // dashed orbit ring behind the content + travelling dot
  const R = W * .42; c.shadowBlur = 0; c.globalAlpha = .13 * k; c.lineWidth = 2; c.setLineDash([6, 18]);
  c.beginPath(); c.arc(W / 2, cy, R, lt * .15, lt * .15 + 6.283 * k); c.stroke(); c.setLineDash([]);
  c.globalAlpha = .22 * k; c.beginPath(); c.arc(W / 2, cy, R * .78, -lt * .22, -lt * .22 + 1.6 * k); c.stroke();
  const a = lt * .5; c.globalAlpha = .8 * k; c.fillStyle = '#ffe2b0'; c.shadowColor = '#ff8a20'; c.shadowBlur = 20;
  c.beginPath(); c.arc(W / 2 + R * Math.cos(a), cy + R * Math.sin(a), 5, 0, 7); c.fill();
  // scan line sweeping down through the bracket area
  const sk = ((lt * .35) % 1), sy = y0 + bh * sk; c.shadowBlur = 0;
  const g = c.createLinearGradient(x0, 0, x0 + bw, 0); g.addColorStop(0, 'rgba(255,170,80,0)'); g.addColorStop(.5, `rgba(255,190,110,${.12 * k * Math.sin(Math.PI * sk)})`); g.addColorStop(1, 'rgba(255,170,80,0)');
  c.fillStyle = g; c.fillRect(x0, sy - 1.5, bw, 3);
  // tick rulers on the left/right edges, scrolling
  c.globalAlpha = .25 * k; c.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const y = y0 + ((i * 26 + lt * 30) % bh), len = i % 5 ? 10 : 22;
    c.beginPath(); c.moveTo(x0 - 26, y); c.lineTo(x0 - 26 + len, y); c.moveTo(x0 + bw + 26, y); c.lineTo(x0 + bw + 26 - len, y); c.stroke();
  }
  c.restore();
}
// on every reveal (sfx time): a glowing shockwave ring, a spark burst and a quick glint sweep
function bursts(c, lt, shot) {
  const cy = H * (shot.hudY ?? .36);
  for (const [j, e] of (shot._ev || []).entries()) {
    const d = lt - e; if (d < 0 || d > .9) continue;
    const k = d / .9, cx = W / 2 + (j % 2 ? 1 : -1) * 40;
    c.save(); c.globalCompositeOperation = 'screen';
    // shockwave
    c.globalAlpha = (1 - k) ** 2 * .7; c.strokeStyle = '#ffc070'; c.lineWidth = 10 * (1 - k) + 1; c.shadowColor = '#ff8a20'; c.shadowBlur = 30;
    c.beginPath(); c.arc(cx, cy, 60 + ease.out(k) * W * .55, 0, 7); c.stroke();
    // sparks
    let sd = 31 + j * 977; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    c.fillStyle = '#ffe6bf'; c.shadowBlur = 16;
    for (let i = 0; i < 18; i++) {
      const ang = rnd() * 6.283, sp = 380 + rnd() * 520, dd = ease.out(Math.min(1, d / .7)) * sp * .9;
      const x = cx + Math.cos(ang) * dd, y = cy + Math.sin(ang) * dd + 120 * d * d, r = (2 + rnd() * 4) * (1 - k);
      c.globalAlpha = (1 - k) * .9; c.beginPath(); c.arc(x, y, Math.max(.1, r), 0, 7); c.fill();
    }
    // glint sweep
    if (d < .45) {
      const gk = d / .45, x = lerp(-.2, 1.2, ease.inOut(gk)) * W; c.translate(x, cy); c.rotate(-.5); c.shadowBlur = 0;
      const g = c.createLinearGradient(-90, 0, 90, 0); g.addColorStop(0, 'rgba(255,220,170,0)'); g.addColorStop(.5, `rgba(255,225,180,${.22 * Math.sin(Math.PI * gk)})`); g.addColorStop(1, 'rgba(255,220,170,0)');
      c.globalAlpha = 1; c.fillStyle = g; c.fillRect(-90, -H, 180, H * 2);
    }
    c.restore();
  }
}

// ---------- frame composition ----------
let V, SC;
let CUR;
async function drawShot(ctx, shot, t) {
  const lt = t - shot.t0 + (shot.off ?? 0); CUR = shot;
  ctx.save(); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (shot.kind === 'face') await renderFace(V, shot, lt, ctx);
  else if (shot.kind === '3d') render3d(shot, lt, ctx);
  else if (shot.kind === '2d') {
    // cardFx (opt-in per scene): ambient motion behind the card + a slow push-in, so a card never sits still
    if (SC.cardFx) {
      const fx3 = SC.cardFx >= 3;
      const bg = (c, ...a) => { warmBg(c, ...a); c.restore(); if (fx3) bokeh(c, lt, shot.t0); ambient(c, lt, shot.t0); if (SC.cardFx >= 2) beam(c, lt, shot.t0); if (fx3) hud(c, lt, shot); c.save(); pushIn(c, lt); };
      ctx.save(); pushIn(ctx, lt);
      shot.draw(ctx, lt, { W, H, C, ease, prog, clamp, lerp, warmBg: bg });
      ctx.restore();
      if (fx3) bursts(ctx, lt, shot);
    } else shot.draw(ctx, lt, { W, H, C, ease, prog, clamp, lerp, warmBg });
  }
  else if (shot.kind === 'stack') await renderStack(ctx, shot, lt);
  else if (shot.kind === 'clip') await renderClip(ctx, shot, lt);
  if (shot.frames) frames2d(ctx, lt, shot.frames);
  if (shot.overlay) shot.overlay(ctx, lt, { W, H, C, ease, prog, clamp, lerp });
  ctx.restore();
}

// one composited image at time t into ctx (no motion blur)
async function compose(c, t) {
  const shots = SC.shots;
  const i = shots.findIndex(s => t >= s.t0 && t < s.t1);
  const cur = shots[i < 0 ? shots.length - 1 : i];
  const tr = cur.in, prev = shots[shots.indexOf(cur) - 1];
  const D = tr?.dur ?? .3;
  if (!(tr && prev && t < cur.t0 + D)) { await drawShot(c, cur, t); }
  else {
    const k = prog(t, cur.t0, D);
    await drawShot(bufA.getContext('2d'), cur, t);
    await drawShot(bufB.getContext('2d'), prev, Math.min(t, prev.t1 - 1e-3));
    const z = (img, s, a, cy = .45) => { c.save(); c.globalAlpha = a; c.translate(W / 2, H * cy); c.scale(s, s); c.translate(-W / 2, -H * cy); c.drawImage(img, 0, 0); c.restore(); };
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (tr.type === 'whip') {
      // outgoing rushes into the lens, short warm flash, incoming lands from a slight zoom
      const ko = ease.in(clamp(k / .55)), ki = ease.out(clamp((k - .38) / .62));
      if (k < .62) z(bufB, 1 + 1.5 * ko, 1 - clamp((k - .36) / .26));
      if (k > .34) z(bufA, lerp(1.4, 1, ki), clamp((k - .34) / .24));
      const fl = Math.exp(-Math.pow((k - .44) / .1, 2));
      c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = .5 * fl; c.fillStyle = '#ffb36b'; c.fillRect(0, 0, W, H); c.restore();
    } else if (tr.type === 'zoomin' || tr.type === 'blur') {
      // smooth push into the next shot
      const ki = ease.out(k);
      z(bufB, lerp(1, 1.12, ease.in(k)), 1);
      z(bufA, lerp(1.22, 1, ki), clamp(k / .45));
    } else if (tr.type === 'amber') {
      const ko = ease.inOut(clamp(k / .5)), ki = ease.inOut(clamp((k - .5) / .5));
      if (k < .5) { z(bufB, 1 + .08 * ko, 1); c.globalAlpha = ko; warmBg(c, .5, .5, 1.2); c.globalAlpha = 1; }
      else { z(bufA, lerp(1.1, 1, ki), 1); c.globalAlpha = 1 - ki; warmBg(c, .5, .5, 1.2); c.globalAlpha = 1; }
    } else if (tr.type === 'slide') {
      const e = ease.inOut(k); c.drawImage(bufB, -W * e, 0); c.drawImage(bufA, W * (1 - e), 0);
    } else await drawShot(c, cur, t);
  }
  for (const L of SC.lockups || []) if (!(SC._chunks || SC._auto) || L.keep) drawLockup(c, L, t, W, H);
  for (const L of SC._auto || []) if (t >= L.t0 - .1 && t <= L.t1 + .3) drawLockup(c, L, t, W, H);
  vignette(c, SC.vignette ?? .4);
  if (SC._chunks) drawCaptions(c, t, SC._chunks, SC._kw, { W, H, y: H * (cur.kind === 'face' ? (SC.capY ?? .66) : (SC.capYCard ?? .79)) });
}
// motion blur: average sub-frames (180-degree shutter) whenever something moves fast
const subBuf = mk();
function needsBlur(t) {
  for (const s of SC.shots) { if (s.in && t >= s.t0 - .02 && t < s.t0 + (s.in.dur ?? .3) + .03) return 8; if (t >= s.t0 && t < s.t0 + .55 && (s.kind === '3d' || s.kind === 'stack')) return 4; if (s.kind === 'stack' && s.cards?.some(cd => t >= s.t0 + cd.at && t < s.t0 + cd.at + .45)) return 5; }
  if (!SC._chunks && !SC._auto) for (const L of SC.lockups || []) for (const r of L.lines.flat()) if ((r.k === 'b' || r.k === 'bo') && t >= r.at && t < r.at + .2) return 3;
  return 1;
}
export async function frame(t) {
  const K = needsBlur(t);
  if (K === 1) { await compose(octx, t); grain(octx, t); return; }
  const sc = subBuf.getContext('2d');
  for (let j = 0; j < K; j++) {
    const tj = t + (j / (K - 1) - .5) * (.5 / FPS);
    await compose(sc, tj);
    octx.globalAlpha = 1 / (j + 1); octx.drawImage(subBuf, 0, 0);
  }
  octx.globalAlpha = 1; grain(octx, t);
}

// owner 2026-12-13: a card must never sit still for long and the people must come back.
// Every 2d shot gets _ev (its sfx hit times, local) for a push kick on each reveal; with SC.cardBreaks = N (s),
// a card longer than N+2 s is cut into card / framed-face / card: the card shows around its reveals (sfx times),
// the speaker (framed: top of the source only, so burned-in boxes stay hidden) fills the quiet gaps.
function cardBreaks(SC) {
  const sfxT = (SC.sfx || []).map(x => x.t).sort((a, b) => a - b), out = [];
  for (const sh of SC.shots) {
    if (sh.kind !== '2d') { out.push(sh); continue; }
    const ev = sfxT.filter(t => t > sh.t0 + .2 && t < sh.t1 - .1);
    const N = SC.cardBreaks, dur = sh.t1 - sh.t0;
    if (!N || dur <= N + 2 || sh.noBreaks) { sh._ev = ev.map(t => t - sh.t0); out.push(sh); continue; }
    let win = [[sh.t0, sh.t0 + Math.min(3.4, N)]];
    for (const e of ev) win.push([Math.max(sh.t0, e - .7), Math.min(sh.t1, e + 2.8)]);
    win.sort((a, b) => a[0] - b[0]); const m = [];
    for (const w of win) { const l = m[m.length - 1]; if (l && w[0] - l[1] < 2.6) l[1] = Math.max(l[1], w[1]); else m.push([...w]); }
    if (sh.t1 - m[m.length - 1][1] < 2.6) m[m.length - 1][1] = sh.t1;
    m.forEach((w, i) => {
      const off = w[0] - sh.t0, draw = sh.draw;
      out.push({ ...sh, t0: w[0], t1: w[1], off, in: i ? { type: 'whip', dur: .4 } : sh.in, _ev: ev.map(t => t - sh.t0) });
      const nx = m[i + 1]?.[0] ?? sh.t1;
      if (nx - w[1] > .05) out.push({ kind: 'face', t0: w[1], t1: nx, src: w[1], zoom: { from: 1.0, to: 1.05 }, focus: { x: .5, y: .3 },
        in: { type: 'whip', dur: .35 }, framed: { crop: .6, y: .07, zoom: 1.08 }, _break: true });
    });
  }
  SC.shots = out;
}
// sfx for auto lockups: a soft pop/type only on some emphasis words (>= 2.4 s apart), not on every phrase
function autoRuns(A) { const r = []; let last = -9; for (const L of A) { const e = L.lines.flat().find(x => x.k !== 's'); if (e && e.at - last >= 2.6 && e.k !== 'b') { r.push({ t: e.at, k: e.k, w: e.w }); last = e.at; } } return r; }
export async function boot(name) {
  V = name;
  await Promise.all(['400 60px Script','400 60px Brush','400 60px Brush2','400 60px Fancy','500 60px Pop','600 60px Pop','700 60px Pop','800 60px Pop'].map(f => document.fonts.load(f))); await document.fonts.load('800 60px Sans'); await document.fonts.load('400 40px Sans'); await document.fonts.load('600 40px Sans');
  initThree();
  const mod = await import(`/videos/${name}/scene.js`);
  SC = await mod.default({ THREE, W, H, C, ease, prog, clamp, lerp, warmBg });
  globalThis.SCFX = SC.cardFx ?? 0;
  cardBreaks(SC);
  // captions never hang over a cut: end each lockup .2 s before its shot ends (unless keep)
  for (const L of SC.lockups || []) { if (L.keep) continue; const sh = SC.shots.find(x => L.t0 >= x.t0 - .05 && L.t0 < x.t1); if (sh && sh !== SC.shots[SC.shots.length - 1]) L.t1 = Math.min(L.t1, sh.t1 - .2); }
  if (SC.captions) {  // word-by-word captions from words.json
    const words = await (await fetch(`/videos/${name}/words.json`)).json();
    if (SC.captions === 'lockup') {  // v2: original lockup style, every word (owner 2026-12-10)
      SC._auto = buildLockups(words, SC);
      if (SC.autoPunch) for (const sh of SC.shots) if (sh.kind === 'face') {  // a zoom step on emphasis words, never closer than 1.6 s
        const ps = (sh.punch || []).map(p => p.t);
        for (const L of SC._auto) { const lt = L.emph - sh.t0; if (lt > .5 && lt < sh.t1 - sh.t0 - .6 && ps.every(x => Math.abs(x - lt) > 1.6)) ps.push(lt); }
        ps.sort((a, b) => a - b); sh.punch = ps.map((t, i) => ({ t, s: i % 4 === 2 ? 1.07 : 1.055 }));
      }
    } else { SC._chunks = buildChunks(words, SC.captions === true ? {} : SC.captions); SC._kw = keywordSet(SC); }
  }
  window.SCENE_INFO = { duration: SC.duration };
  window.SCENE_EVENTS = { duration: SC.duration,
    transitions: SC.shots.filter(x => x.in).map(x => ({ t: x.t0, type: x.in.type })),
    shots: SC.shots.map(x => ({ t: x.t0, kind: x.kind, cards: (x.cards || []).map(c => x.t0 + c.at) })),
    sfxGain: SC.sfxGain ?? 1, sfxV2: !!SC._auto, sfxV3: !!SC.sfx3,
    typing: SC.shots.flatMap(x => (x.overlay?.typing || []).map(t => x.t0 + t)),
    breaks: SC.shots.filter(x => x._break).map(x => x.t0), joins: SC.joins || [], runs: SC._auto ? autoRuns(SC._auto) : (SC.lockups || []).flatMap(L => L.lines.flat().map(r => ({ t: r.at, k: r.k, w: r.w }))), sfx: SC.sfx || [] };
  window.renderFrame = async t => { await frame(t); };
  window.grab = () => out.toDataURL('image/jpeg', 0.96);
}
