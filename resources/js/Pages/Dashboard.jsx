import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ auth }) {
    const user = auth.user;

    const roleColor = {
        admin: 'bg-white/10 text-white',
        organizer: 'bg-white/10 text-zinc-300',
        user: 'bg-white/5 text-zinc-400',
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Dashboard" />

            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <span className="text-xl font-bold text-white tracking-tight">SecureTicket</span>
                <div className="flex items-center gap-4">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium border border-zinc-700 ${roleColor[user.role] || roleColor.user}`}>
                        {user.role}
                    </span>
                    <span className="text-zinc-300 text-sm">{user.name}</span>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="text-sm text-zinc-500 hover:text-white transition"
                    >
                        Logout
                    </Link>
                </div>
            </nav>

            <main className="max-w-5xl mx-auto px-6 py-10">
                <h2 className="text-2xl font-bold mb-1">Welcome, {user.name}</h2>
                <p className="text-zinc-500 mb-8">Here's your SecureTicket dashboard.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <DashCard title="Browse Events" desc="Find and buy tickets" href={route('events.index')}  />
                    <DashCard title="My Tickets" desc="View your purchased tickets" href={route('tickets.index')} />
                    <DashCard title="Profile & Security" desc="Update MFA and password" href={route('profile.edit')}/>
                    {(user.role === 'organizer' || user.role === 'admin') && (
                        <DashCard title="Manage Events" desc="Create and manage your events" href={route('events.mine')} />
                    )}
                    {user.role === 'admin' && (
                        <DashCard title="Admin Panel" desc="Users, logs, system overview" href={route('admin.dashboard')} />
                    )}
                </div>
            </main>
        </div>
    );
}

function DashCard({ title, desc, href, icon }) {
    return (
        <Link
            href={href}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-500 hover:bg-zinc-800 transition group"
        >
            <div className="text-3xl mb-3">{icon}</div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-zinc-500 mt-1">{desc}</p>
        </Link>
    );
}