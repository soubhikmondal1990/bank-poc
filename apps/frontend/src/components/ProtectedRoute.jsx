import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) return <p>Checking session...</p>;

  // Not logged in — send back to home
  if (!user) return <Navigate to="/" replace />;

  return children;
}