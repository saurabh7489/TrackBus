
import { useTheme } from '../context/ThemeContext';

export default function Appearance() {
    const { dark, toggle } = useTheme();

    return (
        <section className="mx-auto max-w-3xl p-5 sm:p-10">
            <h1 className="text-3xl font-black">Appearance</h1>

            <p className="mt-2 text-zinc-400">
                Choose how TrackBus looks on this device.
            </p>

            <div className="mt-8 flex items-center justify-between rounded-2xl border border-zinc-700 p-5">
                <div>
                    <h2 className="font-bold">Dark theme</h2>
                    <p className="text-sm text-zinc-400">
                        Saved automatically in this browser.
                    </p>
                </div>

                <button
                    role="switch"
                    aria-checked={dark}
                    onClick={toggle}
                    className={`rounded-full px-5 py-3 font-bold ${dark ? 'bg-red-800' : 'bg-zinc-600'}`}
                >
                    {dark ? 'On' : 'Off'}
                </button>
            </div>
        </section>
    );
}

