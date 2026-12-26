import { useState } from 'react';

const COLORS = ['#0f766e', '#2563eb', '#7c3aed', '#db2777', '#ea580c'];

export default function HabitForm({ habit, onSave, onCancel }) {
  const [name, setName] = useState(habit?.name ?? '');
  const [color, setColor] = useState(habit?.color ?? COLORS[0]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    onSave({ name: name.trim(), color });
    if (!habit) setName('');
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl bg-white p-4">
      <input aria-label="Habit name" placeholder="Habit name, e.g. Read 10 pages" maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
      <div className="flex flex-wrap items-center gap-2">
        {COLORS.map((c) => (
          <button type="button" key={c} aria-label={`Color ${c}`} aria-pressed={c === color}
            onClick={() => setColor(c)} style={{ backgroundColor: c }}
            className={`h-7 w-7 rounded-full ${c === color ? 'ring-2 ring-slate-800 ring-offset-2' : ''}`} />
        ))}
        <span className="ml-auto flex gap-2">
          {onCancel && <button type="button" onClick={onCancel} className="px-3 py-2">Cancel</button>}
          <button className="rounded-lg bg-teal-700 px-4 py-2 text-white">{habit ? 'Save' : 'Add habit'}</button>
        </span>
      </div>
    </form>
  );
}
