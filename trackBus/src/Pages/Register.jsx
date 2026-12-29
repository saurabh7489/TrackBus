import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const { register, login } = useAuth();
    const navigate = useNavigate();

    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    async function submit(e) {
        e.preventDefault();
        setError('');

        const f = Object.fromEntries(new FormData(e.currentTarget));

        if (f.password !== f.confirm) {
            return setError('Passwords do not match.');
        }

        setBusy(true);

        try {
            await register(f);
            const user = await login({ email: f.email, password: f.password });
            navigate(`/${user.role}`);
        } catch (err) {
            setError(err.response?.data?.message || 'Unable to create account.');
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4">
            <div className="w-full max-w-md rounded-3xl bg-gradient-to-br from-red-800 via-red-950 to-black px-6 py-9 sm:px-10">
                <h1 className="mb-6 text-center text-3xl font-black">
                    Student registration
                </h1>

                <form onSubmit={submit} className="space-y-3">
                    {[
                        ['name', 'Full name', 'text'],
                        ['enrollment', 'Enrollment number', 'text'],
                        ['email', 'Email', 'email'],
                        ['phone', 'Phone number', 'tel'],
                        ['password', 'Password (8+ characters)', 'password'],
                        ['confirm', 'Confirm password', 'password']
                    ].map(([name, placeholder, type]) => (
                        <input
                            key={name}
                            name={name}
                            type={type}
                            required={name !== 'phone' && name !== 'enrollment'}
                            minLength={name === 'password' || name === 'confirm' ? 8 : undefined}
                            placeholder={placeholder}
                            className="w-full rounded-xl bg-black px-5 py-3.5 text-white outline-none"
                        />
                    ))}

                    {error && (
                        <p role="alert" className="text-sm text-red-200">
                            {error}
                        </p>
                    )}

                    <button
                        disabled={busy}
                        className="w-full rounded-xl bg-white px-6 py-4 font-bold text-red-800"
                    >
                        {busy ? 'Creating…' : 'Create student account'}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm">
                    Already registered?{' '}
                    <Link className="underline" to="/login">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}