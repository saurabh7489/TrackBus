import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const pages = {
  student: [['Home', '/student'], ['Search Bus', '/student/search-bus'], ['Profile', '/student/profile'], ['Appearance', '/student/appearance']],
  driver: [['Home', '/driver'], ['My Route', '/driver/route'], ['Profile', '/driver/profile'], ['Appearance', '/driver/appearance']],
  admin: [['Home', '/admin'], ['Manage Buses', '/admin/buses'], ['Manage Drivers', '/admin/drivers'], ['Profile', '/admin/profile'], ['Appearance', '/admin/appearance']],
};
export default function Sidebar() {
  const { user, logout } = useAuth(); const { dark, toggle } = useTheme(); const navigate = useNavigate();
  return <aside className="sticky top-0 z-30 flex w-full flex-col border-b border-zinc-800 bg-zinc-950 text-white md:fixed md:inset-y-0 md:left-0 md:w-60 md:border-b-0 md:border-r">
    <div className="flex items-center justify-between px-5 py-4"><span className="text-xl font-black tracking-wide">Track<span className="text-red-500">Bus</span></span><span className="text-xs uppercase text-zinc-400 md:hidden">{user?.role}</span></div>
    <nav className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible">{(pages[user?.role] || []).map(([label, to]) => <NavLink key={to} end={to === `/${user?.role}`} to={to} className={({ isActive }) => `whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-semibold ${isActive ? 'bg-red-900/50 text-red-300' : 'text-zinc-300 hover:bg-zinc-800'}`}>{label}</NavLink>)}
      <button onClick={toggle} className="whitespace-nowrap rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-zinc-300 hover:bg-zinc-800">Appearance · {dark ? 'Dark' : 'Light'}</button>
    </nav><div className="hidden flex-1 md:block"/><div className="hidden px-3 pb-4 md:block"><p className="truncate px-3 pb-2 text-xs text-zinc-400">{user?.name}</p><button onClick={async () => { await logout(); navigate('/login'); }} className="w-full rounded-xl px-3 py-2.5 text-left text-sm text-red-300 hover:bg-zinc-800">Sign out</button></div>
  </aside>;
}
