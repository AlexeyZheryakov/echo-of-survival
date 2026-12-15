# Architecture

## Цель

Браузерный survivor (Yandex Games): **React** для экранов и meta-UI, **TypeScript canvas engine** для боя. Одно кодовое основание вместо двух форков `game.js`.

## Слои

| Слой | Путь | Ответственность |
|------|------|-----------------|
| app | `src/app/` | Vite entry, providers, выбор экрана |
| ui | `src/ui/` | React-компоненты, стили UI |
| game | `src/game/` | GameLoop, systems, entities, отрисовка арены |
| meta | `src/meta/` | Development, CombatBuild, Archive, MissionBoard, RunModes… |
| platform | `src/platform/` | Yandex SDK, ads, storage |
| shared | `src/shared/` | типы, math, i18n, data-конфиги, edition flags |
| assets | `src/assets/` | ассеты через Vite |
| legacy | `legacy/` | временный старый код до удаления |

## Правила зависимостей

- Стрелки только «вниз» по таблице выше.
- `ui` не импортирует конкретные combat systems — только `GameSession` API / snapshot / events.
- `game` **не** импортирует React.
- `shared` — pure TS (без DOM / SDK), кроме явно оговорённых хелперов.

## Контракт GameSession (целевой)

Минимальный публичный API движка для UI:

- `createSession(canvas, options) → GameSession`
- команды: `startRun`, `pause`, `resume`, `endRun`, `setInput`
- события / подписки: tick snapshot для HUD, `gameOver`, `levelUp` (upgrade choice), revive hooks
- UI **не** держит ссылки на `Enemy[]` / внутренние systems

Точные сигнатуры появятся на фазе 4; до этого UI может ходить в legacy bridge.

## Edition

`classic` | `remaster` — feature flags в `shared`, не два дерева исходников. На старте миграции поддерживаем remaster; classic — после стабилизации ядра.

## Текущее legacy-состояние

До фаз 1–4 живой код:

- entry: `index.html`, `edition.js`, `remaster-entry.js`, `classic/entry.js`
- движки: `game.js`, `classic/game.js`
- meta: `core/*.js` → целевой порт в `src/meta/`
- UI preload: `ui/LoadingScreen.js` → `src/ui` / `src/app`
