
import { useState } from 'react';
import type { Product } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import { Plus, AlertCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/supabase';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, minimumQuantity } = useCart();
  const [message, setMessage] = useState<string | null>(null);
  const canOrder = product.stock >= minimumQuantity;

  const handleAdd = () => {
    const error = addItem(product, minimumQuantity);
    setMessage(error);
    if (!error) setTimeout(() => setMessage(null), 2000);
  };

  return (
    <div className="card group overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl">
      <Link to={`/product/${product.slug}`} className="block">
        <div className="aspect-square overflow-hidden bg-[#f5f0e6]">
          <img
            src={product.image_url || ''}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </div>
      </Link>

      <div className="p-4">
        <span className="text-xs font-medium uppercase tracking-wider text-[#8a9a8e]">
          {product.category}
        </span>

        <Link to={`/product/${product.slug}`}>
          <h3 className="mt-1 font-serif text-base font-semibold leading-tight text-gray-800 transition-colors duration-300 hover:text-[#2d5f3f]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-1 line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="font-serif text-lg font-semibold text-[#2d5f3f]">
            {formatPrice(product.price)}
          </span>

          {product.stock === 0 ? (
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
              Out of stock
            </span>
          ) : !canOrder ? (
            <span className="text-right text-xs font-medium text-amber-700">
              Only {product.stock} available
            </span>
          ) : (
            <button
              onClick={handleAdd}
              className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#2d5f3f] text-white transition-all duration-300 hover:scale-110 hover:bg-[#1d4530] hover:shadow-lg active:scale-90"
              aria-label={`Add ${minimumQuantity} pieces to cart`}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>

        {message && (
          <p className="mt-2 flex items-start gap-1 text-xs text-amber-700">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
