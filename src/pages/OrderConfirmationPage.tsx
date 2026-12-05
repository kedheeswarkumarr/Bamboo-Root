import { useEffect, useState } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { CheckCircle2, Package, Home, ShoppingBag, MessageCircle, Printer, Leaf } from 'lucide-react';
import { supabase, formatPrice, PAYMENT_LABELS, type Order, type OrderItem, type CartItem } from '@/lib/supabase';
import Reveal from '@/components/Reveal';

export default function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const location = useLocation();
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  const passedState = location.state as { order?: Partial<Order>; items?: CartItem[]; totalAmount?: number } | null;
  const passedOrder = passedState?.order;
  const passedItems = passedState?.items;
  const whatsappNumber = order?.whatsapp_recipient || '94933020083';
  const whatsappText = encodeURIComponent(`Bamboo Root order ${order?.order_number || orderNumber} - customer confirmation`);
  const orderDate = order?.created_at
    ? new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

  useEffect(() => {
    if (passedOrder && passedItems) {
      setOrder(passedOrder as Order);
      setLoading(false);
      return;
    }
    if (!orderNumber) return;
    supabase
      .from('orders')
      .select('*')
      .eq('order_number', orderNumber)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setOrder(data);
          supabase
            .from('order_items')
            .select('*')
            .eq('order_id', data.id)
            .then(({ data: items }) => {
              setOrderItems(items || []);
              setLoading(false);
            });
        } else {
          setLoading(false);
        }
      });
  }, [orderNumber, passedItems, passedOrder]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <div className="h-8 w-8 mx-auto animate-spin rounded-full border-4 border-[#2d5f3f] border-t-transparent" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl font-semibold text-gray-800">Order not found</h1>
        <Link to="/shop" className="mt-4 inline-block btn-primary">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up">
        <div className="text-center no-print">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50 animate-scale-in">
            <CheckCircle2 className="h-12 w-12 text-green-500" />
          </div>
          <h1 className="mt-6 font-serif text-3xl font-semibold text-[#1d4530]">Order Confirmed!</h1>
          <p className="mt-2 text-gray-500">Thank you for your order. Your receipt is below.</p>
          <p className="mt-2 text-sm font-medium text-[#2d5f3f]">Save or print this page as your order receipt.</p>
        </div>
      </Reveal>

      {/* Print-only receipt header */}
      <div className="hidden print:block mb-6 text-center">
        <div className="flex items-center justify-center gap-2">
          <Leaf className="h-6 w-6 text-[#2d5f3f]" />
          <span className="font-serif text-2xl font-semibold text-[#2d5f3f]">Bamboo Root</span>
        </div>
        <h1 className="mt-4 font-serif text-xl font-semibold text-gray-800">Order Receipt</h1>
        <p className="text-sm text-gray-600">Order {order.order_number} &middot; {orderDate}</p>
      </div>

      <Reveal direction="up" delay={0.15}>
      <div className="card mt-8 p-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div>
            <p className="text-xs uppercase tracking-wider text-gray-500">Order Number</p>
            <p className="font-serif text-lg font-semibold text-[#2d5f3f]">{order.order_number}</p>
            <p className="mt-1 text-xs text-gray-400">{orderDate}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-sm font-medium text-amber-700">
            <Package className="h-4 w-4" />
            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </div>
        </div>

        {/* Items */}
        <div className="mt-4 space-y-3">
          {(orderItems.length > 0 ? orderItems : (passedItems || []).map((item) => ({
            id: item.product.id,
            order_id: order.id,
            product_id: item.product.id,
            product_name: item.product.name,
            quantity: item.quantity,
            unit_price: item.product.price,
            created_at: '',
          }))).map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium text-gray-800">{item.product_name}</p>
                <p className="text-gray-500">Qty: {item.quantity} × {formatPrice(item.unit_price)}</p>
              </div>
              <p className="font-medium text-[#2d5f3f]">{formatPrice(item.unit_price * item.quantity)}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-gray-100 pt-4">
          <div className="flex justify-between">
            <span className="font-medium text-gray-800">Total Amount</span>
            <span className="font-serif text-xl font-semibold text-[#2d5f3f]">
              {formatPrice(order.total_amount)}
            </span>
          </div>
        </div>

        {/* Delivery & Payment Info */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-[#f5f0e6] p-4">
            <h3 className="font-serif text-sm font-semibold text-[#2d5f3f]">Delivery Address</h3>
            <div className="mt-2 text-sm text-gray-600">
              <p className="font-medium text-gray-800">{order.customer_name}</p>
              <p>{order.address_line1}</p>
              {order.address_line2 && <p>{order.address_line2}</p>}
              <p>{order.city}, {order.state} - {order.pincode}</p>
              <p>Phone: {order.phone}</p>
            </div>
          </div>
          <div className="rounded-xl bg-[#f5f0e6] p-4">
            <h3 className="font-serif text-sm font-semibold text-[#2d5f3f]">Payment Method</h3>
            <p className="mt-2 text-sm text-gray-600">
              {PAYMENT_LABELS[order.payment_method] || order.payment_method}
            </p>
            <p className="mt-2 text-xs text-gray-400">
              {order.payment_method === 'cod' ? 'Payment will be collected on delivery.' : 'Your payment reference is awaiting manual verification.'}
            </p>
          </div>
        </div>
      </div>

      </Reveal>

      <Reveal direction="up" delay={0.3}>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center no-print">
        <button onClick={() => window.print()} className="btn-secondary">
          <Printer className="h-5 w-5" /> Save / Print Receipt
        </button>
        <a href={`https://wa.me/${whatsappNumber}?text=${whatsappText}`} target="_blank" rel="noreferrer" className="btn-accent"><MessageCircle className="h-5 w-5" /> WhatsApp Order Copy</a>
        <Link to="/shop" className="btn-primary">
          <ShoppingBag className="h-5 w-5" /> Continue Shopping
        </Link>
        <Link to="/" className="btn-secondary">
          <Home className="h-5 w-5" /> Back to Home
        </Link>
      </div>
      </Reveal>
      <Reveal direction="up" delay={0.4}>
      <div className="mt-4 text-center text-xs text-gray-500 no-print">Thank you for choosing Bamboo Root.</div>
      </Reveal>
    </div>
  );
}
