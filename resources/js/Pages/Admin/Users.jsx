import { Head, Link, router, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminUsers({ users, search }) {
    const [searchVal, setSearchVal] = useState(search || '');

    const doSearch = (e) => {
        e.preventDefault();
        router.get(route('admin.users'), { search: searchVal }, { preserveState: true });
    };

    const updateRole = (userId, role) => {
        router.patch(route('admin.users.role', userId), { role });
    };

    const toggleLock = (userId) => {
        router.post(route('admin.users.lock', userId));
    };

    const deleteUser = (userId) => {
        if (confirm('Delete this user permanently?')) {
            router.delete(route('admin.users.destroy', userId));
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Manage Users" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('admin.dashboard')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <Link href={route('admin.dashboard')} className="text-sm text-zinc-400 hover:text-white transition">
                    ← Admin
                </Link>
            </nav>

            <main className="max-w-6xl mx-auto px-6 py-10">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-white">Users</h1>
                    <form onSubmit={doSearch} className="flex gap-2">
                        <input
                            type="text"
                            value={searchVal}
                            onChange={e => setSearchVal(e.target.value)}
                            placeholder="Search name or email..."
                            className="bg-zinc-900 text-white rounded-lg px-4 py-2 border border-zinc-800 focus:outline-none focus:border-white text-sm w-64"
                        />
                        <button
                            type="submit"
                            className="bg-white text-black text-sm font-semibold px-4 py-2 rounded-lg hover:bg-zinc-200 transition"
                        >
                            Search
                        </button>
                    </form>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-zinc-800">
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">User</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Role</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Status</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">MFA</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Joined</th>
                                <th className="text-right px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map(user => (
                                <tr key={user.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition">
                                    <td className="px-5 py-3">
                                        <p className="text-white font-medium">{user.name}</p>
                                        <p className="text-zinc-500 text-xs">{user.email}</p>
                                    </td>
                                    <td className="px-5 py-3">
                                        <select
                                            value={user.role}
                                            onChange={e => updateRole(user.id, e.target.value)}
                                            className="bg-zinc-800 text-white text-xs rounded px-2 py-1 border border-zinc-700 focus:outline-none"
                                        >
                                            <option value="user">user</option>
                                            <option value="organizer">organizer</option>
                                            <option value="admin">admin</option>
                                        </select>
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                                            user.locked_until && new Date(user.locked_until) > new Date()
                                                ? 'border-red-900 text-red-400'
                                                : 'border-zinc-700 text-zinc-400'
                                        }`}>
                                            {user.locked_until && new Date(user.locked_until) > new Date()
                                                ? 'locked' : 'active'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <span className={`text-xs ${user.mfa_enabled ? 'text-white' : 'text-zinc-600'}`}>
                                            {user.mfa_enabled ? '✓ on' : '✗ off'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3 text-zinc-500 text-xs">
                                        {new Date(user.created_at).toLocaleDateString('en-GB', {
                                            day: 'numeric', month: 'short', year: 'numeric'
                                        })}
                                    </td>
                                    <td className="px-5 py-3 text-right">
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => toggleLock(user.id)}
                                                className="text-xs border border-zinc-700 text-zinc-400 px-2 py-1 rounded hover:border-white hover:text-white transition"
                                            >
                                                {user.locked_until && new Date(user.locked_until) > new Date()
                                                    ? 'Unlock' : 'Lock'}
                                            </button>
                                            <button
                                                onClick={() => deleteUser(user.id)}
                                                className="text-xs border border-zinc-800 text-zinc-600 px-2 py-1 rounded hover:border-red-900 hover:text-red-400 transition"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    {users.last_page > 1 && (
                        <div className="flex justify-center gap-2 px-5 py-4 border-t border-zinc-800">
                            {users.links.map((link, i) => (
                                <button
                                    key={i}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    className={`text-xs px-3 py-1.5 rounded border transition ${
                                        link.active
                                            ? 'bg-white text-black border-white'
                                            : 'border-zinc-700 text-zinc-400 hover:border-white hover:text-white disabled:opacity-30'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}