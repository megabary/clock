// Megabary clock for a TV browser. Numbers and colours come from the desktop version
// (hourglass.js, flip.js). Written for old TV engines (Chromium 68): no ?. or ??.
(function () {
'use strict';
var RADIO = 'https://stream.radiojar.com/8s5u5tpdtwzuv'; // Holy Quran Radio, Cairo
var CITY = /city=(riyadh|cairo)/.test(location.search) ? RegExp.$1 : 'najran'; // prayer times
var CREAM = '#f6ead2', BLUE = '#a5d8f5', ORANGE = '#ffc163', MINT = '#a8efe6';
var SAND = ['#f6cc70', '#e3a745', '#cf8d31'], WOOD = ['#8f5a2c', '#74451f', '#5a3315'];
var FULL = 0.84, HOUR = 3600000, SOON = 10, NOW_MS = 5 * 60000, DHIKR_MS = 12000;
var U = 2.13, W = Math.round(270 * U), TOP = Math.round(108 * U), GH = Math.round(250 * U), BOT = 1036 - TOP - GH;
var UI = 'Ub, sans-serif', RQ = 'Ruqaa, serif';

function el(id) { return document.getElementById(id); }
function layer(id, x, y, w, h) {
  var c = el(id); c.width = w; c.height = h; c.style.left = x + 'px'; c.style.top = y + 'px';
  return c.getContext('2d');
}
function noise(i) { return Math.abs(Math.sin(i * 127.1 + 3.7) * 43758.5453) % 1; }
function grad(c, x0, y0, x1, y1, s) {
  var g = c.createLinearGradient(x0, y0, x1, y1);
  s.forEach(function (h, i) { g.addColorStop(i / (s.length - 1), h); });
  return g;
}
function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function text(c, s, x, y, size, color, o) {
  o = o || {};
  c.save(); c.font = 'bold ' + size + 'px ' + (o.font || UI); c.fillStyle = color;
  c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
  if (o.shadow) { c.shadowColor = o.shadow; c.shadowOffsetY = o.dy; }
  c.fillText(/[\u0600-\u06ff]/.test(s) ? '\u202b' + s + '\u202c' : s, x, y); c.restore();
}
function widthOf(c, s, size, font) { c.save(); c.font = 'bold ' + size + 'px ' + (font || UI); var w = c.measureText(s).width; c.restore(); return w; }
var arabic = function (t) { return String(t).replace(/\d/g, function (d) { return String.fromCharCode(0x660 + Number(d)); }); };
var pad = function (n) { return (n < 10 ? '0' : '') + n; };

// One animation: fn(0..1), then done. While the page is hidden it jumps to the end.
function animate(ms, fn, done) {
  var t0 = 0, dead = false;
  function step(t) {
    if (dead) return;
    t0 = t0 || t;
    var k = Math.min(1, (t - t0) / ms);
    fn(k);
    if (k < 1) requestAnimationFrame(step); else if (done) done();
  }
  if (document.hidden) { fn(1); if (done) done(); } else requestAnimationFrame(step);
  return function () { dead = true; };
}

// ---------- wood ----------
function plank(c, w, h) {
  var lw = 1.5 * U, r = Math.min(15 * U, h / 5);
  rr(c, lw, lw, w - 2 * lw, h - 2 * lw, r); c.fillStyle = grad(c, 0, 0, 0, h, WOOD); c.fill();
  c.save(); c.clip(); c.strokeStyle = 'rgba(63,35,14,.35)'; c.lineWidth = 1.2 * U;
  [0.16, 0.5, 0.84].forEach(function (k) {
    c.beginPath(); c.moveTo(0, h * k); c.bezierCurveTo(w * 0.3, h * (k + 0.07), w * 0.6, h * (k - 0.07), w, h * (k + 0.02)); c.stroke();
  });
  c.restore();
  c.strokeStyle = 'rgba(217,160,102,.7)'; c.lineWidth = lw; c.beginPath(); c.moveTo(r, lw * 2); c.lineTo(w - r, lw * 2); c.stroke();
  rr(c, lw, lw, w - 2 * lw, h - 2 * lw, r); c.strokeStyle = '#3d220d'; c.stroke();
}

// ---------- flip cards ----------
function Flip(ctx, cx, y, h, color, minCards) {
  this.c = ctx; this.cx = cx; this.y = y; this.h = h; this.color = color; this.text = ''; this.k = 1; this.right = cx;
}
Flip.prototype.set = function (s) {
  if (s === this.text) return;
  this.old = this.text.length === s.length ? this.text : s;
  var same = this.old === s, me = this;
  this.text = s;
  if (this.stop) this.stop();
  if (same) { this.k = 1; this.draw(); return; }
  this.stop = animate(380, function (k) { me.k = k; me.draw(); });
};
Flip.prototype.half = function (ch, x, top, scale) {
  var c = this.c, h = this.h, w = h * 0.6, mid = this.y + h / 2;
  c.save(); c.translate(0, mid); c.scale(1, Math.max(0.001, scale)); c.translate(0, -mid);
  c.beginPath(); c.rect(x, top ? this.y : mid, w, h / 2); c.clip();
  rr(c, x, this.y, w, h, h * 0.07); c.fillStyle = top ? '#29292c' : '#212124'; c.fill();
  c.translate(x + w / 2, 0); c.scale(0.92, 1);
  text(c, ch, 0, this.y + h * 0.54, h * 0.8, this.color);
  c.restore();
};
// Where AM or PM goes, just right of the cards.
Flip.prototype.after = function (s) { return this.cx + (this.h * 0.6 * (s.length - 1) + this.h * 0.17 + this.h * 0.05 * (s.length - 1)) / 2 + 20 * U; };
Flip.prototype.draw = function () {
  var c = this.c, h = this.h, gap = h * 0.05, s = this.text, i, w = 0, x;
  for (i = 0; i < s.length; i++) w += (s[i] === ':' ? h * 0.07 + 2 * gap : h * 0.6) + (i ? gap : 0);
  x = this.cx - w / 2; this.right = x + w;
  for (i = 0; i < s.length; i++) {
    if (s[i] === ':') {
      c.fillStyle = this.color;
      [-0.125, 0.125].forEach(function (k) { c.beginPath(); c.arc(x + gap + h * 0.035, this.y + h / 2 + k * h, h * 0.035, 0, 7); c.fill(); }, this);
      x += h * 0.07 + 3 * gap;
      continue;
    }
    var a = this.old[i], b = s[i], k = a === b ? 1 : this.k;
    this.half(b, x, true, 1); this.half(k < 1 ? a : b, x, false, 1);
    if (k < 0.5) this.half(a, x, true, 1 - Math.pow(k * 2, 2));
    else if (k < 1) this.half(b, x, false, 1 - Math.pow(2 - k * 2, 2));
    c.fillStyle = '#0a0a0b'; var t = Math.max(1, h / 50); c.fillRect(x, this.y + h / 2 - t / 2, h * 0.6, t);
    x += h * 0.6 + gap;
  }
};

// ---------- the glass ----------
var A = W * 0.375, NK = W * 0.018, H = GH / 2, curve = [], points = [];
(function () {
  for (var i = 0; i <= 60; i++) {
    var u = i / 60, v = 1 - u;
    curve.push([A * (v * v * v + 3 * v * v * u) + NK * (3 * v * u * u + u * u * u), H * (v * v * v + 3 * v * v * u * 0.42 + 3 * v * u * u * 0.24)]);
  }
  for (var r = 0; r < 66; r++) for (var k = 0; k < 54; k++) {
    var y = (r + 0.5) / 66 * H, x = ((k + 0.5) / 54 * 2 - 1) * A;
    if (Math.abs(x) <= halfAt(y)) points.push([x, y]);
  }
})();
function halfAt(y) {
  for (var i = 1; i < curve.length; i++) if (curve[i][1] <= y) {
    var p = curve[i - 1], q = curve[i];
    return q[0] + (p[0] - q[0]) * (y - q[1]) / ((p[1] - q[1]) || 1);
  }
  return NK;
}
var glass = { left: 1, angle: 0, note: null, ink: 0, surface: H };
var gc, sc, STRIP = 2 * Math.round(W * 0.03);
function outline(c) {
  var cx = W / 2, m = H, h = GH;
  c.beginPath(); c.moveTo(cx - A, 0); c.lineTo(cx + A, 0);
  c.bezierCurveTo(cx + A, m - H * 0.42, cx + NK, m - H * 0.24, cx + NK, m);
  c.bezierCurveTo(cx + NK, m + H * 0.24, cx + A, m + H * 0.42, cx + A, h); c.lineTo(cx - A, h);
  c.bezierCurveTo(cx - A, m + H * 0.42, cx - NK, m + H * 0.24, cx - NK, m);
  c.bezierCurveTo(cx - NK, m - H * 0.24, cx - A, m - H * 0.42, cx - A, 0); c.closePath();
}
function drawGlass() {
  var c = gc, cx = W / 2, m = H, t = glass.angle * Math.PI / 180, gx = Math.sin(t), gy = Math.cos(t), tops = [null, null];
  c.clearRect(0, 0, W, GH);
  var g = c.createLinearGradient(cx - A, 0, cx + A, 0);
  g.addColorStop(0, 'rgba(92,189,242,.88)'); g.addColorStop(0.28, 'rgba(153,219,250,.78)');
  g.addColorStop(0.6, 'rgba(173,230,252,.76)'); g.addColorStop(1, 'rgba(92,189,242,.88)');
  outline(c); c.fillStyle = g; c.fill();
  c.save(); outline(c); c.clip(); glass.surface = H;
  [true, false].forEach(function (up, n) {
    var amount = FULL * Math.min(1, Math.max(0, up ? glass.left : 1 - glass.left));
    if (amount < 0.002) return;
    var s = up ? -1 : 1, big = W + GH;
    var depth = points.map(function (p) { return p[0] * gx + s * p[1] * gy; }).sort(function (p, q) { return q - p; });
    var level = depth[Math.min(depth.length - 1, Math.floor(amount * depth.length))];
    var into = s * gy < 0, bend = (into ? 1 : -1.6) * H * 0.07 * Math.abs(gy) * Math.min(1, amount * 4);
    tops[n] = into ? level + bend * 0.7 : level - bend * 0.2;
    c.save(); c.beginPath(); c.rect(0, up ? 0 : m, W, m); c.clip(); c.translate(cx, m); c.rotate(-t);
    c.beginPath(); c.moveTo(-big, level); c.lineTo(-A, level - bend / 2);
    c.bezierCurveTo(-A * 0.4, level - bend / 2, -A * 0.25, level + bend, 0, level + bend);
    c.bezierCurveTo(A * 0.25, level + bend, A * 0.4, level - bend / 2, A, level - bend / 2);
    c.lineTo(big, level); c.lineTo(big, big); c.lineTo(-big, big); c.closePath();
    c.fillStyle = grad(c, 0, -H, 0, H, SAND); c.fill(); c.clip(); c.rotate(t);
    var gr = W / 230;
    [['rgba(138,85,20,.28)', 0], ['rgba(255,240,192,.38)', 1]].forEach(function (z) {
      c.fillStyle = z[0];
      for (var i = z[1]; i < points.length; i += 2)
        c.fillRect(points[i][0] + (noise(i) - 0.5) * A * 0.09, s * points[i][1] + (noise(i + 9999) - 0.5) * H * 0.05, gr, gr);
    });
    c.restore();
    if (!up) glass.surface = level + bend;
  });
  if (glass.note && glass.ink > 0.01 && !glass.angle) write(c, cx, m, tops);
  c.restore();
  outline(c); c.lineJoin = 'round'; c.strokeStyle = '#58b9ec'; c.lineWidth = W * 0.014; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = W * 0.017; c.lineCap = 'round'; c.beginPath();
  c.moveTo(cx - A * 0.8, GH * 0.06); c.bezierCurveTo(cx - A * 0.79, GH * 0.16, cx - A * 0.72, GH * 0.22, cx - A * 0.55, GH * 0.27); c.stroke();
}
function span(min) {
  if (min >= 60) return arabic(Math.floor(min / 60) + ':' + pad(min % 60));
  if (min === 2) return 'دقيقتين';
  if (min <= 1) return 'دقيقة';
  return arabic(min) + (min <= 10 ? ' دقائق' : ' دقيقة');
}
function linesOf(n) {
  var name = NAMES[n.name];
  return n.now ? [['حان وقت', 0.24], ['صلاة ' + name, 0.27], 'حان وقت']
    : [['صلاة ' + name, 0.27], ['بعد ' + span(n.minutes), 0.2], name];
}
// Lines stacked between two heights (0 = neck), as large as the glass allows.
function place(lines, from, to) {
  for (var k = 1; k > 0.3; k -= 0.04) {
    var y = from + H * 0.035, fits = true, out = [];
    lines.forEach(function (l) {
      var size = l[1] * H * k, up = size * 0.78, down = size * 0.42, top = y, bottom = y + up + down;
      var half = Math.min(halfAt(Math.abs(top)), halfAt(Math.abs(bottom)));
      if (bottom > to || widthOf(gc, l[0], size, RQ) > half * 1.8) fits = false;
      out.push([l[0], top + up, size]); y = bottom + H * 0.02 * k;
    });
    if (fits) {
      var spare = from > 0 ? (to - y) * 0.45 : 0;
      return out.map(function (o) { return [o[0], o[1] + Math.max(0, spare), o[2]]; });
    }
  }
  return [];
}
function write(c, cx, m, tops) {
  var l = linesOf(glass.note), up = tops[0] === null ? 0 : tops[0], low = tops[1] === null ? H : tops[1];
  var above = place([l[0], l[1]], up, -H * 0.12), below = place([l[0], l[1]], low, H * 0.985);
  var a = place([[l[2], 0.27]], up, -H * 0.12), b = place([[l[1][0], 0.22]], low, H * 0.985);
  var best = [], small = function (s) { return s.length ? Math.min.apply(null, s.map(function (q) { return q[2]; })) : 0; };
  [above, below, a.length && b.length ? a.concat(b) : []].forEach(function (s) { if (small(s) > small(best)) best = s; });
  c.save(); c.globalAlpha = glass.ink;
  best.forEach(function (q) {
    text(c, q[0], cx, m + q[1] + q[2] * 0.05, q[2], 'rgba(255,233,174,.95)', { font: RQ, base: 'alphabetic' });
    text(c, q[0], cx, m + q[1], q[2], 'rgba(116,64,12,.93)', { font: RQ, base: 'alphabetic' });
  });
  c.restore();
}
function drawStream() {
  var w = STRIP, end = Math.min(H, glass.surface), cx = w / 2, wide = w * 0.2, i, n;
  sc.clearRect(0, 0, w, H);
  if (glass.angle || glass.left < 0.001 || end < 2) return;
  var shade = grad(sc, 0, 0, 0, H, SAND.slice(1));
  sc.save(); sc.beginPath(); sc.rect(0, 0, w, end + 1); sc.clip();
  sc.beginPath(); sc.moveTo(cx - wide, 0); sc.bezierCurveTo(cx - wide * 0.5, end * 0.12, cx - wide * 0.45, end * 0.5, cx - wide * 0.6, end + 1);
  sc.lineTo(cx + wide * 0.6, end + 1); sc.bezierCurveTo(cx + wide * 0.45, end * 0.5, cx + wide * 0.5, end * 0.12, cx + wide, 0); sc.closePath();
  sc.fillStyle = shade; sc.fill();
  var time = Date.now() / 1000 % 1000, g = w * 0.09; n = Math.round(end / g / 1.5);
  [shade, 'rgba(138,85,20,.35)', 'rgba(255,240,192,.45)'].forEach(function (col, from) {
    sc.fillStyle = col;
    for (i = from; i < n; i += 3) {
      var f = (noise(i) + time * 1.5) % 1, x = cx + (noise(i + 500) - 0.5) * wide * (1.5 + 1.9 * f);
      sc.fillRect(x - g / 2, Math.pow(f, 1.5) * end, g, g * 1.4);
    }
  });
  sc.restore();
}

// ---------- beads ----------
function Beads(id, cx, w, n, col, numbered) {
  this.n = n; this.w = w; this.col = col; this.num = numbered; this.down = 0;
  this.c = layer(id, Math.round(cx - w / 2) - 2, 0, Math.ceil(w) + 4, GH);
  this.pos = this.targets(0);
}
Beads.prototype.targets = function (down) {
  var st = this.num ? 0.0635 : 0.0605, out = [];
  for (var i = 0; i < this.n; i++) out.push(i < this.n - down ? 0.064 + i * st : 0.936 - (this.n - 1 - i) * st);
  return out;
};
Beads.prototype.go = function (down, ms) {
  var from = this.pos, to = this.targets(down), me = this;
  this.down = down; this.slow = null;
  if (this.stop) this.stop();
  this.stop = animate(ms, function (k) {
    k = Math.pow(k, 1.6);
    me.pos = to.map(function (t, i) { return from[i] + (t - from[i]) * k; });
    me.draw();
  });
};
Beads.prototype.set = function (down) {
  if (down === this.down && !this.later) return;
  clearTimeout(this.later); this.later = 0;
  this.go(down, Math.abs(down - this.down) > 1 ? 420 : 170);
};
Beads.prototype.finish = function (down, next) {
  var me = this;
  clearTimeout(this.later); this.go(down, 170);
  this.later = setTimeout(function () { me.later = 0; me.go(next, 420); }, 330);
};
// The hour's own bead comes down slowly: it leaves with the bell's first stroke and lands on the third.
// At one o'clock the others go back up first. They move on their own, so turning the glass does not cut it short.
var STROKES_MS = 5200;
Beads.prototype.drop = function (down) {
  var me = this, n = this.n - down, top = this.targets(down - 1)[n], to = this.targets(down), slow = { from: this.pos, at: 0, t: 0 }, seen = -1;
  clearTimeout(this.later); this.later = 0;
  if (this.stop) this.stop();
  this.down = down; this.slow = slow;
  this.stop = animate(STROKES_MS, function (k) {
    slow.t = k * STROKES_MS;
    var b = Math.pow(Math.min(1, (slow.t - slow.at) / 420), 1.6), y = top + (to[n] - top) * Math.pow(k, 1.3);
    if (b === 1 && k < 1 && Math.abs(y - seen) * GH < 0.4) return; // less work for a slow TV
    seen = y;
    me.pos = to.map(function (t, i) { return slow.from[i] + ((i === n ? y : t) - slow.from[i]) * b; });
    me.draw();
  }, function () { me.slow = null; });
};
Beads.prototype.mirror = function () {
  this.pos = this.pos.map(function (p) { return 1 - p; }).reverse();
  if (this.slow) { this.slow.from = this.pos; this.slow.at = this.slow.t; this.draw(); return; }
  if (!this.later) this.go(this.down, 420);
};
Beads.prototype.draw = function () {
  var c = this.c, w = this.w, cx = w / 2 + 2, me = this, wire = w * 0.14, cap = GH * 0.032, col = this.col;
  function brass(x0, x1) { var g = c.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, '#735214'); g.addColorStop(0.4, '#f2d98c'); g.addColorStop(1, '#996e1f'); return g; }
  c.clearRect(0, 0, w + 4, GH); c.fillStyle = brass(cx - wire / 2, cx + wire / 2); c.fillRect(cx - wire / 2, 0, wire, GH);
  [1, GH - cap - 1].forEach(function (y) { rr(c, cx - w * 0.4, y, w * 0.8, cap, cap * 0.35); c.fillStyle = brass(cx - w * 0.4, cx + w * 0.4); c.fill(); c.strokeStyle = '#6b4a10'; c.lineWidth = 1; c.stroke(); });
  var rx = w * 0.44, ry = GH * (this.num ? 0.0305 : 0.0285);
  this.pos.forEach(function (p, i) {
    c.save(); c.translate(cx, p * GH); c.scale(rx, ry);
    var g = c.createRadialGradient(-0.3, -0.4, 0.05, 0, 0, 1.15); g.addColorStop(0, col[0]); g.addColorStop(0.45, col[1]); g.addColorStop(1, col[2]);
    c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fillStyle = g; c.fill(); c.restore();
    c.beginPath(); c.ellipse(cx, p * GH, rx, ry, 0, 0, 7); c.strokeStyle = col[3]; c.lineWidth = w / 32; c.stroke();
    if (me.num) text(c, String(me.n - i), cx, p * GH + ry * 0.1, ry * 1.6, '#0b2c3a');
  });
};

// ---------- prayer times: prayer.js of the desktop version ----------
var CITIES = {
  najran: { lat: 17.4924, lon: 44.1277, zone: 3, fajr: 18.5 },
  riyadh: { lat: 24.7136, lon: 46.6753, zone: 3, fajr: 18.5 },
  cairo: { lat: 30.0444, lon: 31.2357, zone: 2, fajr: 19.5, isha: 17.5 }
};
var NAMES = { fajr: 'الفجر', dhuhr: 'الظهر', asr: 'العصر', maghrib: 'المغرب', isha: 'العشاء', jumua: 'الجمعة' };
var DAY = 86400000, MINUTE = 60000, rad = Math.PI / 180;
var sin = function (d) { return Math.sin(d * rad); }, cos = function (d) { return Math.cos(d * rad); }, tan = function (d) { return Math.tan(d * rad); };
var wrap = function (x, n) { return ((x % n) + n) % n; };
function sun(ms) {
  var d = ms / DAY + 2440587.5 - 2451545, g = 357.529 + 0.98560028 * d, q = 280.459 + 0.98564736 * d;
  var l = q + 1.915 * sin(g) + 0.02 * sin(2 * g), e = 23.439 - 0.00000036 * d;
  var eqt = wrap(q / 15 - Math.atan2(cos(e) * sin(l), cos(l)) / rad / 15, 24);
  return { decl: Math.asin(sin(e) * sin(l)) / rad, eqt: eqt > 12 ? eqt - 24 : eqt };
}
function isRamadan(ms) {
  try { return parseInt(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { month: 'numeric', timeZone: 'UTC' }).format(new Date(ms)), 10) === 9; } catch (e) { return false; }
}
function timesOf(day, city) {
  var start = day * DAY;
  function noonAt(at) { return start + (12 - city.lon / 15 - sun(at).eqt) * HOUR; }
  var noon = noonAt(noonAt(start + DAY / 2));
  function at(alt, side) {
    var t = noon + side * DAY / 4;
    for (var i = 0; i < 4; i++) {
      var decl = sun(t).decl, a = typeof alt === 'function' ? alt(decl) : alt;
      var c = (sin(a) - sin(city.lat) * sin(decl)) / (cos(city.lat) * cos(decl));
      t = noonAt(t) + side * Math.acos(Math.max(-1, Math.min(1, c))) / rad / 15 * HOUR;
    }
    return t;
  }
  var maghrib = at(-0.833, 1), raw = {
    fajr: at(-city.fajr, -1), dhuhr: noon,
    asr: at(function (d) { return Math.atan(1 / (1 + tan(Math.abs(city.lat - d)))) / rad; }, 1),
    maghrib: maghrib, isha: city.isha ? at(-city.isha, 1) : maghrib + (isRamadan(start) ? 120 : 90) * MINUTE
  };
  return ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].map(function (id) {
    return { name: id === 'dhuhr' && wrap(day + 4, 7) === 5 ? 'jumua' : id, at: (id === 'dhuhr' ? Math.ceil(raw[id] / MINUTE) : Math.round(raw[id] / MINUTE)) * MINUTE };
  });
}
var around = null;
function prayers(now) {
  if (!around || now >= around.next.at || now < around.last.at) {
    var city = CITIES[CITY], d = Math.floor((now + city.zone * HOUR) / DAY), all = timesOf(d - 1, city).concat(timesOf(d, city), timesOf(d + 1, city));
    for (var i = 0; all[i].at <= now; i++);
    around = { last: all[i - 1], next: all[i] };
  }
  return around;
}
function prayerNote(now) {
  var p = prayers(now), left = (p.next.at - now) / (p.next.at - p.last.at);
  if (now - p.last.at < NOW_MS) return { name: p.last.name, now: true, show: true, left: left };
  var min = Math.ceil((p.next.at - now) / MINUTE);
  return { name: p.next.name, minutes: min, show: min <= SOON, left: left };
}
// Egypt: summer time from the last Friday of April to the end of the last Thursday of October.
// Worked out here because old TVs do not know that it came back in 2023.
function cairoOffset(ms) {
  var y = new Date(ms).getUTCFullYear();
  function last(month, wd) { var d = new Date(Date.UTC(y, month + 1, 0)); return d.getTime() - wrap(d.getUTCDay() - wd, 7) * DAY; }
  return ms >= last(3, 5) - 2 * HOUR && ms < last(9, 4) + 21 * HOUR ? 3 : 2;
}

// The Hijri date, Umm al-Qura calendar. Written out because old TVs may lack it: from the first
// day of 1448, one number a year, one bit a month from Muharram on, 1 = 30 days, 0 = 29.
var HIJRI_YEAR = 1448, HIJRI_DAY = 20620, HIJRI = [1461,694,2646,3661,2853,2898,2922,1453,686,2351,1175,1611,1701,1708,2774,1373,1181,2637,3350,3477,1450,1461,730,2395,1197];
var HIJRI_MONTHS = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
function hijri(day) { // days since 1970
  var left = day - HIJRI_DAY;
  if (left < 0) return '';
  for (var y = 0; y < HIJRI.length; y++) for (var m = 0; m < 12; m++) {
    var n = HIJRI[y] >> (11 - m) & 1 ? 30 : 29;
    if (left < n) return arabic(left + 1) + ' ' + HIJRI_MONTHS[m] + ' ' + arabic(HIJRI_YEAR + y) + ' هـ';
    left -= n;
  }
  return '';
}

// ---------- tasbih ----------
var DHIKR = ['سبحان الله', 'الحمد لله', 'لا إله إلا الله', 'الله أكبر', 'أستغفر الله', 'سبحان الله وبحمده', 'سبحان الله العظيم وبحمده', 'لا حول ولا قوة إلا بالله', 'اللهم صلِّ على محمد'];
var saved = { dhikr: 0, counts: {} }, dhikrUntil = 0;
try { saved = JSON.parse(localStorage.getItem('megabary')) || saved; } catch (e) { /* first run */ }
function save() { try { localStorage.setItem('megabary', JSON.stringify(saved)); } catch (e) { /* private mode */ } }
function count(step) {
  var n = Math.max(0, (saved.counts[saved.dhikr] || 0) + step);
  saved.counts[saved.dhikr] = n; dhikrUntil = nowMs() + DHIKR_MS; save();
  if (step > 0) knock();
  if (step > 0 && n % 11 === 0) hand.finish(11, 0); else hand.set(n % 11);
  tick();
}
function choose(step) {
  saved.dhikr = wrap(saved.dhikr + step, DHIKR.length); dhikrUntil = nowMs() + DHIKR_MS; save();
  hand.set((saved.counts[saved.dhikr] || 0) % 11); tick();
}

// ---------- sound ----------
// The radio is the page's only <audio>; LG TVs do not play two at once. Short sounds use Web Audio.
var radio = el('radio'), wanted = true, state = 'connecting', lastTime = -1, aliveAt = 0, wait = 20000;
var attempt = 0, pressed = false; // the first press always starts the radio: before it the TV may keep it silent
var ac = null, strikeSound = null;
function startRadio() {
  wanted = true; aliveAt = Date.now(); lastTime = -1; setState('connecting');
  var mine = ++attempt;
  radio.src = RADIO; setVolume();
  var p = radio.play();
  if (p) p.catch(function (e) { if (mine === attempt && e.name === 'NotAllowedError') { wanted = false; setState('ask'); } });
}
function stopRadio() { wanted = false; radio.pause(); radio.removeAttribute('src'); radio.load(); setState('off'); }
function setState(s) { if (s !== state) { state = s; bottomKey = ''; if (started) drawBottom(); } }
// A night is long: when the stream stands still, connect again, more slowly each time.
function watchRadio(now) {
  if (!wanted) return;
  if (radio.currentTime > 0 && radio.currentTime !== lastTime) { lastTime = radio.currentTime; aliveAt = now; wait = 20000; setState('on'); }
  else if (now - aliveAt > wait) { wait = Math.min(120000, wait * 1.5); startRadio(); setState('retry'); }
}
function unlock() {
  if (!ac) {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ac = new AC();
    var bin = atob(window.STRIKE), buf = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
    ac.decodeAudioData(buf.buffer, function (b) { strikeSound = b; }, function () { });
  }
  if (ac.state === 'suspended') ac.resume();
}
// Three strokes of a large old bell on the hour (all in one recording), with the radio lowered under them.
function strike() {
  if (!ac || !strikeSound) return;
  var s = ac.createBufferSource(); s.buffer = strikeSound; s.connect(ac.destination); s.start();
  striking = true; setVolume();
  setTimeout(function () { striking = false; setVolume(); }, strikeSound.duration * 1000);
}
// a heavy wooden bead
function knock() {
  if (!ac) return;
  var t = ac.currentTime, g = ac.createGain(); g.connect(ac.destination);
  g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
  [330, 905].forEach(function (f, i) { var o = ac.createOscillator(), v = ac.createGain(); v.gain.value = i ? 0.35 : 1; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.8, t + 0.08); o.connect(v); v.connect(g); o.start(t); o.stop(t + 0.1); });
}

// ---------- the Fajr alarm ----------
// An old twin-bell alarm clock: it starts softly, grows for a minute, and stops at any press or after five minutes.
var RING_MS = 5 * 60000, LATE_MS = 10 * 60000;
var striking = false, ringing = 0, ringTimer = 0, bellSound = null, fajrAt = 0, sayUntil = 0;
function setVolume() { radio.volume = ringing ? 0.12 : striking ? 0.35 : 1; }
function makeBell() {
  var rate = ac.sampleRate, n = Math.floor(rate * 2.6), b = ac.createBuffer(1, n, rate), d = b.getChannelData(0), i, k, top = 0;
  var parts = [[1, 1, 0.35], [2.32, 0.6, 0.22], [3.85, 0.35, 0.12], [5.6, 0.2, 0.06]]; // ratio, level, decay
  for (k = 0; k < 26; k++) { // the hammer goes from one bell to the other, 13 times a second
    var from = Math.floor(k / 13 * rate), f = k % 2 ? 1180 : 1010;
    parts.forEach(function (q) {
      var w = 2 * Math.PI * f * q[0] / rate, fall = Math.exp(-1 / (q[2] * rate)), a = q[1];
      for (i = from; i < n && a > 0.0005; i++) { d[i] += a * Math.sin(w * (i - from)); a *= fall; }
    });
  }
  for (i = 0; i < n; i++) { d[i] *= Math.min(1, i / 60, (n - i) / (rate * 0.2)); top = Math.max(top, Math.abs(d[i])); }
  for (i = 0; i < n; i++) d[i] *= 0.9 / top;
  return b;
}
function bell(level) {
  if (!ac) return;
  if (ac.state === 'suspended') ac.resume();
  bellSound = bellSound || makeBell();
  var s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = level;
  s.buffer = bellSound; s.connect(g); g.connect(ac.destination); s.start();
  return s;
}
var ringNow = null;
function ring() {
  var age = Date.now() - ringing;
  if (age > RING_MS) { stopRing(); return; }
  ringNow = bell(0.15 + 0.85 * Math.min(1, age / 60000)); ringTimer = setTimeout(ring, 3600);
}
function startRing() { if (!ac) unlock(); ringing = Date.now(); setVolume(); ring(); drawBottom(); }
function stopRing() { clearTimeout(ringTimer); if (ringNow) ringNow.stop(); ringNow = null; ringing = 0; setVolume(); drawBottom(); }
function alarmOn() { return saved.alarm !== false; }
function watchFajr(now) {
  if (fajrAt && now >= fajrAt) { if (alarmOn() && now - fajrAt < LATE_MS && !ringing) startRing(); fajrAt = 0; }
  if (!fajrAt) fajrAt = nextFajr(now);
}
function nextFajr(now) {
  var city = CITIES[CITY], day = Math.floor((now + city.zone * HOUR) / DAY), t = timesOf(day, city)[0].at;
  return t > now ? t : timesOf(day + 1, city)[0].at;
}
function switchAlarm() {
  saved.alarm = !alarmOn(); save(); sayUntil = Date.now() + 6000;
  if (alarmOn()) bell(0.5); // so that one hears what it will be like
  drawBottom();
}
function alarmText() {
  if (ringing) return 'اضغط لإيقاف المنبه';
  if (!alarmOn()) return 'منبه الفجر مقفول';
  var d = new Date(nextFajr(nowMs()) + zoneOf(nowMs()) * HOUR);
  return 'منبه الفجر ' + arabic(twelve(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()));
}
var BELL_X = W - 21 * U, BELL_Y = BOT - 15 * U;
function drawBell(c) {
  var s = 8 * U, x = BELL_X, y = BELL_Y, on = alarmOn();
  c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = c.strokeStyle = on ? ORANGE : '#2a1206'; if (!on) c.globalAlpha = 0.8;
  c.beginPath(); c.moveTo(-0.85, 0.55); c.bezierCurveTo(-0.45, 0.2, -0.7, -0.75, 0, -0.8); c.bezierCurveTo(0.7, -0.75, 0.45, 0.2, 0.85, 0.55); c.closePath(); c.fill();
  c.beginPath(); c.arc(0, 0.72, 0.2, 0, 7); c.fill(); c.beginPath(); c.arc(0, -0.85, 0.13, 0, 7); c.fill();
  if (!on) { c.lineWidth = 0.16; c.lineCap = 'round'; c.beginPath(); c.moveTo(-0.85, -0.85); c.lineTo(0.85, 0.9); c.stroke(); }
  c.restore();
}

// ---------- the texts in the wood ----------
var tc, bc, clock, cairo, counter, topKey = '', bottomKey = '', topPlank, bottomPlank, started = false;
var RADIO_TEXT = { on: 'إذاعة القرآن الكريم من القاهرة', connecting: 'جاري الاتصال بالإذاعة', retry: 'جاري الاتصال بالإذاعة', ask: 'اضغط لتشغيل الإذاعة', off: 'الإذاعة متوقفة' };
function drawTop(v) {
  var key = v.ampm + v.date + v.time.length;
  if (key !== topKey) {
    topKey = key; tc.clearRect(0, 0, W, TOP); tc.drawImage(topPlank, 0, 0);
    text(tc, v.ampm, clock.after(v.time), 41 * U, 17 * U, CREAM); text(tc, v.date, W / 2, 88 * U, 17 * U, CREAM);
    if (clock.text.length === v.time.length) clock.draw(); else clock.text = '';
  }
  clock.set(v.time);
}
var last = null;
function drawBottom(v) {
  v = last = v || last;
  if (!v) return;
  var say = ringing || Date.now() < sayUntil ? alarmText() : '';
  var d = nowMs() < dhikrUntil, n = saved.counts[saved.dhikr] || 0;
  var key = [d, d ? saved.dhikr + '/' + String(n).length : v.cAmpm + v.cairo.length + v.hijri, state, say, alarmOn()].join();
  if (key !== bottomKey) {
    bottomKey = key; bc.clearRect(0, 0, W, BOT); bc.drawImage(bottomPlank, 0, 0);
    if (d) {
      var size = Math.min(27, 430 / DHIKR[saved.dhikr].length) * U;
      text(bc, DHIKR[saved.dhikr], W / 2, 20 * U, size * 0.9, MINT, { font: RQ });
    } else {
      var half = cairo.after(v.cairo) - cairo.cx - 20 * U; // half the width of the cards
      cairo.cx = W / 2 + 14 * U;
      text(bc, 'Cairo', cairo.cx - half - 8 * U, 32 * U, 17 * U, BLUE, { align: 'right' });
      text(bc, v.cAmpm, cairo.cx + half + 7 * U, 32 * U, 14 * U, BLUE, { align: 'left' });
      text(bc, v.hijri, W / 2, 68 * U, 19 * U, CREAM, { font: RQ });
    }
    var t = say || RADIO_TEXT[state], fs = 16 * U, w = widthOf(bc, t, fs, RQ), x = W / 2 + w / 2 - fs * 0.1, y = 92 * U;
    bc.save(); if (!say && state !== 'on') bc.globalAlpha = 0.75;
    text(bc, t, say ? W / 2 : W / 2 - fs * 0.6, y, fs, CREAM, { font: RQ });
    if (!say) speaker(bc, x, y, fs, state === 'on');
    bc.restore(); drawBell(bc);
    text(bc, 'Megabary', 12 * U, BOT - 7 * U, 10 * U, '#1c0b01', { align: 'left', base: 'alphabetic', shadow: 'rgba(255,206,146,.26)', dy: 2 });
    counter.text = cairo.text = '';
  }
  if (d) counter.set(String(n)); else cairo.set(v.cairo);
}
function speaker(c, x, y, s, on) {
  c.fillStyle = c.strokeStyle = ORANGE; c.beginPath(); c.moveTo(x, y - s * 0.16); c.lineTo(x + s * 0.2, y - s * 0.16); c.lineTo(x + s * 0.45, y - s * 0.4);
  c.lineTo(x + s * 0.45, y + s * 0.4); c.lineTo(x + s * 0.2, y + s * 0.16); c.lineTo(x, y + s * 0.16); c.fill();
  if (on) { c.lineWidth = s * 0.08; c.lineCap = 'round'; [0.25, 0.48].forEach(function (r) { c.beginPath(); c.arc(x + s * 0.45, y, s * r, -0.8, 0.8); c.stroke(); }); }
}

// ---------- the clock itself ----------
var hours, hand, turning = false, hover = false, inkTo = 0, stopSand = null, sandTo = 1, hourNow = -1, emptyAt = 0, nextAt = 0;
// The time shown is the city's, whatever time zone the TV is set to.
function zoneOf(ms) { return CITY === 'cairo' ? cairoOffset(ms) : CITIES[CITY].zone; }
// A TV's own clock may be wrong: take the time from the web server when they differ.
var skew = 0;
function nowMs() { return Date.now() + skew; }
function checkTime() {
  if (!window.fetch || location.protocol === 'file:') return;
  var sent = Date.now();
  fetch(location.pathname + '?t=' + sent, { method: 'HEAD', cache: 'no-store' }).then(function (r) {
    var at = Date.parse(r.headers.get('date')), got = Date.now();
    if (!r.ok || !at || got - sent > 5000) return;
    var off = at + 500 - (sent + got) / 2;
    if (Math.abs(off) < 5000) off = 0;
    if (Math.abs(off - skew) < 5000) return;
    skew = off; emptyAt = nextAt = 0; around = null; hourNow = fajrAt = 0; tick();
  }).catch(function () { /* keep the TV's own time */ });
}
function twelve(h) { return h % 12 || 12; }
function tick() {
  var now = nowMs(), d = new Date(now + zoneOf(now) * HOUR), c = new Date(now + cairoOffset(now) * HOUR), h = twelve(d.getUTCHours());
  drawTop({ time: h + ':' + pad(d.getUTCMinutes()), ampm: d.getUTCHours() < 12 ? 'AM' : 'PM', date: d.getUTCDate() + '/' + (d.getUTCMonth() + 1) + '/' + d.getUTCFullYear() });
  drawBottom({ hijri: hijri(Math.floor((now + zoneOf(now) * HOUR) / DAY)), cairo: twelve(c.getUTCHours()) + ':' + pad(c.getUTCMinutes()), cAmpm: c.getUTCHours() < 12 ? 'AM' : 'PM' });
  watchRadio(Date.now()); watchFajr(now);
  drift(now); setLight(now);
  if (h !== hourNow) {
    var struck = hourNow > 0 && now - emptyAt < 60000; // not after the TV slept through the hour
    if (struck) strike();
    if (struck && h === hourNow % 12 + 1) hours.drop(h); else hours.set(h);
    hourNow = h;
  }
  var note = prayerNote(now), turn = false;
  if (now >= emptyAt) { turn = emptyAt > 0 && !note.show; emptyAt = now - now % HOUR + HOUR; }
  if (nextAt && now >= nextAt) turn = true;
  nextAt = prayers(now).next.at;
  var show = now >= dhikrUntil && (note.show || hover) ? note : null;
  if (show) glass.note = show;
  var level = show ? show.left : (emptyAt - now) / HOUR;
  if (turn) { ink(0, 0); turnOver(level); } else if (!turning) { settle(level); ink(show ? 1 : 0, 420); }
}
function ink(to, delay) {
  if (to === inkTo) return;
  inkTo = to;
  var from = glass.ink;
  setTimeout(function () { animate(to ? 380 : 500, function (k) { if (inkTo === to) { glass.ink = from + (to - from) * k; drawGlass(); } }); }, to ? delay : 0);
}
function settle(to) {
  var diff = Math.abs(to - glass.left);
  if (stopSand && Math.abs(to - sandTo) < 0.02) return;
  if (stopSand) { stopSand(); stopSand = null; }
  if (diff < 0.004) return; // the level moves by less than a pixel: nothing to draw
  if (diff < 0.02) { glass.left = to; drawGlass(); return; }
  var from = glass.left; sandTo = to;
  stopSand = animate(600, function (k) { glass.left = from + (to - from) * k; drawGlass(); }, function () { stopSand = null; });
}
function turnOver(level) {
  if (turning) return;
  turning = true;
  if (stopSand) { stopSand(); stopSand = null; }
  var stage = el('turn');
  animate(800, function (k) {
    k = k < 0.5 ? 2 * k * k : 1 - Math.pow(2 - 2 * k, 2) / 2;
    glass.angle = 180 * k; stage.style.transform = 'rotate(' + glass.angle + 'deg)'; drawGlass();
  }, function () {
    turning = false; stage.style.transform = ''; glass.angle = 0; glass.left = 1 - glass.left;
    hours.mirror(); hand.mirror(); drawGlass(); settle(level);
  });
}

// A still picture can mark a screen over the months, OLED above all. So the clock wanders a little
// around the middle, about one pixel a minute: 30 to each side in two hours, 12 up and down.
// The Ramadan look moves by itself.
function drift(now) {
  var k = Math.min(innerHeight / 1080, innerWidth / 620), x = 0, y = 0, s = el('stage').style;
  if (typeof LANTERN === 'undefined' || !LANTERN) {
    x = Math.max(0, Math.min(30 * k, (innerWidth - 575 * k) / 2 - 2)) * Math.sin(now / (120 * MINUTE) * 2 * Math.PI);
    y = Math.max(0, Math.min(12 * k, (innerHeight - 1036 * k) / 2 - 2)) * Math.sin(now / (74 * MINUTE) * 2 * Math.PI);
  }
  s.marginLeft = Math.round(x) + 'px'; s.marginTop = Math.round(y) + 'px';
}
function fit() {
  var k = Math.min(innerWidth / 620, innerHeight / 1080);
  el('stage').style.transform = 'translate(-50%,-50%) scale(' + k + ')';
}
function offscreen(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; plank(c.getContext('2d'), w, h); return c; }
function start() {
  topPlank = offscreen(W, TOP); bottomPlank = offscreen(W, BOT);
  tc = layer('top', 0, 0, W, TOP); bc = layer('bottom', 0, TOP + GH, W, BOT);
  gc = layer('glass', 0, 0, W, GH); sc = layer('stream', Math.round((W - STRIP) / 2), Math.ceil(H), STRIP, Math.floor(H));
  clock = new Flip(tc, W * 0.44, 13 * U, 56 * U, CREAM); cairo = new Flip(bc, W / 2, 11 * U, 40 * U, BLUE); counter = new Flip(bc, W / 2, 35 * U, 38 * U, MINT);
  hours = new Beads('hours', 18 * U, 27.6 * U, 12, ['#e4f8ff', '#86d3ef', '#3f9cc4', '#1f5f7d'], true);
  hand = new Beads('hand', W - 18 * U, 24 * U, 11, ['#ffd9a0', '#d9822b', '#7d4208', '#5a2f06'], false);
  hours.draw(); hand.draw(); started = true;
  glass.left = 1 - nowMs() % HOUR / HOUR;
  drawGlass(); tick(); hand.set((saved.counts[saved.dhikr] || 0) % 11);
  awakeUntil = Date.now() + WAKE_MS; startRadio(); checkTime(); setInterval(checkTime, 6 * HOUR);
  (function loop() { setTimeout(function () { tick(); loop(); }, 1000 - Date.now() % 1000 + 5); })();
  setInterval(function () { if (!document.hidden && !turning && light > 0) drawStream(); }, 66);
}

// ---------- the night ----------
// On the TV only: from Isha the light goes down within the hour, then the screen is black while the radio plays on.
// Each hour shows for a minute, softly; from Fajr the light comes back. A press in the dark only lights the clock.
// Not in the Ramadan look, whose nights are for sitting up. A page cannot switch the TV's own backlight off.
var TV = !/Android|iPhone|iPad|Windows|Macintosh|CrOS|X11/.test(navigator.userAgent);
var SOFT = 0.3, WAKE_MS = 60000, light = 1, awakeUntil = 0;
function lightAt(now) {
  var p = prayers(now), age = now - p.last.at;
  if (!TV || (typeof LANTERN !== 'undefined' && LANTERN)) return 1;
  if (p.last.name === 'fajr') return Math.min(1, SOFT + (1 - SOFT) * age / (30 * MINUTE));
  if (p.last.name !== 'isha') return 1;
  var v = Math.max(0, Math.min(1, 1 - (age - NOW_MS) / (HOUR - NOW_MS))); // full while the glass says that it is Isha
  return now % HOUR < MINUTE ? Math.max(SOFT, v) : v;
}
function setLight(now) {
  var v = lightAt(now), s = el('stage').style;
  if (ringing || Date.now() < awakeUntil) v = Math.max(0.5, v);
  if (Math.abs(v - light) < 0.004 && v !== 0 && v !== 1 || v === light) return;
  s.transition = 'opacity ' + (Date.now() < awakeUntil ? 0.4 : 3) + 's linear'; s.opacity = light = v;
}
// True when the press found the clock dark and was used up on lighting it.
function wake() {
  var dark = light < 0.12;
  if (TV) { awakeUntil = Date.now() + WAKE_MS; setLight(nowMs()); }
  if (dark) { unlock(); if (state === 'ask') startRadio(); if (state === 'on') pressed = true; }
  return dark;
}

// ---------- the remote ----------
// OK or a click: radio on or off. Wheel or up and down: tasbih. Left and right: another dhikr.
function press() {
  unlock();
  if (pressed && wanted) stopRadio(); else if (state !== 'on') startRadio();
  pressed = true;
  var r = document.documentElement, f = r.requestFullscreen || r.webkitRequestFullscreen;
  if (f && !document.fullscreenElement && !document.webkitFullscreenElement) { try { var p = f.call(r); if (p) p.catch(function () { }); } catch (e) { /* stays in the window */ } }
}
var wheelAt = 0;
addEventListener('click', function (e) {
  if (ringing) { stopRing(); return; }
  if (wake()) return;
  var b = el('bottom').getBoundingClientRect(), k = b.width / W;
  if (Math.abs(e.clientX - b.left - BELL_X * k) < 18 * U * k && Math.abs(e.clientY - b.top - BELL_Y * k) < 15 * U * k) { unlock(); switchAlarm(); } else press();
});
addEventListener('keydown', function (e) {
  var k = e.keyCode;
  if (k !== 13 && k !== 32 && (k < 37 || k > 40) && k !== 415 && k !== 19 && k !== 413) return;
  e.preventDefault();
  if (ringing) { if (!e.repeat) stopRing(); return; }
  if (wake()) return;
  if (k >= 37 && k <= 40) { unlock(); if (k === 40) count(1); else if (k === 38) count(-1); else choose(k === 37 ? 1 : -1); return; }
  if (e.repeat) return;
  if (k === 415) { unlock(); if (!wanted) startRadio(); } else if (k === 19 || k === 413) { if (wanted) stopRadio(); } else press();
});
addEventListener('wheel', function (e) {
  e.preventDefault();
  var now = Date.now();
  if (ringing || !e.deltaY || now - wheelAt < 90) return;
  wheelAt = now; if (wake()) return;
  count(e.deltaY > 0 ? 1 : -1);
}, { passive: false });
el('holder').addEventListener('mouseenter', function () { hover = true; if (started) tick(); });
el('holder').addEventListener('mouseleave', function () { hover = false; if (started) tick(); });
radio.addEventListener('error', function () { if (wanted && radio.src) { setState('retry'); wait = Math.min(wait, 20000); } });
addEventListener('resize', fit); fit();
var fonts = document.fonts ? Promise.all([document.fonts.load('bold 40px Ub', '1'), document.fonts.load('bold 40px Ruqaa', 'ق')]) : Promise.resolve();
fonts.then(start, start);
})();
