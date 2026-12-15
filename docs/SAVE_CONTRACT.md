# Save contract (FROZEN)

Обратная совместимость. **Не менять ключи и форму cloud без явной команды CTO.**

## LocalStorage

| Key | Owner | Notes |
|-----|--------|------|
| `survivor-game-meta-v1` | GameEngine / SaveRepository | основной `metaState` |
| `survivor-game-lang-v1` | I18n | `ru` / `en` |
| `survivor-ad-state-v1` | AdController | legacy ad timestamps |
| `survivor-automatic-ad-pacing-v1` | AutomaticAdPacing | pacing |
| `echo-graphics-style-v1` | edition | `classic` / `remaster` |
| `echo-run-modes-v1` | RunModes | progress режимов |
| `echo-remaster-turret-muzzles-v1` | TurretMuzzle | editor points |
| `echo-archive-device` | Archive | device id |
| `survivor-update-first-seen:*` | UpdatePanel | per-version |

## Cloud (Yandex player data)

- Fields: `metaState` (JSON string or object), `metaVersion: 2`
- Serialize path may compress `remasterRunReports` details (`detailsGzip`) — see `RunReportsState`

## metaState top-level fields (must survive load)

`totalCoins`, `runCoins`, `bestTime`, `bestWave`, `totalBosses`, `soundEnabled`,  
`metaUpgradeIsolationVersion`, `metaUpgradesByClass`, `classRebirths`, `classStats`,  
`lastRunSummary`, `equipment`, `echoSet`, `echoSetClaimedSlots`, `pendingBoosts`,  
`dailyRewards`, `dailyClassAbilities`, `purchases`, `crossClassUnlocked`,  
plus remaster branches: `remasterDevelopment`, `remasterArchive`, `remasterMissions`,  
`remasterActivities`, `remasterRunReports`, `remasterEchoBosses`, …

## Implementation

Typed load/save: [`src/platform/save/metaState.ts`](../src/platform/save/metaState.ts)
