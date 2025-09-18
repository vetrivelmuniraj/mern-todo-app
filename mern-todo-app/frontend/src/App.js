import React, { useEffect, useState } from 'react';
import AddTask from './components/AddTask';
import TaskList from './components/TaskList';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function fetchTasks() {
    setLoading(true);
    try {
      const res = await fetch(`${API}/task`);
      const data = await res.json();
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchTasks(); }, []);

  async function addTask(title) {
    const res = await fetch(`${API}/task`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ title }) });
    const data = await res.json();
    setTasks(prev => [data, ...prev]);
  }

  async function deleteTask(id) {
    await fetch(`${API}/task/${id}`, { method: 'DELETE' });
    setTasks(prev => prev.filter(t => t._id !== id));
  }

  async function toggleComplete(id, completed) {
    const res = await fetch(`${API}/task/${id}`, { method: 'PUT', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ completed }) });
    const data = await res.json();
    setTasks(prev => prev.map(t => t._id === id ? data : t));
  }

  return (
    <div className="app">
      <h1>MERN Todo App</h1>
      <AddTask onAdd={addTask} />
      {loading ? <p>Loading...</p> : <TaskList tasks={tasks} onDelete={deleteTask} onToggle={toggleComplete} />}
    </div>
  );
}

export default App;
