import { useEffect, useState } from 'react';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function DriverRoute() {
    const { user } = useAuth();
    const [bus, setBus] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        api.get('/buses')
            .then(r =>
                setBus(
                    r.data.buses.find(
                        b => String(b.driver?._id || b.driver?.id) === String(user?.id || user?._id)
                    ) || null
                )
            )
            .catch(e => setError(e.response?.data?.message || 'Could not load route.'));
    }, [user]);

    return (
        <section className="mx-auto max-w-4xl p-4 sm:p-8">
            <h1 className="text-3xl font-black">My Route</h1>
            <p className="mt-1 text-zinc-400">Assigned route · read only</p>

            {error && <p className="mt-4 text-red-300">{error}</p>}

            {!bus && !error ? (
                <p className="mt-5 text-zinc-400">Loading assigned route…</p>
            ) : bus && (
                <>
                    <div className="mt-6 rounded-2xl border border-zinc-800 p-5">
                        <p className="text-sm text-zinc-400">Bus {bus.number}</p>

                        <p className="mt-2 text-lg font-bold">
                            <span className="text-emerald-300">{bus.from}</span>
                            <span className="px-2 text-zinc-500">→</span>
                            <span className="text-red-300">{bus.to}</span>
                        </p>
                    </div>

                    <ol className="mt-5 rounded-2xl border border-zinc-800 p-4">
                        {bus.stops.map((stop, i) => (
                            <li
                                key={`${i}-${stop}`}
                                className="flex items-center gap-3 border-b border-zinc-800 py-3 last:border-0"
                            >
                                <span className="grid h-8 w-8 place-items-center rounded-full bg-zinc-800 text-sm">
                                    {i + 1}
                                </span>
                                {stop}
                            </li>
                        ))}
                    </ol>
                </>
            )}
        </section>
    );
}