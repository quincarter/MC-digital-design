# Crowded areas: what a group does when it is full

> [!WARNING]
> **Turned down by the owner on December 27, 2026. Don't build this version.** Follow the original "Mix"
> ([phone](prototypes/static/Mix-pile-pixel.html), [iPhone SE](prototypes/static/Mix-pile-se.html)). What to follow, what had changed and what is left
> to draw: [REDRAW-CROWDED-GROUPS.md](REDRAW-CROWDED-GROUPS.md).

For the builders of the Playmat and Face-off layouts. Paths are in [MC-digital-design](https://github.com/quincarter/MC-digital-design), under
`table-layouts/`.

**Play it:** `prototypes/fan.html`, straight from disk. Three lists at the top pick the game, the layout and the screen size. It draws both
layouts at all five sizes, in two games: Project Wideawake's opening (4 side schemes, 4 minions, 2 attachments on the villain) and a late Zola
game (five schemes, 6 minions with attachments, 3 allies, 7 upgrades, 5 supports).

**Status:** the owner asked for the fan-out on every size on December 27, 2026, and said the thumbing should stay. These drawings are what they
asked for; the owner hasn't looked at them yet. This page replaces the older rules where they differ (see the end).

## The rules

1. **Every group fans out in place**, on every size and in both layouts: side schemes, minions, a minion's attachments, the villain's
   attachments, allies, upgrades and supports. Pressing the front card does it.
2. **A group's heading opens the sheet**, with every card large.
3. **Phones only: more than 6 cards in the group opens the sheet** instead of fanning out.
4. **Always in sight, whatever is open:** the main scheme's threat, every side scheme's threat, the villain's health, and every engaged
   minion with its health. The one exception is the sheet with your own cards on a Face-off phone and an iPhone SE, which covers part of
   the minions while it is open.
5. **Only one group is open at a time.** Opening another folds the first.
6. **Any closed stack can be thumbed through** without opening it.

## A closed group, in the order things give way

| Step | What                       | When                                                                                                                                                             |
| ---- | -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Whole cards side by side   | Desktop and a sideways tablet only, while they all fit at the row's height (at least 96 px tall, 88 for schemes)                                                 |
| 2    | Picture tiles side by side | While each is at least 58 px wide (schemes, minions, allies) or 70 px (upgrades, supports, the villain's attachments)                                            |
| 3    | A stack                    | The front card, and a strip of each other card. Strips are 42 to 58 px where they carry a number (threat, health), so the number fits, and 14 to 30 px otherwise |
| 4    | Small tiles in rows        | When even the strips don't fit. Every number still shows                                                                                                         |

Rows no longer scroll sideways on phones: schemes and minions become tiles or a stack instead, so nothing is out of sight. The main scheme,
the villain and the hero never fold.

## What a press does on your turn

| Press                                                                | Result                                                                                          |
| -------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| The front card of a stack, a small tile, or a card under 120 px wide | The group fans out where it lies, with that card in front. The other groups shrink to make room |
| A strip in a stack                                                   | That card comes to the front. The stack stays closed                                            |
| A sideways swipe on a stack                                          | Thumbs through it, one card every 35 px                                                         |
| The amber "+2" on a minion                                           | The minion steps out with its attachments beside it, and the other minions move together        |
| The heading                                                          | Opens the sheet: "Your cards in play" for your groups, the villain's cards for the others       |
| In a fan: a card that isn't in front                                 | Comes to the front                                                                              |
| In a fan: the front card. On the table: a card 120 px wide or more   | Opens large, to read                                                                            |
| In a fan: "Close"                                                    | Folds back                                                                                      |

**By itself:** on desktop and a sideways tablet, attacking fans the minions and thwarting fans the side schemes, if that group isn't already
showing whole cards. Defending should do the same for the allies (not drawn). Paying fans the upgrades on every size, on phones too even when
there are more than 6. They fold back after. While choosing, pressing a glowing card picks it and doesn't open it.

## Thumbing through a stack without opening it (the owner likes this one: keep it everywhere)

| Question             | Answer                                                                                                                                                                                        |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| How far per card     | 35 px sideways, measured on the screen, the same on every size. Left is the next card, right the one before. One long swipe goes through several                                              |
| At the ends          | Stops on the first or last card. No wrapping, no bounce. Turning back responds after 35 px, however far past the end the finger went                                                          |
| Letting go           | The card you stopped on stays in front. No glide. It counts as a swipe, not a press, once the finger has moved 9 px                                                                           |
| Timing               | 380 ms per card, `cubic-bezier(.3,.85,.3,1)`, names fade in 250 ms. A quick swipe doesn't wait for a card to settle                                                                           |
| Mouse                | Press and drag, the same distances. Or press a strip to bring that card straight to the front                                                                                                 |
| Keyboard, controller | The arrows or stick thumb through it: each step brings that card forward, with no Select. Past the last card the ring goes on to the next group. Select fans the stack out, Escape or B folds |
| A stack in a fan     | Once fanned out, a swipe scrolls the fan if it is too wide, and otherwise does nothing                                                                                                        |

## Timing

| What                                                                      | Lasts  | Easing                                                            |
| ------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------- |
| Fanning out, folding back, coming to the front, the other groups resizing | 380 ms | `cubic-bezier(.3,.85,.3,1)`. Every card moves at once, no stagger |
| Fades during it                                                           | 250 ms | same                                                              |
| Attachments coming out from under a minion, and going back under it       | 380 ms | same                                                              |
| The sheet sliding up                                                      | 260 ms | `cubic-bezier(.2,.8,.3,1)`                                        |
| A card opening large                                                      | 240 ms | `cubic-bezier(.2,.9,.3,1)`, dark backdrop fades in over 160 ms    |

Under a finger there is no easing. With reduced motion everything jumps to its place. Sound: `stack-fan` when a group fans out and when the
sheet opens. Frames for each: `animations.md`, [thumbing](animations.md#stack-thumb), [fanning out](animations.md#stack-fan),
[attachments](animations.md#attachments-fan).

Two traps from building the drawing: turn off text and image selection on the table, or dragging with a mouse marks the mat blue; and send
attachments back under their minion when folding, not to the discard pile.

## Where to look

| What                       | Playmat                                                                                | Face-off                                                        |
| -------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Video, desktop             | [fan-playmat-desktop](videos/fan-playmat-desktop.mp4)                                  | same as the tablet one                                          |
| Video, tablet sideways     | [fan-playmat-tablet](videos/fan-playmat-tablet.mp4)                                    | [fan-face-off-tablet](videos/fan-face-off-tablet.mp4)           |
| Video, tablet upright      | [fan-playmat-tablet-upright](videos/fan-playmat-tablet-upright.mp4)                    | same as the phone one                                           |
| Video, phone               | [crowded-phone-mix](videos/crowded-phone-mix.mp4), older: its rows still scroll        | [fan-face-off-phone](videos/fan-face-off-phone.mp4)             |
| Pictures                   | [screens/fan](screens/fan/): `Playmat-fan-<size>--<game>.webp`                         | [screens/fan](screens/fan/): `Faceoff-fan-<size>--<game>.webp`  |
| Pictures with a group open | the same names, ending in `-schemes`, `-minions`, `-attached`, `-upgrades` or `-sheet` | the same                                                        |
| Playing one directly       | `prototypes/fan.html?layout=Playmat&size=tablet&game=zola&do=mut`                      | `prototypes/fan.html?layout=Faceoff&size=phone&game=wide&do=s1` |

Sizes: `desktop`, `tablet` (sideways), `tablet-tall` (upright), `phone`, `se`. An upright tablet is the phone's table drawn 1.35 times as large.

## The sheet, and copies that stack

The stress test, `prototypes/play.html?board=<layout>-stress-<size>&do=way:both`, still stands for these: copies of a card stack as "x2", the
Ready only switch, using a card from the sheet, and the sheet that opens by itself when a forced choice is out of sight. The rules are in
`build-notes.md`, "A very full play area". Cards across in its sheet: 10 on Playmat desktop and a sideways tablet, 6 on Face-off there, 6 on an upright
tablet, 3 on phones. Using a card: 2,120 ms, see `animations.md`, "An upgrade is used from a stack".

## Which drawing wins

| Older drawing                                              | What still counts                                          | What this page replaces                                                                  |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| "Crowded phone", Mix (`prototypes/static/Mix-pile-*.html`) | The look of tiles, stacks and fans, the timing, thumbing   | Rows of schemes and minions that scroll. A heading that fans out: it opens the sheet now |
| "A very full play area" (`play.html?board=…-stress-…`)     | Copies stack, the sheet, Ready only, forced choices        | Upgrades and Supports as one tile that only opens the sheet. Rows that scroll sideways   |
| "More on the table", tab Attached (`…-more-…`)             | "+1" on the card's corner, and the tuck behind the villain | The tray at the bottom on phones: attachments fan out beside their card instead          |
| "Stacks" and "Rows" for phones                             | Nothing                                                    | Everything. Don't build them                                                             |

## Older still pictures of a crowded table (agreed, no presses)

4 minions, 3 side schemes, 3 allies, 9 upgrades and supports: `screens/playmatplay/Playmat-play-crowd-desktop.webp`, `-pixel.webp`, `-se.webp` and
`screens/faceoffplay/Faceoff-play-crowd-desktop.webp`, `-pixel.webp`, `-se.webp`. Canvas pages "Playmat: in play" and "Face-off: in play". On
desktop, 3 or more minions become picture tiles, two across on Playmat and one row on Face-off. Side schemes become a column on Playmat and a
row on Face-off.

## Not drawn

- More than 6 minions, 5 schemes or 7 upgrades in the fan-out drawing. The rule for more: the same steps, and a fan too wide for its place scrolls.
- Several villains, extra decks and teammates together with a fanned group.
- An ally with attachments. Do what a minion does.
- Couch mode. It uses the desktop rules at its own scale.
