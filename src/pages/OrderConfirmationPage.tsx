```tsx
import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import {
  CheckCircle2,
  Package,
  Home,
  ShoppingBag,
  MessageCircle,
  Printer,
  Leaf,
  MapPin,
  CalendarDays,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import {
  supabase,
  formatPrice,
  PAYMENT_LABELS,
  type Order,
  type OrderItem,
  type CartItem,
} from '@/lib/supabase';
import Reveal from '@/components/Reveal';

export default function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const location = useLocation();

  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  const passedState = location.state as {
    order?: Partial<Order>;
    items?: CartItem[];
    totalAmount?: number;
  } | null;

  const passedOrder = passedState?.order;
  const passedItems = passedState?.items;

  const whatsappNumber = order?.whatsapp_recipient || '94933020083';

  const orderDate = order?.created_at
    ? new Date(order.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : new Date().toLocaleDateString('en-IN');

  useEffect(() => {
    if (passedOrder && passedItems) {
      setOrder(passedOrder as Order);
      setLoading(false);
      return;
    }

    if (!orderNumber) {
      setLoading(false);
      return;
    }

    async function fetchOrder() {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .eq('order_number', orderNumber)
        .maybeSingle();

      if (error || !data) {
        setLoading(false);
        return;
      }

      setOrder(data);

      const { data: items } = await supabase
        .from('order_items')
        .select('*')
        .eq('order_id', data.id);

      setOrderItems(items || []);
      setLoading(false);
    }

    fetchOrder();
  }, [orderNumber, passedItems, passedOrder]);

  if (loading) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F8F5EC] px-4 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#263B2D] border-t-transparent" />
        <p className="mt-5 font-serif text-lg text-[#263B2D]">
          Preparing your receipt...
        </p>
        <p className="mt-1 text-sm text-gray-500">
          Thank you for your patience.
        </p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-[#F8F5EC] px-4">
        <div className="max-w-md rounded-3xl border border-[#E8E0D0] bg-white p-10 text-center shadow-sm">
          <Package className="mx-auto h-12 w-12 text-[#536B50]" />

          <h1 className="mt-5 font-serif text-2xl font-semibold text-[#263B2D]">
            Order Not Found
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            We couldn't find the requested order details.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex rounded-full bg-[#263B2D] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#536B50]"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const displayedItems =
    orderItems.length > 0
      ? orderItems
      : (passedItems || []).map((item) => ({
          id: item.product.id,
          order_id: order.id,
          product_id: item.product.id,
          product_name: item.product.name,
          quantity: item.quantity,
          unit_price: item.product.price,
          created_at: '',
        }));

  const whatsappText = encodeURIComponent(
    `PRITHVAYANA Order: ${order.order_number}\nTotal: ${formatPrice(order.total_amount)}`
  );

  return (
    <div className="min-h-screen bg-[#F8F5EC] px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">

        {/* Confirmation Header */}
        <Reveal direction="up">
          <div className="no-print text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#D9C99A] bg-[#EEF1E8]">
              <CheckCircle2 className="h-14 w-14 text-[#536B50]" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-[#8C7953]">
              PRITHVAYANA
            </p>

            <h1 className="mt-3 font-serif text-3xl font-semibold text-[#263B2D] sm:text-4xl">
              Order Confirmed!
            </h1>

            <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500">
              Thank you for choosing PRITHVAYANA. Your order has been
              received successfully.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#D9C99A] bg-white px-5 py-2 text-sm font-medium text-[#536B50]">
              <CheckCircle2 className="h-4 w-4" />
              Your order receipt is ready
            </div>
          </div>
        </Reveal>

        {/* Receipt */}
        <Reveal direction="up" delay={0.15}>
          <div
            id="prithvayana-receipt"
            className="receipt-paper mt-9 overflow-hidden rounded-3xl border border-[#E8E0D0] bg-white shadow-sm"
          >

            {/* Brand Header */}
            <div className="border-b border-dashed border-[#D9C99A] px-6 py-8 text-center sm:px-10">
              <img
                src="/images/prithvayana-logo.webp"
                alt="PRITHVAYANA Logo"
                className="mx-auto mb-4 h-20 w-auto object-contain"
              />

              <h2 className="font-serif text-3xl font-bold tracking-wide text-[#263B2D]">
                PRITHVAYANA
              </h2>

              <p className="mt-2 text-xs font-medium uppercase tracking-[0.2em] text-[#8C7953]">
                A Sustainable Lifestyle Movement
              </p>

              <p className="mt-3 text-sm text-gray-500">
                Our Roots Are in Nature. Our Legacy Is for the Future.
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#EEF1E8] px-5 py-2">
                <Receipt className="h-4 w-4 text-[#536B50]" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#263B2D]">
                  Order Receipt
                </h3>
              </div>
            </div>

            {/* Order Information */}
            <div className="grid gap-5 border-b border-dashed border-[#D9C99A] px-6 py-6 sm:grid-cols-3 sm:px-10">
              <div>
                <div className="flex items-center gap-2 text-[#8C7953]">
                  <Package className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Order Number
                  </p>
                </div>

                <p className="mt-2 break-all font-semibold text-[#263B2D]">
                  {order.order_number}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#8C7953]">
                  <CalendarDays className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Order Date
                  </p>
                </div>

                <p className="mt-2 font-medium text-[#263B2D]">
                  {orderDate}
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-[#8C7953]">
                  <CheckCircle2 className="h-4 w-4" />
                  <p className="text-xs font-semibold uppercase tracking-wider">
                    Order Status
                  </p>
                </div>

                <p className="mt-2 font-medium capitalize text-[#536B50]">
                  {order.status}
                </p>
              </div>
            </div>

            {/* Customer and Delivery */}
            <div className="grid gap-7 border-b border-dashed border-[#D9C99A] px-6 py-7 sm:grid-cols-2 sm:px-10">
              <div>
                <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-[#263B2D]">
                  <Package className="h-5 w-5 text-[#536B50]" />
                  Customer Details
                </h3>

                <p className="text-sm font-semibold text-gray-800">
                  {order.customer_name}
                </p>

                <p className="mt-2 text-sm text-gray-600">
                  Phone: {order.phone}
                </p>
              </div>

              <div>
                <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-[#263B2D]">
                  <MapPin className="h-5 w-5 text-[#536B50]" />
                  Delivery Address
                </h3>

                <div className="text-sm leading-6 text-gray-600">
                  <p>{order.address_line1}</p>

                  {order.address_line2 && (
                    <p>{order.address_line2}</p>
                  )}

                  <p>
                    {order.city}, {order.state} - {order.pincode}
                  </p>
                </div>
              </div>
            </div>

            {/* Products */}
            <div className="px-6 py-7 sm:px-10">
              <h3 className="mb-5 font-serif text-xl font-semibold text-[#263B2D]">
                Your Order Summary
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E8E0D0] text-xs uppercase tracking-wider text-gray-500">
                      <th className="py-3 pr-3">Product</th>
                      <th className="px-3 py-3 text-center">Qty</th>
                      <th className="py-3 pl-3 text-right">Amount</th>
                    </tr>
                  </thead>

                  <tbody>
                    {displayedItems.map((item) => (
                      <tr
                        key={item.id}
                        className="border-b border-[#F0ECE2]"
                      >
                        <td className="py-4 pr-3">
                          <p className="font-medium text-[#263B2D]">
                            {item.product_name}
                          </p>

                          <p className="mt-1 text-xs text-gray-500">
                            {formatPrice(item.unit_price)} each
                          </p>
                        </td>

                        <td className="px-3 py-4 text-center text-gray-600">
                          {item.quantity}
                        </td>

                        <td className="py-4 pl-3 text-right font-medium text-[#263B2D]">
                          {formatPrice(
                            item.unit_price * item.quantity
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total */}
            <div className="border-t border-dashed border-[#D9C99A] px-6 py-6 sm:px-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-semibold text-[#263B2D]">
                  Total Amount
                </span>

                <span className="font-serif text-2xl font-bold text-[#263B2D]">
                  {formatPrice(order.total_amount)}
                </span>
              </div>
            </div>

            {/* Payment Information */}
            <div className="mx-6 mb-7 rounded-2xl border border-[#E5DDCA] bg-[#F8F5EC] p-5 sm:mx-10">
              <h3 className="flex items-center gap-2 font-serif text-lg font-semibold text-[#263B2D]">
                <ShieldCheck className="h-5 w-5 text-[#536B50]" />
                Payment Information
              </h3>

              <p className="mt-3 text-sm text-gray-700">
                Method:{' '}
                {PAYMENT_LABELS[order.payment_method] ||
                  order.payment_method}
              </p>

              {order.payment_method === 'cod' && (
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Payment will be collected on delivery.
                </p>
              )}

              {order.payment_method !== 'cod' && (
                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Please refer to your payment confirmation for payment
                  status.
                </p>
              )}
            </div>

            {/* Receipt Footer */}
            <div className="border-t border-dashed border-[#D9C99A] px-6 py-8 text-center sm:px-10">
              <Leaf className="mx-auto h-7 w-7 text-[#536B50]" />

              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#263B2D]">
                Thank You!
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Thank you for being part of PRITHVAYANA.
              </p>

              <p className="mt-3 text-xs font-medium text-[#8C7953]">
                A Sustainable Lifestyle Movement
              </p>

              <p className="mt-5 text-xs text-gray-400">
                This is your order receipt. Please keep it for your records.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Action Buttons */}
        <Reveal direction="up" delay={0.3}>
          <div className="no-print mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#536B50] bg-white px-6 py-3 text-sm font-semibold text-[#263B2D] transition hover:bg-[#EEF1E8]"
            >
              <Printer className="h-5 w-5" />
              Save / Print Receipt
            </button>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#536B50] bg-[#EEF1E8] px-6 py-3 text-sm font-semibold text-[#263B2D] transition hover:bg-[#E2E9DC]"
            >
              <MessageCircle className="h-5 w-5" />
              WhatsApp Order Copy
            </a>

            <Link
              to="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#263B2D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#536B50]"
            >
              <ShoppingBag className="h-5 w-5" />
              Continue Shopping
            </Link>

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5DDCA] bg-white px-6 py-3 text-sm font-semibold text-[#263B2D] transition hover:bg-[#F4F5EE]"
            >
              <Home className="h-5 w-5" />
              Back to Home
            </Link>
          </div>
        </Reveal>

      </div>
    </div>
  );
}
```
