import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [password, setPassword] = useState('');
  const [imageUrl, setImageUrl] = useState(user?.imageUrl || '');
  const [bus, setBus] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user?.role === 'driver') api.get('/buses').then(r => setBus(r.data.buses[0] || null)).catch(() => {});
  }, [user]);

  async function saveProfile(e) {
    e.preventDefault(); setBusy(true); setError(''); setMessage('');
    try { const { data } = await api.patch('/users/profile', { name, phone, imageUrl }); setUser(data.user); setMessage('Profile updated.'); }
    catch (err) { setError(err.response?.data?.message || 'Could not update profile.'); }
    finally { setBusy(false); }
  }

  async function changePassword(e) {
    e.preventDefault(); setError('');
    try { await api.patch('/auth/password', { password }); setPassword(''); await logout(); navigate('/login'); }
    catch (err) { setError(err.response?.data?.message || 'Could not update password.'); }
  }

  function chooseImage(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return setError('Choose an image file.');
    if (file.size > 700000) return setError('Choose an image smaller than 700 KB.');
    const reader = new FileReader(); reader.onload = () => setImageUrl(String(reader.result)); reader.readAsDataURL(file);
  }

  return <section className="mx-auto max-w-3xl p-4 pb-28 sm:p-8">
    <h1 className="text-3xl font-black">Profile</h1>
    <div className="mt-6 flex flex-col items-center gap-4 rounded-2xl border border-zinc-800 p-5 sm:flex-row">
      <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full bg-gradient-to-br from-red-800 to-black text-2xl font-black">{imageUrl ? <img src={imageUrl} alt="Profile" className="h-full w-full object-cover"/> : user?.name?.slice(0, 1)}</div>
      <div className="text-center sm:text-left"><h2 className="text-xl font-bold">{user?.name}</h2><p className="text-zinc-400">{user?.email}</p><p className="mt-1 text-xs uppercase tracking-wide text-red-300">{user?.role}</p></div>
    </div>

    <form onSubmit={saveProfile} className="mt-5 space-y-4 rounded-2xl border border-zinc-800 p-5">
      <h2 className="font-bold">Personal information</h2>
      <label className="block text-sm">Full name<input value={name} onChange={e => setName(e.target.value)} required className="mt-1 w-full rounded-xl bg-zinc-900 px-4 py-3"/></label>
      <label className="block text-sm">Email<input value={user?.email || ''} disabled className="mt-1 w-full rounded-xl bg-zinc-900 px-4 py-3 text-zinc-500"/></label>
      <label className="block text-sm">Phone<input value={phone} onChange={e => setPhone(e.target.value)} className="mt-1 w-full rounded-xl bg-zinc-900 px-4 py-3"/></label>
      <label className="block text-sm">Profile image<input type="file" accept="image/*" onChange={chooseImage} className="mt-2 block w-full text-sm text-zinc-400"/></label>
      <button disabled={busy} className="rounded-xl bg-red-800 px-5 py-3 font-bold">{busy ? 'Saving…' : 'Save profile'}</button>
    </form>

    {user?.role === 'student' && <p className="mt-4 rounded-xl border border-zinc-800 p-4 text-sm text-zinc-400">Student account · Enrollment {user.enrollment || 'not provided'} · Joined {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>}
    {user?.role === 'driver' && <p className="mt-4 rounded-xl border border-zinc-800 p-4 text-sm">Assigned bus · {bus?.number || 'Unassigned'} {bus && `· ${bus.from} to ${bus.to}`}</p>}
    {user?.role === 'admin' && <Link to="/admin/drivers" className="mt-4 inline-block rounded-xl border border-zinc-700 px-4 py-3 text-sm">Manage driver accounts →</Link>}

    <form onSubmit={changePassword} className="mt-5 rounded-2xl border border-zinc-800 p-5">
      <h2 className="font-bold">Change password</h2>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row"><input type="password" minLength="8" required value={password} onChange={e => setPassword(e.target.value)} placeholder="New password (8+ characters)" className="min-w-0 flex-1 rounded-xl bg-zinc-900 px-4 py-3"/><button className="rounded-xl border border-zinc-700 px-5 py-3">Update password</button></div>
    </form>

    <div className="mt-5 rounded-2xl border border-zinc-800 p-5">
      <h2 className="font-bold">Appearance</h2><p className="mt-1 text-sm text-zinc-400">Choose the theme used across TrackBus.</p>
      <div className="mt-3 inline-flex rounded-xl border border-zinc-700 p-1"><button aria-pressed={!dark} onClick={() => dark && toggle()} className={`rounded-lg px-4 py-2 text-sm font-bold ${!dark ? 'bg-red-900 text-white' : 'text-zinc-400'}`}>Light</button><button aria-pressed={dark} onClick={() => !dark && toggle()} className={`rounded-lg px-4 py-2 text-sm font-bold ${dark ? 'bg-red-900 text-white' : 'text-zinc-400'}`}>Dark</button></div>
      <div><button onClick={async () => { await logout(); navigate('/login'); }} className="mt-5 rounded-xl border border-red-900 px-5 py-3 font-bold text-red-300">Log out</button></div>
    </div>
    {error && <p role="alert" className="mt-4 text-red-300">{error}</p>}{message && <p role="status" className="mt-4 text-emerald-300">{message}</p>}
  </section>;
}
