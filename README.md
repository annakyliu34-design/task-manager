# AI Task Manager (Уровень 1)

## 1. Общая информация о проекте

**Назначение приложения:**  
Веб-приложение для управления задачами (To-Do List). Пользователь может создавать задачи, просматривать их список, изменять статус и удалять записи.

**Функциональные возможности:**
* Создание задачи (название, описание).
* Просмотр списка всех задач.
* Изменение статуса задачи (`new`, `in progress`, `done`).
* Удаление задачи.
* Экспорт всех задач в CSV-файл через Python-скрипт.

**Примечание по названию:**  
В названии проекта используется слово «AI», однако на данном уровне (Уровень 1) функции искусственного интеллекта не реализованы. Название используется как коммерческое наименование проекта. Реализованы только базовые CRUD-операции.

## 2. Структура проекта

```text
task-manager/
├── client/                 # Frontend (React)
│   ├── public/
│   ├── src/
│   │   ├── App.js          # Основной компонент интерфейса
│   │   ├── App.css
│   │   ├── index.js
│   │   └── ...
│   ├── package.json
│   └── ...
├── routes/
│   └── tasks.js            # Маршруты API (CRUD)
├── .env                    # Переменные окружения
├── .gitignore
├── db.js                   # Подключение к PostgreSQL и создание таблицы
├── export_tasks.py         # Python-скрипт экспорта в CSV
├── package.json
├── server.js               # Точка входа сервера Node.js
├── README.md
└── tasks_export.csv        # Результат экспорта (создается скриптом)
## 3. База данных

**Порядок создания:** Используется СУБД PostgreSQL. Вручную или через `db.js` создается база данных `task_manager` и таблица `tasks`.

**SQL-структура таблицы `tasks`:**

```sql
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
## 4. Backend (Node.js + Express)

**Установка зависимостей:** `npm install` (выполняется в главной папке `task-manager`).

**Запуск сервера:** `node server.js`. Сервер запускается на порту 3001 (указан в `.env`).

**Конфигурационные файлы:** Файл `.env` содержит:
* `DB_USER=postgres`
* `DB_PASSWORD=12345` (укажите свой пароль)
* `DB_HOST=localhost`
* `DB_PORT=5432`
* `DB_NAME=task_manager`
* `PORT=3001`

**API-методы:**

| HTTP-метод | URL | Назначение | Параметры |
| :--- | :--- | :--- | :--- |
| GET | `/tasks` | Получить все задачи | Нет |
| POST | `/tasks` | Создать задачу | `title`, `description` в теле (JSON) |
| PUT | `/tasks/:id` | Изменить статус задачи | `id` в URL, `status` в теле |
| DELETE | `/tasks/:id` | Удалить задачу | `id` в URL |

**Примеры запросов и ответов:**

* **POST /tasks**
  * Запрос: `{ "title": "Купить хлеб", "description": "В магазине" }`
  * Ответ: `{ "id": 1, "title": "Купить хлеб", "description": "В магазине", "status": "new", "created_at": "2026-12-15T..." }`

* **GET /tasks**
  * Ответ: `[ { "id": 1, "title": "Купить хлеб", "description": "В магазине", "status": "new", "created_at": "..." } ]`