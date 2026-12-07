import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../api/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while checking if theres a saved token

  // on the first load if theres a token ask the server who
  useEffect(() => {
    const restoreSession = async () => {
      if (!localStorage.getItem('token')) return setLoading(false);
      try {
        const data = await api('/api/users/me');
        setUser(data.user);
      } catch {
        localStorage.removeItem('token'); // expired or invalid
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const saveSession = (data) => {
    localStorage.setItem('token', data.token);
    setUser(data.user);
  };

  const login = async (email, password) => {
    saveSession(
      await api('/api/users/login', {
        method: 'POST',
        body: { email, password },
      }),
    );
  };

  const register = async (name, email, password) => {
    saveSession(
      await api('/api/users/register', {
        method: 'POST',
        body: { name, email, password },
      }),
    );
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
