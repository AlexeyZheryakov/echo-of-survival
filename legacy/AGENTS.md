# legacy

## Назначение

Временное хранилище / зона старого кода до завершения strangler.

**Сейчас (фаза 2):** исходники здесь; Vite + React bootят через `/legacy/edition.js`.

- Код/CSS: URL `/legacy/...` (см. `edition.js`, patched entry)
- Ассеты remaster: корневой `assets/` → URL `/assets/...`
- Classic art: URL `/classic/...` → файлы `legacy/classic/`
- Плагин: `vite.legacy-static.ts`

## Можно

- Hotfix критичных багов в проде с минимальным diff
- Читать как reference при порте

## Нельзя

- Новые фичи только в legacy, если их можно сделать в `src/`
- Крупный рефакторинг монолитов здесь — вынос в `src/` по [MIGRATION.md](../docs/MIGRATION.md)
- Считать эту папку постоянной архитектурой

## Удаление

Когда критерии фазы 5 из MIGRATION выполнены — вырезать.
