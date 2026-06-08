import { Head, Link, useForm } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import zxcvbn from 'zxcvbn';

const strengthLabel = ['Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'];
const strengthColor = ['bg-red-500', 'bg-orange-500', 'bg-yellow-400', 'bg-zinc-300', 'bg-white'];

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    const [strength, setStrength] = useState(null);

    useEffect(() => {
        if (data.password) setStrength(zxcvbn(data.password));
        else setStrength(null);
    }, [data.password]);

    const submit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-black">
            <Head title="Register" />
            <div className="w-full max-w-md bg-zinc-900 rounded-2xl shadow-2xl p-8 border border-zinc-800">
                <h1 className="text-2xl font-bold text-white mb-1">Create account</h1>
                <p className="text-zinc-400 text-sm mb-6">Join SecureTicket</p>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Name</label>
                        <input
                            type="text"
                            value={data.name}
                            onChange={e => setData('name', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required autoFocus
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Email</label>
                        <input
                            type="email"
                            value={data.email}
                            onChange={e => setData('email', e.target.value)}
                            className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            required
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
                        {strength !== null && (
                            <div className="mt-2">
                                <div className="flex gap-1 mb-1">
                                    {[0,1,2,3,4].map(i => (
                                        <div
                                            key={i}
                                            className={`h-1 flex-1 rounded-full transition-all ${i <= strength.score ? strengthColor[strength.score] : 'bg-zinc-700'}`}
                                        />
                                    ))}
                                </div>
                                <p className="text-xs text-zinc-400">
                                    Strength: <span className="text-white">{strengthLabel[strength.score]}</span>
                                    {strength.feedback.suggestions[0] && (
                                        <span className="text-yellow-400"> — {strength.feedback.suggestions[0]}</span>
                                    )}
                                </p>
                            </div>
                        )}
                        <p className="text-xs text-zinc-600 mt-1">Min 12 chars, uppercase, lowercase, number, symbol</p>
                        {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label className="block text-sm text-zinc-300 mb-1">Confirm Password</label>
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
                        className="w-full bg-white hover:bg-zinc-200 text-black font-semibold py-2.5 rounded-lg transition disabled:opacity-50"
                    >
                        {processing ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <p className="text-center text-zinc-400 text-sm mt-6">
                    Already have an account?{' '}
                    <Link href={route('login')} className="text-white hover:text-zinc-300 transition">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}