import { Head, Link } from '@inertiajs/react';

export default function OrderShow({ order }) {
    return (
        <div className="min-h-screen bg-black text-white">
            <Head title={`Order #${order.id}`} />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('orders.index')} className="text-sm text-zinc-400 hover:text-white transition">← My Orders</Link>
            </nav>

            <main className="max-w-2xl mx-auto px-6 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <h1 className="text-3xl font-bold text-white">Order #{order.id}</h1>
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                        order.status === 'completed' ? 'border-white/20 text-white' : 'border-zinc-700 text-zinc-500'
                    }`}>
                        {order.status}
                    </span>
                </div>

                {/* Order Summary */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 mb-6">
                    <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">Order Summary</h2>
                    <div className="space-y-3">
                        <Row label="Event" value={order.event?.title} />
                        <Row label="Venue" value={order.event?.venue} />
                        <Row label="Date" value={new Date(order.event?.event_date).toLocaleDateString('en-GB', {
                            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                        })} />
                        <Row label="Quantity" value={`${order.quantity} ticket${order.quantity > 1 ? 's' : ''}`} />
                        <div className="border-t border-zinc-800 pt-3">
                            <Row label="Total Paid" value={`$${order.total_amount}`} bold />
                        </div>
                    </div>
                </div>

                {/* Tickets */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                    <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-4">
                        Your Tickets ({order.tickets?.length})
                    </h2>
                    <div className="space-y-3">
                        {order.tickets?.map((ticket, i) => (
                            <Link
                                key={ticket.id}
                                href={route('tickets.show', ticket.id)}
                                className="flex justify-between items-center border border-zinc-800 rounded-lg px-4 py-3 hover:border-zinc-600 transition"
                            >
                                <div>
                                    <p className="text-sm text-white font-medium">Ticket #{i + 1}</p>
                                    <p className="text-xs text-zinc-600 font-mono mt-0.5">{ticket.qr_code}</p>
                                </div>
                                <span className={`text-xs px-2 py-0.5 rounded-full border ${
                                    ticket.status === 'valid'
                                        ? 'border-white/20 text-white'
                                        : 'border-zinc-700 text-zinc-600'
                                }`}>
                                    {ticket.status}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
}

function Row({ label, value, bold }) {
    return (
        <div className="flex justify-between text-sm">
            <span className="text-zinc-500">{label}</span>
            <span className={bold ? 'text-white font-bold' : 'text-white'}>{value}</span>
        </div>
    );
}