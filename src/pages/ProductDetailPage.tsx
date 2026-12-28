```tsx
import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Plus,
  Minus,
  ShoppingCart,
  Check,
  Leaf,
  AlertCircle,
  Package,
  Truck,
  ShieldCheck
} from 'lucide-react';
import { supabase, type Product, formatPrice } from '@/lib/supabase';
import { useCart } from '@/context/CartContext';
import Reveal from '@/components/Reveal';

export default function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addItem, minimumQuantity } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    setQuantity(minimumQuantity);
  }, [minimumQuantity]);

  useEffect(() => {
    if (!slug) return;

    setLoading(true);

    supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle()
      .then(({ data }) => {
        setProduct(data);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F5EC] px-4 py-16">
        <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-3xl shimmer-bg bg-[#EDE6D5]" />
          <div className="space-y-5">
            <div className="h-5 w-1/3 animate-pulse rounded shimmer-bg bg-[#EDE6D5]" />
            <div className="h-10 w-3/4 animate-pulse rounded shimmer-bg bg-[#EDE6D5]" />
            <div className="h-8 w-1/4 animate-pulse rounded shimmer-bg bg-[#EDE6D5]" />
            <div className="h-24 w-full animate-pulse rounded shimmer-bg bg-[#EDE6D5]" />
          </div>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F8F5EC] px-6 py-24 text-center">
        <Package className="mx-auto mb-5 h-12 w-12 text-[#9A8050]" />

        <h1 className="font-serif text-3xl text-[#263B2D]">
          Product Not Found
        </h1>

        <p className="mt-3 text-[#68736A]">
          This product may no longer be available.
        </p>

        <Link
          to="/shop"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-7 py-3 font-medium text-white hover:bg-[#3B5941] transition"
        >
          <ArrowLeft size={18} />
          Back to Collection
        </Link>
      </main>
    );
  }

  const handleAddToCart = () => {
    const error = addItem(product, quantity);
    setMessage(error);

    if (!error) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#263B2D]">

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#788278] hover:text-[#263B2D] transition"
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      {/* PRODUCT DETAILS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">

          {/* PRODUCT IMAGE */}
          <Reveal direction="right">
            <div className="relative overflow-hidden rounded-3xl bg-[#EDE6D5]">
              <div className="aspect-square">
                <img
                  src={product.image_url || ''}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-[#F8F5EC]/95 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#536B50]">
                <Leaf size={14} />
                PRITHVAYANA
              </div>
            </div>
          </Reveal>

          {/* PRODUCT INFORMATION */}
          <Reveal direction="left" delay={0.15}>
            <div className="flex flex-col">

              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9A8050]">
                {product.category}
              </p>

              <h1 className="mt-4 font-serif text-3xl leading-tight text-[#263B2D] sm:text-4xl md:text-5xl">
                {product.name}
              </h1>

              <div className="mt-6 flex items-center gap-3">
                <span className="font-serif text-3xl font-semibold text-[#536B50]">
                  {formatPrice(product.price)}
                </span>
              </div>

              <div className="my-7 h-px bg-[#E4DECF]" />

              <h2 className="font-serif text-xl text-[#263B2D] mb-3">
                Product Description
              </h2>

              <p className="leading-8 text-[#68736A]">
                {product.description}
              </p>

              {/* BRAND MESSAGE */}
              <div className="mt-7 flex items-start gap-4 rounded-2xl bg-[#EDE6D5] p-5">
                <div className="rounded-full bg-[#D9C99A] p-3">
                  <Leaf className="h-5 w-5 text-[#263B2D]" />
                </div>

                <div>
                  <h3 className="font-semibold text-[#263B2D]">
                    A Thoughtful Choice
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-[#68736A]">
                    Discover the PRITHVAYANA approach to conscious,
                    nature-inspired everyday living.
                  </p>
                </div>
              </div>

              {/* STOCK STATUS */}
              {product.stock > 0 ? (
                <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#E5EFE3] px-4 py-2 text-sm font-medium text-[#416B47]">
                  <Check size={16} />
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="mt-6 inline-flex w-fit rounded-full bg-[#F0E9E9] px-4 py-2 text-sm font-medium text-[#995858]
