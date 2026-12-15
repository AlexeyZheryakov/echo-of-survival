# src/shared

## Назначение

Общие pure-модули: типы, math (`distance`, `clamp`, …), i18n-словари/хелперы без DOM, data-конфиги, edition flags.

## Можно

- TypeScript strict, без side effects при импорте (кроме констант)
- Конфиги баланса как typed data

## Нельзя

- Зависимости от `src/game`, `src/ui`, `src/meta` (meta может зависеть от shared, не наоборот)
- DOM, React, Yandex SDK
- Скрытое глобальное состояние (`window.*`)

## Тесты

Сюда в первую очередь целиться Vitest (фаза 1+).
