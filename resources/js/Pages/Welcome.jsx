import { Head, Link, useForm } from '@inertiajs/react';

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <Head title="Login" />
            <div className="w-full max-w-md bg-zinc-900 rounded-2xl shadow-2xl p-8 border border-zinc-800">
                <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
                <p className="text-zinc-400 text-sm mb-6">Sign in to SecureTicket</p>

                {status && <div className="mb-4 text-green-400 text-sm">{status}</div>}

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required autoFocus
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required
                        />
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm text-zinc-400">
                            <input
                                type="checkbox"
                                checked={data.remember}
                                onChange={e => setData('remember', e.target.checked)}
                                className="rounded"
                            />
                            Remember me
                        </label>
                        {canResetPassword && (
                            <Link href={route('password.request')} className="text-sm text-zinc-400 hover:text-white transition">
                                Forgot password?
                            </Link>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-2.5 rounded-lg transition disabled:opacity-50"
                    >
                        {processing ? 'Signing in...' : 'Sign In'}
                    </button>
                </form>

                <p className="text-center text-zinc-400 text-sm mt-6">
                    Don't have an account?{' '}
                    <Link href={route('register')} className="text-white hover:text-zinc-300 transition">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
}