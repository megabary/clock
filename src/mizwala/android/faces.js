// ---------- the clocks of history ----------
// A sideways swipe on the clock changes it, a tap tells its story on the wood, a long press opens the shelf with all of them.
// 'auto' is the marble sundial from sunrise to Maghrib and the sand at night. In Ramadan the lantern takes their place.
var LIST = [
  ['obelisk', 'المسلة', 'مصر القديمة', 'ضلها بيلف مع الشمس، وعلامات حواليها تقسّم اليوم. ويقال إن المصريين القدماء عرفوا بيها الصبح من بعد الضهر.'],
  ['water', 'ساعة المية', 'الكرنك، حوالي ١٤٠٠ قبل الميلاد', 'إناء حجر من أيام أمنحتب التالت. المية تنزل من خرم صغير، ومستواها يقول الساعة حتى بالليل. محفوظ في متحف الحضارة.'],
  ['merkhet', 'المرخت', 'مصر القديمة، حوالي ٦٠٠ قبل الميلاد', 'ساعة الليل عند الفراعنة: مسطرة برونز وخيط فيه تقل. الكاهن يراقب النجوم وهي بتعدّي على الخيط، فيعرف الساعة.'],
  ['baghdad', 'ساعة هارون الرشيد', 'بغداد، هدية لشارلمان سنة ٨٠٧', 'مع كل ساعة كور نحاس تقع على صنج فيرن، وفرسان يطلعوا من اتناشر شباك. ما فضلش منها ولا رسمة، فالشكل ده من خيالنا.'],
  ['astrolabe', 'الأسطرلاب', 'أقدم واحد مؤرخ: العراق، ٣١٥ هـ', 'أصله يوناني، وعلماء المسلمين طوّروه. يقيسوا بيه ارتفاع الشمس أو نجمة، فيعرفوا الوقت ومواقيت الصلاة.'],
  ['elephant', 'ساعة الفيل', 'الجزري، حوالي سنة ١٢٠٠', 'كل نص ساعة الطير يصفّر، وتنزل كورة في بق التنين، والسوّاق يضرب الفيل. والسر طاسة بتغرق في المية بالراحة.'],
  ['castle', 'ساعة القلعة', 'الجزري، حوالي سنة ١٢٠٠', 'اتناشر باب، وهلال ماشي فوقهم. كل ساعة باب يتفتح، وصقرين يرموا كورتين نحاس ترن. ارتفاعها حوالي ٣ متر ونص.'],
  ['candle', 'ساعة الشمعة', 'الجزري، حوالي سنة ١٢٠٠', 'الشمعة تقصر، وكل ساعة تنزل كورة نحاس من بق الصقر. تعد الكور، تعرف فات كام ساعة من الليل.'],
  ['marble', 'مزولة المسجد', 'دمشق، سنة ١٣٧١', 'لوح رخام طوله حوالي مترين، عمله ابن الشاطر لمئذنة الجامع الأموي، عشان الناس تعرف مواقيت الصلاة.'],
  ['pendulum', 'ساعة البندول', 'هولندا، سنة ١٦٥٦', 'اخترعها هويجنز. رقّاص رايح جاي بانتظام، فبقى الغلط ثواني في اليوم بعد ما كان حوالي ربع ساعة.'],
  ['sand', 'الساعة الرملية', 'أقدم رسمة في أوروبا: إيطاليا، ١٣٣٨', 'أصلها مش معروف. البحارة استخدموها في السفر، لأن هزة الموج ما بتعطلهاش زي ساعة المية.']
];
var STORY_MS = 20000, storyUntil = 0, struckAt = -1e9, noteNow = null, face = 'sand', fc = null, faceDue = 0, drag = null, sliding = false, skipClick = false, pressTimer = 0, told = '', wordsKey = '', shelfOpen = false;
var faceSounds = {}, SEC = 1000, faceIndex = function (k) { for (var i = 0; i < LIST.length; i++) if (LIST[i][0] === k) return i; return -1; };
function chosen() { return faceIndex(saved.face) >= 0 ? saved.face : 'auto'; }
function onFace() { return !LANTERN && face !== 'sand'; }
function daylight(now) {
  var city = CITIES[CITY], t = timesOf(Math.floor((now + city.zone * HOUR) / DAY), city), noon = t[1].at, set = t[3].at;
  return now >= 2 * noon - set && now < set; // the sun rises as long before noon as it sets after it, to a minute or two
}
function hourOfDay(now) { return wrap(now + zoneOf(now) * HOUR, DAY) / HOUR; }

// ---------- drawing ----------
function paint(c, key) { // c: a 2d context whose unit is a pixel of the stage
  c.clearRect(0, 0, W, 533);
  if (key === 'sand') { c.drawImage(el('glass'), 0, 0); c.drawImage(el('stream'), Math.round((W - STRIP) / 2), Math.ceil(H)); return; }
  var s = (performance.now() - struckAt) / SEC, f = FACES[key], l = noteNow && linesOf(noteNow);
  f.draw(c, W, 533, hourOfDay(nowMs()), performance.now() / SEC, s >= 0 && s < f.len && key === face ? s : null, l && key === 'marble' ? [l[0][0], l[1][0]] : null);
}
function picture(key) { var e = document.createElement('canvas'); e.width = 2 * W; e.height = 1066; var c = e.getContext('2d'); c.scale(2, 2); paint(c, key); return e; }
function showFace() {
  if (!fc) { fc = layer('face', 0, 0, 2 * W, 1066); el('face').style.width = W + 'px'; el('face').style.height = '533px'; fc.scale(2, 2); }
  var on = onFace() || !LANTERN && (drag && drag.on || sliding);
  el('face').style.visibility = on ? 'visible' : 'hidden'; el('glass').style.visibility = el('stream').style.visibility = on ? 'hidden' : 'visible';
  if (onFace() && !sliding && !(drag && drag.on)) paint(fc, face);
}
setInterval(function () {
  if (document.hidden || !started || !onFace() || sliding || shelfOpen || drag && drag.on) return;
  var f = FACES[face], t = performance.now(), moving = t - struckAt < f.len * SEC;
  if (t < faceDue) return;
  faceDue = t + (moving ? 30 : f.fps ? SEC / f.fps - 8 : 10 * SEC);
  paint(fc, face);
}, 20);

// ---------- which one ----------
function faceOfNow(now) {
  var k = chosen() === 'auto' ? daylight(now) ? 'marble' : 'sand' : chosen(), voice = LANTERN ? 'bell' : k;
  if (voice !== told) { told = voice; if (App.face) App.face(voice); }
  if (k !== face && !sliding && !(drag && drag.on)) {
    if (!started || LANTERN || document.hidden) { face = k; faceDue = 0; showFace(); } else slide(k, face, 0, -1);
  } else if (!fc || (el('face').style.visibility === 'visible') !== onFace() && !sliding && !(drag && drag.on)) showFace();
}
function slide(to, from, dx, way) { // way -1: the new one comes from the right
  sliding = true;
  var a = drag && drag.a || picture(from), b = drag && drag.pics[to] || picture(to), end = to === from ? 0 : way * 470;
  drag = null; face = to; showFace();
  animate(Math.max(120, Math.abs(end - dx) * 0.7), function (k) { k = 1 - (1 - k) * (1 - k); two(a, b, dx + (end - dx) * k, way); }, function () { sliding = false; faceDue = 0; showFace(); });
}
function two(a, b, dx, way) {
  fc.clearRect(0, 0, W, 533); fc.save(); fc.beginPath(); fc.rect(62, 0, W - 124, 533); fc.clip();
  fc.drawImage(a, dx, 0, W, 533); if (b !== a) fc.drawImage(b, dx - way * 470, 0, W, 533); fc.restore();
}
function choose2(k) { saved.face = k; save(); struckAt = -1e9; }
function neighbour(way) { return LIST[wrap(faceIndex(face) - way, LIST.length)][0]; }

addEventListener('pointerdown', function (e) {
  skipClick = false; drag = null; clearTimeout(pressTimer);
  if (!started || LANTERN || sliding || turning || ringing || shelfOpen || !e.isPrimary || !inside('glass', e) || inside('hand', e)) return;
  drag = { x: e.clientX, y: e.clientY, k: el('glass').getBoundingClientRect().width / W, on: false, pics: {}, dx: 0 };
  pressTimer = setTimeout(function () { if (drag && !drag.on) { drag = null; skipClick = true; openShelf(); } }, 550);
});
addEventListener('pointermove', function (e) {
  if (!drag || !e.isPrimary) return;
  var dx = (e.clientX - drag.x) / drag.k, dy = (e.clientY - drag.y) / drag.k;
  if (!drag.on) {
    if (Math.abs(dx) < 16 && Math.abs(dy) < 16) return;
    clearTimeout(pressTimer);
    if (Math.abs(dx) < Math.abs(dy)) { drag = null; return; }
    drag.on = skipClick = true; drag.a = picture(face); showFace();
  }
  drag.dx = Math.max(-470, Math.min(470, dx)); var way = dx < 0 ? -1 : 1, k = neighbour(way);
  two(drag.a, drag.pics[k] = drag.pics[k] || picture(k), drag.dx, way);
});
function letGo(e) {
  clearTimeout(pressTimer);
  if (!drag || !drag.on) { drag = null; return; }
  var way = drag.dx < 0 ? -1 : 1, k = neighbour(way);
  if (Math.abs(drag.dx) < 70 || e.type === 'pointercancel') { var b = neighbour(way); two(drag.a, drag.pics[b], drag.dx, way); back(drag.a, drag.pics[b], drag.dx, way); return; }
  choose2(k); slide(k, face, drag.dx, way); faceOfNow(nowMs()); arrived();
}
function back(a, b, dx, way) { sliding = true; drag = null; animate(160, function (k) { two(a, b, dx * (1 - k), way); }, function () { sliding = false; faceDue = 0; showFace(); }); }
addEventListener('pointerup', letGo); addEventListener('pointercancel', letGo);
addEventListener('click', function (e) { if (skipClick) { skipClick = false; e.stopImmediatePropagation(); } }, true);
function arrived() { // its story, and a taste of its sound
  dhikrUntil = 0; hover = false; storyUntil = Date.now() + STORY_MS; drawBottom(); taste();
}

// ---------- the words on the wood ----------
function tellStory() { dhikrUntil = 0; hover = false; storyUntil = Date.now() < storyUntil ? 0 : Date.now() + STORY_MS; tick(); }
function prayerInWood() { return noteNow && onFace() && face !== 'marble' ? linesOf(noteNow)[0][0] + '/' + linesOf(noteNow)[1][0] : ''; }
function faceWords() { // the sand and the marble carry the prayer themselves; for the others it goes on the wood
  var k = noteNow ? linesOf(noteNow)[0][0] + linesOf(noteNow)[1][0] : '';
  if (k === wordsKey) return;
  wordsKey = k; faceDue = 0; if (noteNow && noteNow.now) storyUntil = 0; drawBottom();
}
function drawPrayer() {
  var l = linesOf(noteNow);
  text(bc, l[0][0], W / 2, 48, 58, MINT, { font: RQ }); text(bc, l[1][0], W / 2, 120, 46, CREAM, { font: RQ });
}
function wrapText(s, size, max) {
  function at(w) { var o = ['']; s.split(' ').forEach(function (q) { var l = o.length - 1, n = (o[l] + ' ' + q).trim(); if (widthOf(bc, n, size, RQ) > w) o.push(q); else o[l] = n; }); return o; }
  var n = at(max).length, w = max; while (w > 200 && at(w - 8).length === n) w -= 8; // lines of about the same length
  return at(w);
}
function drawStory() {
  var i = faceIndex(face), q = LIST[i], key = 'story' + i; if (key === bottomKey) return;
  bottomKey = key; bc.clearRect(0, 0, W, V.bottom); bc.drawImage(bottomPlank, 0, 0);
  text(bc, q[1], W / 2, 44, 50, MINT, { font: RQ }); text(bc, q[2], W / 2, 90, 31, ORANGE, { font: RQ });
  wrapText(q[3], 33, W - 56).forEach(function (s, n) { text(bc, s, W / 2, 135 + n * 41, 33, CREAM, { font: RQ }); });
  LIST.forEach(function (z, n) { bc.beginPath(); bc.arc(W / 2 + (n - 5) * 24, BOT - 18, n === i ? 7 : 4.5, 0, 7); bc.fillStyle = n === i ? ORANGE : 'rgba(246,234,210,.4)'; bc.fill(); });
}

// ---------- the sounds ----------
// Those that had no voice of their own (sundials, astrolabe, merkhet) and the sand strike with the clock's bell.
function soundOf(k, then) {
  if (!ac || !window.SOUNDS[k]) return false;
  if (faceSounds[k]) { if (then) then(faceSounds[k]); return true; }
  ac.decodeAudioData(bytesOf(window.SOUNDS[k]).buffer, function (b) { faceSounds[k] = b; if (then) then(b); }, function () { });
  return true;
}
function playPart(b, from, sec, level) {
  if (playing) { playing.onended = null; try { playing.stop(); } catch (e) { /* over already */ } }
  var s = playing = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + (face === 'pendulum' ? wrap(0.4 - performance.now() / SEC, 0.5) : 0); // the ticks fall together with the swing
  s.buffer = b; s.connect(g); g.connect(ac.destination); g.gain.setValueAtTime(level, t);
  if (sec) { g.gain.setValueAtTime(level, t + sec * 0.7); g.gain.linearRampToValueAtTime(0, t + sec); s.start(t, from, sec); } else s.start(t, from);
  striking = true; setVolume(); s.onended = function () { striking = false; playing = null; setVolume(); };
}
function faceStrike() {
  var n = twelve(Math.floor(hourOfDay(nowMs())));
  return soundOf(face, function (b) { playPart(b, face === 'baghdad' ? (12 - n) * 0.42 : 0, 0, 1); });
}
var TASTE = { elephant: [0, 1.6], castle: [2.05, 2.2], baghdad: [0.85, 2.2], candle: [1.45, 2], water: [0, 2], pendulum: [0, 2] };
function taste() { var q = TASTE[face]; if (q && !wanted && !ringing && !App.quiet()) soundOf(face, function (b) { playPart(b, q[0], q[1], 0.6); }); else soundOf(face); }

// ---------- the shelf ----------
function openShelf() {
  var box = el('shelf'), now = chosen(); shelfOpen = true; box.innerHTML = '<h2>اختار ساعتك</h2>';
  [['auto', 'مزولة ورمل']].concat(LIST).forEach(function (q) {
    var b = document.createElement('button'), e = document.createElement('canvas'), c = e.getContext('2d'); e.width = 285; e.height = 320;
    b.className = q[0] === now ? 'on' : ''; b.id = 'pick-' + q[0]; c.scale(0.6, 0.6); c.translate(-50, 0);
    if (q[0] === 'auto') {
      [['marble', [[0, 0], [W, 0], [0, 533]]], ['sand', [[W, 0], [W, 533], [0, 533]]]].forEach(function (z) {
        c.save(); c.beginPath(); z[1].forEach(function (p) { c.lineTo(p[0], p[1]); }); c.clip(); c.drawImage(picture(z[0]), 0, 0, W, 533); c.restore();
      });
    } else c.drawImage(picture(q[0]), 0, 0, W, 533);
    b.appendChild(e); b.appendChild(document.createTextNode(q[1]));
    b.addEventListener('click', function (ev) { ev.stopPropagation(); closeShelf(); choose2(q[0]); var was = face; faceOfNow(nowMs()); arrived(); });
    box.appendChild(b);
  });
  box.style.display = 'grid'; box.scrollTop = 0;
}
function closeShelf() { shelfOpen = false; el('shelf').style.display = 'none'; faceDue = 0; }
el('shelf').addEventListener('click', function (e) { e.stopPropagation(); closeShelf(); });
window.goBack = function () { if (!shelfOpen) return false; closeShelf(); return true; }; // the phone's back button
