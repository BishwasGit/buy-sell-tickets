import { Head, Link, useForm } from '@inertiajs/react';

const input = "w-full bg-zinc-900 text-white rounded-lg px-4 py-2.5 border border-zinc-800 focus:outline-none focus:border-white";

function Field({ label, error, children }) {
    return (
        <div>
            <label className="block text-sm text-zinc-400 mb-1">{label}</label>
            {children}
            {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
        </div>
    );
}

export default function EditEvent({ event }) {
    const { data, setData, put, processing, errors } = useForm({
        title: event.title,
        description: event.description,
        venue: event.venue,
        event_date: event.event_date?.slice(0, 16),
        ticket_price: event.ticket_price,
        total_tickets: event.total_tickets,
        status: event.status,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('events.update', event.id));
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Edit Event" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">SecureTicket</Link>
                <Link href={route('events.mine')} className="text-sm text-zinc-400 hover:text-white transition">← My Events</Link>
            </nav>

            <main className="max-w-2xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-white mb-8">Edit Event</h1>

                <form onSubmit={submit} className="space-y-5">
                    <Field label="Title" error={errors.title}>
                        <input type="text" value={data.title} onChange={e => setData('title', e.target.value)} className={input} required />
                    </Field>

                    <Field label="Description" error={errors.description}>
                        <textarea value={data.description} onChange={e => setData('description', e.target.value)} className={`${input} resize-none h-28`} required />
                    </Field>

                    <Field label="Venue" error={errors.venue}>
                        <input type="text" value={data.venue} onChange={e => setData('venue', e.target.value)} className={input} required />
                    </Field>

                    <Field label="Event Date & Time" error={errors.event_date}>
                        <input type="datetime-local" value={data.event_date} onChange={e => setData('event_date', e.target.value)} className={input} required />
                    </Field>

                    <div className="grid grid-cols-2 gap-4">
                        <Field label="Ticket Price ($)" error={errors.ticket_price}>
                            <input type="number" min="0" step="0.01" value={data.ticket_price} onChange={e => setData('ticket_price', e.target.value)} className={input} required />
                        </Field>
                        <Field label="Total Tickets" error={errors.total_tickets}>
                            <input type="number" min="1" value={data.total_tickets} onChange={e => setData('total_tickets', e.target.value)} className={input} required />
                        </Field>
                    </div>

                    <Field label="Status" error={errors.status}>
                        <select value={data.status} onChange={e => setData('status', e.target.value)} className={input}>
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                    </Field>

                    <div className="flex gap-3 pt-2">
                        <button type="submit" disabled={processing} className="flex-1 bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50">
                            {processing ? 'Saving...' : 'Save Changes'}
                        </button>
                        <Link href={route('events.mine')} className="px-6 border border-zinc-700 text-zinc-400 font-medium py-2.5 rounded-lg hover:border-white hover:text-white transition text-center">
                            Cancel
                        </Link>
                    </div>
                </form>
            </main>
        </div>
    );
}