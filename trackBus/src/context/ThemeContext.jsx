import { createContext, useContext, useEffect, useMemo, useState } from 'react';
const C = createContext(null);
export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('trackbus-theme') !== 'light');
  useEffect(() => { localStorage.setItem('trackbus-theme', dark ? 'dark' : 'light'); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; }, [dark]);
  const value = useMemo(() => ({ dark, toggle: () => setDark(v => !v) }), [dark]);
  return <C.Provider value={value}>{children}</C.Provider>;
}
export const useTheme = () => useContext(C);
