import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { logout } from '../store/authSlice';
import { addHabit } from '../store/habitsSlice';
import { unlock } from '../store/achievementsSlice';
import { toKey } from '../dates';
import HabitForm from './HabitForm';
import HabitCard from './HabitCard';

const MILESTONES = [
  { id: 'first', title: 'First habit created', isMet: (s) => s.habitCount >= 1 },
  { id: 'week', title: 'Reached a 7-day streak', isMet: (s) => s.best >= 7 },
  { id: 'fifty', title: 'Completed 50 habits in total', isMet: (s) => s.total >= 50 },
];

export default function Dashboard({ user }) {
  const dispatch = useDispatch();
  const allHabits = useSelector((state) => state.habits);
  const entries = useSelector((state) => state.entries);
  const earned = useSelector((state) => state.achievements[user]) ?? [];
  const [today, setToday] = useState(toKey());
  const [toast, setToast] = useState(null);

  const habits = allHabits.filter((h) => h.userId === user);
  const doneCount = habits.filter((h) => entries[h.id]?.dates.includes(today)).length;
  const percent = habits.length ? Math.round((doneCount / habits.length) * 100) : 0;

  // Check for a new day, so checkboxes reset after midnight
  useEffect(() => {
    const timer = setInterval(() => setToday(toKey()), 10000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const stats = {
      habitCount: habits.length,
      best: Math.max(0, ...habits.map((h) => entries[h.id]?.longest ?? 0)),
      total: habits.reduce((sum, h) => sum + (entries[h.id]?.dates.length ?? 0), 0),
    };
    MILESTONES.filter((m) => !earned.includes(m.id) && m.isMet(stats)).forEach((m) => {
      dispatch(unlock({ user, id: m.id }));
      setToast(m.title);
    });
  }, [allHabits, entries]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <header className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Habit Tracker</h1>
        <button onClick={() => dispatch(logout())} className="text-sm underline">Log out {user}</button>
      </header>

      <section className="mb-6">
        <p className="mb-2">{doneCount} of {habits.length} done today</p>
        <div className="h-4 overflow-hidden rounded-full bg-white">
          <motion.div className="h-full bg-teal-600" initial={{ width: 0 }} animate={{ width: `${percent}%` }} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <section className="space-y-4">
          <HabitForm onSave={(habit) => dispatch(addHabit({ ...habit, userId: user }))} />
          {habits.length === 0 && <p>No habits yet. Add your first one above.</p>}
          <ul className="grid gap-3 sm:grid-cols-2">
            {habits.map((h) => <HabitCard key={h.id} habit={h} today={today} />)}
          </ul>
        </section>

        <aside className="self-start rounded-xl bg-white p-4">
          <h2 className="mb-3 text-lg font-semibold">Achievements</h2>
          <ul className="space-y-2">
            {MILESTONES.map((m) => (
              <li key={m.id} className={earned.includes(m.id) ? 'font-medium' : 'text-slate-400'}>
                {earned.includes(m.id) ? '🏆' : '🔒'} {m.title}
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div role="status" initial={{ y: 80, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }} exit={{ y: 80, opacity: 0 }}
            className="fixed inset-x-4 bottom-4 mx-auto max-w-sm rounded-xl bg-slate-900 p-4 text-center text-white">
            🎉 Achievement unlocked: {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
