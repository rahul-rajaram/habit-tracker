import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { register, login } from '../store/authSlice';

async function hash(text) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}

export default function AuthForm() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.auth.users);
  const [isNew, setIsNew] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const name = username.trim().toLowerCase();
    if (!name || password.length < 6) {
      return setError('Enter a username and a password of 6 or more characters.');
    }
    const passwordHash = await hash(password);
    const exists = Object.hasOwn(users, name);
    if (isNew) {
      if (exists) return setError('That username is taken.');
      dispatch(register({ username: name, passwordHash }));
    } else {
      if (!exists || users[name] !== passwordHash) return setError('Wrong username or password.');
      dispatch(login(name));
    }
  }

  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="mb-6 text-3xl font-bold">Habit Tracker</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input aria-label="Username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <input aria-label="Password" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="w-full rounded-lg bg-teal-700 py-2 font-medium text-white">
          {isNew ? 'Sign up' : 'Log in'}
        </button>
      </form>
      <button className="mt-4 text-sm underline" onClick={() => { setIsNew(!isNew); setError(''); }}>
        {isNew ? 'I already have an account' : 'Create a new account'}
      </button>
    </main>
  );
}
