import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setBusy(true);
        setError('');

        try {
            const user = await login(Object.fromEntries(new FormData(e.currentTarget)));

            navigate(
                location.state?.from?.pathname || `/${user.role}`,
                { replace: true }
            );
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to connect to TrackBus API.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4">
            <div className="w-full max-w-md rounded-3xl bg-gradient-to-br from-red-800 via-red-950 to-black px-6 py-10 sm:px-10">
                <h1 className="mb-2 text-center text-3xl font-black">
                    TrackBus
                </h1>

                <p className="mb-7 text-center text-zinc-300">
                    Sign in to your account
                </p>

                <form onSubmit={submit} className="space-y-4">
                    <input
                        name="email"
                        type="email"
                        autoComplete="username"
                        required
                        placeholder="Email"
                        className="w-full rounded-xl bg-black px-5 py-4 text-white outline-none ring-red-500 focus:ring-2"
                    />

                    <input
                        name="password"
                        type="password"
                        autoComplete="current-password"
                        required
                        placeholder="Password"
                        className="w-full rounded-xl bg-black px-5 py-4 text-white outline-none ring-red-500 focus:ring-2"
                    />

                    {error && (
                        <p
                            role="alert"
                            className="rounded-xl bg-red-950 p-3 text-sm text-red-200"
                        >
                            {error}
                        </p>
                    )}

                    <button
                        disabled={busy}
                        className="w-full rounded-xl bg-white px-6 py-4 font-bold text-red-800 disabled:opacity-60"
                    >
                        {busy ? 'Signing in…' : 'Login'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-zinc-200">
                    <Link className="underline" to="/forgot-password">
                        Forgot password?
                    </Link>
                </p>

                <p className="mt-3 text-center text-sm text-zinc-200">
                    Student?{' '}
                    <Link className="font-bold underline" to="/register">
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    );
}