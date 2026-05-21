import { createContext, useContext, useState, useEffect } from 'react';
import bff from '../api/bff';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,        setUser]        = useState(null);
  const [permissions, setPermissions] = useState([]);
  const [loading,     setLoading]     = useState(true);

  useEffect(() => {
    bff.get('/me')
      .then(res => {
        if (res.data.authenticated) {
          setUser(res.data.user);
          // Fetch permissions after confirming logged in
          return bff.get('/permissions');
        }
      })
      .then(res => {
        if (res) setPermissions(res.data.permissions || []);
      })
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const can = (permission) => permissions.includes(permission);

  const login  = () => { window.location.href = `${import.meta.env.VITE_BFF_URL}/login`;  };
  const logout = () => { window.location.href = `${import.meta.env.VITE_BFF_URL}/logout`; };

  return (
    <AuthContext.Provider value={{ user, permissions, loading, login, logout, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}