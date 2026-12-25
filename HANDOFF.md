# db-dashboard — Session Handoff State
Compact disk sync between **Antigravity IDE** and **Claude Code**. Keep under 40 lines.

## Completed (`main`)
- Bootstrapped Servel Standard constitution, queue bridge, and context sync (GitHub: `andreizav/db-dashboard`, Google Drive: `projects/db-dashboard` / `1-fQ5KMwHPvua8DENc8ooSiPCaYFA22Ea`).
- Runs on Servel (NUC): Redis and Qdrant are optional (`src/lib/service-config.ts`), a missing `REDIS_URL`/`QDRANT_URL` shows «Not connected» in production; Redis uses one short connection per request instead of an endless reconnect. PostgreSQL opens the database from `DATABASE_URL` and lists only what the role may read.

## Verification
- `tsc`, `next build`; live with a restricted role, with Redis and Qdrant connected, absent and unreachable.
- Bridges checked (`gh auth status`, Google Drive folder `projects/db-dashboard` + `inbox/` verified), Zero-Seed `.gitignore` active.

## Next Atomic Step
- Run `next`, `/run-task`, or `/auto-task` to execute `T-001` or the first `ready` GitHub Issue.
