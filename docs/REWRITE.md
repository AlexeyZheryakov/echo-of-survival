# Real TypeScript rewrite

Не strangler-копии. Цель: typed модули + декомпозиция + SAVE_CONTRACT.

| Step | Status |
|------|--------|
| R0 SAVE_CONTRACT + SaveRepository | done |
| R1 world utils + wire donor | done |
| R2 systems Movement→Combat | done (`src/game/systems`) |
| R3 GameEngine/GameSession | done (GameEngine module + thin remaster bootstrap + sessionBridge) |
| R4 meta ports → real TS | partial (hand-ports typed; config dumps still nocheck) |
| R5 React UI shell | done (GameHost + BootScreen + sessionBridge) |
| R6 delete @ts-nocheck ports | in progress |
| R7 classic on same core | partial (shared math + classic/world; engine still port monolith) |

## Typed without `@ts-nocheck` (core)

- `world`, `classic/world`, `balance`, `sessionBridge`
- systems: Movement, Collision, Spawn
- entities: Player, Enemy, Bullet, BossProjectile, XPOrb
- engine: GameLoop, AdController, I18n
- ui: RemasterUI, UpdatePanel, React GameHost/BootScreen
- platform/save/*

## Still `@ts-nocheck` (next)

- GameEngine, CombatSystem, UpgradeSystem, HUD/RemasterHUD/UpgradeModal
- AudioManager, YandexSDK, muzzleAtlases
- classicGame monolith + most meta behavior ports
