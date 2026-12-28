# Crowded areas: what is drawn, where, and what a press does

For the builders of the Playmat and Face-off layouts. Checked on December 27, 2026 by running the prototypes and reading their code.
Paths are in [MC-digital-design](https://github.com/quincarter/MC-digital-design), under `table-layouts/`. The canvas is
https://claude.ai/artifact/PuLPLwFgpHgTqqSmHEYuPf ; the page names below are the pages on it.

## The short answer

- **Fanning out in place is drawn for phones only** (Pixel 412 x 924 and iPhone SE 375 x 667), and only in the Playmat arrangement.
- **Tablets and desktop are drawn differently:** copies of a card stack, rows scroll sideways, and a group's heading opens every card large in a
  sheet. No drawing fans a group out in place at those sizes.
- **Two drawings disagree about upgrades and supports on phones.** "Mix" fans them out in place. "A very full play area", drawn later, opens
  them in the sheet instead. Mix is agreed by the owner; the other page has no word back. Nobody has settled when each applies.
- **The fan-out in place and thumbing through a closed stack** are now in `animations.md` too.
- **Being drawn now:** the fan-out in place, with thumbing, on tablets both ways, desktop and Face-off.

## 1. Phones: "Mix" (agreed)

Canvas page: "Crowded phone: stacks, fans, scrolling". Build only the files that start with `Mix`. `Stacks-*` and `Rows-*` are replaced.

| File                                                    | Size  | Shows                                                        |
| ------------------------------------------------------- | ----- | ------------------------------------------------------------ |
| `prototypes/static/Mix-pile-pixel.html`                 | Pixel | **Playable.** Start here                                     |
| `prototypes/static/Mix-pile-se.html`                    | SE    | **Playable**                                                 |
| `videos/crowded-phone-mix.mp4`                          | Phone | 45 s recording                                               |
| `screens/crowd/Mix-flow-1.webp`                         | Pixel | At rest                                                      |
| `screens/crowd/Mix-flow-2.webp`                         | Pixel | A stack pressed: its cards fanned out in place               |
| `screens/crowd/Mix-flow-3.webp`                         | Pixel | Attack: every minion glows, their row grows                  |
| `screens/crowd/Mix-flow-4.webp`                         | Pixel | Paying: the upgrades fan out by themselves                   |
| `screens/crowd/Mix-flow-5.webp`                         | Pixel | 7 minions: the row scrolls, with "2 more, 2 attack"          |
| `screens/crowd/Mix-flow-6.webp`, `Mix-flow-7.webp`      | Pixel | Project Wideawake: 4 side schemes, and thwarting past Crisis |
| `screens/crowd/Mix-pile-pixel.webp`, `Mix-pile-se.webp` | Both  | The playable ones at rest                                    |

**Which groups do what**

| Group                            | At rest                                            | When it doesn't fit                                                                         |
| -------------------------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Side schemes, minions            | Always out, one tile each                          | The row scrolls sideways (tiles under 64 px wide for schemes, 70 for minions). Never stacks |
| The villain's attachments        | Always a stack beside the villain, with a count    | Same                                                                                        |
| Environments, upgrades, supports | Side by side while each tile is 58 px wide or more | One stack: the front card, a strip of each other card, and a count                          |
| Allies                           | Side by side while each is 70 px wide or more      | One stack                                                                                   |
| Main scheme, villain, hero       | Always out                                         | Never stacks or scrolls                                                                     |

**What a press does on your turn**

| Press                                            | Result                                                                                                                                                        |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The front card of a stack                        | Fans out in place: the group gets its own row of full cards (127 x 182 on Pixel, 89 x 128 on SE) and every other row shrinks to make room. Nothing is covered |
| A strip in a stack (a card behind the front one) | That card comes to the front. The stack stays closed                                                                                                          |
| A stack's heading                                | Fans out in place, the same                                                                                                                                   |
| In a fan: a card that isn't in front             | Comes to the front of the fan                                                                                                                                 |
| In a fan: the front card                         | Opens large, to read                                                                                                                                          |
| In a fan: the heading ("Close")                  | Folds back                                                                                                                                                    |
| Another stack while one is open                  | The first folds back as the second fans out. Only one is ever open                                                                                            |
| A side scheme, minion or ally tile               | Opens large, to read                                                                                                                                          |
| The heading of a row with tiles out of sight     | Scrolls on by 70% of the screen's width                                                                                                                       |
| The minions' heading while all of them fit       | Fans the minions out in place (works on Pixel, does nothing on SE)                                                                                            |
| A sideways swipe                                 | On a scrolling row or a wide fan: scrolls with the finger and glides on. On a closed stack: brings the next card to the front, every 34 px                    |

### Thumbing through a stack without opening it (the owner likes this one: keep it everywhere)

Swipe sideways on a closed stack and its cards come to the front one by one, without fanning it out. It must be in every size of both layouts.

| Question             | Answer                                                                                                                                                                                               |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Which prototype      | `prototypes/static/Mix-pile-pixel.html` and `Mix-pile-se.html`: swipe on the upgrades, supports, environments or the villain's attachments                                                           |
| How far per card     | 35 px sideways, the same on every size. Left is the next card, right the one before. One long swipe goes through several                                                                             |
| At the ends          | Stops on the first or last card. No wrapping, no bounce. Turning back responds after 35 px, however far past the end the finger went                                                                 |
| Letting go           | The card you stopped on stays in front. No glide. It counts as a swipe, not a press, once the finger has moved 9 px                                                                                  |
| Timing               | 380 ms per card, `cubic-bezier(.3,.85,.3,1)`, names fade in 250 ms. A quick swipe doesn't wait for a card to settle                                                                                  |
| Mouse                | Press and drag, the same distances. Or press a strip to bring that card straight to the front                                                                                                        |
| Keyboard, controller | The arrows or stick move the ring from strip to strip, and Select brings that card to the front. Past the last strip the ring goes on to the next group. Select on the front card fans the stack out |
| A stack in a fan     | Once fanned out, a swipe scrolls the fan if it is too wide, and otherwise does nothing                                                                                                               |

Frames and the timing table: `animations.md`, "Thumb through a closed stack".

**By itself:** paying fans the upgrades out, and folds them back after. Attacking makes the minions' row 1.35 times as tall, thwarting the
side schemes' and defending the allies'. While choosing, pressing a glowing card picks it and doesn't open it.

**Timing**

| What                                                          | Lasts  | Easing                                                            |
| ------------------------------------------------------------- | ------ | ----------------------------------------------------------------- |
| Fanning out, folding back, coming to the front, rows resizing | 380 ms | `cubic-bezier(.3,.85,.3,1)`. Every card moves at once, no stagger |
| Fades during it                                               | 250 ms | same                                                              |
| A card opening large                                          | 240 ms | `cubic-bezier(.2,.9,.3,1)`, dark backdrop fades in over 160 ms    |

Under a finger there is no easing. With reduced motion everything jumps to its place. No sound is chosen for this one; `stack-fan` exists and is
used when the sheet opens. Use it here too.

## 2. Every size: "A very full play area" (no word back from the owner)

Canvas page: "A very full play area: press to play". Your own cards only: the hero's allies, upgrades and supports.

Playable: `prototypes/play.html?board=<layout>-stress-<size>&do=way:both`, layout `Playmat` or `Faceoff`, size `desktop`, `tablet`
(sideways), `tablet-tall` (upright), `phone` or `se`. All ten exist. Tabs: `some` (13 cards), `every` (25), `both` (25 plus 4 minions and 3 side
schemes), `pick` (forced to choose).
Pictures: `screens/stress/<layout>-stress-<size>--<tab>.webp`, 40 of them, with the same names. No video.
Animation strips: `animations/sheet-opens-playmat.webp`, `-face-off.webp`, `-phone.webp`, `upgrade-used-playmat.webp`, `-face-off.webp`,
`row-choice-discarded-desktop.webp`.

| Press                                         | Desktop, tablet sideways                              | Tablet upright, phone, SE             |
| --------------------------------------------- | ----------------------------------------------------- | ------------------------------------- |
| A group's heading ("Upgrades 14, 11 ready")   | Opens the sheet with every card large, at that group  | No headings: each group is one tile   |
| The Upgrades or Supports tile                 | Not used                                              | Opens the sheet                       |
| A stack of copies ("x2") that can be used now | Uses a ready copy. It doesn't fan out                 | Not on the table: use it in the sheet |
| A stack that can't be used now                | Nothing drawn                                         | As above                              |
| "2 more, 1 ready" at the end of a row         | Scrolls the row by 80% of what is showing             | Not used                              |
| In the sheet: a gold card                     | Uses it. If it needs a target, the sheet closes first | Same                                  |
| In the sheet: Ready only                      | Hides exhausted cards                                 | Same                                  |
| In the sheet: Close, or outside it            | The sheet goes away at once                           | Same                                  |

The sheet slides up in 260 ms, `cubic-bezier(.2,.8,.3,1)`, sound `stack-fan`. It covers only your own half. Cards across: 10 on Playmat desktop
and tablet sideways, 6 on Face-off there, 6 on an upright tablet, 3 on phones. Using a card: 2,120 ms, see `animations.md`, "An upgrade is used
from a stack". Rules: `build-notes.md`, "A very full play area".

## 3. Attachments on allies, minions and the villain

Canvas page: "More on the table", tab "Attached". Playable: `prototypes/play.html?board=<layout>-more-<size>&do=way:att`, sizes `desktop` and
`phone`. Pictures: `screens/more/<layout>-more-<size>--att.webp`, 4 of them.

| Size    | Drawn                                                                                                                                                                     | A press                                                                                                                                                                                              |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Desktop | The attached card is tucked behind, with its title showing. On Playmat the villain's are tucked at the villain's side; on Face-off they lie in a row, "Attached to Rhino" | Nothing special drawn. No fan                                                                                                                                                                        |
| Phone   | "+1" on the card's corner, gold edge                                                                                                                                      | The card and what is attached slide out of a stack in a tray at the bottom, 320 ms each, 40 ms apart, `cubic-bezier(.2,.8,.3,1)`. The tray scrolls sideways. Close, or a press outside, puts it away |

On phones the villain's own attachments are drawn as the stack in Mix (section 1) and as two tiles on the other pages.

## 4. Still pictures of a crowded table (agreed, no presses)

4 minions, 3 side schemes, 3 allies, 9 upgrades and supports: `screens/playmatplay/Playmat-play-crowd-desktop.webp`, `-pixel.webp`, `-se.webp` and
`screens/faceoffplay/Faceoff-play-crowd-desktop.webp`, `-pixel.webp`, `-se.webp`. Canvas pages "Playmat: in play" and "Face-off: in play". On
desktop, 3 or more minions become picture tiles, two across on Playmat and one row on Face-off. Side schemes become a column on Playmat and a
row on Face-off.

## Not drawn

- Fanning out in place on a tablet, either way up, or on desktop.
- Mix on Face-off. On its phones the crowded drawings show every card as a small tile, or the Upgrades and Supports tiles that open the sheet.
- Schemes, minions or the villain's attachments stacking, fanning or scrolling on a tablet or desktop.
- More than 4 minions on a tablet or desktop. On Playmat desktop a third row of two would not fit the mat.
- Attachments on a tablet, and several attachments on one ally or minion.
- When phones fan upgrades and supports out in place, and when they open the sheet.
