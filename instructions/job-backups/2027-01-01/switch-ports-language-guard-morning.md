Standing language guard for the Switch Ports catalogue tracked item (owner's order, 2026-12-01: the catalogue's tracked entries must always be English, never French).

This guard runs at 08:00, after the 05:00 scan, 07:00 mods scan and morning mirror intake reports have normally landed (retimed 2026-12-28: the old 05:45 slot fired before the morning scan entry existed, so it checked nothing). Do this once:
1. Read the tracked item goal_e19a5b4e5fe3 and find the newest entry produced by today's morning scan run. Verify it is dated today; ignore entries written by this guard itself or by earlier language checks. If no entry from today's morning scan exists yet, log that one line in today's daily memory log (~/memory/YYYY-MM-DD.md) and deliver no chat message; do not pass yesterday's entry as today's.
2. If that entry is in English: do nothing further and deliver no chat message.
3. If that entry is in French or any language other than English: rewrite it in English with tracking.update_entry, preserving every fact, count and date exactly. Then log one line in today's daily memory log (~/memory/YYYY-MM-DD.md) recording that the guard corrected the morning entry. Deliver no chat message, the correction is the fix, not news.
4. Only if the entry cannot be read or cannot be corrected, deliver a brief message to the main chat saying the morning catalogue entry could not be verified English and needs attention.

This guard is permanent and recurring; it does not reschedule or replace itself.
