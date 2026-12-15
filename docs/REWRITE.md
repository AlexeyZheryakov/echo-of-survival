# Real TypeScript rewrite

Не strangler-копии. Цель: typed модули + декомпозиция + SAVE_CONTRACT.

| Step | Status |
|------|--------|
| R0 SAVE_CONTRACT + SaveRepository | done |
| R1 world utils + wire donor | done |
| R2 systems Movement→Combat | done (`src/game/systems`) |
| R3 GameEngine/GameSession | done (GameEngine module + thin remaster bootstrap) |
| R4 meta ports → real TS | in progress (hand-ports + typed install) |
| R5 React UI shell | done (GameHost + BootScreen + sessionBridge) |
| R6 delete @ts-nocheck ports | in progress (bootstrap typed; modules still nocheck) |
| R7 classic on same core | partial (shared math + classic/world; engine still port monolith) |
