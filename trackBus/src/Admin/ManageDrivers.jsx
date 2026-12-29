
import { useEffect, useState } from 'react';
import api from '../lib/api';

const input = 'w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-white';

export default function ManageDrivers() {
    const [drivers, setDrivers] = useState([]);
    const [buses, setBuses] = useState([]);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function load() {
        try {
            const [d, b] = await Promise.all([
                api.get('/drivers'),
                api.get('/buses')
            ]);

            setDrivers(d.data.drivers);
            setBuses(b.data.buses);
        } catch (e) {
            setError(e.response?.data?.message || 'Could not load drivers.');
        }
    }

    useEffect(() => {
        load();
    }, []);

    async function save(e) {
        e.preventDefault();
        setBusy(true);
        setError('');

        const f = Object.fromEntries(new FormData(e.currentTarget));

        try {
            if (editing._id) {
                await api.patch(`/drivers/${editing._id}`, f);
            } else {
                await api.post('/drivers', f);
            }

            setEditing(null);
            await load();
        } catch (e) {
            setError(e.response?.data?.message || 'Could not save driver.');
        } finally {
            setBusy(false);
        }
    }

    async function remove(d) {
        if (!window.confirm(`Deactivate driver ${d.name}? Historical trips will be preserved.`)) return;

        try {
            await api.delete(`/drivers/${d._id}`);
            await load();
        } catch (e) {
            setError(e.response?.data?.message || 'Could not deactivate driver.');
        }
    }

    return (
        <section className="p-4 sm:p-7 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-black">Manage drivers</h1>
                    <p className="mt-1 text-zinc-400">Accounts and bus assignments</p>
                </div>

                <button
                    onClick={() => setEditing({ name: '', email: '', phone: '', bus: '' })}
                    className="rounded-xl bg-gradient-to-br from-red-800 to-red-950 px-4 py-3 font-bold"
                >
                    + Add driver
                </button>
            </div>

            {error && (
                <p role="alert" className="mt-4 text-red-300">{error}</p>
            )}

            <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800">
                <table className="w-full min-w-[700px] text-left text-sm">
                    <thead className="bg-zinc-900 text-zinc-300">
                        <tr>
                            {['Name', 'Email', 'Phone', 'Assigned bus', 'Actions'].map(x => (
                                <th className="px-4 py-3" key={x}>{x}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {drivers.map(d => (
                            <tr key={d._id} className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-semibold">{d.name}</td>
                                <td className="px-4 py-3">{d.email}</td>
                                <td className="px-4 py-3">{d.phone || '—'}</td>
                                <td className="px-4 py-3">{d.bus?.number || 'Unassigned'}</td>
                                <td className="px-4 py-3">
                                    <button
                                        onClick={() => setEditing({ ...d, bus: d.bus?._id || '', password: '' })}
                                        className="mr-3 text-sky-300"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => remove(d)}
                                        className="text-red-300"
                                    >
                                        Deactivate
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!drivers.length && (
                    <p className="p-5 text-zinc-400">No active drivers.</p>
                )}
            </div>

            {editing && (
                <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-4">
                    <form
                        onSubmit={save}
                        className="my-auto w-full max-w-lg space-y-3 rounded-2xl border border-zinc-700 bg-zinc-950 p-5"
                    >
                        <h2 className="text-xl font-bold">
                            {editing._id ? 'Edit driver' : 'Create driver'}
                        </h2>

                        {[
                            ['name', 'Full name', 'text'],
                            ['email', 'Email', 'email'],
                            ['phone', 'Phone', 'tel'],
                            ...(!editing._id ? [['password', 'Temporary password (8+ characters)', 'password']] : [])
                        ].map(([n, l, t]) => (
                            <label key={n} className="block text-sm">
                                {l}
                                <input
                                    name={n}
                                    type={t}
                                    defaultValue={editing[n]}
                                    required={n !== 'phone'}
                                    minLength={n === 'password' ? 8 : undefined}
                                    className={`${input} mt-1`}
                                />
                            </label>
                        ))}

                        <label className="block text-sm">
                            Assigned bus
                            <select
                                name="bus"
                                defaultValue={editing.bus || ''}
                                className={`${input} mt-1`}
                            >
                                <option value="">Unassigned</option>
                                {buses.map(b => (
                                    <option key={b._id} value={b._id}>
                                        {b.number} · {b.from} to {b.to}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {error && (
                            <p className="text-sm text-red-300">{error}</p>
                        )}

                        <div className="flex justify-end gap-2">
                            <button
                                type="button"
                                onClick={() => setEditing(null)}
                                className="rounded-xl border border-zinc-700 px-4 py-2"
                            >
                                Cancel
                            </button>

                            <button
                                disabled={busy}
                                className="rounded-xl bg-red-800 px-4 py-2 font-bold"
                            >
                                {busy ? 'Saving…' : 'Save driver'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
}
