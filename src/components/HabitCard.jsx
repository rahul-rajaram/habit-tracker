import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { editHabit, deleteHabit } from '../store/habitsSlice';
import { toggleDay } from '../store/entriesSlice';
import { currentStreak } from '../dates';
import HabitForm from './HabitForm';

export default function HabitCard({ habit, today }) {
  const dispatch = useDispatch();
  const entry = useSelector((state) => state.entries[habit.id]);
  const [editing, setEditing] = useState(false);

  const dates = entry?.dates ?? [];
  const done = dates.includes(today);
  const streak = currentStreak(dates, today);

  if (editing) {
    return (
      <li>
        <HabitForm habit={habit} onCancel={() => setEditing(false)}
          onSave={(changes) => { dispatch(editHabit({ id: habit.id, ...changes })); setEditing(false); }} />
      </li>
    );
  }

  return (
    <motion.li layout className="rounded-xl border-l-8 bg-white p-4" style={{ borderColor: habit.color }}>
      <div className="flex items-center gap-3">
        <motion.button whileTap={{ scale: 0.8 }} animate={{ scale: done ? [1, 1.3, 1] : 1 }}
          onClick={() => dispatch(toggleDay({ habitId: habit.id, date: today }))}
          aria-pressed={done} aria-label={`Mark ${habit.name} as ${done ? 'not done' : 'done'}`}
          className="h-11 w-11 shrink-0 rounded-full border-2 text-xl text-white"
          style={{ borderColor: habit.color, backgroundColor: done ? habit.color : 'transparent' }}>
          {done ? '✓' : ''}
        </motion.button>
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold">{habit.name}</h3>
          <p className="text-sm text-slate-500">{done ? 'Completed today' : 'Not done yet'}</p>
          <motion.p key={streak} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className="origin-left text-sm font-medium">
            Current streak: {streak} · Longest: {entry?.longest ?? 0}
          </motion.p>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100" title="Progress to a 7-day streak">
        <motion.div className="h-full" style={{ backgroundColor: habit.color }}
          initial={{ width: 0 }} animate={{ width: `${Math.min(streak / 7, 1) * 100}%` }} />
      </div>
      <div className="mt-2 flex justify-end gap-4 text-sm">
        <button onClick={() => setEditing(true)}>Edit</button>
        <button className="text-red-600"
          onClick={() => window.confirm(`Delete "${habit.name}"?`) && dispatch(deleteHabit(habit.id))}>
          Delete
        </button>
      </div>
    </motion.li>
  );
}
