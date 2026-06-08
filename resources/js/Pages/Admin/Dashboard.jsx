import { Head, Link } from '@inertiajs/react';

export default function AdminDashboard({ stats, recent_logs }) {
    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Admin Dashboard" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <span className="text-xs border border-zinc-700 text-zinc-400 px-2 py-1 rounded-full">admin</span>
            </nav>

            <main className="max-w-6xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold text-white mb-8">Admin Panel</h1>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                    <StatCard label="Total Users" value={stats.total_users} />
                    <StatCard label="Total Events" value={stats.total_events} />
                    <StatCard label="Total Orders" value={stats.total_orders} />
                    <StatCard label="Revenue" value={`$${Number(stats.total_revenue).toFixed(2)}`} />
                </div>

                {/* Quick Links */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                    <Link
                        href={route('admin.users')}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition"
                    >
                        <p className="text-2xl mb-2">   </p>
                        <h3 className="font-semibold text-white">Manage Users</h3>
                        <p className="text-sm text-zinc-500 mt-1">View, role-change, lock/unlock users</p>
                    </Link>
                    <Link
                        href={route('admin.logs')}
                        className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition"
                    >
                        <p className="text-2xl mb-2"></p>
                        <h3 className="font-semibold text-white">Activity Logs</h3>
                        <p className="text-sm text-zinc-500 mt-1">Monitor all user actions and security events</p>
                    </Link>
                </div>

                {/* Recent Logs */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Recent Activity</h2>
                        <Link href={route('admin.logs')} className="text-xs text-zinc-500 hover:text-white transition">
                            View all →
                        </Link>
                    </div>
                    <div className="space-y-2">
                        {recent_logs.map(log => (
                            <LogRow key={log.id} log={log} />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ label, value }) {
    return (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{label}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    );
}

function LogRow({ log }) {
    const actionColor = {
        login: 'text-white',
        login_failed: 'text-red-400',
        register: 'text-zinc-300',
        logout: 'text-zinc-500',
    };

    return (
        <div className="flex justify-between items-center py-2 border-b border-zinc-800 last:border-0">
            <div className="flex items-center gap-3">
                <span className={`text-xs font-mono font-medium ${actionColor[log.action] || 'text-zinc-400'}`}>
                    {log.action}
                </span>
                <span className="text-xs text-zinc-600">
                    {log.user?.email ?? 'guest'}
                </span>
            </div>
            <div className="flex items-center gap-4">
                <span className="text-xs text-zinc-700 font-mono">{log.ip_address}</span>
                <span className="text-xs text-zinc-700">
                    {new Date(log.created_at).toLocaleString('en-GB', {
                        day: 'numeric', month: 'short',
                        hour: '2-digit', minute: '2-digit'
                    })}
                </span>
            </div>
        </div>
    );
}