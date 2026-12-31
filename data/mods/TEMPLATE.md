# Per-mod recipe files

Created 2026-12-31 at the owner's order. One file per mod and tool in the catalogue's Mods & Tools section, in `data/mods/` in this repo, mirroring the per-port recipe files in `data/ports/`.

## Shape

- File name: `mNNNNN-<name slug>.json`. When two mods share a name, the slug gains a `--<game slug>` suffix so every file name stays unique. The `index.json` in this folder lists every file with its pid.
- The `pid` is the mod's permanent id from `port-ids.json` (m00001 and up), minted only by the catalogue's export, never changed and never reused. File name pid, the file's `pid` field and the registry must agree.
- Fields, in order: `pid`, `id` (`mod-<slug>`), `name`, `group`, `game`, then the link fields below, then `author`, `needs`, `status`, `version`, `release`, `added`, `checked`, `description`, `source_link`, `source_links`. Sparse, like the port files: a field with nothing to say is omitted, never left empty.
- The content mirrors the catalogue's mod export (catalogue-data.json, mods list) at creation. The daily mods scan is the upkeep route for the catalogue data; keeping these files in step with the export is pipeline work, the same split as the port files.

## The two-way link (owner's order, 2026-12-31)

A mod that works with a catalogued port is linked from both sides, by pid:

- The mod file carries `game_card` (the game's card id) and `ports`, the pids of the ports it works with.
- Each linked port's file in `data/ports/` carries a `mods` list with the m-pids of the mods that work with it. The list sits at the end of the port file and is omitted when a port has no mods.

Linking starts at game level: the mod is matched to a game by its `game` field (a trailing parenthetical is ignored when matching, so "Grand Theft Auto V (Switch port)" matches the Grand Theft Auto V card), and it links to every port on that game's card. A link can be narrowed to specific ports later by editing both sides together; the two sides must always agree.

Base-version rule (owner's ruling, 2026-12-31): a mod links only to ports whose base version it actually targets. When a game's ports are built from different base versions, the blanket card-level link is wrong: narrow the link to the ports the mod's own project evidence (its repo, its stated requirements, the title or build it installs into) shows it targets, and edit both sides together. For Grand Theft Auto V: the catalogued mods are PC-version mods, built for GTA5NX (the PC-source port, title 0100b00b51230000, build 2699), and the Xbox 360 based ports (gtav-nx and its derivatives) take none of them, unless a specific mod is proven from its own project evidence to target the 360 build. A mod whose target cannot be established from its own project evidence is flagged for the owner, never silently linked or unlinked.

Known data defect (flagged 2026-12-31, not yet fixed): the four GTA V port files (p00555 to p00558) carry near-identical copied main-port text (author string, description, merged source_links), so a port file alone does not identify that port's own base version. Before linking a mod to any of them, establish the port's identity and base from its own repository and the catalogue card/export, not from the copied description.

Two kinds of mod link to no port:

- Multi-game tools (group "Multi-game tools", or a game field that says multi-game) carry `"scope": "multi-game"` and no `ports` list, and their pid is stamped on no port file.
- Mods for official Switch games that have no catalogue port card carry neither `game_card` nor `ports`; the `game` field names the official game.

At creation: 85 mod files, 18 linked to ports (16 port files carry a `mods` list), 9 multi-game tools, 58 mods for official games only.
