# Migration (strangler)

## Принцип

Новое приложение (Vite) постепенно «обвивает» legacy. Игра остаётся играбельной на каждом шаге. Big-bang rewrite запрещён.

## Фазы

| Фаза | Что делаем | Критерий готовности |
|------|------------|---------------------|
| **0** | AGENTS, docs, skills, rules, пустые `src/*` | агент знает слои и запреты |
| **1** | Vite + React + TS scaffold; legacy-исходники в `legacy/`; shell + LoadingScreen | `npm run dev` / `npm run build` ок |
| **2** | React boot → `/legacy/edition.js`; Vite отдаёт `legacy/` + `assets/` (+ `/classic` map) | `npm run dev` грузит меню remaster/classic |
| **3** | Порт `core/` → `src/meta` + `shared` (ESM/TS); dual-publish на `window.SurvivorGame` | meta на TS; save keys совместимы; edition.js skip флагов |
| **4** | Remaster `game.js` → `src/game/ports` + GameSession facade; Vite boot вместо `/legacy/game.js` | бой из `src/game/`, без React imports |
| **5** | Classic engine → `src/game/ports/classicGame.ts`; оба движка из Vite | edition flag; legacy оставлен для CSS/entry/shell |

## Что нельзя ломать без явной задачи

- Ключи `localStorage` / cloud merge (`Development`, `Archive`, economy migrate)
- Yandex Games SDK (`/sdk.js`, leaderboards, payments)
- Rewarded / interstitial / wave-break ads
- Поведение revive и game-over rewards

## Фаза 3 — status: core на TS

- Hand-ports: `src/meta/*.ts` (RunModeConfig, Locations, RunReportsState, atlases, turret, wave ads) + `src/shared/*`
- Auto-ports: `src/meta/ports/*.ts` (весь остальной `legacy/core/`, `// @ts-nocheck`, поведение сохранено)
- Boot: `installPortedMeta(edition)` → затем `edition.js` (skip по флагам `SurvivorGame.*`)
- CSS портов: `/legacy/core/*.css`

## Карта legacy → target

| Сейчас | Цель |
|--------|------|
| `core/*.js` | `src/meta/`, конфиги → `src/shared/config/` |
| `game.js` systems | `src/game/` |
| `classic/game.js` | слияние в `src/game/` + edition flag (фаза 5) |
| `ui/LoadingScreen.js` | `src/ui` / `src/app` |
| `edition.js` | `src/app` + `shared` edition |
| root / classic CSS | CSS modules / feature CSS рядом с UI |
| `remaster-entry.js` HTML string | React tree в `src/ui` |

## Критерий удаления `legacy/`

- Remaster run полностью на `src/game` + `src/meta`
- Save/load smoke ok
- Ads + SDK smoke ok
- Classic либо на том же ядре, либо явно отложен отдельным ADR
