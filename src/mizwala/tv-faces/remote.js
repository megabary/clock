// The clocks of history on the TV: left and right go through them while no dhikr is shown; while one is shown they change the dhikr.
// The first stop is 'auto': the marble sundial from sunrise to Maghrib, the sand at night.
var App = { quiet: function () { return false; } };
var STOPS = [['auto', 'مزولة ورمل', 'كل واحدة في وقتها', 'المزولة شغالة من شروق الشمس للمغرب، زي زمان. وبعدها الساعة الرملية تكمل الليل لحد الصبح.']].concat(LIST);
function stopNow() { var k = chosen(); for (var i = 0; i < STOPS.length; i++) if (STOPS[i][0] === k) return i; return 0; }
function inside(id, e) { var b = el(id).getBoundingClientRect(); return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom; }
function stepFace(d) { // 1: the next, which comes from the left, as one reads
  if (!started || sliding || turning) return;
  var k = STOPS[wrap(stopNow() + d, STOPS.length)][0], to = k === 'auto' ? daylight(nowMs()) ? 'marble' : 'sand' : k;
  choose2(k); if (to !== face) slide(to, face, 0, d); arrived();
}

// ---------- the second clock: a city of his choice (the list and its times are the phone's: android/cities.js) ----------
function drawPlace(v) { // name, cards and AM or PM in the middle as one, whatever the length of the name
  var name = place()[2], cards = 2 * (cairo.after(v.cairo) - cairo.cx - 20 * U), a = 8 * U, b = 7 * U, size = V.cairo, pm = widthOf(bc, v.cAmpm, V.pm), w;
  while ((w = widthOf(bc, name, size)) + a + cards + b + pm > W - 24 * U && size > 20) size--;
  var x = (W - (w + a + cards + b + pm)) / 2;
  cairo.cx = name === 'Cairo' ? V.cairoX : x + w + a + cards / 2; x = cairo.cx - cards / 2;
  text(bc, name, x - a, V.cairoY, size, BLUE, { align: 'right' }); text(bc, v.cAmpm, x + cards + b, V.cairoY, V.pm, BLUE, { align: 'left' });
}

// ---------- the board with all clocks and cities: hold OK ----------
// Arrows go about it, OK takes, Back leaves; it also goes away by itself. A pointer may hold on the glass or press the second clock.
var picks = [], pickAt = 0, shelfTimer = 0;
function openShelf() {
  var box = el('shelf'), now = chosen(); shelfOpen = true; picks = []; box.innerHTML = '';
  function head(s) { var h = document.createElement('h2'); h.textContent = s; box.appendChild(h); }
  function add(s, on, pic, fn) {
    var b = document.createElement('button'); if (pic) b.appendChild(pic); else b.className = 'town';
    b.appendChild(document.createTextNode(s)); if (on) b.classList.add('on');
    b.addEventListener('click', function (e) { e.stopPropagation(); closeShelf(); fn(); }); box.appendChild(b); picks.push(b); return b;
  }
  if (!LANTERN) {
    head('اختار ساعتك');
    STOPS.forEach(function (q, i) {
      var e = document.createElement('canvas'), c = e.getContext('2d'); e.width = 285; e.height = 320; c.scale(0.6, 0.6); c.translate(-50, 0);
      if (i === 0) [['marble', [[0, 0], [W, 0], [0, 533]]], ['sand', [[W, 0], [W, 533], [0, 533]]]].forEach(function (z) {
        c.save(); c.beginPath(); z[1].forEach(function (p) { c.lineTo(p[0], p[1]); }); c.clip(); c.drawImage(picture(z[0]), 0, 0, W, 533); c.restore();
      }); else c.drawImage(picture(q[0]), 0, 0, W, 533);
      add(q[1], q[0] === now, e, function () { choose2(q[0]); faceOfNow(nowMs()); arrived(); }).id = 'pick-' + q[0];
      if (q[0] === now) pickAt = i;
    });
  } else pickAt = 0;
  head('الساعة اللي تحت');
  PLACES.forEach(function (q) { add(q[1], q === place(), null, function () { saved.place = q[0]; save(); dhikrUntil = storyUntil = 0; bottomKey = ''; tick(); }); });
  box.style.display = 'grid'; box.scrollTop = 0; pick(pickAt);
}
function pick(i) {
  if (i < 0 || i >= picks.length) return;
  picks.forEach(function (b, n) { b.classList.toggle('at', n === i); }); pickAt = i; if (picks[i].scrollIntoView) picks[i].scrollIntoView({ block: 'nearest' });
  clearTimeout(shelfTimer); shelfTimer = setTimeout(closeShelf, 60000);
}
function closeShelf() { clearTimeout(shelfTimer); shelfOpen = false; el('shelf').style.display = 'none'; el('shelf').innerHTML = ''; picks = []; faceDue = 0; }
addEventListener('keydown', function (e) {
  if (!shelfOpen) return;
  var k = e.keyCode, row = innerWidth >= 1000 ? 6 : 3, step = { 37: 1, 39: -1, 38: -row, 40: row }[k];
  if (!step && k !== 13 && k !== 32 && k !== 461 && k !== 27 && k !== 8) return;
  e.preventDefault(); e.stopImmediatePropagation();
  if (step) pick(pickAt + step); else if (k === 13 || k === 32) { if (!e.repeat) picks[pickAt].click(); } else closeShelf();
}, true);
// A short OK is the radio, a held one the board. A radio that plays is stopped only once it is clear that OK is not being held.
var okAt = 0, okTimer = 0;
function okDown(again) {
  if (again) { if (okAt && Date.now() - okAt > 500) { clearTimeout(okTimer); okAt = okTimer = 0; openShelf(); } return; }
  okAt = Date.now(); clearTimeout(okTimer); okTimer = 0;
  if (pressed && wanted) okTimer = setTimeout(function () { okTimer = 0; press(); }, 700); else press();
}
addEventListener('keyup', function (e) {
  if (e.keyCode !== 13 && e.keyCode !== 32) return;
  okAt = 0; if (okTimer) { clearTimeout(okTimer); okTimer = 0; press(); }
});

// ---------- the hour's bead goes ahead of the strike ----------
// Four seconds before the hour it starts down with light taps of glass (bead-sound/bead-taps.mp3) and lands as the clock strikes.
var beading = false, beadFor = 0;
function watchBead(now) {
  var at = now - now % HOUR + HOUR, left = at - now;
  if (left < 30 * SEC) soundOf('bead'); // made ready
  if (left > STROKES_MS + 1100 || left < STROKES_MS - 300 || beadFor === at || hourNow < 1) return;
  beadFor = at;
  setTimeout(function () {
    hours.drop(hourNow % 12 + 1);
    if (!ringing) soundOf('bead', function (b) {
      var s = ac.createBufferSource(); s.buffer = b; s.connect(ac.destination); s.start();
      beading = true; setVolume(); s.onended = function () { beading = false; setVolume(); };
    });
  }, Math.max(0, left - STROKES_MS));
}
