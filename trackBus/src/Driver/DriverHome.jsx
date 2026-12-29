import { useEffect, useState } from 'react';
import api from '../lib/api';
import { getSocket } from '../lib/live';
import { useAuth } from '../context/AuthContext';

export default function DriverHome() {
    const { user } = useAuth();
    const [bus, setBus] = useState(null);
    const [trip, setTrip] = useState(null);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);
    const [notice, setNotice] = useState('');

    async function load() {
        try {
            const { data } = await api.get('/buses');
            const b = data.buses.find(
                x => String(x.driver?._id || x.driver?.id) === String(user?.id || user?._id)
            );

            setBus(b || null);

            if (b) {
                const t = await api.get('/trips/active');
                setTrip(t.data.trip);
            }
        } catch (e) {
            setError(e.response?.data?.message || 'Unable to load assigned bus.');
        }
    }

    useEffect(() => {
        load();
    }, [user]);

    useEffect(() => {
        const s = getSocket();

        if (bus?._id) s.emit('bus:join', bus._id);

        const fn = data => {
            if (bus?._id && String(data.bus?._id) === String(bus._id)) {
                setTrip(data.trip);
            }
        };

        s.on('trip:updated', fn);
        s.on('buses:changed', load);

        return () => {
            s.off('trip:updated', fn);
            s.off('buses:changed', load);
        };
    }, [bus?._id]);

    async function action(path, label) {
        if (busy) return;

        if (path === '/trips/end' && !window.confirm('End this completed route now?')) return;
        if (path === '/trips/undo' && !window.confirm('Undo the most recent trip action?')) return;

        setBusy(true);
        setError('');
        setNotice('');

        try {
            const { data } = await api.post(path);
            setTrip(data.trip);
            setNotice(label);
        } catch (e) {
            setError(e.response?.data?.message || 'Trip action failed.');
        } finally {
            setBusy(false);
        }
    }

    const index = trip?.currentStopIndex ?? -1;

    return (
        <section className="p-4 sm:p-7 lg:p-10">
            <h1 className="text-3xl font-black">Driver dashboard</h1>

            {error && (
                <p role="alert" className="mt-4 rounded-xl bg-red-950 p-3 text-red-200">
                    {error}
                </p>
            )}

            {notice && (
                <p role="status" className="mt-4 rounded-xl bg-emerald-950 p-3 text-emerald-200">
                    {notice}
                </p>
            )}

            {!bus ? (
                <div className="mt-6 rounded-2xl border border-zinc-800 p-5 text-zinc-300">
                    No active bus is assigned to your account. Contact an administrator.
                </div>
            ) : (
                <>
                    <div className="mt-6 rounded-2xl border border-zinc-800 p-5 sm:p-7">
                        <div className="flex flex-wrap justify-between gap-3">
                            <div>
                                <p className="text-sm text-zinc-400">Assigned bus</p>
                                <h2 className="mt-1 text-2xl font-black text-amber-300">
                                    {bus.number}
                                </h2>
                            </div>

                            <span className="h-fit rounded-full bg-zinc-800 px-3 py-1 text-sm">
                                {trip?.status === 'in_progress'
                                    ? 'Trip in progress'
                                    : trip?.status === 'completed'
                                      ? 'Trip completed'
                                      : 'Ready'}
                            </span>
                        </div>

                        <p className="mt-4 text-zinc-300">
                            {bus.from} <span className="px-2 text-red-400">→</span> {bus.to}
                        </p>

                        <p className="mt-2 text-sm text-zinc-400">
                            Current stop:{' '}
                            <b className="text-white">
                                {index >= 0 ? bus.stops[index] : 'Trip not started'}
                            </b>
                        </p>
                    </div>

                    <div className="mt-5 grid gap-2 rounded-2xl border border-zinc-800 p-4 sm:grid-cols-2">
                        <button
                            disabled={busy || !!trip && trip.status === 'in_progress'}
                            onClick={() => action('/trips/start', 'Trip started.')}
                            className="rounded-xl bg-red-900 px-4 py-3 font-bold disabled:opacity-40"
                        >
                            {busy ? 'Working…' : 'Mark trip start'}
                        </button>

                        <button
                            disabled={busy || !trip || trip.status !== 'in_progress' || index >= bus.stops.length - 1}
                            onClick={() => action('/trips/stop', 'Stop updated.')}
                            className="rounded-xl bg-red-800 px-4 py-3 font-bold disabled:opacity-40"
                        >
                            Update stop
                            {index >= 0 && index < bus.stops.length - 1
                                ? ` · ${bus.stops[index + 1]}`
                                : ''}
                        </button>

                        <button
                            disabled={busy || !trip || (trip.status === 'in_progress' && index <= 0) || (trip.status === 'completed' && trip.audit?.at(-1)?.action !== 'trip_completed')}
                            onClick={() => action('/trips/undo', trip?.status === 'completed' ? 'Trip end undone.' : 'Last stop update undone.')}
                            className="rounded-xl border border-zinc-600 px-4 py-3 font-bold disabled:opacity-40"
                        >
                            Undo {trip?.status === 'completed' ? 'trip end' : 'stop'}
                        </button>

                        <button
                            disabled={busy || !trip || trip.status !== 'in_progress' || index !== bus.stops.length - 1}
                            onClick={() => action('/trips/end', 'Trip completed.')}
                            className="rounded-xl border border-red-700 px-4 py-3 font-bold text-red-200 disabled:opacity-40"
                        >
                            Mark trip end
                        </button>
                    </div>

                    <h2 className="mb-3 mt-7 font-bold">Assigned route</h2>

                    <ol className="rounded-2xl border border-zinc-800 p-4">
                        {bus.stops.map((s, i) => (
                            <li
                                key={`${i}-${s}`}
                                className={`flex items-center gap-3 border-b border-zinc-800 py-3 last:border-0 ${index === i ? 'text-red-300' : ''}`}
                            >
                                <span className="grid h-7 w-7 place-items-center rounded-full bg-zinc-800 text-xs">
                                    {i + 1}
                                </span>

                                {s}

                                {trip?.stopHistory?.some(h => h.stopIndex === i) && (
                                    <span className="ml-auto text-xs text-zinc-500">
                                        {new Date(
                                            trip.stopHistory.find(h => h.stopIndex === i).at
                                        ).toLocaleTimeString()}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </>
            )}
        </section>
    );
}