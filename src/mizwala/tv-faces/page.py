# Puts the clocks of history into the TV page: page.py <page made by tv-lantern/build/make.py> <out.html>. Stops if a place to patch is gone.
# The clocks themselves come from ../day-night and ../android (shared with the phone app, not changed here).
import sys, os, glob, json, base64, re
me = os.path.dirname(os.path.abspath(__file__)); rd = lambda p: open(me + '/' + p, encoding='utf-8').read()
def put(s, x, y):
    if s.count(x) != 1: sys.exit('%d times: %s' % (s.count(x), x))
    return s.replace(x, y)
h = open(sys.argv[1], encoding='utf-8').read(); f = rd('../android/faces.js')
def r(x, y):
    global h; h = put(h, x, y)
def g(x, y):
    global f; f = put(f, x, y)
# the clocks, made lighter for the TV: one pixel of the picture for one of the screen, slower small movements, nothing in the dark
g("e.width = 2 * W; e.height = 1066; var c = e.getContext('2d'); c.scale(2, 2);", "e.width = FINE * W; e.height = FINE * 533; var c = e.getContext('2d'); c.scale(FINE, FINE);")
g("fc = layer('face', 0, 0, 2 * W, 1066);", "fc = layer('face', 0, 0, FINE * W, FINE * 533);"); g("fc.scale(2, 2);", "fc.scale(FINE, FINE);")
g("if (document.hidden || !started", "if (document.hidden || light === 0 || !started")
g("faceDue = t + (moving ? 30 :", "faceDue = t + (moving ? 40 :")
# the first stop has a story too
g("var i = faceIndex(face), q = LIST[i], key", "var i = stopNow(), q = STOPS[i], key"); g("LIST.forEach(function (z, n) { bc.beginPath(); bc.arc(W / 2 + (n - 5) * 24", "STOPS.forEach(function (z, n) { bc.beginPath(); bc.arc(W / 2 + (5.5 - n) * 24")
towns = rd('../android/cities.js'); towns = towns[towns.index('var PLACES'):towns.index('function placeX')]  # its list, date line and time rules, without the phone's own drawing
art = ''.join(rd('../day-night/src/' + n + '.js') for n in ['face', 'old-faces', 'islamic-faces', 'more-faces']) + rd('../day-night/moving/moves.js') + rd('../android/moves.js')
r("// ---------- the remote ----------", """// ---------- the clocks of history: drawings ----------
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, r) { // missing before Chromium 99
  r = Math.min(r || 0, w / 2, h / 2); this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
};
var FACES = (function () {
""" + art + "LIVE = true; return FACES; })(), FINE = window.devicePixelRatio > 1 ? 2 : 1;\n" + f + "\n" + towns + rd('remote.js') + "\n// ---------- the remote ----------")
r("else choose(k === 37 ? 1 : -1); return; }", "else if (LANTERN || nowMs() < dhikrUntil) choose(k === 37 ? 1 : -1); else stepFace(k === 37 ? 1 : -1); return; }")
r("  drawBottom({ hijri:", "  if (!turning) faceOfNow(now);\n  drawBottom({ hijri:")
r("    if (struck) strike();\n", "    if (struck) { struckAt = performance.now(); faceDue = 0; strike(); }\n")
r("  playOver(LANTERN && (cannons[3]", "  if (!LANTERN && faceStrike()) return;\n  playOver(LANTERN && (cannons[3]")
r("  if (show) glass.note = show;", "  noteNow = show; if (show) glass.note = show;")
r("  if (turn) { ink(0, 0); turnOver(level); }", "  if (turn && !onFace()) { ink(0, 0); turnOver(level); }")
r("ink(show ? 1 : 0, 420); }\n}", "ink(show ? 1 : 0, 420); }\n  faceWords();\n}")
r("alarmOn()].join();\n  if (key !== bottomKey) {", "alarmOn(), !d && prayerInWood()].join();\n  if (!d && !say && Date.now() < storyUntil) { drawStory(); return; }\n  if (key !== bottomKey) {")
r("    } else {\n      var half = cairo.after(v.cairo)", "    } else if (prayerInWood()) drawPrayer(); else {\n      var half = cairo.after(v.cairo)")
r("else cairo.set(v.cairo);", "else if (!prayerInWood()) cairo.set(v.cairo);")
r("function count(step) {\n", "function count(step) {\n  storyUntil = 0;\n")
# the hour's bead comes down before the strike, in the dark too
r("var STROKES_MS = 5200;", "var STROKES_MS = 4000;")
r("it leaves with the bell's first stroke and lands on the third.", "it leaves four seconds before the hour and lands as the clock strikes.")
r("    if (struck && h === hourNow % 12 + 1) hours.drop(h); else hours.set(h);", "    hours.set(h); // down already, unless the page has just been opened")
r("  drift(now); setLight(now);", "  drift(now); setLight(now); watchBead(now);")
r("striking ? 0.35 : 1", "striking || beading ? 0.35 : 1")
r("  return now % HOUR < MINUTE ?", "  return (now + STROKES_MS) % HOUR < MINUTE + STROKES_MS ?")
# the second clock's city, the date with the names of day and month, OK held for the board
r("c = new Date(now + cairoOffset(now) * HOUR)", "c = new Date(now + offsetAt(place(), now) * HOUR)")
r("v.cAmpm + v.cairo.length + v.hijri, state", "v.cAmpm + v.cairo.length + v.hijri + place()[0], state")
r("      var half = cairo.after(v.cairo) - cairo.cx - 20 * U; // half the width of the cards\n      cairo.cx = V.cairoX;\n      text(bc, 'Cairo', cairo.cx - half - 8 * U, V.cairoY, V.cairo, BLUE, { align: 'right' });\n      text(bc, v.cAmpm, cairo.cx + half + 7 * U, V.cairoY, V.pm, BLUE, { align: 'left' });\n", "      drawPlace(v);\n")
r("date: d.getUTCDate() + '/' + (d.getUTCMonth() + 1) + '/' + d.getUTCFullYear()", "date: dateText(d)")
r("  if (e.repeat) return;\n  if (k === 415)", "  if (k === 13 || k === 32) { okDown(e.repeat); return; }\n  if (e.repeat) return;\n  if (k === 415)")
r("{ unlock(); switchAlarm(); } else press();", "{ unlock(); switchAlarm(); } else if (e.clientX > b.left && e.clientX < b.right && e.clientY > b.top && e.clientY < b.top + 54 * U * k && nowMs() >= dhikrUntil && Date.now() >= storyUntil && !prayerInWood()) openShelf(); else press();")
# the clock's name under it: the phone's own piece
r("// ---------- the clocks of history ----------\n", rd('../android/name.js') + "\n// ---------- the clocks of history ----------\n")
r("      text(bc, v.hijri, W / 2, V.hijriY,", "      drawName(); text(bc, v.hijri, W / 2, V.hijriY,")
r("v.hijri + place()[0],", "v.hijri + place()[0] + nameKey(),")
r('<canvas id="stream"></canvas>', '<canvas id="stream"></canvas><canvas id="face"></canvas>')
r('<div id="stage">', '<div id="shelf" dir="rtl"></div><div id="stage">')
r("canvas{position:absolute;display:block}", '''canvas{position:absolute;display:block}
#holder{touch-action:none}
#shelf{display:none;position:fixed;left:0;top:0;right:0;bottom:0;z-index:20;background:#000;overflow-y:auto;padding:24px 10px;box-sizing:border-box;grid-template-columns:repeat(3,1fr);gap:8px;align-content:center}
#shelf h2{grid-column:1/-1;margin:0;text-align:center;color:#a8efe6;font:bold 28px/1.3 Ruqaa,serif}
#shelf button{min-width:0;padding:6px 2px 4px;border-radius:14px;border:2px solid #3d220d;background:linear-gradient(#8f5a2c,#5a3315);color:#f6ead2;font:bold 17px/1.35 Ruqaa,serif}
#shelf button.on{border-color:#a8efe6;color:#a8efe6}#shelf canvas{position:static;width:86%;margin:0 auto 2px;border-radius:8px;background:#000}
#shelf button.at{outline:5px solid #ffc163;outline-offset:2px}#shelf .town{padding:5px 2px 9px}
@media (min-width:1000px){#shelf{grid-template-columns:repeat(6,222px);gap:13px 22px;justify-content:center}#shelf h2{font-size:46px;line-height:1.15}#shelf button{font-size:30px}}''')
r('window.STRIKE="', 'window.SOUNDS=' + json.dumps({os.path.basename(p)[:-4]: base64.b64encode(open(p, 'rb').read()).decode() for p in sorted(glob.glob(me + '/../day-night/moving/sounds/*.mp3')) if not re.search(r'(ball|drip)\d', p)} | {'bead': base64.b64encode(open(me + '/../bead-sound/bead-taps.mp3', 'rb').read()).decode()}) + ';window.STRIKE="')
h = re.sub('<title>.*?</title>', '<title>مزولة</title>', h)
open(sys.argv[2], 'w', encoding='utf-8').write(h); print(len(h.encode()), 'bytes')
