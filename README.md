# employees-list

This template should help get you started developing with Vue 3 in Vite.

## Тестовое задание: редактируемый список сотрудников (Vue 3)

### Функциональность

- **Список сотрудников**
  - Таблица со столбцами: имя, фамилия, стаж, возраст, адрес
  - Действия: редактировать, удалить
- **Форма добавления/редактирования**
  - Открывается в модальном окне
  - Валидация полей перед сохранением
- **Хранение данных**
  - Автосохранение в `localStorage`
  - Восстановление списка при перезагрузке страницы

### Модульная структура и MVC

Реализация вынесена в изолированный модуль `src/modules/employees`.

```
src/modules/employees/
  model/
    employee.ts
  service/
    employees.repository.ts
  controller/
    employees.store.ts
  view/
    EmployeesPage.vue
    components/
      EmployeesTable.vue
      EmployeeFormModal.vue
  index.ts
```

#### Model

Файл: `src/modules/employees/model/employee.ts`

- **Типы**: `Employee`, `EmployeeDraft`, `EmployeeId`
- **Бизнес-правила**: `validateDraft`, `normalizeDraft`
- **Фабрики**: `createEmployeeFromDraft`, `updateEmployeeFromDraft`

Model не зависит от Vue/Pinia и может использоваться как доменная логика.

#### Service

Файл: `src/modules/employees/service/employees.repository.ts`

- Источник данных: `localStorage`
- API:
  - `loadEmployees()` — загрузка
  - `saveEmployees(employees)` — сохранение

Service изолирует способ хранения, поэтому заменить `localStorage` на REST/IndexedDB можно без переписывания View.

#### Controller

Файл: `src/modules/employees/controller/employees.store.ts`

Контроллер реализован как Pinia store:

- Держит состояние `employees`
- Предоставляет операции:
  - `add(draft)`
  - `update(id, draft)`
  - `remove(id)`
  - `getById(id)`
- Содержит автоматическую синхронизацию с `localStorage` через `watch`.

#### View

Файлы:

- `src/modules/employees/view/EmployeesPage.vue` — экран (контейнер)
- `components/EmployeesTable.vue` — таблица
- `components/EmployeeFormModal.vue` — модальное окно с формой

View не реализует бизнес-правила: она вызывает Controller и отображает ошибки валидации, сформированные Model.

### Поток данных

1. При старте приложение загружает сотрудников из `localStorage` через `loadEmployees()` в `useEmployeesStore`.
2. Пользователь нажимает «Добавить» или «Редактировать» — открывается модальное окно с `initialDraft`.
3. При сохранении форма:
   - нормализует ввод (`normalizeDraft`)
   - валидирует (`validateDraft`)
   - при успехе эмитит `submit`.
4. Страница вызывает `store.add` или `store.update`.
5. Store обновляет `employees`, `watch` сохраняет состояние через `saveEmployees`.

### Где подключено

- `src/App.vue` использует `EmployeesPage` как основную страницу приложения.

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```
