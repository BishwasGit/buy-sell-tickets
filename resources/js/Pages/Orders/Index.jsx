import { Head, Link } from '@inertiajs/react';

export default function OrdersIndex({ orders }) {
    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="My Orders" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('dashboard')} className="text-sm text-zinc-400 hover:text-white transition">← Dashboard</Link>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-white mb-8">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-20 border border-zinc-800 rounded-xl">
                        <p className="text-zinc-600 mb-4">No orders yet.</p>
                        <Link href={route('events.index')} className="text-white underline text-sm">Browse Events</Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map(order => (
                            <Link
                                key={order.id}
                                href={route('orders.show', order.id)}
                                className="block bg-zinc-900 border border-zinc-800 rounded-xl p-5 hover:border-zinc-600 transition"
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-semibold text-white mb-1">{order.event?.title}</h3>
                                        <p className="text-sm text-zinc-500">
                                            {order.quantity} ticket{order.quantity > 1 ? 's' : ''} ·{' '}
                                            {new Date(order.created_at).toLocaleDateString('en-GB', {
                                                day: 'numeric', month: 'short', year: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-white font-bold">${order.total_amount}</p>
                                        <span className={`text-xs px-2 py-0.5 rounded-full border mt-1 inline-block ${
                                            order.status === 'completed'
                                                ? 'border-white/20 text-white'
                                                : 'border-zinc-700 text-zinc-500'
                                        }`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}