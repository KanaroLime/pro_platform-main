# pro-platform

## Быстрый старт

```bash
npm i
npm run dev
# откройте http://localhost:3000
```

## Структура

- `app/` — App Router (страницы, глобальные стили)
- `components/` — UI‑компоненты (Header, Footer, EventCard, Filters, RegisterPanel)
- `data/events.json` — мок‑данные мероприятий (слоты, квоты, ОВЗ и внешняя регистрация)
- `public/` — фавикон

## Что уже есть

- Список мероприятий `/events` с фильтрами (тип, формат, ОВЗ) и поиском
- Карточка события `/events/[slug]` со слотами и панелью регистрации
- Автоблокировка кнопки регистрации при заполнении квоты или после дедлайна

## Как подключить Prisma + Postgres позже (кратко)

1. Добавьте модели (Event, Session/Slot, Registration, User).
2. Создайте API‑роут `POST /api/register` (транзакция: проверка дедлайна/квоты → запись → инкремент брони).
3. Замените мок‑submit в `components/RegisterPanel.js` на вызов `fetch('/api/register', { ... })`.
4. Источник событий — запрос к БД на серверных компонентах (`app/events/page.js` и `app/events/[slug]/page.js`).
