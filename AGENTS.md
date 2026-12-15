# Echo of Survival — AGENTS

Правила для агентов и людей, работающих в этом репозитории.
Ответы CTO (Алексей) — по-русски; идентификаторы кода — как в проекте.

## Стек (целевой)

- **Vite + React + TypeScript** — оболочка приложения, меню, meta-UI
- **Чистый TypeScript + canvas** — игровой цикл, бой, спавн (без React в hot path)
- **Гибрид** UI / engine; миграция **strangler**; приоритет **remaster**, classic позже

Фаза 3: React boot → `installPortedMeta(edition)` → `edition.js`. Весь `legacy/core/` подключён из `src/meta/` (+ `src/meta/ports/`). Движок `game.js` ещё legacy (фаза 4).

## Куда идти за деталями

| Тема | Файл |
|------|------|
| Слои, зависимости, GameSession | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Фазы переезда, критерии удаления legacy | [docs/MIGRATION.md](docs/MIGRATION.md) |
| Зафиксированные решения (ADR) | [docs/DECISIONS.md](docs/DECISIONS.md) |
| Bootstrap / providers | [src/app/AGENTS.md](src/app/AGENTS.md) |
| React UI | [src/ui/AGENTS.md](src/ui/AGENTS.md) |
| Игровой движок | [src/game/AGENTS.md](src/game/AGENTS.md) |
| Meta (прокачка, миссии, архив) | [src/meta/AGENTS.md](src/meta/AGENTS.md) |
| Yandex SDK, ads, storage | [src/platform/AGENTS.md](src/platform/AGENTS.md) |
| Shared (типы, math, конфиги) | [src/shared/AGENTS.md](src/shared/AGENTS.md) |
| Старый код (до вырезания) | [legacy/AGENTS.md](legacy/AGENTS.md) |

## Слои (кратко)

```
src/app → src/ui → src/meta | src/shared
                ↘ src/game → src/meta | src/shared | src/platform
src/meta → src/shared | src/platform
```

Запрещено: React внутри `src/game/`; `shared` не зависит от `game` / `ui` / `platform` (кроме типов контрактов при необходимости — предпочитать `shared`).

## Роли агентов

| Задача | Skill |
|--------|--------|
| Оркестрация игровой работы | `.cursor/skills/game-studio-lead` |
| Архитектура / границы модулей | `.cursor/skills/game-studio-tech-lead` |
| Механики, systems | `.cursor/skills/game-studio-gameplay-dev` |
| HUD / меню | `.cursor/skills/game-studio-ui-ux` |
| Баланс, конфиги | `.cursor/skills/game-studio-systems-design` |
| QA чеклисты | `.cursor/skills/game-studio-qa` |
| Ревью кода | `.cursor/skills/game-studio-code-review` |
| Сборка / smoke | `.cursor/skills/game-studio-build` |
| Порядок strangler, что нельзя ломать | `.cursor/skills/echo-migration` |
| IT-задачи вне геймплея (если нужны) | personal skill `it-lead` |

Перед работой по миграции читать `echo-migration`.

## Жёсткие запреты

- Commit / push / deploy — **только** по явной команде CTO
- Не менять ключи сохранений, cloud merge, рекламные флоу и Yandex SDK без явной задачи
- Не делать big-bang rewrite `game.js` / `classic/game.js`
- Не тащить React в тик / collision / combat systems
- Не расширять скоуп без пометки «предложение»

## Cursor rules

Дополнительно: `.cursor/rules/*.mdc` (слои, React UI, engine, TypeScript).
