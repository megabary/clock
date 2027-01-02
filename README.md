# Megabary clock

An hourglass clock for a TV browser. Open https://megabary.github.io/clock/

Remote: left and right change the clock, OK is the radio, OK held opens the board with all clocks and the cities of the second time.

`index.html` is made from `src/` in two steps:

    python3 src/ramadan/make.py src /tmp/clock.html
    python3 src/mizwala/tv-faces/page.py /tmp/clock.html index.html

The second step adds the eleven clocks of history (`src/mizwala/`). The page as it was before them is the tag `before-mizwala`.

The first step patches `src/clock.js` with the Ramadan look (`src/ramadan/`): a brass lantern that shows by itself during Ramadan only. To see it on another day, open the page with `#ramadan`, or with `?at=2027-02-17T18:05`.
`src/build.py` still makes the clock without it. `hour-ramadan.mp3` is not in the repository, and without it the bell strikes in Ramadan: keep it beside `make.py` when building.

Fonts: Aref Ruqaa (SIL Open Font License 1.1), Ubuntu (Ubuntu Font Licence 1.0).

Ramadan tune: "Ramadan Loop" by LemonMusicLab, Pixabay Content License. The cannons are synthesized by `src/ramadan/boom.py`.
