const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  password: '12345', 
  host: 'localhost',
  port: 5432,
  database: 'postgres', // Подключаемся к стандартной базе
});

// Создаем базу данных task_manager, если её нет
pool.query('CREATE DATABASE task_manager').catch(() => {});

// Теперь подключаемся к нашей базе и создаем таблицу
const taskPool = new Pool({
  user: 'postgres',
  password: '12345',
  host: 'localhost',
  port: 5432,
  database: 'task_manager',
});

taskPool.query(`
  CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(20) DEFAULT 'new',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`).catch(err => console.log("Ошибка создания таблицы:", err.message));

module.exports = taskPool;