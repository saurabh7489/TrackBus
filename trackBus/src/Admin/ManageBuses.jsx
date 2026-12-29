
import { useEffect, useState } from 'react';
import api from '../lib/api';

const input = 'w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-white';

export default function ManageBuses() {
    const [buses, setBuses] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [editing, setEditing] = useState(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function load() {
        try {
            const [b, d] = await Promise.all([
                api.get('/buses'),
                api.get('/drivers')
            ]);

            setBuses(b.data.buses);
            setDrivers(d.data.drivers);
        } catch (e) {
            setError(e.response?.data?.message || 'Could not load buses.');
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
        f.stops = f.stops.split(',').map(s => s.trim()).filter(Boolean);

        try {
            if (editing._id) {
                await api.patch(`/buses/${editing._id}`, f);
            } else {
                await api.post('/buses', f);
            }

            setEditing(null);
            await load();
        } catch (e) {
            setError(e.response?.data?.message || 'Could not save bus.');
        } finally {
            setBusy(false);
        }
    }

    async function remove(b) {
        if (!window.confirm(`Deactivate bus ${b.number}? Trip history will be preserved.`)) return;

        try {
            await api.delete(`/buses/${b._id}`);
            await load();
        } catch (e) {
            setError(e.response?.data?.message || 'Could not deactivate bus.');
        }
    }

    return (
        <section className="p-4 sm:p-7 lg:p-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="text-3xl font-black">Manage buses</h1>
                    <p className="mt-1 text-zinc-400">Routes and assignments</p>
                </div>

                <button
                    onClick={() => setEditing({ number: '', from: '', to: '', stops: [], driver: null })}
                    className="rounded-xl bg-gradient-to-br from-red-800 to-red-950 px-4 py-3 font-bold"
                >
                    + Add bus
                </button>
            </div>

            {error && (
                <p role="alert" className="mt-4 text-red-300">{error}</p>
            )}

            <div className="mt-6 overflow-x-auto rounded-2xl border border-zinc-800">
                <table className="w-full min-w-[750px] text-left text-sm">
                    <thead className="bg-zinc-900 text-zinc-300">
                        <tr>
                            {['Bus number', 'From', 'To', 'Driver', 'Phone', 'Status', 'Actions'].map(x => (
                                <th className="px-4 py-3" key={x}>{x}</th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {buses.map(b => (
                            <tr key={b._id} className="border-t border-zinc-800">
                                <td className="px-4 py-3 font-bold text-amber-300">{b.number}</td>
                                <td className="px-4 py-3">{b.from}</td>
                                <td className="px-4 py-3">{b.to}</td>
                                <td className="px-4 py-3">{b.driver?.name || 'Unassigned'}</td>
                                <td className="px-4 py-3">{b.driver?.phone || '—'}</td>
                                <td className="px-4 py-3">
                                    {b.trip?.status === 'in_progress' ? 'Running' : 'Idle'}
                                </td>
                                <td className="px-4 py-3">
                                    <button
                                        className="mr-3 text-sky-300"
                                        onClick={() => setEditing({ ...b, driver: b.driver?._id, stops: b.stops || [] })}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="text-red-300"
                                        onClick={() => remove(b)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {!buses.length && (
                    <p className="p-5 text-zinc-400">No buses listed.</p>
                )}
            </div>

            {editing && (
                <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/80 p-4">
                    <form
                        onSubmit={save}
                        className="my-auto w-full max-w-lg space-y-3 rounded-2xl border border-zinc-700 bg-zinc-950 p-5"
                    >
                        <h2 className="text-xl font-bold">
                            {editing._id ? 'Edit bus' : 'Add bus'}
                        </h2>

                        {[
                            ['number', 'Bus number'],
                            ['from', 'Starting location'],
                            ['to', 'Destination']
                        ].map(([name, label]) => (
                            <label key={name} className="block text-sm">
                                {label}
                                <input
                                    name={name}
                                    defaultValue={editing[name]}
                                    required
                                    className={`${input} mt-1`}
                                />
                            </label>
                        ))}

                        <label className="block text-sm">
                            Stops in route order (comma separated)
                            <input
                                name="stops"
                                defaultValue={editing.stops?.join(', ')}
                                required
                                className={`${input} mt-1`}
                            />
                        </label>

                        <label className="block text-sm">
                            Assigned driver
                            <select
                                name="driver"
                                defaultValue={editing.driver || ''}
                                className={`${input} mt-1`}
                            >
                                <option value="">Unassigned</option>
                                {drivers.map(d => (
                                    <option key={d._id} value={d._id}>
                                        {d.name} · {d.email}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {error && (
                            <p className="text-sm text-red-300">{error}</p>
                        )}

                        <div className="flex justify-end gap-2 pt-2">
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
                                {busy ? 'Saving…' : 'Save bus'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </section>
    );
}
