---
name: echo-migration
description: >-
  Strangler migration for Echo of Survival to Vite+React+TS. Use when porting
  legacy game.js/core, scaffolding src layers, or deciding what not to break
  (saves, ads, Yandex SDK).
---

# Echo migration

## Когда применять

Любая задача по переезду со старого монолита (`game.js`, `classic/`, `core/`) на `src/*`.

## Обязательно прочитать

1. Корневой `AGENTS.md`
2. `docs/MIGRATION.md` — текущая фаза
3. `docs/ARCHITECTURE.md` — слои
4. `docs/DECISIONS.md` — ADR

## Порядок выноса (не перескакивать)

1. Shared utils / types  
2. Meta из `core/` → `src/meta` + configs → `src/shared`  
3. Entities  
4. Systems (movement → collision → spawn → combat)  
5. GameSession API + React bridge  
6. Classic edition flag  
7. Удаление legacy  

## Нельзя ломать без явной задачи CTO

- Ключи `localStorage` и cloud merge  
- `RemasterEconomy.migrate` и аналоги  
- Yandex SDK, leaderboards, payments  
- Rewarded / interstitial / wave-break ads  
- Revive / game-over reward flows  

## DoD для куска миграции

- [ ] Код в правильном слое (`src/*/AGENTS.md`)  
- [ ] Нет новых `window.*` API без причины  
- [ ] Remaster smoke: старт → забег → game over (ручной или чеклист QA)  
- [ ] Save не протух (тот же ключ / migrate)  
- [ ] Diff не тащит «заодно» рефакторинг соседних систем  

## Роли

Оркестрация: `game-studio-lead`. Архитектура границ: `game-studio-tech-lead`. Код механик: `game-studio-gameplay-dev`. UI: `game-studio-ui-ux`. Ревью: `game-studio-code-review`. QA: `game-studio-qa`.
