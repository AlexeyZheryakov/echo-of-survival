# Decisions (ADR-лог)

Краткие зафиксированные решения. Новые — добавлять сверху.

## ADR-005 — Phase 2 legacy bridge

**Решение:** React только bootит `#loadingScreen` и грузит `/legacy/edition.js`; Vite-плагин отдаёт `legacy/`, `assets/`, map `/classic` и `/legacy/assets`.  
**Почему:** минимальный diff, игра снова играбельна без порта `game.js`.  
**Дата:** 2026-12-15.

## ADR-004 — Skills в репозитории

**Решение:** game-studio-* и `echo-migration` лежат в `.cursor/skills/` проекта.  
**Почему:** одинаковые правила для любого агента в этом репо.  
**Дата:** 2026-12-15 (фаза 0).

## ADR-003 — Remaster first

**Решение:** сначала переносим remaster; classic — после стабилизации ядра.  
**Почему:** два форка `game.js`; параллельный перенос удваивает риск.  
**Дата:** 2026-12-15.

## ADR-002 — Strangler, не rewrite

**Решение:** Vite-приложение рядом / поверх legacy; постепенный вынос.  
**Почему:** ~24k LOC в двух монолитах, нет автотестов, есть SDK/ads/saves.  
**Дата:** 2026-12-15.

## ADR-001 — Hybrid React + canvas engine

**Решение:** React для UI/meta; TypeScript + canvas для симуляции и боя.  
**Почему:** survivor-тик не должен идти через React reconciler; меню удобнее на компонентах.  
**Дата:** 2026-12-15.
