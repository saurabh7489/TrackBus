import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const pages = {
  student: [['Home', '/student'], ['Search Bus', '/student/search-bus'], ['Profile', '/student/profile']],
  driver: [['Home', '/driver'], ['My Route', '/driver/route'], ['Profile', '/driver/profile']],
  admin: [['Home', '/admin'], ['Buses', '/admin/buses'], ['Drivers', '/admin/drivers'], ['Profile', '/admin/profile']],
};

export default function Sidebar() {
  const { user } = useAuth();
  return <nav aria-label="Dashboard navigation" className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl bg-zinc-300/20 p-2 text-zinc-300 shadow-lg backdrop-blur-md">
    <div className="flex w-full items-center justify-around gap-1 font-bold text-xs sm:text-sm">
      {(pages[user?.role] || []).map(([label, to]) => <NavLink key={to} end={to === `/${user?.role}`} to={to} className={({ isActive }) => `min-w-0 rounded-xl px-2 py-2 text-center ${isActive ? 'bg-red-900/70 text-white' : 'hover:bg-zinc-700/60 hover:text-white'}`}>{label}</NavLink>)}
    </div>
  </nav>;
}
