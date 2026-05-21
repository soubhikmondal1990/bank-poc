import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user, loading, login } = useAuth();

  if (loading)  return <p>Loading...</p>;

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div>
      <h1>Bank POC</h1>
      <p>You are not logged in.</p>
      <button onClick={login}>Login with Auth0</button>
    </div>
  );
}
