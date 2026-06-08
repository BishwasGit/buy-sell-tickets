import { Head, useForm } from '@inertiajs/react';

export default function PasswordExpired() {
    const { data, setData, post, processing, errors } = useForm({
        password: '',
        password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.change.update'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <Head title="Password Expired" />
            <div className="w-full max-w-md bg-zinc-900 rounded-2xl shadow-2xl p-8 border border-zinc-800">
                <div className="text-3xl mb-4">🔒</div>
                <h1 className="text-2xl font-bold text-white mb-1">Password Expired</h1>
                <p className="text-zinc-400 text-sm mb-6">
                    Your password is over 90 days old. Please set a new one to continue.
                </p>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-400 mb-1">New Password</label>
                        <input
                            type="password"
                            value={data.password}
                            onChange={e => setData('password', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required autoFocus
                        />
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                        <p className="text-xs text-zinc-600 mt-1">Min 12 chars, uppercase, lowercase, number, symbol</p>
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-400 mb-1">Confirm Password</label>
                        <input
                            type="password"
                            value={data.password_confirmation}
                            onChange={e => setData('password_confirmation', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50"
                    >
                        {processing ? 'Updating...' : 'Set New Password'}
                    </button>
                </form>
            </div>
        </div>
    );
}