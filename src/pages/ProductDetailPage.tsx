import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Minus, ShoppingCart, Check, Leaf, AlertCircle } from 'lucide-react';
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
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="aspect-square animate-pulse rounded-2xl shimmer-bg" />
          <div className="space-y-4">
            <div className="h-8 w-3/4 animate-pulse rounded shimmer-bg" />
            <div className="h-4 w-1/4 animate-pulse rounded shimmer-bg" />
            <div className="h-24 w-full animate-pulse rounded shimmer-bg" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-2xl font-semibold text-gray-800">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block btn-primary">
          Back to Shop
        </Link>
      </div>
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
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-gray-500 transition-colors hover:text-[#2d5f3f]"
      >
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
        <Reveal direction="right">
          <div className="group aspect-square overflow-hidden rounded-2xl bg-[#f5f0e6] shadow-sm transition-shadow duration-500 hover:shadow-xl">
            <img
              src={product.image_url || ''}
              alt={product.name}
             className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.15}>
          <div className="flex flex-col">
            <span className="text-xs font-medium uppercase tracking-wider text-[#8a9a8e]">
              {product.category}
            </span>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 font-serif text-3xl font-semibold text-[#2d5f3f]">
              {formatPrice(product.price)}
            </p>
            <p className="mt-6 leading-relaxed text-gray-600">{product.description}</p>

            <div className="mt-6 flex items-center gap-2">
              <Leaf className="h-5 w-5 text-[#2d5f3f] animate-leaf-sway" />
              <span className="text-sm text-gray-600">100% biodegradable bamboo handle</span>
            </div>

            {product.stock > 0 ? (
              <span className="mt-3 inline-flex w-fit items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                <Check className="h-4 w-4" /> In stock ({product.stock} available)
              </span>
            ) : (
              <span className="mt-3 inline-flex w-fit rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-500">
                Out of stock
              </span>
            )}

            {product.stock >= minimumQuantity && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white">
                  <button
                    onClick={() => setQuantity(Math.max(minimumQuantity, quantity - 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-90"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-lg font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-90"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="btn-primary flex-1"
                >
                  {added ? (
                    <><Check className="h-5 w-5" /> Added to Cart!</>
                  ) : (
                    <><ShoppingCart className="h-5 w-5" /> Add to Cart</>
                  )}
                </button>
              </div>
            )}

            {product.stock > 0 && product.stock < minimumQuantity && (
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> This product does not have enough stock to meet the {minimumQuantity}-piece minimum.
              </p>
            )}
            {message && (
              <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-800">
                <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> {message}
              </p>
            )}

            <div className="mt-8 rounded-xl bg-[#f5f0e6] p-4">
              <h3 className="font-serif text-sm font-semibold text-[#2d5f3f]">Delivery & Returns</h3>
              <ul className="mt-2 space-y-1 text-sm text-gray-600">
                <li>Free shipping on eligible orders of ₹450 or more</li>
                                <li>UPI and online payment options</li>
                <li>Easy returns within 7 days</li>
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
