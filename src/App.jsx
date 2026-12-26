import { useSelector } from 'react-redux';
import AuthForm from './components/AuthForm';
import Dashboard from './components/Dashboard';

export default function App() {
  const user = useSelector((state) => state.auth.currentUser);
  // "key" gives each user a fresh dashboard
  return user ? <Dashboard key={user} user={user} /> : <AuthForm />;
}
