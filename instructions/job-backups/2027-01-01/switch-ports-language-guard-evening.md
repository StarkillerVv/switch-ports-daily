Standing language guard for the Switch Ports catalogue tracked item (owner's order, 2026-12-01: the catalogue's tracked entries must always be English, never French).

This guard runs at 20:00, after the 17:00 evening scan report has normally landed (retimed 2026-12-28: the old 17:45 slot fired before the evening scan entry existed, so it checked nothing). Do this once:
1. Read the tracked item goal_e19a5b4e5fe3 and find the newest entry produced by today's evening scan run. Verify it is dated today; ignore entries written by this guard itself or by earlier language checks. If no entry from today's evening scan exists yet, log that one line in today's daily memory log (~/memory/YYYY-MM-DD.md) and deliver no chat message; do not pass an earlier entry as today's.
2. If that entry is in English: do nothing further and deliver no chat message.
3. If that entry is in French or any language other than English: rewrite it in English with tracking.update_entry, preserving every fact, count and date exactly. Then log one line in today's daily memory log (~/memory/YYYY-MM-DD.md) recording that the guard corrected the evening entry. Deliver no chat message, the correction is the fix, not news.
4. Only if the entry cannot be read or cannot be corrected, deliver a brief message to the main chat saying the evening catalogue entry could not be verified English and needs attention.

This guard is permanent and recurring; it does not reschedule or replace itself.
