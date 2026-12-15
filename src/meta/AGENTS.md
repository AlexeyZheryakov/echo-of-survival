# src/meta

## Назначение

Прогрессия между забегами: порт логики из legacy `core/`  
(Development, CombatBuild, Specializations, Archive, MissionBoard, RemasterEconomy, RunModes, RunReports…).

## Можно

- Typed модули ESM/TS
- Конфиги выносить в `src/shared/config`
- UI-хелперы для meta — либо здесь, либо тонкий слой вызывается из `src/ui`

## Нельзя

- Ломать ключи сохранений и migrate без явной задачи
- Тащить canvas / combat tick
- Дублировать два формата save для classic/remaster без ADR

## Миграция

См. [docs/MIGRATION.md](../../docs/MIGRATION.md) — фаза 3. Источник: `legacy/core/`.

Новый порт: ESM + `installX()` → `window.SurvivorGame`, добавить флаг в `edition.js` `load(src, flag)` и в `installPortedMeta`. Save keys не менять.
