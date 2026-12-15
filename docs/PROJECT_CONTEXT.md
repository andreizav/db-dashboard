# Project Context

> Автоматически обновляется workflow `.github/workflows/sync-context.yml` при каждом push в `main`.

## Структура файлов
```text
.agents/project.conf
.agents/skills/auto-task/SKILL.md
.agents/skills/dispatch/SKILL.md
.agents/skills/start-ticket/SKILL.md
.agents/workflows/auto-task.md
.github/ISSUE_TEMPLATE/agent-task.md
.github/workflows/sync-context.yml
.gitignore
AGENTS.md
AI_INSTRUCTIONS.md
CLAUDE.md
GEMINI.md
HANDOFF.md
LTEMPLATE_REFERENCE.md
README.md
SPEC.md
docs/PROJECT_CONTEXT.md
docs/PROJECT_INIT_TEMPLATE.md
docs/TASKS_HISTORY.md
next-env.d.ts
next.config.ts
package.json
pnpm-lock.yaml
pnpm-workspace.yaml
postcss.config.js
scripts/drive-relay.sh
src/app/api/postgres/data/route.ts
src/app/api/postgres/database/route.ts
src/app/api/postgres/route.ts
src/app/api/projects/route.ts
src/app/api/qdrant/route.ts
src/app/api/redis/route.ts
src/app/api/status/route.ts
src/app/layout.tsx
src/app/page.tsx
src/app/postgres/page.tsx
src/app/projects/page.tsx
src/app/qdrant/page.tsx
src/app/redis/page.tsx
src/components/ConfirmationModal.tsx
src/components/Header.tsx
src/components/PostgresView.tsx
src/components/ProjectsView.tsx
src/components/QdrantView.tsx
src/components/RedisView.tsx
src/components/RowEditModal.tsx
src/components/StatusCard.tsx
src/components/TableDataModal.tsx
src/lib/postgres.ts
src/lib/project-scanner.ts
src/lib/qdrant.ts
src/lib/redis.ts
src/styles/globals.css
tailwind.config.ts
tsconfig.json
```

## Последние 15 коммитов
- `f3e54f4` 2026-12-16 — chore(init): bootstrap Servel Standard constitution, queue bridge and context sync (Andrey Zavoznenko)
- `7a33377` 2026-09-20 — fix: use standard next dev compiler to resolve turbopack manifest race condition (Andrey Zavoznenko)
- `9045569` 2026-09-20 — fix: specify port 3001 in start script (Andrey Zavoznenko)
- `8878db2` 2026-09-19 — feat: initial release of db-dashboard with full management suite and reference documentation (Andrey Zavoznenko)

## Актуальный `HANDOFF.md`
# db-dashboard — Session Handoff State
Compact disk sync between **Antigravity IDE** and **Claude Code**. Keep under 40 lines.

## Completed (`main`)
- Bootstrapped Servel Standard constitution, queue bridge, and context sync (GitHub: `andreizav/db-dashboard`, Google Drive: `projects/db-dashboard` / `1-fQ5KMwHPvua8DENc8ooSiPCaYFA22Ea`).

## Verification
- Bridges checked (`gh auth status`, Google Drive folder `projects/db-dashboard` + `NEXT_TASK.md` verified), Zero-Seed `.gitignore` active.

## Next Atomic Step
- Run `next`, `/run-task`, or `/auto-task` to execute `T-001` or the first `ready` GitHub Issue.
