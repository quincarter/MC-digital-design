# The room server screens

The admin panel for a room server that people host themselves, and what its players see in the game (December 2026,
[#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).

**State: agreed and built.** The panel is `packages/room-admin` in the game's repo, one element per page in its `src/views/`. It has moved on
since these were drawn, so where a page differs from its drawing, follow the code. The names, rooms and addresses are sample data.

**Look at the pictures in `screens/` first.** [screens/index.json](screens/index.json) lists them all with the canvas each one comes from.

## What to look at

| Job                                                                | Desktop                                                                                                      | Phone                                                                                                                 |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| Signing in, and choosing a password the first time                 | [01](screens/01-sign-in.webp), [02](screens/02-choose-a-password.webp)                                       | not drawn                                                                                                             |
| First-time setup: name, network, who can join, branding            | [03](screens/03-setup-1-name.webp), [04](screens/04-setup-2-network.webp), [05](screens/05-setup-3-who-can-join.webp), [06](screens/06-setup-4-branding.webp) | not drawn                                                            |
| Overview: what is going on right now                               | [07](screens/07-overview.webp)                                                                               | [16](screens/16-phone-overview.webp)                                                                                  |
| People: who is connected, who can join, blocked people             | [08](screens/08-people.webp)                                                                                 | [17](screens/17-phone-people.webp)                                                                                    |
| Rooms, and the rules for new rooms                                 | [09](screens/09-rooms.webp)                                                                                  | [18](screens/18-phone-rooms.webp)                                                                                     |
| One room: its people, chat and settings                            | [10](screens/10-room.webp)                                                                                   | [19](screens/19-phone-room.webp)                                                                                      |
| Removing someone from a room                                       | [11](screens/11-room-remove-someone.webp)                                                                    | [20](screens/20-phone-room-remove-someone.webp)                                                                       |
| Network: the public address, proxy and tunnel, Live now            | [12](screens/12-network.webp)                                                                                | from [More](screens/21-phone-more.webp), page not drawn                                                               |
| Content: stored rooms, backups, the welcome message, mods          | [13](screens/13-content.webp)                                                                                | from [More](screens/21-phone-more.webp), page not drawn                                                               |
| Admins: who can sign in, what each role can do, the admin log      | [14](screens/14-admins.webp)                                                                                 | from [More](screens/21-phone-more.webp), page not drawn                                                               |
| Server: updates, name, branding, details                           | [15](screens/15-server.webp)                                                                                 | from [More](screens/21-phone-more.webp), page not drawn                                                               |
| In the game: opening a join link, then joining                     | [22](screens/22-game-open-a-join-link.webp), [23](screens/23-game-join.webp)                                 | not drawn                                                                                                             |
| In the game: the lobby with the server's logo and background       | [24](screens/24-game-lobby-with-branding.webp)                                                               | not drawn                                                                                                             |

## Rules the drawings follow

- Every step of the first-time setup can be skipped and changed later.
- A setting that comes from an environment variable shows as locked, with a dashed border and the variable's name.
- A name is always required to join, whichever way of joining the owner picks.
- Branding shows in the lobby and on the admin sign-in page. The table stays as it is, and players can turn the branding off.
- The panel shows the command that updates the server. It never controls Docker.
- On a phone the bar at the bottom has Overview, People, Rooms and More. The other four pages are under More.

## What is in this folder

| Path          | What it is                                                                                                                            |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `screens/`    | One picture for each screen, at twice its size                                                                                        |
| `canvases/`   | The screens (`.dc.html`). They open in a browser straight from disk, and their buttons and links lead to each other. Start with `SignIn.dc.html` or `PhoneOverview.dc.html` |
| `canvases/canvas.json` | Each screen's title and size                                                                                                 |
| `capture.cjs` | Draws `screens/` again after a canvas changes                                                                                         |
