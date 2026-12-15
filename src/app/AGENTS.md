# src/app

## Назначение

Bootstrap Vite: `main.tsx`, корневые providers, выбор экрана (loading / start / run / game-over). Только wiring.

## Можно

- Подключать providers (i18n, platform init)
- Монтировать canvas-host и передавать ref в GameSession / legacy bridge
- Роутить экраны на уровне приложения (без react-router обязательно — достаточно state machine)

## Нельзя

- Игровая логика, баланс, combat
- Прямые вызовы combat systems
- Бизнес-правила meta (это `src/meta/`)

## Связи

→ `src/ui`, `src/platform` (init), `src/game` (только session factory / bridge)
