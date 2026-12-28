# Marvel Champions: Digital Edition, design files

Every design for the [Marvel Champions digital game](https://github.com/quincarter/marvel-champions-digital-game): pictures, playable
prototypes, animations and videos. Everything is a plain file. You need no design tool, no account and no internet connection.

This is a fan-made, non-commercial project. Marvel Champions, its card text, artwork and characters are the intellectual property of Fantasy
Flight Games and Marvel.

| Folder                                    | What it is                                                                                   | State                                      |
| ----------------------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [table-layouts/](table-layouts/README.md) | The new table layouts, **Playmat** and **Face-off** (December 2026), with all the animations | Being built now                            |
| [game-screens/](game-screens/README.md)   | The first designs of the whole game (September to October 2026): every screen, campaigns, guided mode, villain phase, statistics | Nearly all built. Kept as a reference |
| [room-server/](room-server/README.md)     | The admin panel for a self-hosted room server, and what its players see (December 2026)       | Built. Kept as a reference                 |

## Where to start

| Job                                                             | Go to                                                                                                                      |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Animations on the table                                         | [table-layouts/animations.md](table-layouts/animations.md): timing, easing, sounds and still frames, readable without video |
| The table in the Playmat or Face-off layout                     | [table-layouts/README.md](table-layouts/README.md), which has a list of what to look at for each job                       |
| The table in the Classic layout (today's table)                 | "The table" in [game-screens/README.md](game-screens/README.md)                                                            |
| Title, setup, heroes, decks, pause, victory, campaigns, lessons | [game-screens/README.md](game-screens/README.md)                                                                           |
| The room server's admin panel, joining a self-hosted room       | [room-server/README.md](room-server/README.md)                                                                             |
| Colors, type, borders, buttons                                  | [The components picture](game-screens/screens/components/01-components.webp)                                               |

## Which one is right when they disagree

1. **The game.** What the code does today wins over any drawing, unless the task is to make it match the drawing.
2. **`table-layouts/`**, for Playmat and Face-off. Each page there says if it is agreed, waiting for an answer, or replaced.
3. **`room-server/`**, for the room server's admin panel.
4. **`game-screens/`**, for everything else.

Paths that start with `packages/`, `docs/` or `art/` are in the
[game's repo](https://github.com/quincarter/marvel-champions-digital-game), not here.

## Adding to this repo

- Add pictures an agent can open (WebP or PNG), not only a link to a design tool. For an animation, also add still frames and a written
  timing table, as `table-layouts/animations.md` does.
- Add a line to the folder's README saying what the drawing is for and if it is agreed.
- Don't add screenshots of other people's apps, photos of playmats that are on sale, or screenshots of chats.
