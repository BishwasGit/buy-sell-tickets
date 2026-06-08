import { Head, Link } from '@inertiajs/react';
import {QRCodeSVG} from 'qrcode.react';

export default function TicketShow({ ticket }) {
    return (
        <div className="min-h-screen bg-black text-white">
            <Head title={`Ticket #${ticket.id}`} />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('tickets.index')} className="text-sm text-zinc-400 hover:text-white transition">← My Tickets</Link>
            </nav>

            <main className="max-w-sm mx-auto px-6 py-12">
                {/* Ticket Card */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                    {/* Top strip */}
                    <div className="bg-white px-6 py-4">
                        <p className="text-black text-xs font-semibold uppercase tracking-widest">SecureTicket</p>
                        <h2 className="text-black text-xl font-bold mt-0.5">{ticket.event?.title}</h2>
                    </div>

                    {/* Dashed divider */}
                    <div className="border-t-2 border-dashed border-zinc-700 mx-6" />

                    {/* Details */}
                    <div className="px-6 py-5 space-y-4">
                        <TicketRow label="Venue" value={ticket.event?.venue} />
                        <TicketRow label="Date" value={new Date(ticket.event?.event_date).toLocaleDateString('en-GB', {
                            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
                        })} />
                        <TicketRow label="Status" value={ticket.status} />
                        <TicketRow label="Order" value={`#${ticket.order_id}`} />
                    </div>

                    {/* Dashed divider */}
                    <div className="border-t-2 border-dashed border-zinc-700 mx-6" />

                    {/* QR placeholder */}
                    <div className="px-6 py-6 flex flex-col items-center">
                            <div className="bg-white p-3 rounded-xl mb-3">
                                <QRCodeSVG
                                    value={ticket.qr_code}
                                    size={128}
                                    bgColor="#ffffff"
                                    fgColor="#000000"
                                    level="H"
                                />
                            </div>
                            <p className="text-xs text-zinc-600 font-mono text-center break-all mt-1">{ticket.qr_code}</p>
                            <p className="text-xs text-zinc-700 mt-1">Ticket #{ticket.id}</p>
                        </div>
                </div>

                <Link
                    href={route('orders.show', ticket.order_id)}
                    className="block mt-4 text-center text-sm text-zinc-500 hover:text-white transition"
                >
                    View Order →
                </Link>
            </main>
        </div>
    );
}

function TicketRow({ label, value }) {
    return (
        <div>
            <p className="text-xs text-zinc-600 uppercase tracking-wider">{label}</p>
            <p className="text-white text-sm font-medium mt-0.5">{value}</p>
        </div>
    );
}