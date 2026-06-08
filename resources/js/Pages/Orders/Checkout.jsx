import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import {
    Elements,
    PaymentElement,
    useStripe,
    useElements
} from '@stripe/react-stripe-js';

export default function Checkout({ event, quantity, total_amount, client_secret, stripe_key }) {
    const stripePromise = loadStripe(stripe_key);

    const appearance = {
        theme: 'night',
        variables: {
            colorPrimary: '#ffffff',
            colorBackground: '#18181b',
            colorText: '#ffffff',
            colorDanger: '#f87171',
            borderRadius: '8px',
        },
    };

    return (
        <div className="min-h-screen bg-black text-white">
            <Head title="Checkout" />
            <nav className="bg-zinc-900 border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
                <Link href={route('dashboard')} className="text-xl font-bold text-white tracking-tight">
                    SecureTicket
                </Link>
                <Link href={route('events.show', event.id)} className="text-sm text-zinc-400 hover:text-white transition">
                    Cancel
                </Link>
            </nav>

            <main className="max-w-4xl mx-auto px-6 py-12">
                <h1 className="text-3xl font-bold text-white mb-8">Checkout</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Order Summary */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 h-fit">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-5">
                            Order Summary
                        </h2>
                        <div className="space-y-3">
                            <Row label="Event" value={event.title} />
                            <Row label="Venue" value={event.venue} />
                            <Row label="Date" value={new Date(event.event_date).toLocaleDateString('en-GB', {
                                day: 'numeric', month: 'long', year: 'numeric'
                            })} />
                            <Row label="Quantity" value={`${quantity} ticket${quantity > 1 ? 's' : ''}`} />
                            <Row label="Price each" value={`$${event.ticket_price}`} />
                            <div className="border-t border-zinc-800 pt-3">
                                <Row label="Total" value={`$${total_amount.toFixed(2)}`} bold />
                            </div>
                        </div>
                    </div>

                    {/* Payment Form */}
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
                        <h2 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-5">
                            Payment Details
                        </h2>
                        <Elements stripe={stripePromise} options={{ clientSecret: client_secret, appearance }}>
                            <CheckoutForm
                                eventId={event.id}
                                quantity={quantity}
                            />
                        </Elements>
                    </div>
                </div>
            </main>
        </div>
    );
}

function CheckoutForm({ eventId, quantity }) {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setLoading(true);
        setError(null);

        const { error: submitError } = await elements.submit();
        if (submitError) {
            setError(submitError.message);
            setLoading(false);
            return;
        }

        const { error: confirmError, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: 'if_required',
        });

        if (confirmError) {
            setError(confirmError.message);
            setLoading(false);
            return;
        }

        // Payment confirmed — send to backend
        router.post(route('orders.store'), {
            event_id:           eventId,
            quantity:           quantity,
            payment_intent_id:  paymentIntent.id,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <PaymentElement />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
                type="submit"
                disabled={!stripe || loading}
                className="w-full bg-white text-black font-semibold py-2.5 rounded-lg hover:bg-zinc-200 transition disabled:opacity-50"
            >
                {loading ? 'Processing...' : 'Pay Now'}
            </button>
            <p className="text-xs text-zinc-600 text-center">
                Payments secured by Stripe. Your card details never touch our servers.
            </p>
        </form>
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
