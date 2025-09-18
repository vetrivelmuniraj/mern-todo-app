import React from 'react';

export default function TaskList({ tasks, onDelete, onToggle }) {
  if (!tasks.length) return <p>No tasks yet.</p>;
  return (
    <div>
      {tasks.map(task => (
        <div key={task._id} className="task">
          <div>
            <input type="checkbox" checked={task.completed} onChange={e => onToggle(task._id, e.target.checked)} />
            <span style={{ marginLeft: 8, textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</span>
          </div>
          <div>
            <button onClick={() => onDelete(task._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
