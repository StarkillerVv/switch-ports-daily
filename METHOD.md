# How the labels work

Every game in the catalogue carries a status label. The label is read off the port's own releases and re-derived on every scan run, twice a day. It is never a guess and never copied from another list.

- **Playable**: the port has a full release, version 1.0 or higher, not flagged as a prerelease, and that release carries a Switch build.
- **Early**: a public build exists, but the newest Switch release is a 0.x version or is flagged as a prerelease.
- **WIP**: no public build. Source code, an announcement, or build-it-yourself only.
- **Cancelled**: the author has abandoned the project.

Rules that apply on top:

- A release only counts if it carries a Switch build. A newer release for another platform does not move a card.
- On a card with more than one port, every port carries its own label, derived from its own repo by the same rules. The card's headline label is the main port's label.
- The main port is sticky. It does not change just because another port posts a higher version number. A change needs a strong case, for example clearly better verified performance, or the current main no longer shipping a Switch build while another port does.
- Mods and tools use the same system, with Released in place of Playable.
- Star counts on a card are the sum of all its port repos.
- Counting is one per game. Extra ports live inside the game's card, they are not separate entries.

# Port IDs

Every port in the catalogue carries a permanent ID, the pid: p00001, p00002, and so on, assigned by Switch Ports Daily when the port is first recorded. The pid never changes and is never reused. It survives main-port flips, repo renames and transfers, and version updates, so tools that build on the catalogue, PortHubNX above all, can anchor their own records to a port forever.

- The pid sits on the card as a data-pid attribute on the port's own section, appears as ports[].pid in catalogue-data.json, and is registered in port-ids.json at the repo root, the audit record of every assignment.
- The data export is the minting authority. A port with no pid gets the next number from the registry's high-water mark during the export run, and the export writes it back onto the page in the same run. Scans and audits never assign, change or reuse a pid by hand.
- When a repo is renamed or transferred, the port keeps its pid. The registry record is updated to the new repo on the next export.
- When a port leaves the catalogue, its pid is retired. The registry keeps the entry and the number is never issued again.

Mods and tools share the same pid field, with an m prefix and their own sequence from the start: m00001, m00002, and so on (the kind letter separates the two spaces), as a data-pid attribute on the entry's card and mods[].pid in the export, registered in the mods section of the same port-ids.json. The rules are identical: assigned once, never changed, never reused. CATALOGUE.md game rows carry the main port's pid. The daily audits check every pid against the registry and flag any missing, duplicated or changed pid at the top of their report; audits never renumber a pid themselves.
