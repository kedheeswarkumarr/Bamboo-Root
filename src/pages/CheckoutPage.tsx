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
            items
