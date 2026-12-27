# The first designs of the game's screens

The drawings the game was first built from (September to October 2026). Nearly all of it is built. The few parts
that are not, or were left out on purpose, are listed in the game repo's
[phase4-screen-gaps.md](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/phase4-screen-gaps.md). The game has moved on
since, so where a built screen differs from its drawing, follow the game. The new table layouts are in [../table-layouts/](../table-layouts/README.md).

**Look at the pictures in `screens/` first.** There is one for each screen, and [screens/index.json](screens/index.json) lists them all with
their labels. The canvases behind them are in `canvases/`.

## What to look at

| Job                                          | Desktop                                                       | Tablet                                                      | Phone                                                     |
| -------------------------------------------- | ------------------------------------------------------------- | ----------------------------------------------------------- | --------------------------------------------------------- |
| Colors, type, buttons, status tokens         | [components](screens/components/)                             | same                                                        | same                                                      |
| The table (Classic)                          | [board-long-table](screens/board-long-table/)                 | [screens-tablet](screens/screens-tablet/) T01, T03          | [board-phone](screens/board-phone/), P05 to P08           |
| Title, scenario, heroes, deck, setup         | [screens-desktop](screens/screens-desktop/) D01 to D06        | T04, T05                                                    | [screens-phone](screens/screens-phone/) P01 to P04, P12, P13 |
| Inspect a card, targeting, choices           | D08, 08B, D09, D10                                            | T06, T06B                                                   | P14, P14B, P15                                            |
| The villain phase                            | [villain-phase/](villain-phase/README.md) (not D11)           | [villain-phase/](villain-phase/README.md) (not T02)         | [villain-phase/](villain-phase/README.md) (not P09)       |
| Game over, pause, decks and collection       | D12, D13, D14                                                 | T07, T08                                                    | P10, P11, P16, P17                                        |
| Campaigns                                    | [campaign-desktop](screens/campaign-desktop/)                 | [campaign-tablet](screens/campaign-tablet/)                 | [campaign-phone](screens/campaign-phone/)                 |
| The comic reader                             | R3 in the three `*-comic-reader` folders                      | R2                                                          | R1                                                        |
| Guided mode (lessons)                        | [guided-desktop-v2](screens/guided-desktop-v2/), then [guided-desktop](screens/guided-desktop/) | [guided-tablet-v2](screens/guided-tablet-v2/), then [guided-tablet](screens/guided-tablet/) | [guided-phone-v2](screens/guided-phone-v2/), then [guided-phone](screens/guided-phone/) |
| Statistics                                   | [statistics/](statistics/)                                    | none                                                        | [statistics/](statistics/)                                |

The comic readers are for Galaxy's Most Wanted (`gmw`), The Mad Titan's Shadow (`mts`) and Sinister Motives (`sm`). On the campaign pictures a
number before the label is the box: 16 is Galaxy's Most Wanted, 21 The Mad Titan's Shadow, 27 Sinister Motives, and so on. No number is The Rise
of Red Skull.

Labels in the game's older notes: `L01` to `L08` and `T-P01`, `T-P02` are the tablet screens, now `T01` to `T08`.

## Things that were replaced

- **D11, P09 and T02**, the full-screen villain phase: replaced by [villain-phase/](villain-phase/README.md).
- **Where a `v2` guided drawing covers the same moment**, it is the newer one. The first set also has screens that v2 doesn't.
- **The card text, names and numbers** are placeholders, and some are wrong. The game takes them from its card data.

## What is in this folder

| Path                                 | What it is                                                                                                                              |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `screens/`                           | One picture for each screen, one folder for each canvas                                                                                 |
| `canvases/`                          | The canvases (`.dc.html`). They open in a browser straight from disk. `support.js` draws them, so an agent that only reads the file sees markup, not the screen |
| `canvases/art/`, `canvases/uploads/` | Pictures the canvases use, and the originals they were cut from                                                                         |
| `canvases/screenshots/`              | Notes and close-ups from while they were drawn                                                                                          |
| `villain-phase/`                     | The villain phase redesign of October 14, 2026. Pictures only                                                                           |
| `statistics/`                        | The statistics screens and the deck coach. Pictures only                                                                                |
| `capture.cjs`                        | Draws `screens/` again after a canvas changes                                                                                           |

The rulebook PDFs and their text versions that used to sit in `uploads/campaign-modes/` are not here. The game's repo has the same PDFs and
newer text versions in `docs/campaign-modes/`.

## Credits

The comic pages for Galaxy's Most Wanted, The Mad Titan's Shadow and Sinister Motives are storyboards by Joey Vazquez.
