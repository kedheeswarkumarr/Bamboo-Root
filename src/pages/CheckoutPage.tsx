import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, ShieldCheck, QrCode, AlertCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { calculateShipping, formatPrice, INDIAN_STATES, fetchStoreSettings, type StoreSettings } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

export default function CheckoutPage() {
  const { items, totalAmount, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'online'>('upi');
  const [paymentReference, setPaymentReference] = useState('');
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  const [form, setForm] = useState({
    customer_name: '',
    email: '',
    phone: '',
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const updateForm = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  useEffect(() => {
    fetchStoreSettings().then(setSettings);
  }, []);

  const minQty = settings?.minimum_order_quantity ?? 30;
  const invalidItems = items.filter((item) => item.quantity < minQty || item.quantity > item.product.stock);
  const belowMinQty = invalidItems.length > 0;
  const shipping = settings ? calculateShipping(totalAmount, settings) : 0;
  const finalTotal = totalAmount + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl font-semibold text-gray-800">Your cart is empty</h1>
        <p className="mt-2 text-gray-500">Add some products before checking out.</p>
        <Link to="/shop" className="mt-6 inline-block btn-primary">Shop Products</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (belowMinQty) {
      setError(`Each product must have at least ${minQty} pieces, and cannot exceed available stock.`);
      return;
    }
    setLoading(true);
    setError(null);

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${supabaseKey}`,
        },
        body: JSON.stringify({
          ...form,
          payment_method: paymentMethod,
          payment_reference: paymentReference,
          items: items.map((item) => ({
            product_id: item.product.id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      clearCart();
      navigate(`/order-confirmation/${data.order_number}`, {
        state: { order: { ...data, ...form, id: data.order_id, created_at: new Date().toISOString(), payment_method: paymentMethod, payment_status: data.payment_status, subtotal_amount: data.subtotal_amount, shipping_amount: data.shipping_amount, free_shipping_threshold: data.free_shipping_threshold, total_amount: data.total_amount }, items, totalAmount },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const paymentOptions: { value: 'upi' | 'online'; label: string; desc: string; disabled?: boolean }[] = [
    { value: 'upi', label: 'UPI', desc: 'Scan the QR code using any UPI app' },
    { value: 'online', label: 'Online Payment', desc: 'Payment provider connection pending', disabled: true },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-gray-500 hover:text-[#2d5f3f]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Cart
      </button>

      <h1 className="font-serif text-3xl font-semibold text-[#1d4530]">Checkout</h1>

      {belowMinQty && (
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <AlertCircle className="h-4 w-4 flex-shrink-0" />
          <span>Each product has a minimum order of {minQty} pieces. Please adjust the quantities before placing your order.</span>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
        {/* Left: Forms */}
        <div className="space-y-6 lg:col-span-2">
          {/* Delivery Address */}
          <Reveal direction="up">
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold text-gray-800">Delivery Address</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label-text">Full Name *</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={form.customer_name}
                  onChange={(e) => updateForm('customer_name', e.target.value)}
                />
              </div>
              <div>
                <label className="label-text">Phone Number *</label>
                <input
                  type="tel"
                  required
                  className="input-field"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  onChange={(e) => updateForm('phone', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-text">Email *</label>
                <input
                  type="email"
                  required
                  className="input-field"
                  value={form.email}
                  onChange={(e) => updateForm('email', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-text">Address Line 1 *</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  placeholder="House/Flat number, Building name"
                  value={form.address_line1}
                  onChange={(e) => updateForm('address_line1', e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className="label-text">Address Line 2</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Area, Landmark (optional)"
                  value={form.address_line2}
                  onChange={(e) => updateForm('address_line2', e.target.value)}
                />
              </div>
              <div>
                <label className="label-text">City *</label>
                <input
                  type="text"
                  required
                  className="input-field"
                  value={form.city}
                  onChange={(e) => updateForm('city', e.target.value)}
                />
              </div>
              <div>
                <label className="label-text">State *</label>
                <select
                  required
                  className="input-field"
                  value={form.state}
                  onChange={(e) => updateForm('state', e.target.value)}
                >
                  <option value="">Select state</option>
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label-text">Pincode *</label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  className="input-field"
                  placeholder="6-digit pincode"
                  value={form.pincode}
                  onChange={(e) => updateForm('pincode', e.target.value.replace(/\D/g, ''))}
                />
              </div>
            </div>
          </div>

          </Reveal>
          {/* Payment Method */}
          <Reveal direction="up" delay={0.1}>
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold text-gray-800">Payment Method</h2>
            <p className="mt-1 text-xs text-gray-500">
              We never store your card details. All payments are processed securely.
            </p>
            <div className="mt-4 space-y-3">
              {paymentOptions.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border-2 p-4 transition-all ${
                    paymentMethod === opt.value
                      ? 'border-[#2d5f3f] bg-[#f5f0e6]'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={paymentMethod === opt.value}
                    onChange={() => !opt.disabled && setPaymentMethod(opt.value)}
                    disabled={opt.disabled}
                    className="mt-1 accent-[#2d5f3f]"
                  />
                  <div>
                    <p className={`font-medium ${opt.disabled ? 'text-gray-400' : 'text-gray-800'}`}>{opt.label}</p>
                    <p className="text-sm text-gray-500">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </div>
            {paymentMethod === 'upi' && (
              <div className="mt-4 rounded-xl border border-[#d4a574]/50 bg-[#fffaf2] p-4">
                <div className="flex items-center gap-2"><QrCode className="h-5 w-5 text-[#2d5f3f]" /><h3 className="font-serif font-semibold text-[#2d5f3f]">Scan to Pay</h3></div>
                <div className="mt-3 flex flex-col items-center rounded-lg border border-dashed border-[#d4a574] bg-white p-5 text-center">
                  <img src="/images/Screenshot_2026-10-09_223616.png" alt="UPI payment QR code" className="h-56 w-56 rounded-lg object-contain" />
                  <p className="mt-3 text-sm font-medium text-gray-700">Scan this QR code in any UPI app</p>
                </div>
                <label className="label-text mt-4">UPI transaction reference *</label>
                <input required className="input-field" placeholder="Enter the reference after payment" value={paymentReference} onChange={(e) => setPaymentReference(e.target.value)} />
              </div>
            )}
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs text-blue-700">
              <ShieldCheck className="h-4 w-4 flex-shrink-0" />
              <span>UPI payment references are recorded for manual verification. Online card payments are not enabled until a payment provider is connected.</span>
            </div>
          </div>
          </Reveal>
        </div>

        {/* Right: Order Summary */}
        <div className="lg:col-span-1">
          <Reveal direction="left" delay={0.2}>
          <div className="card sticky top-24 p-6">
            <h2 className="font-serif text-xl font-semibold text-gray-800">Order Summary</h2>
            <div className="mt-4 space-y-3">
              {items.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <img
                    src={item.product.image_url || ''}
                    alt={item.product.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex-1 text-sm">
                    <p className="font-medium text-gray-800 line-clamp-1">{item.product.name}</p>
                    <p className="text-gray-500">Qty: {item.quantity}</p>
                    <p className="font-medium text-[#2d5f3f]">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-2 border-t border-gray-100 pt-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'text-green-600' : 'text-gray-800'}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
              </div>
              <p className="pt-1 text-xs text-[#2d5f3f]">{shipping === 0 ? 'Congratulations! You qualify for FREE shipping.' : `Add ${formatPrice(Math.max(0, (settings?.free_shipping_threshold ?? 450) - totalAmount))} more to get FREE shipping!`}</p>
            </div>

            <div className="mt-4 flex justify-between border-t border-gray-100 pt-4">
              <span className="font-medium text-gray-800">Total</span>
              <span className="font-serif text-2xl font-semibold text-[#2d5f3f]">
                {formatPrice(finalTotal)}
              </span>
            </div>

            <button
              type="submit"
              disabled={loading || belowMinQty}
              className="btn-primary mt-6 w-full disabled:opacity-60"
            >
              {loading ? 'Placing Order...' : <><Check className="h-5 w-5" /> Place Order</>}
            </button>
            {belowMinQty && (
              <p className="mt-2 text-center text-xs text-amber-600">
                Adjust each product to at least {minQty} pieces before placing your order.
              </p>
            )}
          </div>
          </Reveal>
        </div>
      </form>
    </div>
  );
}
