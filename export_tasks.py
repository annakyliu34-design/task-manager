import psycopg2
import csv

try:
    conn = psycopg2.connect(
        dbname="task_manager",
        user="postgres",
        password="12345",  # Твой пароль
        host="localhost",
        port="5432"
    )
    cur = conn.cursor()
    cur.execute("SELECT * FROM tasks")
    rows = cur.fetchall()

    with open('tasks_export.csv', 'w', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        writer.writerow(['id', 'title', 'description', 'status', 'created_at'])
        writer.writerows(rows)

    cur.close()
    conn.close()
    print("Успех! Файл tasks_export.csv создан.")
except Exception as e:
    print("Ошибка:", e)