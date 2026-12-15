# Real TypeScript rewrite

Цель: typed модули + декомпозиция + SAVE_CONTRACT (ключи сейвов не менять).

| Step | Status |
|------|--------|
| R0–R3 core + GameEngine module + bootstrap | done |
| R4 meta ports | in progress |
| R5 React shell | done |
| R6 drop `@ts-nocheck` | in progress |
| R7 classic on shared core | in progress (`classic/GameEngine` extracted) |

## Typed (no `@ts-nocheck`)

systems: Movement, Collision, Spawn, Combat, UpgradeSystem  
entities: Player, Enemy, Bullet, BossProjectile, XPOrb  
engine: GameLoop, AdController, I18n, AudioManager, YandexSDK  
ui: RemasterUI, UpdatePanel, HUD, RemasterHUD (+ React GameHost)  
meta configs + ArenaArt, RemasterEconomy, RunReports, PlayerCombatArt  
platform/save, balance, world, classic/world, sessionBridge

## Still `@ts-nocheck`

- `GameEngine.ts` (remaster monolith ~7k) — next hard target
- `UpgradeModal.ts`, `muzzleAtlases.ts`
- classic `GameEngine` + remaining classic classes in `classicGame.ts`
- remaining meta behavior: Arena, CombatBuild, Development, MissionBoard, Archive, Specializations, RunModes, RunActivities, RemasterInterface, RunReportsUI, CodexConfig
