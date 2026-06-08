import { Head, Link, router } from '@inertiajs/react';

export default function MyEvents({ events }) {
    const publish = (id) => {
        router.post(route('events.publish', id));
    };

    const destroy = (id) => {
        if (confirm('Delete this event?')) {
            router.delete(route('events.destroy', id));
        }
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="My Events" />

            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <Link
                    href={route('events.create')}
                    className="text-sm bg-white text-black px-4 py-1.5 rounded-lg font-semibold hover:bg-zinc-200 transition"
                >
                    + Create Event
                </Link>
            </nav>

            <main className="max-w-5xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-white mb-8">My Events</h1>

                {events.length === 0 ? (
                    <div className="text-center py-20 border border-zinc-800 rounded-xl">
                        <p className="text-zinc-600 mb-4">No events yet.</p>
                        <Link href={route('events.create')} className="text-white underline text-sm">
                            Create your first event
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {events.map(event => (
                            <div key={event.id} className="bg-zinc-900 border border-zinc-800 rounded-xl p-5 flex justify-between items-center">
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-semibold text-white">{event.title}</h3>
                                        <span className={`text-xs px-2 py-0.5 rounded-full border ${
                                            event.status === 'published'
                                                ? 'border-white/20 text-white'
                                                : event.status === 'cancelled'
                                                ? 'border-zinc-700 text-zinc-600'
                                                : 'border-zinc-700 text-zinc-400'
                                        }`}>
                                            {event.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-zinc-500">
                                        {new Date(event.event_date).toLocaleDateString('en-GB', {
                                            day: 'numeric', month: 'short', year: 'numeric'
                                        })} · {event.venue} · {event.tickets_sold}/{event.total_tickets} sold
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    {event.status === 'draft' && (
                                        <button
                                            onClick={() => publish(event.id)}
                                            className="text-xs bg-white text-black px-3 py-1.5 rounded-lg font-medium hover:bg-zinc-200 transition"
                                        >
                                            Publish
                                        </button>
                                    )}
                                    <Link
                                        href={route('events.edit', event.id)}
                                        className="text-xs border border-zinc-700 text-zinc-400 px-3 py-1.5 rounded-lg hover:border-white hover:text-white transition"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => destroy(event.id)}
                                        className="text-xs border border-zinc-800 text-zinc-600 px-3 py-1.5 rounded-lg hover:border-red-900 hover:text-red-400 transition"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}