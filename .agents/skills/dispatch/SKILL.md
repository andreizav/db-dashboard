---
name: dispatch
description: Plan and route a db-dashboard task using GitHub (andreizav/db-dashboard) as Source of Truth and Google Drive (projects/db-dashboard) as optional lightweight NEXT_TASK relay, outputting a terse current-step Routing Card.
---

# Dispatch (db-dashboard)

1. Read `HANDOFF.md` and check queue (`gh issue list --repo andreizav/db-dashboard --label ready --state open`; in Drive mode also `scripts/drive-relay.sh queue`).
2. Output **only** the current step:
   - **Режим:** Последовательно (or Параллельно only if non-overlapping).
   - **Куда и какой моделью:** `Antigravity` / `Claude Code` + exact model + `Low`/`Medium`/`High`.
   - **Готовый промпт:** concise copy-paste prompt scoped to 1 module/slice.
