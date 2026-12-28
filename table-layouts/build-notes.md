# Build notes for the new table layouts (#659)

The decisions behind the drawings, collected for the people building them. December 27, 2026. All 14 proposals in [the parity list](parity-list.md) are approved.

## The owner's requirements

- Don't copy other apps outright. The Playmat rolls out animated. Keep the comic book look.
- Villain phase is step by step and in the player's control, with room for heroes and allies to defend, interrupt and decide. Desktop: a side panel that slides in, close to today's. A collapsed dock was rejected there. Tablet: side panel sideways, dock upright. Phones: dock.
- Attack, thwart and event cards animate to their target. Encounter, boost and villain card draw spotlights stay.
- Show campaigns, hero and villain banter (in and out of campaigns), the Inspect sheet with rules help, and the log.
- Path to the view settings: button at the top of the table, a "Table view" row in the Pause menu, and Settings > Display.
- All new views work completely by keyboard and controller, like today's table. Proposed in this folder, not separately approved: Shift+V (right hand Shift+/), controller LT+View for Table view, and Select to open a stack.
- Parity: today's features exist because the community asked. Lose none. Ask the owner about anything that can't carry over.
- STRESS TEST (the owner, 2026-12-27): every Iron Man upgrade, every support and many allies in play at once must stay readable and usable in both new layouts, on every screen size.
- Build both layouts; Classic stays and is the default. Each new layout must be easy to rip out.
- Schemes sit on the left unless the player chooses the right (see the last section). Don't shrink cards until they are unreadable.
- Phones: scheme threat, villain health and engaged minions always show; every zone at once, no tabs; crowded phones use Mix. The hero must stand out from allies (cream frame, full picture, slanted name plate).
- Keep faces in frame in cropped art (optional focus.json per hero or scenario).

## Layouts

- Playmat: cards lie on a villain mat and a hero mat; teammates are rolled-up mats. 8 mats, including "Quiet" (no picture). Players can use their own picture, and unlock mats by playing.
- Face-off: hero on one side, villain on the other, field between.
- Switching (step 3): old table fades in 260 ms; Playmat rolls out then deals (about 1.5 s); Face-off sides slide in (about 1.4 s); Classic rises in (0.6 s). Picking again skips ahead. Reduced motion plays only the fade. Every change of layout uses it.
- A stack under a heading doesn't repeat the count.

## Special cases (all drawn in this folder)

- Table setup (mats, decks, mulligan) is its own animated scene. The first player token is the game's existing three exclamation points token.
- Form changes are animated for every hero with several forms (Ant-Man, Spectrum, Vision).
- Extra decks (Elektra, Strange, Storm, Hercules, Daredevil) sit beside the hero. Deadpool's Tic-Tac-Toe and Rock Paper Scissors keep today's scenes.
- Hand notes ("Not an action", "Wrong form") carry over, with an off switch.
- Campaign pieces fall into ten kinds, each with one place in both layouts: parity list, "What each campaign adds". One example of each kind is drawn.
- Many villains: the active one large, the rest as numbered tiles.
- Phone sideways: villain mat and schemes left, hero right.
- Not drawn: Epic and Competitive. Lessons need no drawing: they keep today's look and ask the layout where things are.
- Online extras are drawn ("Playing online and replays"). This replaces the approved slim row under the top bar. Approved by the owner 2026-12-27:
  - Desktop: a question or notice takes the log's place in the top bar, with its buttons. Chat (unread count) and the number watching sit left of the log. Chat opens over the table; drag, close or pop out.
  - Phones: questions cover the teammate tags until answered, Chat stays beside them, and chat is a sheet from the bottom. Share and Export for replays go in the menu.
  - Whose turn: top bar says "Ava's turn", that teammate's tag gets a gold ring, End turn becomes a gray Waiting.
  - Replay buttons sit where the action buttons were. Letters typed in chat must not trigger game shortcuts.

## A very full play area (the owner's stress test, drawn 2026-12-27)

Page "A very full play area: press to play", both layouts at desktop, tablet sideways, tablet upright, phone and iPhone SE.
Test case: Iron Man, 25 cards in play. Allies 4: War Machine, Hawkeye, Vision, Mockingbird. Upgrades 14: Arc Reactor, Mark V Armor, Mark V Helmet, 2 Powered Gauntlets, 2 Rocket Boots, Endurance, 3 Tenacity, Enhanced Physique, Down Time, Deft Focus. Supports 7: Pepper Potts, Stark Tower, The Triskelion, Avengers Tower, Avengers Mansion, Helicarrier, Quincarrier. Also test it against 4 minions and 3 side schemes, and the 13-card case from issue 119.

> [!WARNING]
> **Turned down by the owner on December 27, 2026. Don't build this version.** Follow the original "Mix"
> ([phone](prototypes/static/Mix-pile-pixel.html), [iPhone SE](prototypes/static/Mix-pile-se.html)). What to follow, what had changed and what is left
> to draw: [REDRAW-CROWDED-GROUPS.md](REDRAW-CROWDED-GROUPS.md).

(Turned down, see the warning) **Changed on 2026-12-27, at the owner's ask:** every group now fans out in place on every size, and only its heading opens the sheet. On phones a group
of more than 6 opens the sheet. [crowded-areas.md](crowded-areas.md) has the rules and wins over the list below where they differ, which is
marked. Play it: `prototypes/fan.html`.

- The hero, villain, schemes, minions and hand keep their size and place, however full the play area is. (Changed: while a group is fanned out, the others shrink to make room. Threat, the villain's health and engaged minions stay in sight.)
- Order in which things give way: (1) one row of full-size cards while they fit; (2) copies of the same card stack; (3) two rows, Allies and Supports above, Upgrades below; (4) the row scrolls sideways (changed: it becomes a stack you can thumb through). Cards never go under 120 px tall for Playmat's full cards, or about 90 px for Face-off's picture tiles.
- Each group has a heading with how many cards and how many are ready. Count cards, not stacks. Pressing it opens every card you have in play, large, scrolling up and down, with a Ready only switch.
- (Changed: rows stack instead of scrolling. This is only for a fan that is too wide.) A scrolling row says at each end how many cards are out of sight and how many of those are ready. That label is a button that scrolls one page. Keyboard and controller focus scrolls the row by itself.
- A stack with some copies used says "1 ready". Pressing the stack uses a ready copy. Every copy is listed separately on the sheet.
- The sheet covers only your own half: the villain, schemes and minions stay in view on Playmat, and both big portraits and health bars on Face-off. On Face-off phones it covers the minions while open. Choosing a card that needs a target closes the sheet first.
- When the game makes you choose one of your cards (Caught Off Guard) and any choice is out of sight, the sheet opens by itself with only the allowed cards. "See the table" puts it away and leaves a Choose button.
- Before a card out of sight is used or changed by the game, scroll its row to it, so animations never start from an empty spot (not drawn, but needed).
- Phones and upright tablets (steps 5 and 7): allies stay out as tiles (2 by 2 on Face-off). Upgrades and Supports are one tile each, showing a small picture of every card, dark once exhausted, plus the counts. A gold edge means something inside can be used now. Pressing opens the sheet: 3 cards across on phones, 6 on tablets. (Changed: they are stacks like every other group, and pressing the front card fans them out, or opens the sheet above 6 cards on phones.)

## Sounds

Each animation has its own sounds, listed in [animations.md](animations.md). The names, and how to play, add and change one, are in
`packages/client/src/view/animation-sounds.ts` and `packages/client/src/audio/sfx/README.md`.

- Call a sound from the step it belongs to, never from a timer of your own, and stop it when the animation is skipped.
- `scenes/board.ts` already plays `basic-attack`, `basic-thwart` and `card-played` as soon as a command lands. An animation that times
  its own hit must take that over, or the hit is heard twice.

## Schemes on the left or right (Playmat only, drawn 2026-12-27; agreed by the owner the same day, default Left)

From player feedback. Page "Schemes on the left or right: press to play". Pictures: [screens/side](screens/side/).

- A per-layout option of Playmat, "Main and side schemes: Left / Right", in the Table view panel under "Roll out at the start of a game", and in Settings > Display. Default: Left (agreed). Classic and Face-off don't show it.
- Right mirrors the villain's mat only: encounter deck and used pile, minions, villain, side schemes, main scheme in the outer corner. The hero's mat, the hand and the buttons never move.
- Mirror each BLOCK's place, not the order inside it. Minions, the other villains (numbered in the order they act) and environments still read left to right. Attached cards still peek out on the villain's LEFT, because their titles are on their left edge, so the villain moves right by the width of the peek.
- Notes such as "+1 threat each round" stay under their scheme, lined up with its left edge.
- Same rule at every size and with the villain phase panel open. The panel always comes from the right; the schemes then sit beside it. On phones the villain's picture and the encounter piles go left and the schemes go right.
- The option applies straight away, also in the middle of a game or villain phase: each card slides to its new place in about 0.46 s. No slide with reduced motion.
- Anything that aims at a card (attacks, card spotlights, target rings, lesson rings, the setup deal) must read the card's current place, never a fixed side.
- Checked in the drawing at five sizes with 1, 2, 4 and 6 villains and a very full play area: nothing overlaps or leaves the mat. The villain phase panel was checked with one villain only.

## Drag to attack and thwart (desktop and tablets, drawn and agreed 2026-12-27)

From [issue 1341](https://github.com/quincarter/marvel-champions-digital-game/issues/1341). Pictures: [screens/drag](screens/drag/). Try it: `prototypes/play.html?board=Playmat-drag-desktop`
and `Faceoff-drag-desktop`, also `-tablet` and `-tablet-tall`.

**It is one more way, never a replacement.** The Attack and Thwart buttons, clicking a card, Inspect, picking a target with a click, keyboard
and controller all stay exactly as they are. Phones don't get it, upright or sideways: they keep pressing. Couch mode does get it, with a mouse.

What the player does:

- Press your hero or one of your allies and move 12 px. The table dims. Enemies you can attack get a red ring, schemes you can thwart a blue one.
- An arrow follows the pointer: white in the air, red on an enemy, blue on a scheme. It snaps to the target. The target decides the action: enemy = attack, scheme = thwart. There is no menu.
- A label above the target says what will happen: "Attack Sandman / Removes Tough, no damage", "Thwart Breakin' & Takin' / 3 to 1 threat / Jessica Jones takes 1". It sits above, so a finger never covers it.
- A target you can't choose has no ring. Over it, the arrow turns gray with a no-entry sign and the label says why: "Can't attack Rhino / Hydra Mercenary has Guard".
- Let go on a ringed target to do it. Let go anywhere else, press Escape, or put down a second finger to cancel. Cancelling costs nothing.

Rules for the build:

- Only the basic attack and thwart, of the hero in hero form and of allies you control, on your turn, while nothing else is being decided. Not for events, defending, recovering, alter-ego or a teammate's cards.
- Dragging an exhausted character shakes it and says "Black Cat is exhausted".
- Which targets are allowed, the reason one is not, and the words in the label come from the same place as today: the engine's legal actions and `view/targeting-panel.ts`. Never work out Guard, Crisis or damage in the drag code.
- After the drop, carry on exactly where today's flow is once a target is picked: "Thwart with?", a discard, a cost or a payment still ask when they have to. Undo covers a slip.
- Keep today's gestures. A press without moving is a click. Holding still for 420 ms shows the card. In a row that scrolls, sideways scrolls and up or down starts the arrow (`dragAxisOf`).
- A card attached to the villain counts as the villain. With many villains, each one is its own target.
- Read where cards are at the moment of the drag: the schemes can be on the right, rows scroll, and stacks fold.
- The table is drawn again while a finger is down. Keep the drag, and the arrow, outside the zones, and cancel it if the hero, ally or target is gone.
- On Face-off the whole hero side starts the drag, and the whole villain side is the villain. The buttons on them stay buttons.
- Turn the pointer's place into table coordinates the way the rest of the table does. Couch mode and a fixed resolution scale the whole game.
- After the drop the hit starts at once, without the aim line that a button press gets, because the arrow has already shown it. Times are in [animations.md](animations.md#drag-attack).

**Keyboard and controller:** nothing changes. Press Attack or Thwart, move between targets, Select. The same arrow and label follow the focus ring,
so everyone sees the same information. That arrow is new for those players too.

There is no setting to turn dragging off for now.

Tests worth having: a drop on each kind of target, a barred target, a drop on nothing, Escape, an exhausted character, a hold, a plain click, a
sideways swipe in a scrolling row with allies in it (it must scroll and never attack), touch on both tablet sizes, no drag on phones, and the same turn by keyboard and by controller.

## Couch mode (drawn and agreed 2026-12-27)

The owner: couch mode must stay intact and scale on the new layouts. Pictures: [screens/couch](screens/couch/).

Couch mode (Settings > Display, 125% to 300%) lays the game out in a smaller space and scales that up, so everything gets bigger. The space is never
narrower than 768 or shorter than 500, which keeps it off the phone layout. On a 1920 x 1080 TV:

| Couch mode | The layout gets | What to draw                                                               |
| ---------- | --------------- | -------------------------------------------------------------------------- |
| 125%       | 1536 x 864      | The desktop drawing                                                        |
| 150%       | 1280 x 720      | The desktop drawing, with full cards. The villain phase stays a side panel |
| 175%       | 1097 x 617      | The tablet sideways drawing                                                |
| 200%       | 960 x 540       | The short table, below                                                     |

The setting doesn't offer 250% and 300% on that screen, because they would go below the limit (`couchFactorFits`). A saved choice that is too big for the window is lowered
to it, so the smallest table is about 889 x 500. On a TV that reports 3840 x 2160, 300% is 1280 x 720.

**The short table (laid out under 600 high, and not a phone).** Shrinking the desktop drawing into this height would undo couch mode: the letters grow and the
cards shrink again. So it uses the arrangement drawn for phones held sideways, with more room:

- Playmat: the two mats stand side by side, the villain's left and yours right (or the other way round with schemes on the right). The hero and the villain are full cards, everything else is a picture tile.
- Face-off: the same two sides, schemes in one low row, tiles in two rows between them.
- Upgrades and Supports become one tile each when they no longer fit, as on phones. Pressing one opens the sheet. Allies, minions and schemes always stay out.
- The villain phase uses the short dock along the foot, as on an upright tablet, because a side panel would take a third of the width. This is only for the short table: anywhere taller, desktop keeps the side panel. The step, the question, every answer and the cards you can use now are in it. Everyone who can defend is ringed on the table.
- It is still a table with a controller or a mouse: hover, button hints, focus rings and the tablet's rules stay. Only the placing is shared with the sideways phone. No tabs.

Rules for the build:

- Choose the arrangement from the laid-out size, never from `window.innerWidth`, `innerHeight` or the device. The short table is about height, so a low desktop window gets it too.
- Anything drawn outside the canvas (Table view, Inspect, sheets, chat, menus) scales by the same amount and fits an 889 x 500 screen, scrolling inside itself if it has to.
- Pointer, hover, drag, focus rings, flying cards and speech bubbles use laid-out coordinates. An animation moves by a share of the distance or the card's size, not by a fixed number of real pixels.
- Nothing may be cut off at the bottom: the hand, End turn and the dock are what players lose first on a low screen.
- Changing couch mode in the middle of a game lays the table out again at once. That is a new size, not a change of layout, so nothing rolls out again.
- Playmats and Face-off's portraits are drawn large here: use the picture that is sharp at the real size, not at the laid-out size.

Check, for both layouts and Classic: 125, 150, 175 and 200% at 1920 x 1080, 300% at 3840 x 2160, and a saved 300% on 1920 x 1080 (about 889 x 500). At each: an ordinary turn, the Iron Man stress test, the villain phase with a
defender to choose, three or more villains, four players, the Table view panel, Inspect, and a whole turn by controller only.
