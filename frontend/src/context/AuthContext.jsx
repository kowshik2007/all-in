import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../lib/api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('all-in-user') || 'null'); } catch { return null; }
  });

  async function signIn(email, password, name) {
    const result = await api(`/auth/${name ? 'register' : 'login'}`, {
      method: 'POST',
      body: JSON.stringify(name ? { name, email, password } : { email, password })
    });
    localStorage.setItem('all-in-token', result.token);
    localStorage.setItem('all-in-user', JSON.stringify(result.user));
    setUser(result.user);
  }

  function signOut() {
    localStorage.removeItem('all-in-token');
    localStorage.removeItem('all-in-user');
    setUser(null);
  }

  const value = useMemo(() => ({ user, signIn, signOut }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used within AuthProvider.');
  return value;
}
