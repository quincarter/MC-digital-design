# START HERE: redrawing the crowded groups

Written December 27, 2026, for someone with no history of this work. Read this page before touching anything about stacks, fanning out or
crowded tables, in this repo or in the game.

## The decision

**The owner approved "Mix" and turned down the newer fan-out page** (`prototypes/fan.html`). Their words, with a recording of Mix:

> This is more what I was thinking. We had this previously. Not sure why it got changed. The fan out was more of an expand view and swiping
> through the cards looked better

| Follow this                                                                                                                                    | Do NOT follow this                                                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [Mix on a phone](prototypes/static/Mix-pile-pixel.html), [Mix on iPhone SE](prototypes/static/Mix-pile-se.html): playable, open them from disk | `prototypes/fan.html`, `prototypes/fan.js`                                                                                 |
| [The owner's recording of Mix](videos/mix-approved-by-owner.mp4)                                                                               | `videos/fan-*.mp4`, `screens/fan/`                                                                                         |
| [The swipe](animations/mix-approved-swipe.webp) and [the opening](animations/mix-approved-opening.webp), as still frames from that recording   | `animations/stack-fan-playmat-*`, `stack-fan-face-off-*`, `attachments-fan-*`, `stack-thumb-playmat-tablet`                |
| The "Mix" section of this page                                                                                                                 | Any rule elsewhere saying a heading opens the sheet, more than 6 cards open the sheet, or minions become a stack on phones |

- **Phones: Mix is finished.** Build it exactly. Do not draw a new version of it.
- **Tablets both ways, desktop, and Face-off at every size: not drawn yet** in Mix's style. That is the work left, below.
- Design PR 5 must not be merged until that is done and the owner has seen it.

## Mix, exactly

![Swiping through a closed stack](animations/mix-approved-swipe.webp)

![Opening a stack](animations/mix-approved-opening.webp)

**A closed stack.** The front card is a large **picture tile**: the card's art, cropped, with its name at the bottom. It is not the printed card with
its text box. The other cards are narrow strips of their own art beside it, 12 to 26 px wide (38 to 56 px where a strip carries a health or
threat number), 3 px lower at the top and tucked 12 px under their neighbor. The heading says how many there are.

**Swiping it.** 35 px of sideways movement brings the next card to the front. The wide place moves along the stack: the new card's picture widens out
of its strip while the old one narrows into a strip, and the name slides and fades in. The stack's own width never changes and nothing else on
the table moves. 380 ms, `cubic-bezier(.3,.85,.3,1)`, 250 ms for fades. No Select or press needed, no glide, no wrapping at the ends.

**Opening it: an expand view.** Press the front card, or the heading.

1. The group leaves its place and gets **a row of its own, the full width of the mat**, directly under the row it was in.
2. Its cards are **whole printed cards, as large as the row allows**, side by side, each covering a little of the next. Row height: 196 px on Pixel (150 for
   sideways cards), 142 on SE (116).
3. The front card stands 8 px higher and straight. The others tilt by up to a few degrees.
4. The groups that shared its old row stay there as **a row of small tiles side by side**, not as a stack.
5. **Every other row stays in sight and shrinks.** Nothing is covered, nothing goes away, no sheet slides up.
6. The heading stays at the left, with a white **Close** at the right end of the same line.
7. Everything moves at once in the same 380 ms. Close plays it backwards. Opening another group folds this one.

**The rest at rest.** Side schemes: small tiles side by side, always with their threat. Minions: a row of tiles that **scrolls sideways**, with an amber
"2 more, 2 attack" at the end when some are out of sight. Environments, upgrades and supports: tiles while each is 58 px or wider, then a stack.
Allies: tiles while 70 px or wider. The villain's attachments: always a stack beside the villain.

**By itself.** Paying opens the upgrades. Attacking makes the minions' row 1.35 times as tall, thwarting the side schemes', defending the allies'.

**One thing in the recording is older than the current drawing:** the white "x4" on a stack. A player pointed out that it repeats the
heading, so Mix no longer shows it on stacks under a heading. The recording also predates the hero's cream frame and slanted name.
Keep the repo's version of Mix for both.

## What the turned-down page had changed

It was drawn to reach tablets and desktop, and drifted from Mix while doing so. Do not repeat these:

| Part                        | Mix                                                    | The turned-down page                                                                                          |
| --------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| Front of a closed stack     | A picture tile with a name                             | On tablet sideways and desktop: the printed card, so the swipe jumped between a picture strip and a text card |
| The hero's cards, wide      | A stack to swipe through                               | Rows of tiny whole cards, so nothing to swipe or open                                                         |
| Opening, wide               | Its own full-width row, neighbors as a row of tiles    | The group grew where it lay and squeezed its neighbors beside it                                              |
| Size of opened cards        | As large as the row allows                             | Made narrower to show more of each, so 7 cards were small                                                     |
| Heading                     | Opens the group the same way                           | Opened a sheet                                                                                                |
| More than 6 cards on phones | Opens the same way. A fan too wide for the row scrolls | Opened a sheet                                                                                                |
| Minions on phones           | A row that scrolls, "2 more, 2 attack"                 | Smaller tiles or a stack                                                                                      |

The time, easing and swipe distance were the same. The look and the place were what changed.

## What is left to draw, in this order

Do one step, look at it beside Mix, commit, push, then do the next. Show the owner the first tablet one before doing the rest.

1. **Tablet upright, Playmat (820 x 1180).** Mix as it is, laid out at 607 x 874 and shown at 1.35 zoom. No new layout. Divide the
   swipe distance by the zoom so it stays 35 px on the screen.
2. **Tablet sideways, Playmat (1180 x 820).** The rows below.
3. **Desktop, Playmat (1440 x 900).** The same rows.
4. **Face-off, tablet sideways and desktop.** The rows below, between the two portraits.
5. **Face-off, phones and tablet upright.** The two portraits stay on top. Under them, Mix's rows at full width.
6. **Attachments on a minion**, every size: an amber "+2" on the minion opens the same expand view, holding the minion and its attachments.
7. Replace `prototypes/fan.html`, the playable page at https://claude.ai/artifact/9cNYHg2c4diReUUxVAriFB , the pictures in `screens/fan/`, the
   videos, the strips, `crowded-areas.md`, `animations.md`, the note in `build-notes.md` and the description of PR 5. Then remove the warnings.

### Rows for the wide sizes (a proposal, not seen by the owner)

"Tiles" means side by side. A group is tiles while each is at least 0.62 times as wide as it is tall, and otherwise a closed Mix stack.

| Size           | Nothing open                                                                                                                                                                                                    | A villain group open                                                                                                                              | One of your groups open                                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Playmat, wide  | Villain's mat: main scheme with the side schemes under it, then the villain, then the minions, with attachments and environments under them. Your mat: hero, then allies, upgrades and supports in one tall row | Villain's mat becomes two rows. Top: main scheme, side schemes, other groups and the villain as short tiles. Under it: the open group, full width | Your mat grows. The hero stays at the left. Top: your other two groups as short tiles. Under it: the open group, full width beside the hero |
| Face-off, wide | Three rows between the portraits: schemes; attachments, minions, environments; allies, upgrades, supports                                                                                                       | The open group gets its own row under the row it was in. The others shrink                                                                        | The same                                                                                                                                    |

Always in sight, whatever is open: the threat on every scheme, the villain's health, and the health of every engaged minion (or the
"2 more, 2 attack" button where their row scrolls).

### How to build the drawings

- Mix's code is the `Pile` class inside `prototypes/static/Mix-pile-pixel.html` (`mountPile`). `rows()` says which groups share a row, `place()` turns
  rows into sizes, `put()` draws one group as tiles, a scrolling row, a stack or a fan. Extend it. **Don't change `put()`'s stack and fan
  parts**: they are the look the owner likes.
- `prototypes/fan.js` starts with a copy of `Pile`; its `Fan` class is the turned-down part. Its game data is worth keeping: Project
  Wideawake's opening, and a late Zola game with five schemes, 6 minions with attachments, 7 upgrades and 5 supports. So are the Face-off
  portraits (`side` form in `one()`).
- Test games: Mix's own Normal, Busy and Packed, plus those two.
- Every size works with a mouse, touch, keyboard and controller. Arrow keys move along a stack, Select opens it, Escape or B closes it.

### Check before showing it

- [ ] Put a frame of the closed stack, the swipe at half way, and the open group beside the same frames of Mix. They look like the same design
- [ ] On every size there is at least one stack to swipe with 3 or more cards in it
- [ ] An open group has its own row, whole cards and Close at the right. The other rows are all still there
- [ ] No sheet opens from a stack or a heading
- [ ] Phone files are unchanged: `git diff main -- table-layouts/prototypes/static/Mix-pile-*.html` shows only `user-select: none`
- [ ] Videos of the swipe and the opening are in the pull request

## For the builders of the game

- Phones: build Mix now. Nothing about it is waiting.
- Tablets, desktop and Face-off: the closed stack, the swipe and the expand view above are decided. Where each row goes on those sizes is
  the proposal in the table, so keep it easy to change.
- The sheet you already have stays for one case only: the game makes the player choose one of their cards and a choice is out of sight.
