# Per-port recipe file, public shape: template companion

Prepared 2026-12-30 for the owner's ordered move of the recipe files into the switch-ports-daily repo, and landed here with the files when the transfer ran. The same pair (this document and its `TEMPLATE.json`) is the live template on the PortHubNX side, in `hidden_files/port-files/`.

## The two-file model

After the move, one port is described by two files that share one key, the port's permanent `pid`:

- **The public recipe file**, in `switch-ports-daily/data/ports/`, named `pNNNNN-<game slug>.json` for a main port and `pNNNNN-<game slug>--<port slug>.json` for an extra port (the `id` inside keeps the `port-<slug>` form). It carries everything both projects need except sensitive data: identity, the port block, hub state and note, covers, status, known issues, placement in full, the files verdict, the prep recipe, lossless data, tested-build pins. Switch Ports Daily and PortHubNX both read it; each takes the fields it uses.
- **The private overlay**, one small file per port on the PortHubNX side, keyed by pid. It carries what never enters the public repo: the preservation records whole, the route narrative (`files.route_class`, `files.route_note`, `files.best_route`), `evidence_url`, and the prep record pointers (`prep.input.identity`, `prep.sourceArchive`), stored under the same key paths they hold in today's combined file. The bundle build merges the public file and its overlay back into the exact combined shape the app consumes today. A port with no private fields gets a pid-only overlay stub, so the overlay census always reconciles 1:1 with the public files (359 of 1,397 ports at prep time).

The split is mechanical and field-for-field reversible: `split-map.json` (the split authority; the runtime copy sits with the PortHubNX tooling in `tools/port-files/`) classifies every field path in the tree (65 PUBLIC, 42 PRIVATE, 0 OWNER-CALL of 107, the owner having ruled on every open item), the prep dry run proved split-then-merge reproduces the original files exactly on a 28-file sample plus the template case with zero leak-scan hits, and the transfer proved it byte for byte on all 1,397 files.

## What changed against the current template

- The `records` section is gone from the public file, whole. It lives only in the overlay.
- The `files` block keeps `files_status`, `hub_worthy` and `hub_note`. The route fields moved to the overlay under the same `files` key. In the combined file the verdict without its route was not auditable; in the split world the audit happens on the PortHubNX side, where the overlay sits beside the verdict it explains, and the public file carries the verdict itself.
- `evidence_url` is gone from the public file (overlay).
- The `prep` block loses its two record pointers: `input.identity` (whose value is `record` in every current file, so the field is the pointer itself) and `sourceArchive`. The recipe itself, input form, archive format, member, steps and flags, is public whole.
- The two placement fields that were open at prep time are **ruled** (owner, 2026-12-30): `placement.evidence_sources` is PUBLIC (placement provenance tags; the values name placement evidence, never a game-file source, whatever the feed variants do with the key name) and sits in the placement scaffold below; the `placement.recompnx` block is PRIVATE (RecompNX comparison data; `install_dir` and `nro_name` duplicate public placement facts in raw form) and lives only in the overlay.

## Rules that do not change

- **One file per port.** A game with four ports becomes four public files; the game identity block repeats at the top of each, and the port's own fields sit in the single `port` block. One exception: `cover_url` does not repeat. The cover is the game's art, so the address is recorded in the main port's file only and extra-port files omit it (owner's ruling, 2026-12-30).
- **Sparse.** A field at its default is omitted; absence always means the default, never unknown. A section with nothing non-default to say is omitted whole. No empty `{}` or `[]` placeholders survive pruning, except inside a prep block, where the schema's own empty values (`testedFiles`, `manualSteps`) are meaningful.
- **The `port` block leads with `pid`.** The pid is permanent, minted only by the catalogue, never changed and never reused. Filename pid, port-block pid and catalogue pid must agree three ways; the data gate fails on any disagreement.
- **Key order** follows the generator's carrier order: identity block, status and release lines, `port`, `files`, `placement`, `prep`, then the extras (`lossless`, `unpack_route`, `companion_assets`, `tested_build_pin`, `region_version_preference`, `known_issues` travels with the identity block). The order never changes between files.
- DERIVED fields (the game-level format and version rollups, `effective_files_status`, `setup_label`, the bundle header) and RUNTIME state (installed records, queue jobs, per-game settings, cover cache) never appear in either file. The field authority for defaults stays `FIELDS.md`; the split authority is `split-map.json`.

## Section by section (public file)

### Identity (top level)

`id`, `title`, `group`, `console`, `original`, `genre`, `genre2`, `multiplayer`, `playable`, `description`, `cover_url`, `added`, `updated`, `source_links`, `author`, and `known_issues` (short dated notes about what is broken or unconfirmed on real hardware; absence means none recorded, never none exist). Prune rules as in the current template: `id`, `title` and `status_full` are required; the rest prune at their defaults. `cover_url` is the one identity field recorded in the main port's file only (see the rules above): in an extra port's file its absence is structural, and a reader takes the game's cover address from the main port's file. It is catalogue-sourced, rebuilt from the export on every generator and pipeline run, and the pipeline's cover agreement gate fails a run where a main file's address disagrees with the export.

### Port and release

Game level: `status_full` (required), `status_note`, `method`, `switch_release`, `first_release`, `latest_release`, `stars`. The `port` block: `pid` first (required, never pruned), then `repo` and `url` (required), `host`, `author`, `version`, `label`, `released`, `is_main`, `asset_hint`, `format`, `installer_tool`. Prune rules as in the current template (`format` written only when `installer` or `build`; `is_main` only when true; `label` when it differs from `status_full`).

### Files verdict (`files` block)

`files_status` is required (every port is classified: `app` or `own`, no third state). `hub_worthy` prunes when unassessed, because absence means unassessed; `hub_note` prunes when no note exists. Nothing else lives in the public `files` block; the route story is overlay data.

### Placement (`placement` block)

Present only when a placement rule exists. `target_folder` and `confidence` are required inside the block. `nro_name`, `required_files`, `required_identity`, `game_file_format`, `accepted_extensions`, `notes` and `evidence_sources` prune at their defaults, as in the current template. Notes are public text and are held to it: the transfer leak gate scans every public value, notes included, for banned source names, and a note that names a source fails the gate instead of leaking.

### Prep (`prep` block)

The Tier 2 recipe, present only when one has been authored. `input` (form, archive, member) is required inside the block except `member`, which prunes when the whole input is used. The record pointers are overlay data (see above); a public prep block therefore never says where its input archive is sourced from, only what the recipe does with it. Remaining prune rules as in the current template.

### Extras (top level)

`lossless` (present only on a compatible port, as `{ "compatible": true }`, plus `dll_version` when the author docs pin one), `unpack_route` (only to override the derivation), `companion_assets` (release assets that ship beside the main asset), `tested_build_pin` (the exact build the port was tested with; absence means unpinned, never tested-with-latest), `region_version_preference` (the per-game preference order when several copies exist; shape is the working proposal from FIELDS.md until the owner settles its default). All prune to absence at their defaults. None of these six blocks appears in any real file yet; they are schema, carried so the public shape forgets nothing.

## The overlay, briefly

The overlay is not templated port by port; it is generated by the split. Its shape is the mirror of the private paths: a `pid` key, then whichever of `records`, `files` (route fields only), `evidence_url`, `prep` (record pointers only) and `placement` (the recompnx block only, ruled private) the port carries. The full field-by-field record is the split inventory kept with the PortHubNX move evidence.
