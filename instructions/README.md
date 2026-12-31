# Scan instructions

These files are the working instructions the catalogue jobs follow: the twice-daily port scans, the mods scan and the two audits. Each one is the full instruction set for its run, kept in the repo source for reference and backup. They live here in the source only; they are not part of the site and nothing on the catalogue page links to them.

- port-scan-morning.md: port scan, daily 05:00 (job switch-ports-daily-update)
- port-scan-evening.md: port scan, daily 17:00 (job switch-ports-evening-update)
- mods-scan.md: mods scan, daily 07:00 (job switch-mods-daily-scan)
- audit-morning.md: catalogue audit, daily 11:00 (job switch-ports-audit-morning)
- audit-evening.md: catalogue audit, daily 23:00 (job switch-ports-audit-evening)

All times America/Toronto.

Procedure files for the morning port scan (moved out of the job body on 2026-12-30; the body carries a short pointer to each, and the run reads the file at run time and follows it exactly):

- cover-selection.md: the cover selection procedure (SteamGridDB ladder, manifest) for the 05:00 scan
- scan-search-steps.md: steps 1 to 2i (master sources, pull requests, issues, wishlist, GitHub scrub, sweep, porter watch, code and date search, release watch, GitLab and Codeberg, sibling check, no dropped finds)
- scan-card-steps.md: steps 4 and 4b, the status label definitions and the label evolution rule
- scan-publishing-steps.md: steps 5 to 8c (no-change report, GTA IV and GTA V report, findings, releases, CATALOGUE.md, page, RSS, data export), morning wording (the morning run never touches the RSS feed)
- scan-publishing-steps-evening.md: steps 5 to 8c, evening wording (step 8b runs the daily RSS regeneration in this run)
- scan-gbatemp-thread.md: step 10, the GBAtemp thread step, morning wording
- scan-gbatemp-thread-evening.md: step 10, the GBAtemp thread step, evening wording
- scan-x-draft.md: the X (Twitter) draft step, evening run only

Byte-exact backups of job bodies from before any migration live in instructions/job-backups/, one file per job, named with the date and the job id.
- preservnx-regen.md: the PortHubNX recipe and feed regeneration, run by both port scans once per run right after the data export step (step 8c)
- preservnx-enrich.md: the recipe enrichment work, per-port evidence gathered by both port scans (new ports at add time, plus a rotating slice of ports with no placement rule) and handed to the PortHubNX intake as one JSON batch per run
