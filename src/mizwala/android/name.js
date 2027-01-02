// ---------- the clock's name under it ----------
// It stays on the wood, as the first line right under the clock; the second time, the Hijri date and the radio line move down a little for it.
// The story (which begins with the name), the tasbih and a prayer take the whole wood while they show. In Ramadan the lantern has no name.
CLOCK_VIEW.cairoCards = [W / 2, 58, 74]; CLOCK_VIEW.cairoY = 95; CLOCK_VIEW.hijriY = 161; CLOCK_VIEW.radioY = 205;
var NAME = { y: 33, size: 42 }; // the middle of the line, and its size, in pixels of the stage (wood 575 x 273); Ruqaa, mint like the story's title
function drawName() { if (!LANTERN) text(bc, LIST[faceIndex(face)][1], W / 2, NAME.y, NAME.size, MINT, { font: RQ }); }
function nameKey() { return LANTERN ? '' : face; } // part of the key that says when the wood is drawn anew
