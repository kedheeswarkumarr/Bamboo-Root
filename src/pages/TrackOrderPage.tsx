import { useState } from 'react';
import { Search, Package, CheckCircle2, Truck, Home, AlertCircle } from 'lucide-react';
import { formatPrice, PAYMENT_LABELS } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

type TrackedOrder = { order_number: string; status: string; payment_method: string; payment_status: string; total_amount: number; created_at: string; city: string; state: string };

const steps = ['pending', 'confirmed', 'shipped', 'delivered'];

export default function TrackOrderPage() {
  const [orderNumber, setOrderNumber] = useState('');
  const [email, setEmail] = useState('');
  const [order, setOrder] = useState<TrackedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true); setError(null); setOrder(null);
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/track-order`, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}` },
        body: JSON.stringify({ order_number: orderNumber, email }),
      });
      const data = await response.json();
      if (!response.ok || !data.order) throw new Error(data.error || 'Unable to find this order');
      setOrder(data.order);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to track this order right now');
    } finally { setLoading(false); }
  };

  const currentIndex = order ? steps.indexOf(order.status) : -1;

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up">
        <div className="text-center">
          <Search className="mx-auto h-10 w-10 text-[#2d5f3f]" />
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1d4530]">Track Your Order</h1>
          <p className="mt-3 text-gray-500">Enter your order number and the email used at checkout.</p>
        </div>
      </Reveal>

      <Reveal direction="up" delay={0.1}>
        <form onSubmit={handleSubmit} className="card mt-8 grid gap-4 p-6 sm:grid-cols-2">
          <div><label className="label-text">Order number</label><input required className="input-field" placeholder="DM123456789012" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} /></div>
          <div><label className="label-text">Email address</label><input required type="email" className="input-field" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
          <button disabled={loading} className="btn-primary sm:col-span-2 disabled:opacity-60">{loading ? 'Checking...' : 'Track Order'}</button>
        </form>
      </Reveal>

      {error && <div className="mt-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 animate-scale-in"><AlertCircle className="h-4 w-4" />{error}</div>}

      {order && (
        <Reveal direction="up" delay={0.1}>
          <div className="card mt-8 p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-gray-100 pb-5">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">Order</p>
                <p className="font-serif text-xl font-semibold text-[#2d5f3f]">{order.order_number}</p>
                <p className="mt-1 text-sm text-gray-500">Placed {new Date(order.created_at).toLocaleDateString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="font-serif text-xl font-semibold text-[#2d5f3f]">{formatPrice(order.total_amount)}</p>
                <p className="text-sm text-gray-500">{PAYMENT_LABELS[order.payment_method]}</p>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-4 gap-2">
              {steps.map((step, index) => {
                const done = currentIndex >= index;
                const Icon = index === 0 ? Package : index === 1 ? CheckCircle2 : index === 2 ? Truck : Home;
                return (
                  <div key={step} className="text-center">
                    <div className={`mx-auto flex h-11 w-11 items-center justify-center rounded-full transition-all duration-500 ${done ? 'bg-[#2d5f3f] text-white scale-100' : 'bg-gray-100 text-gray-400 scale-90'}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className={`mt-2 text-xs font-medium capitalize transition-colors duration-500 ${done ? 'text-[#2d5f3f]' : 'text-gray-400'}`}>{step}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl bg-[#f5f0e6] p-4 text-sm text-gray-600">
              <p>Delivery destination: {order.city}, {order.state}</p>
              <p className="mt-1">Payment status: <span className="font-medium capitalize">{order.payment_status.replace('_', ' ')}</span></p>
            </div>
          </div>
        </Reveal>
      )}
    </div>
  );
}
