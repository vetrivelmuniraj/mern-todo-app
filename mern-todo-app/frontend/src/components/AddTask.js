import React, { useState } from 'react';

export default function AddTask({ onAdd }) {
  const [value, setValue] = useState('');
  async function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    await onAdd(value.trim());
    setValue('');
  }
  return (
    <form className="add" onSubmit={submit}>
      <input value={value} onChange={e => setValue(e.target.value)} placeholder="Add a new task" />
      <button type="submit">Add</button>
    </form>
  );
}
