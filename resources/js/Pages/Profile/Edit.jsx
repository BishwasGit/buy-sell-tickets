import { Head, Link, useForm, router } from '@inertiajs/react';

export default function ProfileEdit({ auth, status }) {
    const user = auth.user;

    const profileForm = useForm({
        name: user.name,
        email: user.email,
    });

    const passwordForm = useForm({
        current_password: '',
        password: '',
        password_confirmation: '',
    });

    const submitProfile = (e) => {
        e.preventDefault();
        profileForm.patch(route('profile.update'));
    };

    const submitPassword = (e) => {
        e.preventDefault();
        passwordForm.put(route('password.update'), {
            onSuccess: () => passwordForm.reset(),
        });
    };

    const toggleMfa = () => {
        if (user.mfa_enabled) {
            router.post(route('mfa.disable'));
        } else {
            router.post(route('mfa.enable'));
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Profile & Security" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('dashboard')} className="text-sm text-zinc-400 hover:text-white transition">← Dashboard</Link>
            </nav>

            <main className="max-w-2xl mx-auto px-6 py-12 space-y-8">
                <h1 className="text-3xl font-bold text-white">Profile & Security</h1>

                {status && <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3 text-green-400 text-sm">{status}</div>}

                {/* Profile Info */}
                <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-5">Profile Information</h2>
                    <form onSubmit={submitProfile} className="space-y-4">
                        <div>
                            <label className="block text-sm text-zinc-400 mb-1">Name</label>
                            <input
                                type="text"
                                value={profileForm.data.name}
                                onChange={e => profileForm.setData('name', e.target.value)}
                                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            />
                            {profileForm.errors.name && <p className="text-red-400 text-xs mt-1">{profileForm.errors.name}</p>}
                        </div>
                        <div>
                            <label className="block text-sm text-zinc-400 mb-1">Email</label>
                            <input
                                type="email"
                                value={profileForm.data.email}
                                onChange={e => profileForm.setData('email', e.target.value)}
                                className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                            />
                            {profileForm.errors.email && <p className="text-red-400 text-xs mt-1">{profileForm.errors.email}</p>}
                        </div>
                        <div className="flex items-center justify-between pt-1">
                            <span className="text-xs text-zinc-600">Role: <span className="text-zinc-400">{user.role}</span></span>
                            <button
                                type="submit"
                                disabled={profileForm.processing}
                                className="bg-white text-black text-sm font-semibold px-5 py-2 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50"
                            >
                                {profileForm.processing ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </form>
                </section>

                {/* Password Change */}
                <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-5">Change Password</h2>
                    <form onSubmit={submitPassword} className="space-y-4">
                        {['current_password', 'password', 'password_confirmation'].map((field) => (
                            <div key={field}>
                                <label className="block text-sm text-zinc-400 mb-1 capitalize">
                                    {field.replace(/_/g, ' ')}
                                </label>
                                <input
                                    type="password"
                                    value={passwordForm.data[field]}
                                    onChange={e => passwordForm.setData(field, e.target.value)}
                                    className="w-full bg-zinc-800 text-white rounded-lg px-4 py-2.5 border border-zinc-700 focus:outline-none focus:border-white"
                                />
                                {passwordForm.errors[field] && (
                                    <p className="text-red-400 text-xs mt-1">{passwordForm.errors[field]}</p>
                                )}
                            </div>
                        ))}
                        <button
                            type="submit"
                            disabled={passwordForm.processing}
                            className="bg-white text-black text-sm font-semibold px-5 py-2 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50"
                        >
                            {passwordForm.processing ? 'Updating...' : 'Update Password'}
                        </button>
                    </form>
                </section>

                {/* MFA Toggle */}
                <section className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">Two-Factor Authentication</h2>
                    <p className="text-zinc-500 text-sm mb-5">
                        {user.mfa_enabled
                            ? 'MFA is enabled. A 6-digit code will be sent to your email on each login.'
                            : 'Add an extra layer of security to your account.'}
                    </p>
                    <button
                        onClick={toggleMfa}
                        className={`text-sm font-semibold px-5 py-2 rounded-lg transition ${
                            user.mfa_enabled
                                ? 'border border-zinc-700 text-zinc-400 hover:border-red-900 hover:text-red-400'
                                : 'bg-white text-black hover:bg-zinc-200'
                        }`}
                    >
                        {user.mfa_enabled ? 'Disable MFA' : 'Enable MFA'}
                    </button>
                </section>

                {/* Danger Zone */}
                <section className="bg-zinc-900 border border-red-900/30 rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-2">Danger Zone</h2>
                    <p className="text-zinc-500 text-sm mb-5">Permanently delete your account and all data.</p>
                    <Link
                        href={route('profile.destroy')}
                        method="delete"
                        as="button"
                        className="text-sm border border-red-900 text-red-400 px-5 py-2 rounded-lg hover:bg-red-900/20 transition"
                        onClick={e => { if (!confirm('Are you sure? This cannot be undone.')) e.preventDefault(); }}
                    >
                        Delete Account
                    </Link>
                </section>
            </main>
        </div>
    );
}