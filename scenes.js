// Win animations made for a puzzle's word. SPOILERS BELOW: each scene gives its word away.
// A word with no scene here gets one of the three GG Mini celebrations in wins.js.
//   word: [pictures, movement, sky colour, how many]
// Movements: rain, rise, march, bounce, ring, burst, spiral, hero, sway, climb, arc, pile, twinkle, race
window.GG_SCENES = {
  organ: ['🎹🎵🎶🎼', 'rise', '#d9c7f2', 26],
  solar: ['☀️', 'hero', '#ff9f1c', 1],
  robin: ['🐦🐦🪶🌿', 'arc', '#9ad1f5', 18],
  puppy: ['🐶🐾🦴🐾', 'bounce', '#ffe0b3', 12],
  mocha: ['☕🍫🤎', 'spiral', '#6f4528', 24],
  dream: ['🌙⭐💤✨', 'twinkle', '#10163f', 34],
  kayak: ['🛶🌊🐟', 'race', '#8ccbec', 18],
  shore: ['🌊🐚🦀⭐', 'sway', '#8fd6e8', 24],
  cheer: ['📣🎉🎊👏', 'burst', '#ffcf33', 40],
  snack: ['🍿🥨🍪🧀', 'pile', '#d7443e', 44],
  greet: ['👋🏻👋🏽👋🏿👋', 'ring', '#ffd166', 12],
  stork: ['🍼👶🎀☁️', 'rain', '#bfe3ff', 24],
  agile: ['🤸🐒🐈🤸‍♀️', 'bounce', '#b9f0c9', 10],
  loyal: ['🐕', 'hero', '#f7b7c5', 1],
  cello: ['🎻🎵🎶', 'sway', '#ebcfa8', 22],
  quirk: ['🤪🦄🎩🦩', 'spiral', '#ff8ad1', 26],
  judge: ['⚖️', 'hero', '#ead9b0', 1],
  stair: ['👟', 'climb', '#c9d3e6', 9],
  fairy: ['🧚✨🌸🍄', 'twinkle', '#5b2a86', 32],
  field: ['🌾🌻🚜🐄', 'march', '#a9d86e', 12],
  month: ['🌑🌒🌓🌔🌕🌖🌗🌘', 'ring', '#0d1433', 8],
  seven: ['7️⃣🎰🍒', 'rain', '#8e1b3a', 30],
  charm: ['🍀🧿💎🔔', 'ring', '#1f7a5c', 12],
  arrow: ['🏹🎯', 'race', '#f3d9a4', 16],
  giver: ['🎁🎀💝', 'pile', '#e0476b', 36],
  beach: ['🌴🏖️🍹🏐', 'march', '#ffe08a', 12],
  fruit: ['🍎🍌🍓🍇🍊🍍', 'burst', '#fff0a8', 42],
  sauna: ['💨🧖🔥🪵', 'rise', '#a5502c', 24],
  donut: ['🍩', 'rain', '#ffb3d1', 30],
  topic: ['💬💭🗣️❓', 'rise', '#7cc4e8', 22],
  chair: ['🪑', 'climb', '#e5c9a0', 9],
};

// playScene(scene, gridEl, done): about 4.5 seconds, then done().
window.GG_PLAY_SCENE = ([art, move, sky, n], gridEl, done) => {
  const W = innerWidth, H = innerHeight, g = gridEl.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d');
  if (!ctx) return done();
  cv.width = W * dpr; cv.height = H * dpr;
  cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:20';
  document.body.append(cv); ctx.scale(dpr, dpr);
  const pics = [...new Intl.Segmenter().segment(art)].map(s => s.segment);
  const big = move === 'hero', R = (a, b) => a + Math.random() * (b - a), clamp = x => Math.max(0, Math.min(1, x));
  const unit = Math.min(W, 520), PX = big ? unit * .6 : 64, TOTAL = 4500, TAU = Math.PI * 2;
  // Each picture is drawn once, then stamped: quick enough for an older phone.
  const stamps = pics.map(p => { const c = document.createElement('canvas'), x = c.getContext('2d'), s = Math.ceil(PX * dpr * 1.3); c.width = c.height = s; x.font = `${PX * dpr}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(p, s / 2, s / 2 + PX * dpr * .05); return c; });
  const put = (k, x, y, size, turn = 0, alpha = 1) => { if (alpha <= 0 || size <= 0) return; ctx.save(); ctx.globalAlpha *= clamp(alpha); ctx.translate(x, y); ctx.rotate(turn); const s = size * 1.3; ctx.drawImage(stamps[k % stamps.length], -s / 2, -s / 2, s, s); ctx.restore(); };
  const cx = W / 2, cy = Math.min(H * .5, g.top + g.height / 2), left = Math.max(0, cx - 340), wide = Math.min(W, 680), floor = Math.min(H - 20, g.bottom + 60);
  const bits = Array.from({ length: n }, (_, i) => ({ i, a: Math.random(), b: Math.random(), c: Math.random(), size: R(34, 58), x: left + wide * (i + Math.random()) / n, t0: R(0, 1500) }));
  for (const b of bits) b.x = left + wide * ((b.i * .4142 + b.a * .1) % 1);   // spread out evenly, in no obvious order
  const heaps = Array(Math.max(1, Math.floor(wide / 46))).fill(0);
  if (move === 'pile') for (const b of bits) { b.col = (b.i * 5 + Math.floor(b.a * 3)) % heaps.length; b.row = heaps[b.col]++; b.t0 = b.i * 55; }
  const draw = {
    rain(b, t) { const s = (t - b.t0 * 1.4) / 1000; if (s > 0) put(b.i, b.x + Math.sin(s * 2 + b.a * 6) * 14, -50 + s * (230 + b.b * 170) * H / 740, b.size, Math.sin(s * 2 + b.b * 6) * .5); },
    rise(b, t) { const s = (t - b.t0 * 1.4) / 1000; if (s > 0) put(b.i, b.x + Math.sin(s * 2.2 + b.a * 6) * 26, H + 50 - s * (230 + b.b * 170) * H / 740, b.size, Math.sin(s * 2 + b.b * 6) * .25); },
    march(b, t) { const row = b.i % 3, gap = Math.max(110, wide / 4), x = (t / 1000) * 210 - 60 - Math.floor(b.i / 3) * gap - row * 40; put(b.i, row % 2 ? W - x : x, g.top + g.height * (.18 + row * .32) - Math.abs(Math.sin(t / 130 + b.i)) * 14, 66); },
    bounce(b, t) { const s = (t - b.i * 120) / 1000; if (s < 0) return; const hop = Math.abs(Math.sin(s * 3.1 + b.a)), top = g.height * (.35 + b.b * .5); put(b.i, left + ((b.x - left + s * 70 * (b.i % 2 ? 1 : -1)) % wide + wide) % wide, floor - 30 - hop * top, 60, Math.sin(s * 3) * .25); },
    ring(b, t) { const k = clamp(t / 900), e = 1 - (1 - k) ** 3, a = b.i / n * TAU + t / 1100, r = unit * .36 * e; put(b.i, cx + Math.cos(a) * r, cy + Math.sin(a) * r, (n > 9 ? 56 : 64) * e * (1 + .12 * Math.sin(t / 150 + b.i)), Math.sin(t / 180 + b.i) * .22); },
    burst(b, t) { const wave = b.i % 2, s = (t - 150 - wave * 1500) / 1000; if (s < 0) return; const a = b.i / n * TAU * 2 + b.a * .4, v = unit * (.3 + b.b * .65), f = 1 - Math.exp(-2.2 * s); put(b.i, cx + Math.cos(a) * v * f * .8, cy + Math.sin(a) * v * f * .8 + 110 * s * s, b.size * Math.min(1, s * 6), s * (b.c - .5) * 5, 1 - clamp((s - 1.7) / .8)); },
    spiral(b, t) { const s = clamp((t - b.i * 70) / 2700); if (!s || s === 1) return; const a = b.i * .5 + s * 9, r = unit * .75 * s; put(b.i, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 24 + 46 * s, a * .4, Math.min(1, s * 6)); },
    hero(b, t) { const k = clamp(t / 1100), e = k < 1 ? 1 - Math.cos(k * 4.5 * Math.PI) * Math.exp(-5 * k) : 1, tilt = Math.sin(t / 260) * .09, grow = 1 + .05 * Math.sin(t / 210);
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + t / 1800; ctx.save(); ctx.globalAlpha *= .28 * k; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, Math.hypot(W, H), a, a + .2); ctx.fill(); ctx.restore(); }
      put(0, cx, cy, PX * e * grow, tilt); for (let i = 0; i < 10; i++) { const s = ((t + i * 260) % 2600) / 2600, a = i * 2.4; put(0, cx + Math.cos(a) * unit * .7 * s, cy + Math.sin(a) * unit * .7 * s, 20 + 26 * s, a + s, t > 900 ? Math.sin(s * Math.PI) : 0); } },
    sway(b, t) { const row = b.i % 4, per = Math.ceil(n / 4), s = clamp((t - row * 220) / 700), x = left + wide * (Math.floor(b.i / 4) + .5 + (row % 2 ? .25 : -.25)) / per; put(b.i, x + Math.sin(t / 420 + row) * 26, H + 60 - (H + 60 - (g.top + g.height * (.1 + row * .27) + Math.sin(t / 260 + b.i) * 16)) * (1 - (1 - s) ** 3), 56, Math.sin(t / 320 + b.i) * .28); },
    climb(b, t) { const step = Math.min(wide * .9, 480) / n, x0 = cx - step * n / 2, k = clamp((t - b.i * 260) / 380), x = x0 + step * (b.i + .5), y = g.bottom - g.height * .85 * (b.i + 1) / n;
      ctx.save(); ctx.globalAlpha *= k; ctx.fillStyle = b.i % 2 ? '#2f8f46' : '#ffe23e'; ctx.fillRect(x - step / 2, y + 30, step + 1, (g.bottom + 30 - y) * k); ctx.restore(); put(b.i, x, y - Math.sin(k * Math.PI) * 60 - (t > 3000 ? Math.abs(Math.sin(t / 150 + b.i * .5)) * 16 : 0), 54 * k, (1 - k) * -1.5); },
    arc(b, t) { const s = (t - b.i * 150) / 1700; if (s < 0 || s > 1) return; const way = b.i % 2 ? 1 : -1; put(b.i, cx + way * (s - .5) * (wide + 120), g.top + g.height * (.75 - b.b * .3) - Math.sin(s * Math.PI) * g.height * .7, 62, way * (s - .5) * .8); },
    pile(b, t) { const s = (t - b.t0) / 1000; if (s < 0) return; const rest = floor - b.row * 38, y = Math.min(rest, -50 + 900 * s * s); put(b.i, left + wide * (b.col + .5) / heaps.length + (b.a - .5) * 16, y - (y === rest && t > 3000 ? Math.abs(Math.sin(t / 140 + b.col)) * 9 : 0), 54, (b.c - .5) * (y === rest ? .6 : 3 * s)); },
    twinkle(b, t) { const s = Math.sin((t - b.t0) / 420 + b.a * 3); if (t > b.t0) put(b.i, b.x, H * ((b.i * .5698 + b.b * .08) % 1), b.size * (.55 + .5 * Math.abs(s)), Math.sin(t / 700 + b.a * 6) * .3, clamp((t - b.t0) / 350) * (.45 + .55 * Math.abs(s))); },
    race(b, t) { const row = b.i % 5, s = (t - b.i * 190) / (1300 + b.a * 500); if (s > 0 && s < 1) put(b.i, W + 60 - s * (W + 120), g.top + g.height * (row + .5) / 5 + Math.sin(t / 170 + b.i) * 9, 66, Math.sin(t / 200 + b.i) * .1); },
  }[move];
  // A last pop of confetti in the game's colours.
  const conf = Array.from({ length: 70 }, (_, i) => ({ a: R(0, TAU), v: unit * R(.25, 1), w: R(5, 10), h: R(8, 14), r: R(-6, 6), c: ['#2f8f46', '#ffe23e', '#ffffff', '#c8e6ff', '#ff4d6d'][i % 5] }));
  const start = performance.now();
  (function frame(now) {
    const t = Math.max(0, now - start), show = clamp(t / 350) * clamp((TOTAL - t) / 500);
    if (t >= TOTAL) { cv.remove(); return done(); }
    ctx.clearRect(0, 0, W, H);
    ctx.globalAlpha = .9 * show; ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = show; bits.forEach(b => draw(b, t));
    const s = (t - 3100) / 1000;
    if (s > 0) conf.forEach(p => { const f = 1 - Math.exp(-3 * s); ctx.save(); ctx.translate(cx + Math.cos(p.a) * p.v * f, cy + Math.sin(p.a) * p.v * f + 160 * s * s); ctx.rotate(p.r * s); ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(s * 7 + p.a)); ctx.restore(); });
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  })(start);
};
