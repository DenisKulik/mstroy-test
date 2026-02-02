# mstroy-test

Проект на **Vue 3 + TypeScript + Vite** с примером **дерева в таблице** на базе **AG Grid** (Tree Data) и отдельным хранилищем структуры (`TreeStore`) с unit-тестами.

## Стек

- Vue 3 (`<script setup>`)
- Vite
- TypeScript
- AG Grid (`ag-grid-vue3`)
- Vitest
- Prettier

## Структура

- `src/components/TreeTable.vue`: таблица-дерево на AG Grid (Tree Data), разворот всех групп по умолчанию
- `src/store/tree-store.ts`: `TreeStore` для работы с плоским списком `{ id, parent, label }`
- `src/data/items.ts`: мок-данные
- `src/tests/tree-store.spec.ts`: unit-тесты `TreeStore`
- `src/types/index.ts`: тип `TreeItem`

## TreeStore API

`TreeStore` строит индексы по `id`/`parent` и даёт удобные методы:

- `getAll()`: исходный массив
- `getItem(id)`: получить элемент по id
- `getChildren(parentId)`: прямые дети
- `getAllChildren(parentId)`: все потомки (в глубину)
- `getAllParents(childId)`: цепочка родителей от корня к элементу
- `addItem(item)`, `updateItem(item)`, `removeItem(id)`: мутации с пересборкой индексов

## Установка и запуск

```bash
npm ci
npm run dev
```

Сборка:

```bash
npm run build
```

## Тесты

```bash
npm test
```

UI-режим Vitest:

```bash
npm run test:ui
```

Покрытие:

```bash
npm run coverage
```

## Форматирование

```bash
npm run format
```
