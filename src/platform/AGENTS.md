# src/platform

## Назначение

Изоляция платформы: Yandex Games SDK, реклама, storage (local + cloud), платежи/лидерборды.

## Можно

- Адаптеры с моками для локальной разработки
- Единый фасад `Platform` / `Ads` / `Storage`

## Нельзя

- Игровая логика и баланс
- Прямые вызовы SDK из `src/ui` или `src/game` в обход этого слоя (новый код)
- Менять контракты ads/revive без задачи

## Dev

Без `/sdk.js` приложение должно деградировать мягко (mock), не падать на старте.

## Save

Ключи и merge — только через `src/platform/save/*` и [docs/SAVE_CONTRACT.md](../../docs/SAVE_CONTRACT.md). Не менять ключи.
