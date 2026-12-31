# VERY DARK GREY, round 2: the film's Batcave

The second look at the Theme `the-lego-batman-movie-2017` (flag `brick`), read from *The LEGO®
Batman Movie* (2017) as cinema. The first round (`lego-batman.md`, `very-dark-grey-build.md`, #172)
gave the Theme its words and its Alarm color; the maintainer found the build "a Playmobil version,
no soul and no aesthetic". Three rival prototypes followed (the film, a 2026 game, the real toys);
the film's won, with the pieces on the cards taken from the game's.

## 1. Sources

- **F**: the film's frame gallery, `animationscreencaps.com/the-lego-batman-movie-2017/`, viewed in a
  browser, never downloaded by script. `F-1683` is the gallery's own frame number.
- **G**: the launch trailer of the 2026 game on its Steam page (app 2215200), about 60 stills. Its
  menus were not seen there.

No frame is in this repo, and nothing in the build is copied or traced from one. The emblem is the
Theme's own vector redraw (ADR 0001).

## 2. What the film does

1. **Black is lit, never grey.** Batman and his cave are black plastic with colored light on its
   edges (F-1471, F-1661). There is no neutral grey in the cave: the first build's cards were.
2. **Light comes from pieces in the frame:** rows of small lamps, a wall of screens (F-1683), a
   microwave's display in a dark kitchen (F-1751).
3. **A tiny hero in a huge set**, long lines running to a vanishing point (F-1578, F-1600).
4. **The cave changes color as a whole** (F-1627): the alarm is the room, not a badge.
5. **Batman is plain black.** Form comes from tone and a few small cool lights; ice-blue lenses, a
   belt of yellow blocks (F-1471, F-1633).
6. **The comedy is vanity and loneliness:** a bathrobe over the cowl (F-1699, F-1733), a lobster
   turning for twenty minutes (F-1751), dinner alone (F-1786).

## 3. What was built from it

| Part | From | Note |
| --- | --- | --- |
| The gate, at the masthead's left | F-1581, F-1600; inside it, F-1578 | A wall of wine-red blocks with a bat cut out of it. Inside, a corridor in perspective: two rows of ceiling lamps meeting at the end, lit niches between dark columns on the walls, a lane narrowing below. It stands for the emblem, which stays on his chest and on the disc |
| The gantry, at its right | F-1610 | Bat-Clawd stands at its edge. The two were kept apart on purpose: three "one shot" mastheads were drawn and rejected for having no scene behind them |
| Red cave on alarm | F-1627 | The same shot relit, crossfaded |
| The list's ground | F-1581 | The gate's lane seen close, its pale blue rails running under the camera |
| Cards | F-1683 | The Batcomputer's screens, each in a black studded piece: red for what needs you, blue for what waits, grey for what stalled |
| The piece on a card | the game prototype | A red 2x2 brick (permission, error); round plates in gold (waiting), blue (a reply), silver (stalled) |
| The disc | F, G | A round black plate, studs round a dome with the 2017 bat; lit yellow |
| Bat-Clawd's suit | F-1471, F-1633 | Told apart by tone alone, one small light on the cowl. Stronger gloss was tried and read as artificial |
| His bathrobe, at rest and at dinner | F-1699, F-1733, F-1786 | His chest bare, as in the film |
| At rest: up late by the microwave | F-1733, F-1751 | The lobster goes round, he nods off, it dings and he wakes. Picked over a plain nod |
| Working: at the Batcomputer | F-1683 | Its screens spread as a bat's wings; he reads one, then the other, and types. Picked over a glide (F-806, F-814), which read too close to the alarm |
| Alarmed: the landing | F-814, F-823, F-824 | He drops in once, lands under his cape, throws it open, then stomps. Picked over a change from robe to suit |
| On the perch: dinner served | F-1786 | He looks about for company, lifts the cloche off the lobster, and is soon drowsy |

The images are renders of our own geometry (three.js), about 480 KB in
`app/src/renderer/src/assets/decor/batcave/`. The scenes' code is in `app/scripts/batcave/`, run by
`npm run batcave`. The prototypes and their rejected options were not kept.

## 4. Rules this Theme bends

1. **Bricks and plates are drawn as objects**, which the first round avoided
   (`very-dark-grey-build.md`, section 8). No logo, no word on a stud, no minifigure.
2. **The Costume Rule**: in the bathrobe, and only there, Clawd's orange also shows on his chest,
   hands and legs. Off duty his lids droop, to a line as he nods off, and his head sinks half a unit
   into the collar.
3. **Alarm Color**: the masthead lights red with the count, and only then. The gate's wine and the
   robe's crimson are its unlit relatives (the robe 19.7 ΔE00 from its fill).
