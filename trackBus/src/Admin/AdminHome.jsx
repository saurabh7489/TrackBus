
import { useEffect, useState } from 'react';
import api from '../lib/api';
import { getSocket } from '../lib/live';

export default function AdminHome() {
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');

    async function load() {
        try {
            setSummary((await api.get('/admin/summary')).data);
        } catch (e) {
            setError(e.response?.data?.message || 'Could not load dashboard.');
        }
    }

    useEffect(() => {
        load();

        const s = getSocket();
        s.on('trip:updated', load);
        s.on('admin:activity', load);

        return () => {
            s.off('trip:updated', load);
            s.off('admin:activity', load);
        };
    }, []);

    return (
        <section className="p-4 sm:p-7 lg:p-10">
            <h1 className="text-3xl font-black">Admin dashboard</h1>

            <p className="mt-1 text-zinc-400">
                Manage and monitor your transport system.
            </p>

            {error && <p className="mt-5 text-red-300">{error}</p>}

            {!summary ? (
                <p className="mt-6 text-zinc-400">Loading dashboard…</p>
            ) : (
                <>
                    <div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {[
                            ['Listed buses', summary.buses],
                            ['Registered drivers', summary.drivers],
                            ['Active trips', summary.activeTrips],
                            ['Completed trips', summary.completedTrips]
                        ].map(([name, value]) => (
                            <div
                                key={name}
                                className="rounded-2xl border border-zinc-800 p-5"
                            >
                                <p className="text-sm text-zinc-400">{name}</p>
                                <p className="mt-2 text-3xl font-black text-red-300">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>

                    <h2 className="mb-3 mt-8 text-xl font-bold">
                        Recent activity
                    </h2>

                    {summary.activities.length === 0 ? (
                        <p className="rounded-2xl border border-zinc-800 p-5 text-zinc-400">
                            No activity recorded yet.
                        </p>
                    ) : (
                        <ul className="divide-y divide-zinc-800 rounded-2xl border border-zinc-800 px-4">
                            {summary.activities.map(a => (
                                <li
                                    key={a._id}
                                    className="flex flex-col justify-between gap-1 py-3 sm:flex-row"
                                >
                                    <span>{a.description}</span>

                                    <time className="text-xs text-zinc-500">
                                        {new Date(a.createdAt).toLocaleString()}
                                    </time>
                                </li>
                            ))}
                        </ul>
                    )}
                </>
            )}
        </section>
    );
}
