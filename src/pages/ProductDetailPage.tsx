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
    if (!slug) {
      setProduct(null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    supabase
      .from('products')
      .select('*')
      .eq('slug', slug)
      .eq('is_active', true)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!active) return;

        if (error) {
          console.error('Error loading product:', error);
          setProduct(null);
        } else {
          setProduct(data);
        }

        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;

    setMessage(null);

    const error = addItem(product, quantity);
    setMessage(error);

    if (!error) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 2000);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F8F5EC] px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-3xl bg-[#EDE6D5]" />
          <div className="space-y-5">
            <div className="h-5 w-1/3 animate-pulse rounded bg-[#EDE6D5]" />
            <div className="h-10 w-3/4 animate-pulse rounded bg-[#EDE6D5]" />
            <div className="h-8 w-1/4 animate-pulse rounded bg-[#EDE6D5]" />
            <div className="h-24 w-full animate-pulse rounded bg-[#EDE6D5]" />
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
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-7 py-3 font-medium text-white transition hover:bg-[#3B5941]"
        >
          <ArrowLeft size={18} />
          Back to Collection
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#263B2D]">
      {/* BREADCRUMB */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#788278] transition hover:text-[#263B2D]"
        >
          <ArrowLeft size={17} />
          Back
        </button>
      </div>

      {/* PRODUCT DETAILS */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* PRODUCT IMAGE */}
          <Reveal direction="right">
            <div className="relative overflow-hidden rounded-3xl bg-[#EDE6D5]">
              <div className="aspect-square">
                {product.image_url ? (
                  <img
                    src={product.image_url}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Package className="h-20 w-20 text-[#9A8050]" />
                  </div>
                )}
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

              <h2 className="mb-3 font-serif text-xl text-[#263B2D]">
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
                <span className="mt-6 inline-flex w-fit rounded-full bg-[#F0E9E9] px-4 py-2 text-sm font-medium text-[#995858]">
                  Currently Out of Stock
                </span>
              )}

              {/* QUANTITY */}
              <div className="mt-8">
                <label className="mb-3 block text-sm font-semibold text-[#263B2D]">
                  Quantity
                </label>

                <div className="inline-flex items-center overflow-hidden rounded-full border border-[#D9D2C2]">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) =>
                        Math.max(minimumQuantity, current - 1)
                      )
                    }
                    disabled={quantity <= minimumQuantity}
                    aria-label="Decrease quantity"
                    className="p-3 transition hover:bg-[#EDE6D5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus size={17} />
                  </button>

                  <span className="min-w-12 text-center font-semibold tabular-nums">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) =>
                        Math.min(product.stock, current + 1)
                      )
                    }
                    disabled={quantity >= product.stock}
                    aria-label="Increase quantity"
                    className="p-3 transition hover:bg-[#EDE6D5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus size={17} />
                  </button>
                </div>

                <p className="mt-2 text-xs text-[#788278]">
                  Minimum order quantity: {minimumQuantity}
                </p>
              </div>

              {/* ADD TO CART */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  product.stock <= 0 ||
                  quantity < minimumQuantity ||
                  quantity > product.stock
                }
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-[#263B2D] px-7 py-4 font-semibold text-white transition hover:bg-[#3B5941] disabled:cursor-not-allowed disabled:bg-[#A5AA9F]"
              >
                {added ? (
                  <>
                    <Check size={19} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={19} />
                    Add to Cart
                  </>
                )}
              </button>

              {message && (
                <div className="mt-4 flex items-start gap-2 rounded-xl bg-[#F0E9E9] p-4 text-sm text-[#995858]">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <span>{message}</span>
                </div>
              )}

              {/* DELIVERY INFORMATION */}
              <div className="mt-8 grid gap-4 border-t border-[#E4DECF] pt-6 sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Truck className="mt-1 h-5 w-5 shrink-0 text-[#9A8050]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#263B2D]">
                      Delivery Information
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#788278]">
                      Delivery availability and charges are confirmed during
                      checkout.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#9A8050]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#263B2D]">
                      Secure Shopping
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#788278]">
                      Review your order details before confirming checkout.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* BRAND FOOTER MESSAGE */}
      <section className="border-t border-[#E4DECF] bg-[#EDE6D5] px-4 py-12 text-center">
        <Leaf className="mx-auto mb-4 h-7 w-7 text-[#9A8050]" />

        <h2 className="font-serif text-2xl text-[#263B2D]">
          PRITHVAYANA
        </h2>

        <p className="mt-2 text-sm tracking-wide text-[#68736A]">
          Our Roots Are in Nature. Our Legacy Is for the Future.
        </p>

        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#536B50] px-6 py-3 text-sm font-semibold text-[#263B2D] transition hover:bg-[#263B2D] hover:text-white"
        >
          Explore More Products
          <ArrowLeft className="rotate-180" size={16} />
        </Link>
      </section>
    </main>
  );
}
```
