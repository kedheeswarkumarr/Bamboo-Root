
import { useState } from 'react';
import {
  Search,
  Package,
  CheckCircle2,
  Truck,
  Home,
  AlertCircle,
  Leaf,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { formatPrice, PAYMENT_LABELS } from '@/lib/supabase';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

type TrackedOrder = {
  order_number: string;
  status: string;
  payment_method: string;
  payment_status: string;
  total_amount: number;
  created_at: string;
  city: string;
  state: string;
};

const steps = ['pending', 'confirmed', 'shipped', 'delivered'];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setOrder(null);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-order`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            order_number: orderNumber.trim(),
            email: email.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.order) {
        throw new Error(data.error || 'Unable to find this order');
      }

      setOrder(data.order);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'Unable to track this order right now'
      );
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = order ? steps.indexOf(order.status) : -1;

  const statusLabels: Record<string, string> = {
    pending: 'Order Placed',
    confirmed: 'Order Confirmed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };

  return (
    <>
      <SEO
        title="Track Your Order | PRITHVAYANA"
        description="Track your PRITHVAYANA order using your order number and checkout email address."
        path="/track-order"
        noindex
      />

      <div className="min-h-screen bg-[#F8F5EC]">
        <section className="relative overflow-hidden bg-[#263B2D] px-4 py-16 text-center sm:px-6 lg:py-20">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-28 -right-16 h-72 w-72 rounded-full border border-white/10" />

          <Reveal direction="up">
            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
                <Package className="h-8 w-8 text-[#D9C99A]" />
              </div>

              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
                PRITHVAYANA
              </p>

              <h1 className="mt-3 font-serif text-4xl font-semibold text-[#F8F5EC] sm:text-5xl">
                Track Your Order
              </h1>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#F8F5EC]/75 sm:text-base">
                Every order has a journey. Follow yours and stay updated on its
                progress from confirmation to delivery.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <Reveal direction="up">
            <div className="mx-auto max-w-2xl rounded-2xl border border-[#E6DFCF] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-7 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EEE3]">
                  <Search className="h-6 w-6 text-[#536B50]" />
                </div>

                <h2 className="mt-4 font-serif text-2xl font-semibold text-[#263B2D]">
                  Find Your Order
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Enter your order number and the email address used during
                  checkout.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="grid gap-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#263B2D]">
                    Order Number
                  </label>
                  <input
                    required
                    className="w-full rounded-xl border border-[#DED8C9] bg-[#FCFBF7] px-4 py-3 text-sm text-[#263B2D] outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/15"
                    placeholder="Enter your order number"
                    value={orderNumber}
                    onChange={(e) => setOrderNumber(e.target.value)}
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#263B2D]">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    className="w-full rounded-xl border border-[#DED8C9] bg-[#FCFBF7] px-4 py-3 text-sm text-[#263B2D] outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/15"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#263B2D] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#536B50] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Search className="h-4 w-4" />
                  {loading ? 'Checking Your Order...' : 'Track My Order'}
                </button>
              </form>

              <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F5F2E9] p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#536B50]" />
                <p className="text-xs leading-5 text-gray-600">
                  Your order details are checked using your order number and
                  checkout email address.
                </p>
              </div>
            </div>
          </Reveal>

          {error && (
            <div className="mx-auto mt-6 flex max-w-2xl items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-4 text-sm text-red-700">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {order && (
            <Reveal direction="up" delay={0.1}>
              <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-[#E6DFCF] bg-white shadow-sm">
                <div className="border-b border-[#EAE5D9] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B8B7A]">
                        Order Details
                      </p>

                      <h2 className="mt-2 font-serif text-2xl font-semibold text-[#263B2D]">
                        {order.order_number}
                      </h2>

                      <p className="mt-2 text-sm text-gray-500">
                        Placed on{' '}
                        {new Date(order.created_at).toLocaleDateString('en-IN')}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xs uppercase tracking-wider text-gray-500">
                        Total Amount
                      </p>

                      <p className="mt-1 font-serif text-2xl font-semibold text-[#263B2D]">
                        {formatPrice(order.total_amount)}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {PAYMENT_LABELS[order.payment_method] ||
                          order.payment_method}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B8B7A]">
                      Order Journey
                    </p>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#263B2D]">
                      Your Order Progress
                    </h3>
                  </div>

                  {order.status === 'cancelled' ? (
                    <div className="mt-8 rounded-xl bg-red-50 p-5 text-center">
                      <AlertCircle className="mx-auto h-9 w-9 text-red-500" />
                      <p className="mt-3 font-semibold text-red-700">
                        This order has been cancelled.
                      </p>
                    </div>
                  ) : (
                    <div className="relative mt-10 grid grid-cols-4 gap-2">
                      {steps.map((step, index) => {
                        const done = currentIndex >= index;
                        const Icon =
                          index === 0
                            ? Package
                            : index === 1
                              ? CheckCircle2
                              : index === 2
                                ? Truck
                                : Home;

                        return (
                          <div key={step} className="relative z-10 text-center">
                            <div
                              className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full transition ${
                                done
                                  ? 'bg-[#263B2D] text-[#D9C99A]'
                                  : 'bg-[#F1EEE3] text-[#9B9B8B]'
                              }`}
                            >
                              <Icon className="h-5 w-5" />
                            </div>

                            <p
                              className={`mt-3 text-xs font-semibold sm:text-sm ${
                                done ? 'text-[#263B2D]' : 'text-gray-400'
                              }`}
                            >
                              {statusLabels[step]}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  <div className="mt-9 grid gap-4 rounded-xl bg-[#F8F6EF] p-5 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#536B50]" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-gray-500">
                          Delivery Location
                        </p>
                        <p className="mt-1 text-sm font-medium text-[#263B2D]">
                          {[order.city, order.state].filter(Boolean).join(', ') ||
                            'Location not available'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-[#536B50]" />
                      <div>
                        <p className="text-xs uppercase tracking-wider text-gray-500">
                          Payment Status
                        </p>
                        <p className="mt-1 text-sm font-medium capitalize text-[#263B2D]">
                          {order.payment_status || 'Not available'}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-6 text-center text-xs leading-5 text-gray-500">
                    Thank you for choosing PRITHVAYANA. We appreciate your
                    support for a more sustainable lifestyle.
                  </p>
                </div>
              </div>
            </Reveal>
          )}
        </section>
      </div>
    </>
  );
}
