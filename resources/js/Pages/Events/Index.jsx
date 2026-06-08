import { Head, Link, usePage } from '@inertiajs/react';

export default function EventsIndex({ events }) {
    const { auth } = usePage().props;

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Events" />

            {/* Navbar */}
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <div className="flex items-center gap-4">
                    {auth?.user ? (
                        <>
                            {(auth.user.role === 'organizer' || auth.user.role === 'admin') && (
                                <Link
                                    href={route('events.create')}
                                    className="text-sm bg-white text-black px-4 py-1.5 rounded-lg font-semibold hover:bg-zinc-200 transition"
                                >
                                    + Create Event
                                </Link>
                            )}
                            <Link href={route('dashboard')} className="text-sm text-zinc-400 hover:text-white transition">
                                Dashboard
                            </Link>
                        </>
                    ) : (
                        <Link href={route('login')} className="text-sm text-zinc-400 hover:text-white transition">
                            Sign In
                        </Link>
                    )}
                </div>
            </nav>

            {/* Hero */}
            <div className="border-b border-zinc-900 px-6 py-16 text-center">
                <h1 className="text-5xl font-bold text-white mb-3 tracking-tight">Upcoming Events</h1>
                <p className="text-zinc-500 text-lg">Discover events. Buy tickets securely.</p>
            </div>

            {/* Events Grid */}
            <main className="max-w-6xl mx-auto px-6 py-12">
                {events.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-zinc-600 text-lg">No events yet. Check back soon.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {events.map(event => (
                            <EventCard key={event.id} event={event} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}

function EventCard({ event }) {
    const available = event.total_tickets - event.tickets_sold;
    const soldOut = available <= 0;

    return (
        <Link
            href={route('events.show', event.id)}
            className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-600 transition group"
        >
            {/* Color bar based on status */}
            <div className={`h-1 w-full ${soldOut ? 'bg-zinc-700' : 'bg-white'}`} />

            <div className="p-5">
                <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                        soldOut
                            ? 'border-zinc-700 text-zinc-600'
                            : 'border-zinc-600 text-zinc-400'
                    }`}>
                        {soldOut ? 'Sold Out' : `${available} left`}
                    </span>
                    <span className="text-xs text-zinc-600">
                        {new Date(event.event_date).toLocaleDateString('en-GB', {
                            day: 'numeric', month: 'short', year: 'numeric'
                        })}
                    </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-zinc-300 transition">
                    {event.title}
                </h3>
                <p className="text-zinc-500 text-sm mb-4 line-clamp-2">{event.description}</p>

                <div className="flex justify-between items-center">
                    <div>
                        <p className="text-xs text-zinc-600">{event.venue}</p>
                        <p className="text-xs text-zinc-600 mt-0.5">by {event.organizer?.name}</p>
                    </div>
                    <span className="text-white font-bold text-lg">
                        {event.ticket_price == 0 ? 'Free' : `$${event.ticket_price}`}
                    </span>
                </div>
            </div>
        </Link>
    );
}