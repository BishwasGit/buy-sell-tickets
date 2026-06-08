import { Head, Link, useForm, usePage } from '@inertiajs/react';

export default function EventShow({ event }) {
    const { auth } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        event_id: event.id,
        quantity: 1,
    });

    const available = event.total_tickets - event.tickets_sold;
    const soldOut = available <= 0;

    const submit = (e) => {
        e.preventDefault();
        post(route('orders.checkout'));
    };

    const canEdit = auth?.user &&
        (auth.user.role === 'admin' ||
        (auth.user.role === 'organizer' && auth.user.id === event.organizer_id));

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title={event.title} />

            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('events.index')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <Link href={route('events.index')} className="text-sm text-zinc-400 hover:text-white transition">
                    ← Back to Events
                </Link>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                {/* Header */}
                <div className="mb-8">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-xs border border-zinc-700 text-zinc-400 px-2 py-0.5 rounded-full">
                            {event.status}
                        </span>
                        {soldOut && (
                            <span className="text-xs border border-zinc-700 text-zinc-600 px-2 py-0.5 rounded-full">
                                Sold Out
                            </span>
                        )}
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-2">{event.title}</h1>
                    <p className="text-zinc-500">by {event.organizer?.name}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Details */}
                    <div className="md:col-span-2 space-y-6">
                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                            <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">About</h2>
                            <p className="text-zinc-300 leading-relaxed">{event.description}</p>
                        </div>

                        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Date & Time</p>
                                <p className="text-white font-medium">
                                    {new Date(event.event_date).toLocaleDateString('en-GB', {
                                        weekday: 'long', day: 'numeric',
                                        month: 'long', year: 'numeric'
                                    })}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Venue</p>
                                <p className="text-white font-medium">{event.venue}</p>
                            </div>
                            <div>
                                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Available</p>
                                <p className="text-white font-medium">{available} / {event.total_tickets}</p>
                            </div>
                            <div>
                                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Price</p>
                                <p className="text-white font-medium text-xl">
                                    {event.ticket_price == 0 ? 'Free' : `$${event.ticket_price}`}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Purchase box */}
                    <div className="space-y-4">
                        {auth?.user ? (
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                                <h2 className="font-bold text-white mb-4">Get Tickets</h2>
                                {soldOut ? (
                                    <p className="text-zinc-600 text-sm">This event is sold out.</p>
                                ) : (
                                    <form onSubmit={submit} className="space-y-4">
                                        <div>
                                            <label className="block text-sm text-zinc-400 mb-1">Quantity</label>
                                            <select
                                                value={data.quantity}
                                                onChange={e => setData('quantity', parseInt(e.target.value))}
                                                className="w-full bg-zinc-800 text-white rounded-lg px-3 py-2 border border-zinc-700 focus:outline-none focus:border-white"
                                            >
                                                {[...Array(Math.min(10, available))].map((_, i) => (
                                                    <option key={i+1} value={i+1}>{i+1}</option>
                                                ))}
                                            </select>
                                            {errors.quantity && <p className="text-red-400 text-xs mt-1">{errors.quantity}</p>}
                                        </div>

                                        <div className="border-t border-zinc-800 pt-3">
                                            <div className="flex justify-between text-sm text-zinc-400 mb-1">
                                                <span>Subtotal</span>
                                                <span>${(event.ticket_price * data.quantity).toFixed(2)}</span>
                                            </div>
                                            <div className="flex justify-between font-bold text-white">
                                                <span>Total</span>
                                                <span>${(event.ticket_price * data.quantity).toFixed(2)}</span>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50"
                                        >
                                            {processing ? 'Processing...' : 'Buy Tickets'}
                                        </button>
                                    </form>
                                )}
                            </div>
                        ) : (
                            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 text-center">
                                <p className="text-zinc-400 text-sm mb-4">Sign in to purchase tickets</p>
                                <Link
                                    href={route('login')}
                                    className="block w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-zinc-200 transition text-center"
                                >
                                    Sign In
                                </Link>
                            </div>
                        )}

                        {/* Edit button for organizer/admin */}
                        {canEdit && (
                            <Link
                                href={route('events.edit', event.id)}
                                className="block w-full border border-zinc-700 text-zinc-400 font-medium py-2.5 rounded-lg hover:border-white hover:text-white transition text-center text-sm"
                            >
                                Edit Event
                            </Link>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}