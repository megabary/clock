// The eleven clocks in the app: what each draws at hour t (0..24), T = seconds for what never stops, s = seconds since the hour struck (null: quiet).
// Times match day-night/moving/sounds.py. At 12 the water and the candle are filled up again.
var FULL_AGAIN = function (t, s, sec) { return s !== null && Math.floor(t % 12) === 0 ? 11.999 * (1 - ease(s, 0, sec)) : t; };
var nOf = function (t) { return Math.floor(t) % 12 || 12; };
function halo(c, x, y, r, a) { if (a <= 0) return; var g = c.createRadialGradient(x, y, 2, x, y, r); g.addColorStop(0, 'rgba(255,214,110,' + a + ')'); g.addColorStop(1, 'rgba(255,214,110,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
// the number of the hour shines three times, with the three strokes of the bell
var shine = function (s) { return s === null || s > 9 ? 0 : 0.9 * Math.max(0, Math.sin(Math.PI * Math.min(1, s % 2.6 / 2.2))) * (s < 7.8 ? 1 : 0); };
// After dark the sundials are lit by the moon, and its shadow walks over the same numbers.
var byMoon = function (t) { return t >= 19 || t < 5.5 ? (t + 12) % 24 : t; };
function moonlight(c, W, G) { c.save(); c.globalCompositeOperation = 'source-atop'; c.fillStyle = 'rgba(16,44,128,.5)'; c.fillRect(0, 0, W, G); c.restore(); }
var FACES = {
  obelisk: { len: 9, draw: function (c, W, G, t, T, s) {
    var k = byMoon(t), a = (Math.floor(k) - 12) * Math.PI / 12; obelisk(c, W, G, k);
    if (k !== t) {
      moonlight(c, W, G); var f = Math.min(1, Math.max(0, (k - 6) / 12)), mx = W / 2 - ((W - 148) / 2 - 42) * Math.cos(Math.PI * f), my = 204 - Math.sin(Math.PI * f) * 150;
      halo(c, mx, my, 60, 0.35); c.beginPath(); c.arc(mx, my, 20, 0, 7); c.fillStyle = '#eef2ff'; c.fill(); c.fillStyle = 'rgba(150,165,205,.5)'; [[-6, -5, 5], [6, 3, 4], [-3, 8, 3]].forEach(function (q) { c.beginPath(); c.arc(mx + q[0], my + q[1], q[2], 0, 7); c.fill(); });
    }
    halo(c, W / 2 - Math.sin(a) * 178, 318 + Math.cos(a) * 142, 44, shine(s));
  } },
  water: { len: 5, fps: 20, draw: function (c, W, G, t, T, s) {
    water(c, W, G, FULL_AGAIN(t, s, 3.4), null, null, s === null ? { time: T } : { time: T, mark: nOf(t), glow: ease(s, 0.3, 1) - ease(s, 4, 5), big: ease(s, 0, 0.3) - ease(s, 3.6, 4.3) });
  } },
  merkhet: { len: 9, draw: function (c, W, G, t, T, s) { merkhet(c, W, G, t); halo(c, W / 2, 140, 70, shine(s)); } },
  baghdad: { len: 8, draw: function (c, W, G, t, T, s) { if (s === null) baghdad(c, W, G, t); else CLOCKS.baghdad.draw(c, W, G, t, s); } },
  astrolabe: { len: 9, draw: function (c, W, G, t, T, s) { astrolabe(c, W, G, t); var a = nOf(t) * Math.PI / 6; halo(c, W / 2 + Math.sin(a) * 175, 314 - Math.cos(a) * 175, 42, shine(s)); } },
  elephant: { len: 7, draw: function (c, W, G, t, T, s) { if (s === null) elephant(c, W, G, t, null, null, { ball: null }); else CLOCKS.elephant.draw(c, W, G, t, s); } },
  castle: { len: 5.5, draw: function (c, W, G, t, T, s) { if (s === null) castle(c, W, G, t, null, null, { balls: [null, null] }); else CLOCKS.castle.draw(c, W, G, t, s); } },
  candle: { len: 5.5, fps: 20, draw: function (c, W, G, t, T, s) {
    var m = { flame: Math.sin(T * 7.3) * 0.5 + Math.sin(T * 11.9) * 0.3 + Math.sin(T * 3.1) * 0.4 };
    if (s !== null) { var k = part(s, 0.9, 1.5); m.tilt = ease(s, 0.4, 0.9) - ease(s, 1.7, 2.5); m.down = s < 1.5 ? 0 : 1; if (k > 0 && k < 1) m.fall = k; m.ring = part(s, 1.5, 2.2); }
    candle(c, W, G, FULL_AGAIN(t, s, 1.3), null, null, m, nOf(t));
  } },
  marble: { len: 9, draw: function (c, W, G, t, T, s, note) {
    var k = byMoon(t), a = (Math.floor(k) - 12) * Math.PI / 12; marble(c, W, G, k, null, note); if (k !== t) moonlight(c, W, G); halo(c, W / 2 + Math.sin(a) * 172, 338 - Math.cos(a) * 172, 40, shine(s));
  } },
  pendulum: { len: 8, fps: 25, draw: function (c, W, G, t, T) { pendulum(c, W, G, t, null, null, Math.cos(T * 2 * Math.PI)); } }
};
