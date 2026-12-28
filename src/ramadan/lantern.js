// ---------- Ramadan: the clock as a brass lantern ----------
// It comes by itself on the first of Ramadan and leaves after the last day (Umm al-Qura calendar).
var LANTERN = false, V, shotAt = 0, boomAt = -1e9, cannons = [], iftarAt = 0;
var CLOCK_VIEW = { glass: GH, top: TOP, bottom: BOT, glassY: TOP, bottomY: TOP + GH, topY: 0, clock: [W * 0.44, 13 * U, 56 * U], cairoCards: [W / 2, 11 * U, 40 * U], counter: [W / 2, 35 * U, 38 * U],
  ampmY: 41 * U, ampm: 17 * U, dateY: 88 * U, date: 17 * U, dhikrY: 20 * U, dhikr: 0.9, cairoX: W / 2 + 14 * U, cairoY: 32 * U, cairo: 17 * U, pm: 14 * U, hijriY: 68 * U, hijri: 19 * U, radioY: 92 * U, radio: 16 * U, bell: [W - 21 * U, BOT - 15 * U] };
var LANTERN_VIEW = { glass: 430, top: 165, bottom: 187, topY: 185, glassY: 364, bottomY: 809, clock: [W / 2 - 28, 14, 98], cairoCards: [W / 2 + 26, 14, 68], counter: [W / 2, 55, 72],
  ampmY: 63, ampm: 34, dateY: 135, date: 32, dhikrY: 33, dhikr: 0.66, cairoX: W / 2 + 26, cairoY: 49, cairo: 34, pm: 28, hijriY: 108, hijri: 36, radioY: 155, radio: 31, bell: [W / 2 + 252, 149] };
function ramadan(now) { return hijri(Math.floor((now + zoneOf(now) * HOUR) / DAY)).indexOf('رمضان') > 0; }

var lantern = (function () {
var c, BR = ['#7a5416', '#b98a30', '#f8e6a6', '#d3a548', '#8a611c', '#c4953a', '#5b3c0d'], FR = BR, EDGE = '#3d2706', TAU = Math.PI * 2;
var RUBY = ['#ff8a5c', '#d3201f', '#7a0a14'], EMER = ['#b6f58a', '#1f9d4d', '#0a4c2c'], SAPH = ['#9fe0ff', '#1f6fd0', '#0c2c74'], AMB = ['#fff0a8', '#f5a524', '#a8560c'];
function lin(x0, y0, x1, y1, s) { var g = c.createLinearGradient(x0, y0, x1, y1); s.forEach(function (h, i) { g.addColorStop(i / (s.length - 1), h); }); return g; }
function poly(p) { c.beginPath(); p.forEach(function (q, i) { i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.closePath(); }
function star(x, y, R, a) { var p = []; for (var i = 0; i < 16; i++) { var r = i % 2 ? R * 0.765 : R, t = a + i * TAU / 16; p.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } poly(p); }
function lead(w) { c.lineJoin = 'round'; c.strokeStyle = '#1d1203'; c.lineWidth = w + 2; c.stroke(); c.strokeStyle = '#d3a548'; c.lineWidth = w; c.stroke(); c.strokeStyle = 'rgba(255,243,196,.75)'; c.lineWidth = w * 0.3; c.stroke(); }
function rad(x, y, r, s) { var g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach(function (h, i) { g.addColorStop(i / (s.length - 1), h); }); return g; }
// Stars and crosses of coloured glass inside the current clip.
function lattice(x0, y0, x1, y1, R, ox, oy) {
  var cols = [RUBY, SAPH, EMER, SAPH], n0 = Math.floor((x0 - ox) / 2 / R) - 1, m0 = Math.floor((y0 - oy) / 2 / R) - 1;
  for (var i = n0; ox + i * 2 * R < x1 + 2 * R; i++) for (var j = m0; oy + j * 2 * R < y1 + 2 * R; j++) {
    var x = ox + (2 * i + 1) * R, y = oy + (2 * j + 1) * R, k = cols[((i + 2 * j) % 4 + 4) % 4];
    c.fillStyle = rad(x, y, R * 1.3, k); c.fillRect(x - R, y - R, 2 * R + 1, 2 * R + 1);
  }
  for (i = n0; ox + i * 2 * R < x1 + 2 * R; i++) for (j = m0; oy + j * 2 * R < y1 + 2 * R; j++) {
    x = ox + i * 2 * R; y = oy + j * 2 * R; star(x, y, R, 0); c.fillStyle = rad(x, y, R, AMB); c.fill(); lead(3);
    star(x, y, R * 0.42, TAU / 16); c.fillStyle = rad(x, y, R * 0.42, ['#fffbe0', '#ffd766']); c.fill(); lead(1.6);
  }
}
var IN = 292, OUT = 362, EYE = 601;
function py(x, y) { var k = Math.max(0, (Math.abs(x) - IN) / (OUT - IN)); return y + (EYE - y) * 0.05 * k; }
function side(s, y0, y1, k) { k = k || 0; return [[s * IN, y0], [s * (OUT + k), py(OUT, y0)], [s * (OUT + k), py(OUT, y1)], [s * IN, y1]]; }
// A ledge that runs round the three visible faces.
function ledge(y0, y1, inn, out) {
  var p = [[-out, py(OUT, y0)], [-inn, y0], [inn, y0], [out, py(OUT, y0)], [out, py(OUT, y1)], [inn, y1], [-inn, y1], [-out, py(OUT, y1)]];
  poly(p); c.fillStyle = lin(-out, 0, out, 0, FR); c.fill();
  c.save(); poly(p); c.clip(); c.fillStyle = lin(0, y0, 0, y1, ['rgba(255,205,120,.22)', 'rgba(255,250,220,0)', 'rgba(0,0,0,.5)']); c.fillRect(-out, y0 - 20, 2 * out, y1 - y0 + 40);
  c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(-out, y0 - 20, out - inn, 90); c.fillRect(inn, y0 - 20, out - inn, 90); c.restore();
  poly(p); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke();
}
function panel(y0, y1, i0, i1, o0, o1, pl) { // the plate the words sit on, and its two pierced side faces; wider at one end
  [-1, 1].forEach(function (s) {
    poly([[s * i0, y0], [s * o0, py(OUT, y0)], [s * o1, py(OUT, y1)], [s * i1, y1]]); c.fillStyle = lin(s * i0, 0, s * o1, 0, ['#b98a30', '#5a3b0e']); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke();
    var n = 3, h = (y1 - y0 - 10) / n;
    for (var i = 0; i < n; i++) { var k = (i + 0.5) / n; c.save(); c.translate(s * ((i0 + o0) / 2 * (1 - k) + (i1 + o1) / 2 * k), y0 + 5 + h * (i + 0.5)); c.scale(0.62, 1); star(0, 0, h * 0.38, 0); c.shadowColor = '#ffb437'; c.shadowBlur = 14; c.fillStyle = rad(0, 0, h * 0.4, i % 2 ? RUBY : AMB); c.fill(); c.shadowBlur = 0; lead(2); c.restore(); }
  });
  poly([[-i0, y0], [i0, y0], [i1, y1], [-i1, y1]]); c.fillStyle = lin(-i1, 0, i1, 0, FR); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke();
  var m = 8, w = 2 * pl, h2 = y1 - y0 - 2 * m;
  c.save(); c.translate(-pl, y0 + m);
  rr(c, 0, 0, w, h2, 14); c.fillStyle = lin(0, 0, 0, h2, ['#5c1420', '#43101a', '#2c0910']); c.fill(); c.strokeStyle = '#2a1a04'; c.lineWidth = 3; c.stroke(); rr(c, 4, 4, w - 8, h2 - 8, 11); c.strokeStyle = 'rgba(231,190,96,.6)'; c.lineWidth = 1.4; c.stroke();
  c.restore();
}
function glow(x, y, r, col, a) { c.globalAlpha = a; c.fillStyle = rad(x, y, r, [col, 'rgba(0,0,0,0)']); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalAlpha = 1; }


// The whole lantern but for its cards, words, glass and beads. Painted once.
function body(ctx) {
  var i; c = ctx; c.save(); c.translate(960, 0);
  // light on the wall
  c.globalCompositeOperation = 'lighter';
  glow(0, 590, 900, 'rgba(255,150,40,.32)', 1);
  c.globalCompositeOperation = 'source-over';
  // ring and knob
  c.beginPath(); c.arc(0, 30, 21, 0, TAU); c.strokeStyle = EDGE; c.lineWidth = 12; c.stroke(); c.strokeStyle = lin(-28, 0, 28, 0, BR); c.lineWidth = 8; c.stroke();
  // onion dome in three panes of glass
  var DY = 62, DB = 196;
  function rib(k) { c.bezierCurveTo(k * 26, 92, k * 262, 88, k * 262, 142); c.bezierCurveTo(k * 262, 166, k * 240, 176, k * 232, DB); }
  function back(k) { c.bezierCurveTo(k * 240, 176, k * 262, 166, k * 262, 142); c.bezierCurveTo(k * 262, 88, k * 26, 92, k * 12, DY); }
  [[-1, -0.44, RUBY], [0.44, 1, RUBY], [-0.44, 0.44, SAPH]].forEach(function (q) {
    c.beginPath(); c.moveTo(q[0] * 12, DY); rib(q[0]); c.lineTo(q[1] * 232, DB); back(q[1]); c.closePath();
    c.fillStyle = rad((q[0] + q[1]) * 95, 190, 150, q[2]); c.fill(); lead(6);
  });
  [[59, 17, 7], [72, 26, 7]].forEach(function (q) { c.beginPath(); c.ellipse(0, q[0], q[1], q[2], 0, 0, TAU); c.fillStyle = lin(-q[1], 0, q[1], 0, BR); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke(); });
  // crescent: the big circle less a smaller one, joined where they cross
  c.save(); c.translate(-3, 132); c.rotate(-0.45); c.shadowColor = '#ffd766'; c.shadowBlur = 20; c.fillStyle = '#ffe9a0';
  var R1 = 27, R2 = 21, D = 11, X = (D * D + R1 * R1 - R2 * R2) / 2 / D, Y = Math.sqrt(R1 * R1 - X * X), a1 = Math.atan2(Y, X), a2 = Math.atan2(Y, X - D);
  c.beginPath(); c.arc(0, 0, R1, a1, TAU - a1); c.arc(D, 0, R2, TAU - a2, a2, true); c.closePath(); c.fill(); c.restore();
  for (i = -7; i <= 7; i++) { var x = i * 37, y = 194 + (Math.abs(i) === 7 ? 2 : 0); c.beginPath(); c.moveTo(x - 18.5, y); c.quadraticCurveTo(x - 16, y - 15, x, y - 26); c.quadraticCurveTo(x + 16, y - 15, x + 18.5, y); c.closePath(); c.fillStyle = lin(x - 19, 0, x + 19, 0, FR); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.stroke(); c.beginPath(); c.arc(x, y - 9, 4, 0, TAU); c.fillStyle = '#ffcf5c'; c.fill(); }
  ledge(192, 207, 274, 340);
  panel(207, 372, 262, 290, 322, 362, 254); ledge(371, 386, IN + 14, OUT + 30);
  // body
  var B0 = 386, B1 = 816;
  [-1, 1].forEach(function (s) {
    c.save(); poly(side(s, B0, B1)); c.clip(); c.translate(s * (IN + OUT) / 2, 601); c.scale(0.66, 1); lattice(-70, -230, 70, 230, 42, 0, 0); c.restore();
    c.save(); poly(side(s, B0, B1)); c.clip(); c.fillStyle = lin(s * IN, 0, s * OUT, 0, ['rgba(0,0,0,.05)', 'rgba(0,0,0,.5)']); c.fillRect(-OUT, B0, 2 * OUT, B1 - B0); c.restore();
    poly(side(s, B0, B1)); lead(7);
  });
  c.save(); c.beginPath(); c.rect(-IN, B0, 2 * IN, B1 - B0); c.clip(); lattice(-IN, B0, IN, B1, 44, 0, 601);
  c.fillStyle = 'rgba(8,4,0,.55)'; c.fillRect(-IN, B0, 2 * IN, B1 - B0);
  c.globalCompositeOperation = 'lighter'; glow(0, 601, 330, 'rgba(255,160,50,.55)', 1); c.globalCompositeOperation = 'source-over'; c.restore();
  // dark niches behind the beads, so that they read well
  [-1, 1].forEach(function (s) { rr(c, s * 249 - 33, B0 + 1, 66, B1 - B0 - 2, 6); c.fillStyle = 'rgba(12,6,1,.86)'; c.fill(); lead(3); });
  [-1, 1].forEach(function (s) { c.fillStyle = lin(s * IN - 7, 0, s * IN + 7, 0, FR); c.fillRect(s * IN - 7, B0, 14, B1 - B0); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.strokeRect(s * IN - 7, B0, 14, B1 - B0); });
  ledge(816, 831, IN + 14, OUT + 26); panel(831, 1018, 290, 318, 356, 398, 281);
  // plinth and feet
  [-1, 1].forEach(function (s) { c.beginPath(); c.moveTo(s * 414, 1030); c.quadraticCurveTo(s * 410, 1056, s * 430, 1074); c.lineTo(s * 352, 1074); c.quadraticCurveTo(s * 346, 1052, s * 296, 1042); c.closePath(); c.fillStyle = lin(s * 296, 0, s * 430, 0, FR); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke(); });
  poly([[-334, 1018], [334, 1018], [418, 1006], [418, 1034], [334, 1047], [-334, 1047], [-418, 1034], [-418, 1006]]); c.fillStyle = lin(-418, 0, 418, 0, FR); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 2; c.stroke();
  text(c, 'Megabary', -300, 1040, 21, '#1c0b01', { align: 'left', base: 'alphabetic', shadow: 'rgba(255,226,160,.45)', dy: 2 });
  c.restore();
}
var painted = false, z, sky, moon, hung, ropes, flags, bulbs, rope, T = TAU, rnd = noise;
function within(ctx, fn) { var old = c; c = ctx; fn(); c = old; }
// The night behind it: stars, a thin crescent, bunting, bulbs and small lanterns.
function night() {
  var i;
  // sky: painted once
  var g = sky.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#0a1230'); g.addColorStop(0.55, '#070b1c'); g.addColorStop(1, '#020308'); sky.fillStyle = g; sky.fillRect(0, 0, 1920, 1080);
  for (i = 0; i < 170; i++) { sky.globalAlpha = 0.15 + rnd(i) * 0.4; sky.fillStyle = '#dfe8ff'; var q = 0.6 + rnd(i + 300) * 1.1; sky.beginPath(); sky.arc(rnd(i + 600) * 1920, rnd(i + 900) * 860, q, 0, T); sky.fill(); }
  sky.globalAlpha = 1;
  // crescent
  within(moon.getContext('2d'), function () {
    c.translate(150, 150); c.fillStyle = rad(0, 0, 150, ['rgba(255,236,180,.20)', 'rgba(255,236,180,.06)', 'rgba(255,236,180,0)']); c.fillRect(-150, -150, 300, 300);
    c.rotate(-0.5); var A = 62, B = 57, D = 17, X = (D * D + A * A - B * B) / 2 / D, Y = Math.sqrt(A * A - X * X);
    c.beginPath(); c.arc(0, 0, A, Math.atan2(Y, X), T - Math.atan2(Y, X)); c.arc(D, 0, B, T - Math.atan2(Y, X - D), Math.atan2(Y, X - D), true); c.closePath(); c.shadowColor = '#ffe9a8'; c.shadowBlur = 24; c.fillStyle = '#fff1c4'; c.fill();
  });
  // sprites
  function sprite(w, h, fn) { var e = document.createElement('canvas'); e.width = w; e.height = h; within(e.getContext('2d'), fn); return e; }
  flags = [RUBY, AMB, EMER, SAPH].map(function (col) {
    return sprite(60, 78, function () {
      c.beginPath(); c.moveTo(2, 2); c.lineTo(58, 2); c.lineTo(30, 75); c.closePath(); c.fillStyle = lin(0, 0, 0, 78, [col[1], col[2]]); c.fill();
      c.strokeStyle = 'rgba(246,234,210,.75)'; c.lineWidth = 2; c.stroke();
      star(30, 23, 14, 0); c.fillStyle = 'rgba(246,234,210,.85)'; c.fill(); star(30, 23, 7, T / 16); c.fillStyle = col[2]; c.fill();
    });
  });
  bulbs = [AMB, RUBY, AMB, EMER, AMB, SAPH].map(function (col) { return sprite(48, 48, function () { c.fillStyle = rad(24, 24, 24, [col[0], col[1], 'rgba(0,0,0,0)', 'rgba(0,0,0,0)']); c.globalAlpha = 0.35; c.fillRect(0, 0, 48, 48); c.globalAlpha = 1; c.beginPath(); c.arc(24, 24, 5.5, 0, T); c.fillStyle = col[0]; c.fill(); }); });
  function small(a, b) { // a little brass lantern, hung from the top middle of its sprite
    return sprite(180, 260, function () {
      c.translate(90, 14); c.fillStyle = rad(0, 120, 90, [a[1], 'rgba(0,0,0,0)']); c.globalAlpha = 0.35; c.fillRect(-90, 0, 180, 230); c.globalAlpha = 1;
      function part(p, f) { poly(p); c.fillStyle = f; c.fill(); lead(2.5); }
      c.beginPath(); c.arc(0, 4, 9, 0, T); lead(3.5);
      c.beginPath(); c.moveTo(-5, 14); c.bezierCurveTo(-10, 34, -46, 32, -42, 58); c.lineTo(42, 58); c.bezierCurveTo(46, 32, 10, 34, 5, 14); c.closePath(); c.fillStyle = rad(0, 56, 48, b); c.fill(); lead(3);
      c.fillStyle = lin(-52, 0, 52, 0, BR); c.fillRect(-52, 56, 104, 9);
      part([[-46, 66], [-22, 66], [-17, 156], [-34, 156]], rad(-24, 110, 60, b)); part([[46, 66], [22, 66], [17, 156], [34, 156]], rad(24, 110, 60, b));
      part([[-22, 66], [22, 66], [17, 156], [-17, 156]], rad(0, 110, 60, ['#fff3c0', a[1], a[2]])); star(0, 108, 13, 0); c.fillStyle = rad(0, 108, 13, ['#fff', '#ffe08a']); c.fill(); lead(1.5);
      c.fillStyle = lin(-46, 0, 46, 0, BR); poly([[-38, 157], [38, 157], [47, 178], [-47, 178]]); c.fill(); c.strokeStyle = EDGE; c.lineWidth = 1.5; c.stroke();
      [-20, 0, 20].forEach(function (x, n) { c.beginPath(); c.arc(x, 168, 4, 0, T); c.fillStyle = n === 1 ? '#ff7b4a' : '#ffd766'; c.fill(); });
    });
  }
  hung = [[205, 330, small(AMB, RUBY), 1], [430, 268, small(EMER, SAPH), 0.8], [1790, 350, small(AMB, SAPH), 1], [1440, 262, small(RUBY, EMER), 0.72]];
  ropes = [[-30, 30, 950, 18, 150, 0], [970, 18, 1950, 30, 150, 0], [-30, 215, 960, 40, 90, 1], [960, 40, 1950, 215, 90, 1]];
  rope = function (r, s, k) { var y = r[1] + (r[3] - r[1]) * k + 4 * k * (1 - k) * r[4] * s; return [r[0] + (r[2] - r[0]) * k, y]; };
}
function frame(ms) {
  var i;
    var t = ms / 1000; z.clearRect(0, 0, 1920, 760);
    for (i = 0; i < 26; i++) { z.globalAlpha = 0.5 + 0.5 * Math.sin(t * (0.5 + rnd(i) * 0.9) + i * 2.1); z.fillStyle = '#fff'; z.beginPath(); z.arc(rnd(i + 40) * 1920, 60 + rnd(i + 80) * 660, 1.7, 0, T); z.fill(); }
    z.globalAlpha = 1;
    hung.forEach(function (h, n) {
      z.save(); z.translate(h[0], -10); z.rotate(Math.sin(t * (0.75 - n * 0.06) + n * 1.7) * 0.035);
      z.strokeStyle = '#8a6a2c'; z.lineWidth = 2; z.beginPath(); z.moveTo(0, 0); z.lineTo(0, h[1]); z.stroke(); z.translate(0, h[1]); z.scale(h[3], h[3]); z.drawImage(h[2], -90, -8); z.restore();
    });
    ropes.forEach(function (r, n) {
      var s = 1 + Math.sin(t * 0.55 + n) * 0.05, k, p, j, N = r[5] ? 24 : 15;
      z.beginPath(); for (j = 0; j <= 30; j++) { p = rope(r, s, j / 30); j ? z.lineTo(p[0], p[1]) : z.moveTo(p[0], p[1]); } z.strokeStyle = r[5] ? 'rgba(90,110,90,.8)' : 'rgba(220,200,160,.75)'; z.lineWidth = 2; z.stroke();
      for (j = 0; j < N; j++) {
        k = (j + 0.5) / N; p = rope(r, s, k); var q2 = rope(r, s, k + 0.01), a = Math.atan2(q2[1] - p[1], q2[0] - p[0]);
        z.save(); z.translate(p[0], p[1]);
        if (r[5]) { z.globalAlpha = 0.72 + 0.28 * Math.sin(t * 1.1 + j * 1.9 + n); z.drawImage(bulbs[(j + n) % 6], -24, -18); }
        else { z.rotate(a); z.transform(1, 0, Math.sin(t * 1.25 + j * 0.55 + n) * 0.16, 1, 0, 0); z.drawImage(flags[(j + n) % 4], -30, 0); }
        z.restore();
      }
    });
    // everything still moves by a few pixels, so that no picture is burnt into an OLED panel
    var m = t * T / 240, near = Math.max(0, 1 - (ms - boomAt) / 700), shake = near * near * Math.sin(ms / 22) * 7;
    el('turn').style.transform = 'translate(' + (Math.sin(m) * 8 + shake).toFixed(2) + 'px,' + (Math.cos(m * 0.7) * 3).toFixed(2) + 'px)';
    moon.style.transform = 'translate(' + (Math.sin(m * 0.8) * 30).toFixed(1) + 'px,' + (Math.cos(m) * 12).toFixed(1) + 'px)';
    el('flash').style.opacity = Math.max(0, 1 - (ms - boomAt) / 1100) * 0.55;
  }

var lastAt = 0, seenAt = 0, late = 0, running = false;
function loop(ms) {
  if (!LANTERN) { running = false; return; }
  requestAnimationFrame(loop);
  // a slow TV: when pictures come late again and again, draw the night less often
  if (ms - seenAt > 120 && ms - seenAt < 1000) late = Math.min(60, late + 1); else if (late < 30) late = Math.max(0, late - 0.02);
  seenAt = ms;
  if (ms - lastAt < (late >= 30 && ms - boomAt > 1200 ? 250 : 45)) return;
  lastAt = ms; frame(ms);
}
return {
  show: function () {
    if (!painted) {
      painted = true; sky = layer('sky', 0, 0, 1920, 1080); moon = el('moon'); layer('moon', 1470, 240, 300, 300); z = layer('zina', 0, 0, 1920, 760); night(); body(layer('art', -672, -22, 1920, 1080));
    }
    if (!running) { running = true; requestAnimationFrame(loop); }
  },
  piece: function (y, h) { var e = document.createElement('canvas'); e.width = W; e.height = h; e.getContext('2d').drawImage(el('art'), 672, y, W, h, 0, 0, W, h); return e; }
};
})();

// Puts on one of the two looks. The words, sand and beads are the same code in both.
function dress(on) {
  LANTERN = on; V = on ? LANTERN_VIEW : CLOCK_VIEW; shape(V.glass); BELL_X = V.bell[0]; BELL_Y = V.bell[1];
  ['sky', 'moon', 'zina', 'art', 'flash'].forEach(function (id) { el(id).style.display = on ? 'block' : 'none'; });
  document.body.style.background = on ? '#04060f' : '#000';
  if (on) lantern.show();
  el('turn').style.transform = ''; el('holder').style.top = V.glassY + 'px'; el('holder').style.height = V.glass + 'px';
  topPlank = on ? lantern.piece(207, V.top) : offscreen(W, TOP); bottomPlank = on ? lantern.piece(831, V.bottom) : offscreen(W, BOT);
  [clock, cairo, counter].forEach(function (f) { if (f && f.stop) f.stop(); });
  tc = layer('top', 0, V.topY, W, V.top); bc = layer('bottom', 0, V.bottomY, W, V.bottom);
  gc = layer('glass', 0, 0, W, GH); sc = layer('stream', Math.round((W - STRIP) / 2), Math.ceil(H), STRIP, Math.floor(H));
  clock = new Flip(tc, V.clock[0], V.clock[1], V.clock[2], CREAM); cairo = new Flip(bc, V.cairoCards[0], V.cairoCards[1], V.cairoCards[2], BLUE); counter = new Flip(bc, V.counter[0], V.counter[1], V.counter[2], MINT);
  var h = hours, t = hand;
  [h, t].forEach(function (q) { if (q) { if (q.stop) q.stop(); clearTimeout(q.later); } });
  hours = new Beads('hours', 18 * U, 27.6 * U, 12, ['#e4f8ff', '#86d3ef', '#3f9cc4', '#1f5f7d'], true);
  hand = new Beads('hand', W - 18 * U, 24 * U, 11, ['#ffd9a0', '#d9822b', '#7d4208', '#5a2f06'], false);
  if (h) { hours.down = h.down; hours.pos = hours.targets(h.down); hand.down = t.down; hand.pos = hand.targets(t.down); }
  hours.draw(); hand.draw(); topKey = bottomKey = ''; drawGlass(); fit();
}

// The cannon: at Maghrib for iftar, and at Fajr in place of the alarm. Made from noise in boom.py, not a recording.
function loadCannons() {
  window.CANNONS.forEach(function (s, n) {
    var bin = atob(s), buf = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    ac.decodeAudioData(buf.buffer, function (b) { cannons[n] = b; if (missed && missed.n === n) { if (Date.now() - missed.at < 5 * MINUTE) { boomAt = performance.now(); playOver(b); } missed = null; } }, function () { });
  });
  window.CALLS.forEach(function (s, n) { if (s) ac.decodeAudioData(bytesOf(s).buffer, function (b) { calls[n] = b; }, function () { }); });
}
function shoot(n, soundOnly) {
  if (soundOnly) { if (ac && cannons[n]) playOver(cannons[n]); return; }
  // never before the prayer time: first the call, "madfa' al-iftar, idrab!", when there is a recording, then the shot
  shotAt = Date.now(); shout = SHOUTS[n]; shoutUntil = shotAt + 10000; bottomKey = '';
  var call = ac && calls[n];
  if (call) playOver(call);
  if (!ac) missed = { n: n, at: shotAt };
  setTimeout(function () { boomAt = performance.now(); if (ac && cannons[n]) playOver(cannons[n]); }, call ? call.duration * 1000 + 150 : 0);
}
// Browsers keep a page silent until it is pressed: say so, and let a cannon that went unheard be heard at the press.
var missed = null, needPress = false;
function probeSound() {
  var AC = window.AudioContext || window.webkitAudioContext;
  if (!AC || ac) return;
  var t = new AC();
  setTimeout(function () {
    var free = t.state === 'running';
    if (t.close) t.close();
    if (ac) return;
    if (free) unlock(); else { needPress = true; drawBottom(); }
  }, 700);
}
function firstPress() {
  needPress = false;
  if (location.hash === '#ramadan' && !shotAt) { skew = Date.parse('2027-02-17T18:05:52+03:00') - Date.now(); setTimeout(tick, 0); }
}
var SHOUTS = ['مدفع الإفطار.. اضرب!', 'مدفع السحور.. اضرب!'], shout = '', shoutUntil = 0, calls = [];
var playing = null;
function playOver(sound) { // with the radio lowered under it; one at a time, the newest wins
  if (playing) { playing.onended = null; try { playing.stop(); } catch (e) { /* over already */ } }
  var s = playing = ac.createBufferSource(); s.buffer = sound; s.connect(ac.destination); s.start();
  striking = true; setVolume(); s.onended = function () { striking = false; playing = null; setVolume(); };
}
function watchIftar(now) {
  var p = prayers(now).last;
  if (p.at === iftarAt) return;
  if (LANTERN && p.name === 'maghrib' && now - p.at < MINUTE) shoot(0);
  iftarAt = p.at;
}

// Wahawi ya Wahawi, on Mohamed's own TV only: the file is locked in the page, and a code typed once opens it there.
// The pad opens at .../clock/#code or with a number key. Without the code the hour plays the Ramadan tune.
var padCode = '', padOpen = false, padBusy = false, padAt = 0, PAD = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '←', '0', '×'];
function bytesOf(s) { var bin = atob(s), u = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u; }
function openSong(bits) { // bits: the key made from the code
  var all = bytesOf(window.LOCKED), sub = window.crypto && crypto.subtle;
  if (!sub) return Promise.reject(new Error('no crypto'));
  return sub.importKey('raw', bits, 'AES-GCM', false, ['decrypt']).then(function (key) {
    return sub.decrypt({ name: 'AES-GCM', iv: all.slice(16, 28) }, key, all.slice(28));
  }).then(function (mp3) { return new Promise(function (yes, no) { ac.decodeAudioData(mp3, yes, no); }); }).then(function (b) { cannons[3] = b; return b; });
}
function loadSong() {
  var k = null;
  try { k = localStorage.getItem('megabary-song'); } catch (e) { /* private mode */ }
  if (k && window.LOCKED) openSong(bytesOf(k)).catch(function () { });
}
function tryCode() {
  padBusy = true; padSay('لحظة واحدة');
  unlock();
  var sub = window.crypto && crypto.subtle, bits, code = new Uint8Array(12);
  for (var i = 0; i < 12; i++) code[i] = padCode.charCodeAt(i);
  if (!sub || !ac) { padBusy = false; padSay('المتصفح ده مش بيدعم فتح الكود'); return; }
  sub.importKey('raw', code, 'PBKDF2', false, ['deriveBits']).then(function (base) {
    return sub.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytesOf(window.LOCKED).slice(0, 16), iterations: 1000000 }, base, 256);
  }).then(function (b) { bits = b; return openSong(new Uint8Array(b)); }).then(function (song) {
    var kept = true;
    try { localStorage.setItem('megabary-song', btoa(String.fromCharCode.apply(null, new Uint8Array(bits)))); } catch (e) { kept = false; }
    padBusy = false; padSay(kept ? 'تمام، وحوي اشتغلت على الشاشة دي' : 'وحوي اشتغلت، لكن الشاشة مش هتفتكر الكود'); playOver(song); setTimeout(closePad, 5000);
  }).catch(function () { padBusy = false; padCode = ''; padDraw(); padSay('الكود مش مظبوط، جرّب تاني'); });
}
function padSay(s) { el('pad-say').textContent = s; }
function padDraw() {
  var s = ''; for (var i = 0; i < 12; i++) s += (i && i % 4 === 0 ? '  ' : '') + (padCode[i] || '·');
  el('pad-code').textContent = s;
  [].forEach.call(el('pad-keys').children, function (b, i) { b.className = i === padAt ? 'on' : ''; });
}
function padKey(k) {
  if (padBusy) return;
  if (k === '×') { closePad(); return; }
  if (k === '←') padCode = padCode.slice(0, -1); else if (padCode.length < 12) padCode += k;
  padDraw(); padSay('اكتب الكود، ١٢ رقم');
  if (padCode.length === 12) tryCode();
}
function openPad() { if (!window.LOCKED || padOpen) return; padOpen = true; padCode = ''; padAt = 0; el('pad').style.display = 'block'; padDraw(); padSay('اكتب الكود، ١٢ رقم'); }
function closePad() { padOpen = false; el('pad').style.display = 'none'; if (location.hash === '#code' && history.replaceState) { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* only tidies the address */ } } }
PAD.forEach(function (k) { var b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.textContent = k; b.addEventListener('click', function () { padKey(k); }); el('pad-keys').appendChild(b); });
el('pad').addEventListener('click', function (e) { e.stopPropagation(); });
addEventListener('keydown', function (e) { // before the clock's own keys
  var k = e.keyCode, n = k >= 48 && k <= 57 ? k - 48 : k >= 96 && k <= 105 ? k - 96 : -1;
  if (!padOpen) { if (n < 0 || e.ctrlKey || e.metaKey || e.altKey || !window.LOCKED) return; openPad(); }
  if (n < 0 && k !== 13 && k !== 8 && k !== 27 && (k < 37 || k > 40)) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (n >= 0) padKey(String(n)); else if (k === 8) padKey('←'); else if (k === 27) closePad();
  else if (k === 13) { if (!e.repeat) padKey(PAD[padAt]); }
  else { padAt = wrap(padAt + (k === 37 ? -1 : k === 39 ? 1 : k === 38 ? -3 : 3), 12); padDraw(); }
}, true);
addEventListener('hashchange', function () { if (location.hash === '#code') openPad(); else location.reload(); }); // #ramadan: a look at Ramadan before its time
if (location.hash === '#code') openPad();
