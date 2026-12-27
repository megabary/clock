# Megabary clock

An hourglass clock for a TV browser. Open https://megabary.github.io/clock/

`index.html` is made from `src/`: `python3 src/ramadan/make.py src index.html`

This patches `src/clock.js` with the Ramadan look (`src/ramadan/`): a brass lantern that shows by itself during Ramadan only. To see it on another day, open the page with `#ramadan`, or with `?at=2027-02-17T18:05`.
`src/build.py` still makes the clock without it. `hour-ramadan.mp3` is not in the repository, and without it the bell strikes in Ramadan: keep it beside `make.py` when building.

Fonts: Aref Ruqaa (SIL Open Font License 1.1), Ubuntu (Ubuntu Font Licence 1.0).

Ramadan tune: "Ramadan Loop" by LemonMusicLab, Pixabay Content License. The cannons are synthesized by `src/ramadan/boom.py`.
