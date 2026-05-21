import { createContext, useContext, useState, useEffect } from 'react';
import bff from '../api/bff';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bff.get('/me')
      .then(res => {
        setUser(res.data.authenticated ? res.data.user : null);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = () => {
    window.location.href = `${import.meta.env.VITE_BFF_URL}/login`;
  };

  const logout = () => {
    window.location.href = `${import.meta.env.VITE_BFF_URL}/logout`;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}