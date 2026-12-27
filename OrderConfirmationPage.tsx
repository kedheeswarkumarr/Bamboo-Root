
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

  const whatsappNumber = order?.whatsapp_recipient || '919493320083';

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
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-[#2d5f3f] border-t-transparent" />
        <p className="mt-4 text-gray-500">Preparing your receipt...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-serif text-2xl font-semibold text-gray-800">
          Order not found
        </h1>
        <Link to="/shop" className="mt-4 inline-block btn-primary">
          Back to Shop
        </Link>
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
    `Bamboo Root Order: ${order.order_number}\nTotal: ${formatPrice(order.total_amount)}`
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">

      <Reveal direction="up">
        <div className="text-center no-print">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2 className="h-12 w-12 text-green-600" />
          </div>

          <h1 className="mt-6 font-serif text-3xl font-semibold text-[#1d4530]">
            Order Confirmed!
          </h1>

          <p className="mt-2 text-gray-500">
            Thank you for choosing Bamboo Root.
          </p>

          <p className="mt-2 text-sm text-[#2d5f3f]">
            Your order receipt is ready.
          </p>
        </div>
      </Reveal>

      <Reveal direction="up" delay={0.15}>
        <div
          id="bamboo-receipt"
          className="receipt-paper mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
        >

          {/* Brand Logo */}
          <div className="border-b border-dashed border-gray-300 pb-6 text-center">
            <img
              src="/logo.png"
              alt="Bamboo Root Logo"
              className="mx-auto mb-3 h-20 w-auto object-contain"
            />

            <h2 className="font-serif text-2xl font-bold text-[#2d5f3f]">
              Bamboo Root
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Thoughtful products for everyday living
            </p>

            <h3 className="mt-5 font-serif text-xl font-semibold text-gray-800">
              ORDER RECEIPT
            </h3>
          </div>

          {/* Order Information */}
          <div className="flex flex-wrap justify-between gap-4 border-b border-dashed border-gray-300 py-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Order Number
              </p>
              <p className="mt-1 font-semibold text-[#2d5f3f]">
                {order.order_number}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Order Date
              </p>
              <p className="mt-1 font-medium text-gray-800">
                {orderDate}
              </p>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-gray-500">
                Order Status
              </p>
              <p className="mt-1 font-medium capitalize text-gray-800">
                {order.status}
              </p>
            </div>
          </div>

          {/* Customer Details */}
          <div className="grid gap-6 border-b border-dashed border-gray-300 py-5 sm:grid-cols-2">
            <div>
              <h3 className="mb-3 font-serif font-semibold text-[#2d5f3f]">
                Customer Details
              </h3>

              <p className="text-sm font-medium text-gray-800">
                {order.customer_name}
              </p>

              <p className="mt-1 text-sm text-gray-600">
                Phone: {order.phone}
              </p>
            </div>

            <div>
              <h3 className="mb-3 font-serif font-semibold text-[#2d5f3f]">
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
          <div className="py-5">
            <h3 className="mb-4 font-serif font-semibold text-[#2d5f3f]">
              Order Summary
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-3">Product</th>
                    <th className="py-3 text-center">Qty</th>
                    <th className="py-3 text-right">Price</th>
                  </tr>
                </thead>

                <tbody>
                  {displayedItems.map((item) => (
                    <tr key={item.id} className="border-b border-gray-100">
                      <td className="py-4 font-medium text-gray-800">
                        {item.product_name}
                        <p className="mt-1 text-xs text-gray-500">
                          {formatPrice(item.unit_price)} each
                        </p>
                      </td>

                      <td className="py-4 text-center text-gray-600">
                        {item.quantity}
                      </td>

                      <td className="py-4 text-right font-medium text-gray-800">
                        {formatPrice(item.unit_price * item.quantity)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-dashed border-gray-300 py-5">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-gray-800">
                Total Amount
              </span>

              <span className="font-serif text-2xl font-bold text-[#2d5f3f]">
                {formatPrice(order.total_amount)}
              </span>
            </div>
          </div>

          {/* Payment */}
          <div className="rounded-xl bg-[#f5f0e6] p-4">
            <h3 className="font-serif font-semibold text-[#2d5f3f]">
              Payment Information
            </h3>

            <p className="mt-2 text-sm text-gray-700">
              Method: {PAYMENT_LABELS[order.payment_method] || order.payment_method}
            </p>

            {order.payment_method === 'cod' && (
              <p className="mt-1 text-xs text-gray-500">
                Payment will be collected on delivery.
              </p>
            )}

            {order.payment_method !== 'cod' && (
              <p className="mt-1 text-xs text-gray-500">
                Please refer to your payment confirmation for payment status.
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="mt-8 border-t border-dashed border-gray-300 pt-6 text-center">
            <Leaf className="mx-auto h-6 w-6 text-[#2d5f3f]" />

            <p className="mt-2 font-serif text-lg font-semibold text-[#2d5f3f]">
              Thank You!
            </p>

            <p className="mt-1 text-sm text-gray-500">
              Thank you for shopping with Bamboo Root.
            </p>

            <p className="mt-3 text-xs text-gray-400">
              This is your order receipt. Please keep it for your records.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Buttons */}
      <Reveal direction="up" delay={0.3}>
        <div className="no-print mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">

          <button
            onClick={() => window.print()}
            className="btn-secondary"
          >
            <Printer className="h-5 w-5" />
            Save / Print Receipt
          </button>

          <a
            href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noreferrer"
            className="btn-accent"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp Order Copy
          </a>

          <Link to="/shop" className="btn-primary">
            <ShoppingBag className="h-5 w-5" />
            Continue Shopping
          </Link>

          <Link to="/" className="btn-secondary">
            <Home className="h-5 w-5" />
            Back to Home
          </Link>
        </div>
      </Reveal>

    </div>
  );
}
