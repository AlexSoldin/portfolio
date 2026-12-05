# Tiles redesign (December 2026)

The home page went from a single hero line over the animated dots to a grid of four tiles. This folder keeps the reasoning, plus the parts we designed but didn't ship.

## What shipped

- **Home**: four tiles. They are the hero line, Sleeps (its icon, a caterpillar you can tap, "Read about it" and the App Store link), now (what I'm doing) and contact (email with the copy button, three profiles). The dots are gone.
- **`/projects/sleeps`**: header with the app icon, App Store and countingthesleeps.com buttons, two screenshots around a caterpillar you can play with, then "What it is" and "How it's built". There's no back button and no facts footer (year, platform, stack).
- **Everywhere**: header nav shows the current page; labels moved up to 11px; no back buttons.

See `screenshots/home-shipped.jpg` and `screenshots/sleeps-shipped.jpg`.

## How we got here

| Round | Options | Outcome |
| --- | --- | --- |
| 1 | Index, casebook, single-scroll | Index liked but too minimal |
| 2 | Rows of projects, one long page | Rows and the Sleeps page liked; the rest felt worse than the original |
| 3 | Tiles, plus a projects page | Tiles chosen; projects page parked |
| 4 | Four vs five tiles (five added a timeline/path tile) | Four tiles shipped |

The prototypes are self-contained HTML. Open `prototypes/round3.html` or `prototypes/round4.html` in a browser; the in-page picker switches between variants. `screenshots/home-five-tiles.jpg` shows the five-tile option.

## Parked: the projects page

Round 3 had a `/projects` page with two lists: "On the side" (Sleeps, and future side projects) and "At Coolset" (problems owned there). See `screenshots/projects-page-*.jpg` and the projects route in `prototypes/round3.html`.

To bring it back:

1. Add the entries to `src/data/projects.ts` (Sleeps is already there).
2. Make `src/pages/projects/index.astro` from the prototype's markup, using `Tile` and `TwoTone`.
3. Keep the rows not hoverable: each row's link is the hover target, not the whole row.
4. Add "Projects" to the nav in `Header.astro`.

## Text

Reviewed side by side after the layout landed. Taken: the two-tone headings on the now and contact tiles, the tile links ("More about me", "Everywhere else") and "Elsewhere" for the social links. Kept: the now tile's body stays the About intro, and the About and Contact pages keep plain one-line headings (the two-tone versions were tried and dropped as too wordy there). The header lost its "Software engineer, Amsterdam, NL" subtitle, since the tiles say it.
