# src/game

## Назначение

Игровой движок: loop, entities, systems (movement, combat, spawn, collision), отрисовка арены на canvas.

## Можно

- Чистый TypeScript
- Data из `src/shared` и правила из `src/meta`
- Вызовы `src/platform` только через узкие порты (если нужно из сессии)

## Нельзя

- `import` из `react` / `react-dom` / `src/ui`
- God-object без границ: новый код — отдельные modules/systems
- Менять save schema отсюда

## Perf

- Нет аллокаций тяжёлых объектов на каждый кадр без нужды
- Поиск DOM / querySelector в hot path запрещён

## Связи

→ `src/shared`, `src/meta`, при необходимости `src/platform`

## Фаза 4

- Движок remaster: `src/game/ports/remasterGame.ts` (`@ts-nocheck`, порт `legacy/game.js`)
- Загрузка: `registerEngineLoader` → `edition.js` перехватывает `/legacy/game.js`
- Фасад: `GameSession.ts` (snapshot / start / pause)
