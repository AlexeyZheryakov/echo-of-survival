# src/ui

## Назначение

React-компоненты: меню, модалки, HUD-обвязка, loading, meta-экраны. Стили рядом с компонентами.

## Можно

- Presentational и container-компоненты экранов
- Подписка на snapshot / events GameSession
- Вызов meta API для магазинов / архива / миссий

## Нельзя

- Импорт внутренних systems из `src/game/` (`CombatSystem`, массивы врагов и т.п.)
- Крутить игровой тик из React (`requestAnimationFrame` для симуляции)
- Писать в storage в обход `src/platform` / `src/meta`

## Связи

→ `src/meta`, `src/shared`; к движку — только через публичный session/bridge API
