import { Head, useForm, router } from '@inertiajs/react';

export default function MfaVerify({ status }) {
    const { data, setData, post, processing, errors } = useForm({ code: '' });

    const submit = (e) => {
        e.preventDefault();
        post(route('mfa.verify.submit'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <Head title="Verify Login" />
            <div className="w-full max-w-sm bg-zinc-900 rounded-2xl shadow-2xl p-8 text-center border border-zinc-800">
                <div className="text-4xl mb-4">📧</div>
                <h1 className="text-2xl font-bold text-white mb-2">Check your email</h1>
                <p className="text-zinc-400 text-sm mb-6">
                    We sent a 6-digit code to your email. It expires in 5 minutes.
                </p>

                {status && <div className="mb-4 text-green-400 text-sm">{status}</div>}

                <form onSubmit={submit} className="space-y-4">
                    <input
                        type="text"
                        value={data.code}
                        onChange={e => setData('code', e.target.value)}
                        maxLength={6}
                        placeholder="000000"
                        className="w-full bg-zinc-800 text-white text-center text-2xl tracking-widest rounded-lg px-4 py-3 border border-zinc-700 focus:outline-none focus:border-white"
                        required autoFocus
                    />
                    {errors.code && <p className="text-red-400 text-xs">{errors.code}</p>}

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-2.5 rounded-lg transition disabled:opacity-50"
                    >
                        {processing ? 'Verifying...' : 'Verify Code'}
                    </button>
                </form>

                <button
                    onClick={() => router.post(route('mfa.resend'))}
                    className="mt-4 text-sm text-zinc-500 hover:text-white transition"
                >
                    Resend code
                </button>
            </div>
        </div>
    );
}