# Ramadan version of the TV clock: python3 make.py <tv/src> <out.html> [preview]
# It patches the normal clock.js, so that later changes there are carried over; it stops if a place to patch is gone.
import sys, os, base64, re
src, out, prev = sys.argv[1], sys.argv[2], len(sys.argv) > 3
me = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(p, encoding='utf-8').read(); b = lambda p: base64.b64encode(open(p, 'rb').read()).decode()
s = rd(src + '/clock.js')
opt = lambda n: b(me + '/' + n) if os.path.exists(me + '/' + n) else ''   # calls before the cannons, once recorded
def r(x, y):
    global s
    if s.count(x) != 1: sys.exit('%d times in clock.js: %s' % (s.count(x), x))
    s = s.replace(x, y)
# glass of any height
r("var A = W * 0.375, NK = W * 0.018, H = GH / 2, curve = [], points = [];\n(function () {", "var A = W * 0.375, NK = W * 0.018, H, curve, points;\nfunction shape(height) {\n  GH = height; H = GH / 2; curve = []; points = [];")
r("    if (Math.abs(x) <= halfAt(y)) points.push([x, y]);\n  }\n})();", "    if (Math.abs(x) <= halfAt(y)) points.push([x, y]);\n  }\n}\nshape(GH);")
# where the words are
r("text(tc, v.ampm, clock.after(v.time), 41 * U, 17 * U, CREAM); text(tc, v.date, W / 2, 88 * U, 17 * U, CREAM);", "text(tc, v.ampm, clock.after(v.time), V.ampmY, V.ampm, CREAM); text(tc, v.date, W / 2, V.dateY, V.date, CREAM);")
r("tc.clearRect(0, 0, W, TOP)", "tc.clearRect(0, 0, W, V.top)"); r("bc.clearRect(0, 0, W, BOT)", "bc.clearRect(0, 0, W, V.bottom)")
r("W / 2, 20 * U, size * 0.9, MINT", "W / 2, V.dhikrY, size * V.dhikr, MINT")
r("cairo.cx = W / 2 + 14 * U;", "cairo.cx = V.cairoX;")
r("cairo.cx - half - 8 * U, 32 * U, 17 * U, BLUE", "cairo.cx - half - 8 * U, V.cairoY, V.cairo, BLUE"); r("cairo.cx + half + 7 * U, 32 * U, 14 * U, BLUE", "cairo.cx + half + 7 * U, V.cairoY, V.pm, BLUE")
r("W / 2, 68 * U, 19 * U, CREAM", "W / 2, V.hijriY, V.hijri, CREAM"); r("fs = 16 * U,", "fs = V.radio,"); r("y = 92 * U;", "y = V.radioY;")
r("    text(bc, 'Megabary'", "    if (!LANTERN) text(bc, 'Megabary'")
r("// ---------- the clock itself ----------", rd(me + '/lantern.js') + "\n// ---------- the clock itself ----------")
# the look follows the day
r("  drawTop({ time:", "  if (!turning && ramadan(now) !== LANTERN) dress(!LANTERN);\n  drawTop({ time:")
r("watchRadio(Date.now()); watchFajr(now);", "watchRadio(Date.now()); watchFajr(now); watchIftar(now);")
a = s.index("  topPlank = offscreen(W, TOP);"); z = s.index("  hours.draw(); hand.draw(); started = true;")
s = s[:a] + "  dress(ramadan(nowMs())); started = true; probeSound();" + s[z + len("  hours.draw(); hand.draw(); started = true;"):]
r("  var stage = el('turn');", "  var stage = el(LANTERN ? 'glass' : 'turn'), only = LANTERN; // the lantern stands still: only its glass turns")
r("'rotate(' + glass.angle + 'deg)'; drawGlass();", "'rotate(' + glass.angle + 'deg)' + (only ? ' scale(' + (1 - 0.3 * Math.sin(Math.PI * k)).toFixed(3) + ')' : ''); drawGlass();")
r("    hours.mirror(); hand.mirror(); drawGlass();", "    if (!only) { hours.mirror(); hand.mirror(); }\n    drawGlass();")
r("Math.min(innerWidth / 620, innerHeight / 1080)", "Math.min(innerWidth / (LANTERN ? 880 : 620), innerHeight / 1080)")
# sounds
r("if (alarmOn() && now - fajrAt < LATE_MS && !ringing) startRing(); fajrAt = 0;", "if (LANTERN) { if (alarmOn() && now - fajrAt < MINUTE) shoot(1); } else if (alarmOn() && now - fajrAt < LATE_MS && !ringing) startRing(); fajrAt = 0;")
r("  if (alarmOn()) bell(0.5);", "  if (alarmOn() && LANTERN) shoot(1, true); else if (alarmOn()) bell(0.5);")
r("return 'منبه الفجر مقفول';", "return LANTERN ? 'مدفع السحور مقفول' : 'منبه الفجر مقفول';"); r("return 'منبه الفجر ' +", "return (LANTERN ? 'مدفع السحور ' : 'منبه الفجر ') +")
r("  if (!ac || !strikeSound) return;", "  if (!ac || !strikeSound || Date.now() - shotAt < 10000) return;")
r("  var s = ac.createBufferSource(); s.buffer = strikeSound; s.connect(ac.destination); s.start();\n  striking = true; setVolume();\n  setTimeout(function () { striking = false; setVolume(); }, strikeSound.duration * 1000);", "  playOver(LANTERN && (cannons[3] || cannons[2]) || strikeSound); // 3: the locked song, 2: the Ramadan tune")
r("strikeSound = b; }, function () { });", "strikeSound = b; }, function () { });\n    loadCannons(); loadSong(); firstPress();")
# Ramadan from the table: old TVs may lack the Hijri calendar, and Isha is later in Ramadan
a = s.index("function isRamadan(ms) {"); z = s.index("function timesOf("); s = s[:a] + "function isRamadan(ms) { return hijri(Math.floor(ms / DAY)).indexOf('رمضان') > 0; }\n" + s[z:]
r("on ? ORANGE : '#2a1206'", "on ? ORANGE : LANTERN ? '#a98a78' : '#2a1206'")
r("var say = ringing ||", "var say = Date.now() < shoutUntil ? shout : LANTERN && needPress && !ringing ? 'اضغط عشان تسمع الأصوات' : ringing ||")
# trying out another day: ?at=2027-02-17T18:05, or #ramadan for just before a Maghrib in Ramadan
r("if (!window.fetch || location.protocol === 'file:') return;", "if (!window.fetch || location.protocol === 'file:' || TRY) return;")
r("var skew = 0;", "var TRY = /[?&]at=([\\d-]+T\\d\\d:\\d\\d(:\\d\\d)?)/.test(location.search) ? RegExp.$1 : location.hash === '#ramadan' ? '2027-02-17T18:05:20' : '', skew = TRY && Date.parse(TRY + (TRY.length > 16 ? '' : ':00') + '+03:00') - Date.now() || 0;")
if prev: r("fonts.then(start, start);", rd(me + '/preview.js') + "\nfonts.then(start, start);")
h = rd(src + '/page.html')
def p(x, y):
    global h
    if h.count(x) != 1: sys.exit('page.html: ' + x)
    h = h.replace(x, y)
p('<div id="stage"><div id="turn">', '<div id="stage"><canvas id="sky"></canvas><canvas id="moon"></canvas><canvas id="zina"></canvas><div id="turn"><canvas id="art"></canvas>')
p('<canvas id="bottom"></canvas></div></div>', '<canvas id="bottom"></canvas></div><div id="flash"></div></div><div id="pad"><div id="pad-say" dir="rtl"></div><div id="pad-code"></div><div id="pad-keys"></div></div>')
p("canvas{position:absolute;display:block}", """canvas{position:absolute;display:block}\n#flash{position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0;pointer-events:none;background:radial-gradient(circle at 50% 55%,#ffd27a,rgba(255,150,40,.35) 45%,transparent 75%)}
#pad{display:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:30;width:420px;max-width:94vw;box-sizing:border-box;padding:22px;border-radius:18px;background:#2c0910;border:3px solid #d3a548;color:#f6ead2;text-align:center;font:bold 26px Ub,sans-serif}
#pad-say{font:bold 30px Ruqaa,serif;min-height:44px}#pad-code{white-space:pre;letter-spacing:3px;margin:10px 0 16px;color:#ffd766}
#pad-keys{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}#pad-keys button{height:62px;border-radius:12px;border:2px solid #8a611c;background:#43101a;color:#f6ead2;font:bold 28px Ub,sans-serif;cursor:pointer}#pad-keys button.on,#pad-keys button:hover{background:#d3a548;color:#1c0b01}""")
p('window.STRIKE="%STRIKE%";', 'window.STRIKE="%STRIKE%";window.CANNONS=["%C0%","%C1%"%C2%];window.LOCKED="%LOCK%";window.CALLS=["%K0%","%K1%"];')
if prev:
    h = re.sub(r'<link [^>]*>\n|<meta property[^>]*>\n', '', h); p('<audio id="radio"', rd(me + '/preview.html') + '<audio id="radio"'); h = re.sub(r'<title>.*?</title>', '<title>فانوس رمضان</title>', h)
for k, v in {'%UB%': b(src + '/ubuntu-bold.woff2'), '%RQ%': b(src + '/ruqaa.woff2'), '%STRIKE%': b(src + '/strike.mp3'), '%C0%': b(me + '/cannon-iftar.mp3'), '%C1%': b(me + '/cannon-suhoor.mp3'), '%C2%': ',"' + b(me + '/hour-ramadan.mp3') + '"' if os.path.exists(me + '/hour-ramadan.mp3') else '', '%LOCK%': b(me + '/wahawi.bin') if os.path.exists(me + '/wahawi.bin') else '', '%K0%': opt('call-iftar.mp3'), '%K1%': opt('call-suhoor.mp3'), '%JS%': s}.items(): h = h.replace(k, v)
open(out, 'w', encoding='utf-8').write(h); print(len(h))
