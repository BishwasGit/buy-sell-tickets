import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminLogs({ logs, actions, filters }) {
    const [action, setAction] = useState(filters.action || '');

    const filter = (val) => {
        setAction(val);
        router.get(route('admin.logs'), { action: val }, { preserveState: true });
    };

    const actionColor = {
        login: 'text-white',
        login_failed: 'text-red-400',
        register: 'text-zinc-300',
        logout: 'text-zinc-500',
        'events.store': 'text-zinc-300',
        'orders.store': 'text-zinc-300',
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Activity Logs" />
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
                    <h1 className="text-3xl font-bold text-white">Activity Logs</h1>

                    {/* Filter by action */}
                    <select
                        value={action}
                        onChange={e => filter(e.target.value)}
                        className="bg-zinc-900 text-white text-sm rounded-lg px-3 py-2 border border-zinc-800 focus:outline-none focus:border-white"
                    >
                        <option value="">All Actions</option>
                        {actions.map(a => (
                            <option key={a} value={a}>{a}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-zinc-800">
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Action</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">User</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">IP Address</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Metadata</th>
                                <th className="text-left px-5 py-3 text-xs text-zinc-500 uppercase tracking-wider">Time</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.map(log => (
                                <tr key={log.id} className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition">
                                    <td className="px-5 py-3">
                                        <span className={`text-xs font-mono font-medium ${actionColor[log.action] || 'text-zinc-400'}`}>
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="px-5 py-3">
                                        <p className="text-white text-xs">{log.user?.name ?? '—'}</p>
                                        <p className="text-zinc-600 text-xs">{log.user?.email ?? 'guest'}</p>
                                    </td>
                                    <td className="px-5 py-3 text-zinc-400 font-mono text-xs">
                                        {log.ip_address}
                                    </td>
                                    <td className="px-5 py-3 text-zinc-600 text-xs font-mono max-w-xs truncate">
                                        {log.metadata ? JSON.stringify(log.metadata) : '—'}
                                    </td>
                                    <td className="px-5 py-3 text-zinc-500 text-xs whitespace-nowrap">
                                        {new Date(log.created_at).toLocaleString('en-GB', {
                                            day: 'numeric', month: 'short',
                                            hour: '2-digit', minute: '2-digit', second: '2-digit'
                                        })}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Pagination */}
                    {logs.last_page > 1 && (
                        <div className="flex justify-center gap-2 px-5 py-4 border-t border-zinc-800">
                            {logs.links.map((link, i) => (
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