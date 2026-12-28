```tsx
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ShieldCheck,
  QrCode,
  AlertCircle,
  Leaf,
  MapPin,
  CreditCard,
  Package,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import {
  calculateShipping,
  formatPrice,
  INDIAN_STATES,
  fetchStoreSettings,
  type StoreSettings,
} from '@/lib/supabase';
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

  const invalidItems = items.filter(
    (item) =>
      item.quantity < minQty ||
      item.quantity > item.product.stock
  );

  const belowMinQty = invalidItems.length > 0;
  const shipping = settings
    ? calculateShipping(totalAmount, settings)
    : 0;

  const finalTotal = totalAmount + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[#F8F5EC] px-4 py-20 text-center">
        <div className="mx-auto max-w-lg rounded-3xl border border-[#E5DDCA] bg-white p-10 shadow-sm">
          <Package className="mx-auto h-12 w-12 text-[#536B50]" />
          <h1 className="mt-5 font-serif text-3xl font-semibold text-[#263B2D]">
            Your cart is empty
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Your sustainable shopping journey is waiting to begin.
          </p>
          <Link
            to="/shop"
            className="mt-7 inline-flex items-center justify-center rounded-full bg-[#263B2D] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#536B50]"
          >
            Explore Collection
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (belowMinQty) {
      setError(
        `Each product must have at least ${minQty} pieces, and cannot exceed available stock.`
      );
      return;
    }

    setLoading(true);
    setError(null);

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
    const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

    try {
      const response = await fetch(
        `${supabaseUrl}/functions/v1/create-order`,
        {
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
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to place order');
      }

      clearCart();

      navigate(`/order-confirmation/${data.order_number}`, {
        state: {
          order: {
            ...data,
            ...form,
            id: data.order_id,
            created_at: new Date().toISOString(),
            payment_method: paymentMethod,
            payment_status: data.payment_status,
            subtotal_amount: data.subtotal_amount,
            shipping_amount: data.shipping_amount,
            free_shipping_threshold: data.free_shipping_threshold,
            total_amount: data.total_amount,
          },
          items,
          totalAmount,
        },
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  const paymentOptions: {
    value: 'upi' | 'online';
    label: string;
    desc: string;
    disabled?: boolean;
  }[] = [
    {
      value: 'upi',
      label: 'UPI Payment',
      desc: 'Scan the QR code using any UPI app.',
    },
    {
      value: 'online',
      label: 'Online Payment',
      desc: 'Payment provider connection pending.',
      disabled: true,
    },
  ];

  const sectionTitle =
    'font-serif text-xl font-semibold text-[#263B2D]';

  const inputStyle =
    'mt-2 w-full rounded-xl border border-[#E5DDCA] bg-[#FDFCF8] px-4 py-3 text-sm text-[#263B2D] outline-none transition placeholder:text-gray-400 focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10';

  return (
    <div className="min-h-screen bg-[#F8F5EC]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <Reveal direction="up">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#536B50] transition hover:text-[#263B2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shopping
          </button>

          <div className="mb-8">
            <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8C7953]">
              <Leaf className="h-4 w-4" />
              PRITHVAYANA
            </div>

            <h1 className="font-serif text-3xl font-semibold text-[#263B2D] sm:text-4xl">
              Complete Your Order
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
              A thoughtful choice for a more sustainable lifestyle.
              Complete your details below to continue.
            </p>
          </div>
        </Reveal>

        {/* Order validation */}
        {belowMinQty && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
            <span>
              Each product has a minimum order of {minQty} pieces.
              Please adjust the quantities before placing your order.
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0" />
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid items-start gap-7 lg:grid-cols-3"
        >
          {/* Left column */}
          <div className="space-y-7 lg:col-span-2">

            {/* Delivery Address */}
            <Reveal direction="up">
              <section className="rounded-3xl border border-[#E8E0D0] bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1E8]">
                    <MapPin className="h-5 w-5 text-[#536B50]" />
                  </div>
                  <div>
                    <h2 className={sectionTitle}>
                      Delivery Address
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-sm font-medium text-[#263B2D]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      className={inputStyle}
                      placeholder="Enter your full name"
                      value={form.customer_name}
                      onChange={(e) =>
                        updateForm('customer_name', e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-[#263B2D]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      className={inputStyle}
                      placeholder="10-digit mobile number"
                      value={form.phone}
                      onChange={(e) =>
                        updateForm('phone', e.target.value)
                      }
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-[#263B2D]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className={inputStyle}
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) =>
                        updateForm('email', e.target.value)
                      }
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-[#263B2D]">
                      Address Line 1 *
                    </label>
                    <input
                      type="text"
                      required
                      className={inputStyle}
                      placeholder="House/Flat number, Building name"
                      value={form.address_line1}
                      onChange={(e) =>
                        updateForm('address_line1', e.target.value)
                      }
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-sm font-medium text-[#263B2D]">
                      Address Line 2
                    </label>
                    <input
                      type="text"
                      className={inputStyle}
                      placeholder="Area, Landmark (optional)"
                      value={form.address_line2}
                      onChange={(e) =>
                        updateForm('address_line2', e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-[#263B2D]">
                      City *
                    </label>
                    <input
                      type="text"
                      required
                      className={inputStyle}
                      placeholder="Your city"
                      value={form.city}
                      onChange={(e) =>
                        updateForm('city', e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-[#263B2D]">
                      State *
                    </label>
                    <select
                      required
                      className={inputStyle}
                      value={form.state}
                      onChange={(e) =>
                        updateForm('state', e.target.value)
                      }
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-[#263B2D]">
                      Pincode *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={6}
                      className={inputStyle}
                      placeholder="6-digit pincode"
                      value={form.pincode}
                      onChange={(e) =>
                        updateForm(
                          'pincode',
                          e.target.value.replace(/\D/g, '')
                        )
                      }
                    />
                  </div>
                </div>
              </section>
            </Reveal>

            {/* Payment Method */}
            <Reveal direction="up" delay={0.1}>
              <section className="rounded-3xl border border-[#E8E0D0] bg-white p-5 shadow-sm sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1E8]">
                    <CreditCard className="h-5 w-5 text-[#536B50]" />
                  </div>
                  <div>
                    <h2 className={sectionTitle}>
                      Payment Method
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      Choose your preferred payment option.
                    </p>
                  </div>
                </div>

                <p className="mb-5 text-xs leading-5 text-gray-500">
                  We never store your card details. Payment references
                  submitted through this page are used for manual
                  verification.
                </p>

                <div className="space-y-3">
                  {paymentOptions.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-start gap-4 rounded-2xl border-2 p-4 transition ${
                        paymentMethod === opt.value
                          ? 'border-[#536B50] bg-[#F4F5EE]'
                          : 'border-[#E8E0D0] bg-white'
                      } ${
                        opt.disabled
                          ? 'cursor-not-allowed opacity-60'
                          : 'cursor-pointer'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={opt.value}
                        checked={paymentMethod === opt.value}
                        onChange={() =>
                          !opt.disabled &&
                          setPaymentMethod(opt.value)
                        }
                        disabled={opt.disabled}
                        className="mt-1 accent-[#263B2D]"
                      />

                      <div>
                        <p className="font-semibold text-[#263B2D]">
                          {opt.label}
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                          {opt.desc}
                        </p>
                      </div>
                    </label>
                  ))}
                </div>

                {/* UPI QR */}
                {paymentMethod === 'upi' && (
                  <div className="mt-6 rounded-2xl border border-[#E5D6B5] bg-[#FBF8F0] p-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9EDE3]">
                        <QrCode className="h-5 w-5 text-[#536B50]" />
                      </div>
                      <div>
                        <h3 className="font-serif text-lg font-semibold text-[#263B2D]">
                          Scan to Pay
                        </h3>
                        <p className="text-xs text-gray-500">
                          Use any supported UPI application.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col items-center rounded-2xl border border-dashed border-[#D9C99A] bg-white p-5 text-center">
                      <img
                        src="/images/Screenshot_2026-10-09_223616.png"
                        alt="UPI payment QR code"
                        className="h-56 w-56 rounded-lg object-contain"
                      />

                      <p className="mt-4 text-sm font-medium text-[#263B2D]">
                        Scan this QR code in any UPI app
                      </p>
                    </div>

                    <label className="mt-5 block text-sm font-medium text-[#263B2D]">
                      UPI Transaction Reference *
                    </label>

                    <input
                      required
                      className={inputStyle}
                      placeholder="Enter reference after payment"
                      value={paymentReference}
                      onChange={(e) =>
                        setPaymentReference(e.target.value)
                      }
                    />
                  </div>
                )}

                <div className="mt-5 flex items-start gap-3 rounded-xl bg-[#EEF1E8] p-4 text-xs leading-5 text-[#536B50]">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0" />
                  <span>
                    UPI payment references are recorded for manual
                    verification. Online card payments are not enabled
                    until a payment provider is connected.
                  </span>
                </div>
              </section>
            </Reveal>
          </div>

          {/* Right column: Order Summary */}
          <div className="lg:col-span-1">
            <Reveal direction="left" delay={0.2}>
              <section className="rounded-3xl border border-[#E8E0D0] bg-white p-5 shadow-sm lg:sticky lg:top-24 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF1E8]">
                    <Package className="h-5 w-5 text-[#536B50]" />
                  </div>
                  <h2 className={sectionTitle}>
                    Order Summary
                  </h2>
                </div>

                <div className="mt-6 space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-3"
                    >
                      <img
                        src={item.product.image_url || ''}
                        alt={item.product.name}
                        className="h-16 w-16 rounded-xl border border-[#E8E0D0] bg-[#F8F5EC] object-cover"
                      />

                      <div className="min-w-0 flex-1 text-sm">
                        <p className="line-clamp-2 font-semibold text-[#263B2D]">
                          {item.product.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Quantity: {item.quantity}
                        </p>
                        <p className="mt-1 font-semibold text-[#536B50]">
                          {formatPrice(
                            item.product.price * item.quantity
                          )}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-[#E8E0D0] pt-5 text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-[#263B2D]">
                      {formatPrice(totalAmount)}
                    </span>
                  </div>

                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span
                      className={
                        shipping === 0
                          ? 'font-semibold text-[#536B50]'
                          : 'font-medium text-[#263B2D]'
                      }
                    >
                      {shipping === 0
                        ? 'Free'
                        : formatPrice(shipping)}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#F4F5EE] p-3 text-xs leading-5 text-[#536B50]">
                    {shipping === 0
                      ? 'Congratulations! You qualify for free shipping.'
                      : `Add ${formatPrice(
                          Math.max(
                            0,
                            (settings?.free_shipping_threshold ?? 450) -
                              totalAmount
                          )
                        )} more to get free shipping!`}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E8E0D0] pt-5">
                  <span className="font-semibold text-[#263B2D]">
                    Total Amount
                  </span>
                  <span className="font-serif text-2xl font-semibold text-[#263B2D]">
                    {formatPrice(finalTotal)}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading || belowMinQty}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#536B50] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? (
                    'Placing Order...'
                  ) : (
                    <>
                      <Check className="h-5 w-5" />
                      Place Order
                    </>
                  )}
                </button>

                {belowMinQty && (
                  <p className="mt-3 text-center text-xs leading-5 text-amber-700">
                    Adjust each product to at least {minQty} pieces
                    before placing your order.
                  </p>
                )}

                <div className="mt-5 flex items-center justify-center gap-2 text-center text-xs text-gray-400">
                  <ShieldCheck className="h-4 w-4" />
                  Thank you for choosing sustainable living.
                </div>
              </section>
            </Reveal>
          </div>
        </form>
      </div>
    </div>
  );
}
```
