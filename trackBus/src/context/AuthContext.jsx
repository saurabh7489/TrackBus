import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../lib/api';
import { disconnectSocket } from '../lib/live';

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); const [ready, setReady] = useState(false);
  useEffect(() => { const token = localStorage.getItem('trackbus-token'); if (!token) { setReady(true); return; } api.get('/auth/me').then(r => setUser(r.data.user)).catch(() => localStorage.removeItem('trackbus-token')).finally(() => setReady(true)); }, []);
  const login = async credentials => { const { data } = await api.post('/auth/login', credentials); localStorage.setItem('trackbus-token', data.token); setUser(data.user); return data.user; };
  const register = async details => { const { data } = await api.post('/auth/register', details); return data; };
  const logout = async () => { try { if (user) await api.post('/auth/logout'); } catch { /* A revoked or expired session is already signed out server-side. */ } finally { disconnectSocket(); localStorage.removeItem('trackbus-token'); setUser(null); } };
  const value = useMemo(() => ({ user, ready, login, register, logout, setUser }), [user, ready]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
