// ---------- the second time: a city of one's own choice ----------
// A press on it opens the list. Cairo keeps its own summer-time rule; the others use the time zones the phone knows, summer time included. Morocco is on plain GMT for good since 20 Sep 2026; phones with older zone data do not know it, so it uses Abidjan (GMT all year).
var PLACES = [['cairo', 'القاهرة', 'Cairo', 'Africa/Cairo'], ['dubai', 'دبي', 'Dubai', 'Asia/Dubai'], ['kuwait', 'الكويت', 'Kuwait', 'Asia/Kuwait'],
  ['khartoum', 'الخرطوم', 'Khartoum', 'Africa/Khartoum'], ['casablanca', 'الدار البيضاء', 'Casablanca', 'Africa/Abidjan'], ['istanbul', 'إسطنبول', 'Istanbul', 'Europe/Istanbul'],
  ['london', 'لندن', 'London', 'Europe/London'], ['paris', 'باريس', 'Paris', 'Europe/Paris'], ['berlin', 'برلين', 'Berlin', 'Europe/Berlin'],
  ['newyork', 'نيويورك', 'New York', 'America/New_York'], ['chicago', 'شيكاغو', 'Chicago', 'America/Chicago'], ['losangeles', 'لوس أنجلوس', 'Los Angeles', 'America/Los_Angeles'],
  ['toronto', 'تورونتو', 'Toronto', 'America/Toronto'], ['karachi', 'كراتشي', 'Karachi', 'Asia/Karachi'], ['delhi', 'دلهي', 'Delhi', 'Asia/Kolkata'],
  ['kualalumpur', 'كوالالمبور', 'Kuala Lumpur', 'Asia/Kuala_Lumpur'], ['tokyo', 'طوكيو', 'Tokyo', 'Asia/Tokyo'], ['sydney', 'سيدني', 'Sydney', 'Australia/Sydney']];
var DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'], MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
function dateText(d) { return DAYS[d.getUTCDay()] + ' ' + pad(d.getUTCDate()) + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
function place() { for (var i = 0; i < PLACES.length; i++) if (PLACES[i][0] === saved.place) return PLACES[i]; return PLACES[0]; }
var clocksOf = {}, offsets = {};
function offsetAt(p, ms) { // hours ahead of UTC; worked out once every quarter of an hour
  if (p[0] === 'cairo') return cairoOffset(ms);
  var q = Math.floor(ms / (15 * MINUTE)), o = offsets[p[0]];
  if (o && o[0] === q) return o[1];
  var f = clocksOf[p[0]] = clocksOf[p[0]] || new Intl.DateTimeFormat('en-US', { timeZone: p[3], hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }), at = q * 15 * MINUTE, v = {};
  f.formatToParts(new Date(at)).forEach(function (z) { v[z.type] = Number(z.value); });
  o = offsets[p[0]] = [q, (Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute) - at) / HOUR]; return o[1];
}
function placeX(v, label) { // the name, the cards and AM or PM together in the middle
  return label === 'Cairo' ? V.cairoX : W / 2 + (widthOf(bc, label, V.cairo) - widthOf(bc, v.cAmpm, V.pm)) / 2;
}
function openPlaces() {
  var box = el('shelf'), now = nowMs(), home = Math.floor((now + zoneOf(now) * HOUR) / DAY); shelfOpen = true; box.innerHTML = '<h2>اختار المدينة التانية</h2>';
  PLACES.forEach(function (p) {
    var ms = now + offsetAt(p, now) * HOUR, d = new Date(ms), b = document.createElement('button'), t = document.createElement('b'), day = Math.floor(ms / DAY) - home;
    b.id = 'place-' + p[0]; b.className = 'place' + (p === place() ? ' on' : ''); t.dir = 'ltr'; t.textContent = twelve(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) + (d.getUTCHours() < 12 ? ' AM' : ' PM');
    b.appendChild(document.createTextNode(p[1])); b.appendChild(t); var i = document.createElement('i'); i.textContent = day < 0 ? 'امبارح' : day > 0 ? 'بكرة' : ''; b.appendChild(i);
    b.addEventListener('click', function (e) { e.stopPropagation(); closeShelf(); saved.place = p[0]; save(); bottomKey = ''; storyUntil = dhikrUntil = 0; tick(); });
    box.appendChild(b);
  });
  box.style.display = 'grid'; box.scrollTop = 0;
}
