import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  // Получить задачи с сервера
  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:3001/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Добавить задачу
  const addTask = async (e) => {
    e.preventDefault();
    if (!title) return;
    try {
      await axios.post('http://localhost:3001/tasks', { title, description });
      setTitle('');
      setDescription('');
      fetchTasks(); // Обновить список
    } catch (err) {
      console.error(err);
    }
  };

  // Изменить статус
  const updateStatus = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:3001/tasks/${id}`, { status: newStatus });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  // Удалить задачу
  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="App" style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Мои задачи</h1>

      {/* Форма добавления */}
      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Название задачи" 
          required
        />
        <input 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Описание" 
          style={{ marginLeft: '10px' }}
        />
        <button type="submit" style={{ marginLeft: '10px' }}>Добавить</button>
      </form>

      {/* Таблица задач */}
      <table border="1" cellPadding="10" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Описание</th>
            <th>Статус</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>
                <select 
                  value={task.status} 
                  onChange={(e) => updateStatus(task.id, e.target.value)}
                >
                  <option value="new">new</option>
                  <option value="in progress">in progress</option>
                  <option value="done">done</option>
                </select>
              </td>
              <td>
                <button onClick={() => deleteTask(task.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;