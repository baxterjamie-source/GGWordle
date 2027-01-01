// The three spoiler-free win animations from The GG Mini (puzzles 15, 16 and 17), unchanged.
// Each one is play(gridEl, svgs, done) and calls done() at the end.
window.GG_WINS = [
(function(){
// Celebration win animation "fireworks" (owner, 2026-11-16: spoiler-free celebrations, not tied to the answers).
// The page dims to dusk, and rockets climb out of the grid and burst into coloured sparks that fall and fade.
// About 4.5 s.
// playWinArt(gridEl, svgs, done) calls done() when the last sparks have gone. (svgs is not used.)
function playWinArt(gridEl, svgs, done){
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d');
  if(reduce || !ctx || !window.requestAnimationFrame){ done && done(); return; }
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1), g = gridEl.getBoundingClientRect();
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20';
  // Dusk: the page dims behind the canvas while the show is on, so the colours glow (it lifts again at the end).
  const dusk = document.createElement('div');
  dusk.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:19;background:#0a0d24;opacity:0';
  document.body.appendChild(dusk);
  document.body.appendChild(cv); ctx.scale(dpr, dpr);
  const COLORS = ['#ff4d6d', '#ffb703', '#3a86ff', '#06d6a0', '#c77dff', '#ff7b00', '#ffffff'];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const N = 8, STEP = 360, FLY = 650, SPARK = 1500, TOTAL = (N - 1) * STEP + FLY + SPARK + 100;
  // Each rocket: leaves the grid at a random square and bursts somewhere over the top half of the puzzle.
  const rockets = Array.from({ length: N }, (_, i) => ({ t0: i * STEP, sx: rnd(g.left + g.width * .2, g.right - g.width * .2), sy: g.top + g.height * rnd(.55, .9),
    tx: rnd(Math.max(30, g.left - 10), Math.min(W - 30, g.right + 10)), ty: rnd(Math.max(40, g.top - g.height * .25), g.top + g.height * .45),
    color: COLORS[i % COLORS.length], burst: false }));
  const sparks = [];
  if(dusk.animate) dusk.animate([{ opacity: 0 }, { opacity: .78, offset: .1 }, { opacity: .78, offset: .84 }, { opacity: 0 }], { duration: TOTAL, fill: 'forwards' });
  const start = performance.now(); let last = start;
  (function frame(now){
    const t = now - start, dt = Math.min(40, now - last) / 1000; last = now;
    if(t > TOTAL){ cv.remove(); dusk.remove(); done && done(); return; }
    // Fade what's already drawn a little each frame, so everything leaves a short glowing trail.
    ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    for(const r of rockets){
      const f = (t - r.t0) / FLY; if(f < 0) continue;
      if(f < 1){ const e = 1 - (1 - f) * (1 - f), x = r.sx + (r.tx - r.sx) * e, y = r.sy + (r.ty - r.sy) * e;
        ctx.fillStyle = '#fff3c4'; ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); }
      else if(!r.burst){ r.burst = true;
        const n = 54, two = Math.random() < .5 ? COLORS[Math.floor(rnd(0, COLORS.length))] : r.color, big = Math.min(g.width * .55, 230);
        for(let k = 0; k < n; k++){ const a = k / n * Math.PI * 2 + rnd(-.06, .06), v = big * rnd(.55, 1.25) * (k % 3 === 0 ? .55 : 1);
          sparks.push({ x: r.tx, y: r.ty, vx: Math.cos(a) * v, vy: Math.sin(a) * v, born: t, life: SPARK * rnd(.7, 1), color: k % 2 ? r.color : two, size: rnd(1.6, 3) }); }
        // A bright flash at the heart of the burst.
        const fl = ctx.createRadialGradient(r.tx, r.ty, 0, r.tx, r.ty, 46); fl.addColorStop(0, 'rgba(255,255,255,.95)'); fl.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = fl; ctx.beginPath(); ctx.arc(r.tx, r.ty, 46, 0, 7); ctx.fill(); }
    }
    for(const s of sparks){
      const age = (t - s.born) / s.life; if(age >= 1) continue;
      s.vx *= 1 - 1.9 * dt; s.vy = s.vy * (1 - 1.9 * dt) + 150 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      ctx.globalAlpha = age < .6 ? 1 : 1 - (age - .6) / .4; ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.size * (1 - age * .4), 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  })(start);
}
return playWinArt; })(),
(function(){
// Celebration win animation "wave" (owner, 2026-11-16: spoiler-free celebrations, not tied to the answers).
// The squares of the grid hop and flash gold in a wave from corner to corner, twice, while confetti showers
// down over the puzzle. About 4.5 s. playWinArt(gridEl, svgs, done) calls done() at the end. (svgs is not used.)
function playWinArt(gridEl, svgs, done){
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d');
  if(reduce || !ctx || !gridEl.animate || !window.requestAnimationFrame){ done && done(); return; }
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1), g = gridEl.getBoundingClientRect();
  // The wave: each square's turn comes by its distance from the top-left corner.
  const cells = [...gridEl.children], cols = Math.max(1, Math.round(g.width / (cells[0] ? cells[0].getBoundingClientRect().width : g.width)));
  const WAVE = 75, HOP = 520, SECOND = 1500;
  cells.forEach((el, i) => {
    if(el.classList.contains('black')) return;
    const r = Math.floor(i / cols), c = i % cols;
    for(const [base, tint] of [[0, '#ffd54a'], [SECOND, '#8fd3ff']]) el.animate([
      { transform: 'translateY(0) scale(1)', zIndex: 1 },
      { transform: 'translateY(-34%) scale(1.14)', backgroundColor: tint, zIndex: 1, offset: .4 },
      { transform: 'translateY(0) scale(1)', zIndex: 1 },
    ], { duration: HOP, delay: base + (r + c) * WAVE, easing: 'ease-out', composite: 'replace' });
  });
  // The confetti: paper rectangles tumbling down from above the puzzle.
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20';
  document.body.appendChild(cv); ctx.scale(dpr, dpr);
  const COLORS = ['#ff4d6d', '#ffb703', '#3a86ff', '#06d6a0', '#c77dff', '#ff7b00'];
  const rnd = (a, b) => a + Math.random() * (b - a), TOTAL = 4500, top = Math.max(-20, g.top - 120);
  const bits = Array.from({ length: 150 }, (_, i) => ({ x: rnd(g.left - 30, g.right + 30), y: top - rnd(0, 60), t0: rnd(300, 2300), vy: rnd(150, 290), sway: rnd(14, 46), ph: rnd(0, 6.3),
    w: rnd(6, 11), h: rnd(9, 16), spin: rnd(3, 8) * (Math.random() < .5 ? -1 : 1), color: COLORS[i % COLORS.length] }));
  const start = performance.now();
  (function frame(now){
    const t = now - start;
    if(t > TOTAL){ cv.remove(); done && done(); return; }
    ctx.clearRect(0, 0, W, H);
    for(const b of bits){
      const a = (t - b.t0) / 1000; if(a < 0) continue;
      const y = b.y + b.vy * a + 40 * a * a, x = b.x + Math.sin(b.ph + a * 2.4) * b.sway;
      if(y > H + 20) continue;
      // Each piece flips over as it falls (its height squashes to nothing and back), and all fade out at the end.
      ctx.save(); ctx.translate(x, y); ctx.rotate(b.ph + a * b.spin * .35); ctx.scale(1, Math.cos(a * b.spin));
      ctx.globalAlpha = t > TOTAL - 500 ? (TOTAL - t) / 500 : 1; ctx.fillStyle = b.color; ctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); ctx.restore();
    }
    requestAnimationFrame(frame);
  })(start);
}
return playWinArt; })(),
(function(){
// Celebration win animation "stars" (owner, 2026-11-16: spoiler-free celebrations, not tied to the answers).
// Night falls over the page, stars twinkle on and shooting stars cross the sky; then a big gold star swells up
// from the middle of the puzzle and bursts into sparkles as the daylight returns. About 5 s.
// playWinArt(gridEl, svgs, done) calls done() at the end. (svgs is not used.)
function playWinArt(gridEl, svgs, done){
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d');
  if(reduce || !ctx || !window.requestAnimationFrame){ done && done(); return; }
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, window.devicePixelRatio || 1), g = gridEl.getBoundingClientRect();
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:20';
  document.body.appendChild(cv); ctx.scale(dpr, dpr);
  const rnd = (a, b) => a + Math.random() * (b - a), clamp = x => Math.max(0, Math.min(1, x));
  const TOTAL = 5000, GROW = 2700, BURST = 3700, cx = g.left + g.width / 2, cy = g.top + g.height / 2, R = Math.min(g.width * .34, 150);
  const stars = Array.from({ length: 90 }, () => ({ x: rnd(0, W), y: rnd(0, H), r: rnd(.7, 2.1), t0: rnd(200, 1700), ph: rnd(0, 6.3), sp: rnd(2, 5) }));
  // Shooting stars: each crosses down and to the left, over the puzzle, with a fading tail.
  const comets = Array.from({ length: 6 }, (_, i) => { const x = rnd(g.left + g.width * .35, Math.min(W + 60, g.right + 150)), y = rnd(Math.max(0, g.top - 130), g.top + g.height * .45), len = rnd(210, 330);
    return { t0: 500 + i * 380 + rnd(0, 150), x, y, dx: -len, dy: len * rnd(.42, .62), dur: rnd(620, 820) }; });
  const sparkles = [];
  // A five-pointed star, point up, centred on (x, y).
  const starPath = (x, y, r) => { ctx.beginPath(); for(let k = 0; k < 10; k++){ const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * .46 : r; ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); };
  const start = performance.now(); let last = start;
  (function frame(now){
    const t = now - start, dt = Math.min(40, now - last) / 1000; last = now;
    if(t > TOTAL){ cv.remove(); done && done(); return; }
    ctx.clearRect(0, 0, W, H);
    // The night sky: fades in over half a second, and out again at the end.
    const night = clamp(t / 500) * clamp((TOTAL - t) / 700);
    const sky = ctx.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, `rgba(9,13,40,${.9 * night})`); sky.addColorStop(1, `rgba(38,30,84,${.84 * night})`);
    ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    for(const s of stars){ const a = clamp((t - s.t0) / 300); if(!a) continue;
      ctx.globalAlpha = a * night * (.55 + .45 * Math.sin(s.ph + t / 1000 * s.sp)); ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1; ctx.lineCap = 'round';
    for(const c of comets){ const f = (t - c.t0) / c.dur; if(f < 0 || f > 1.25) continue;
      const head = Math.min(1, f), tail = Math.max(0, f - .3), hx = c.x + c.dx * head, hy = c.y + c.dy * head, fade = night * (f > 1 ? 1 - (f - 1) / .25 : 1);
      const gr = ctx.createLinearGradient(c.x + c.dx * tail, c.y + c.dy * tail, hx, hy); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(1, `rgba(255,244,200,${fade})`);
      ctx.strokeStyle = gr; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(c.x + c.dx * tail, c.y + c.dy * tail); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${fade})`; ctx.beginPath(); ctx.arc(hx, hy, 3.2, 0, 7); ctx.fill(); }
    // The gold star: swells from nothing with a soft glow (no spinning), then bursts.
    if(t > GROW && t < BURST + 160){
      const f = clamp((t - GROW) / (BURST - GROW)), e = 1 - Math.pow(1 - f, 3), r = R * e * (1 + .05 * Math.sin(t / 90)), out = t > BURST ? 1 - (t - BURST) / 160 : 1;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2.3); glow.addColorStop(0, `rgba(255,224,120,${.7 * out})`); glow.addColorStop(1, 'rgba(255,224,120,0)');
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, r * 2.3, 0, 7); ctx.fill();
      ctx.globalAlpha = out; starPath(cx, cy, r * (t > BURST ? 1 + (t - BURST) / 400 : 1));
      ctx.fillStyle = '#ffd54a'; ctx.fill(); ctx.lineWidth = Math.max(2, r * .06); ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff6cf'; ctx.stroke(); ctx.globalAlpha = 1;
    }
    if(t >= BURST && !sparkles.length) for(let k = 0; k < 80; k++){ const a = rnd(0, Math.PI * 2), v = R * rnd(1.2, 4.2);
      sparkles.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(3, 8), life: rnd(700, 1250), gold: k % 3 !== 0 }); }
    for(const s of sparkles){ const age = (t - BURST) / s.life; if(age >= 1) continue;
      s.vx *= 1 - 2.2 * dt; s.vy = s.vy * (1 - 2.2 * dt) + 60 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      ctx.globalAlpha = 1 - age * age; starPath(s.x, s.y, s.r * (1 - age * .5)); ctx.fillStyle = s.gold ? '#ffd54a' : '#ffffff'; ctx.fill(); }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  })(start);
}
return playWinArt; })(),
];
