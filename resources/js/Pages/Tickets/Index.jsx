import { Head, Link } from '@inertiajs/react';

export default function TicketsIndex({ tickets }) {
    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="My Tickets" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('dashboard')} className="text-sm text-zinc-400 hover:text-white transition">← Dashboard</Link>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-white mb-8">My Tickets</h1>

                {tickets.length === 0 ? (
                    <div className="text-center py-20 border border-zinc-800 rounded-xl">
                        <p className="text-zinc-600 mb-4">No tickets yet.</p>
                        <Link href={route('events.index')} className="text-white underline text-sm">Browse Events</Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {tickets.map(ticket => (
                            <Link
                                key={ticket.id}
                                href={route('tickets.show', ticket.id)}
                                className="block bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition group"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                                        ticket.status === 'valid'
                                            ? 'border-white/20 text-white'
                                            : 'border-zinc-700 text-zinc-600'
                                    }`}>
                                        {ticket.status}
                                    </span>
                                    <span className="text-xs text-zinc-600">
                                        #{ticket.id}
                                    </span>
                                </div>
                                <h3 className="font-semibold text-white mb-1 group-hover:text-zinc-300 transition">
                                    {ticket.event?.title}
                                </h3>
                                <p className="text-sm text-zinc-500 mb-3">
                                   {ticket.event?.venue}
                                </p>
                                <p className="text-xs text-zinc-600">
                                    {new Date(ticket.event?.event_date).toLocaleDateString('en-GB', {
                                        day: 'numeric', month: 'short', year: 'numeric'
                                    })}
                                </p>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}