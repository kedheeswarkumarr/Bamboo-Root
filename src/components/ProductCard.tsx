```tsx
import { useState } from 'react';
import type { Product } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import { Plus, AlertCircle, ShoppingBag } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/supabase';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem, minimumQuantity } = useCart();
  const [message, setMessage] = useState<string | null>(null);

  const canOrder = product.stock >= minimumQuantity;

  const handleAdd = () => {
    const error = addItem(product, minimumQuantity);
    setMessage(error);

    if (!error) {
      setTimeout(() => setMessage(null), 2000);
    }
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-[#263B2D]/10 bg-[#FCFAF5] shadow-sm transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-xl">
      {/* Product Image */}
      <Link
        to={`/product/${product.slug}`}
        className="block"
      >
        <div className="relative aspect-square overflow-hidden bg-[#EDE8DA]">
          <img
            src={product.image_url || ''}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-[#263B2D]/0 transition-colors duration-500 group-hover:bg-[#263B2D]/5" />

          <div className="absolute left-3 top-3 rounded-full border border-[#D9C99A]/60 bg-[#F8F5EC]/95 px-3 py-1">
            <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#263B2D]">
              {product.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4 sm:p-5">
        <Link to={`/product/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold leading-tight text-[#263B2D] transition-colors duration-300 hover:text-[#536B50]">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-relaxed text-[#777D72]">
          {product.description}
        </p>

        {/* Price and Cart Action */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#263B2D]/10 pt-4">
          <div>
            <span className="block text-[10px] font-medium uppercase tracking-[0.15em] text-[#8B7950]">
              Price
            </span>

            <span className="mt-1 block font-serif text-xl font-semibold text-[#263B2D]">
              {formatPrice(product.price)}
            </span>
          </div>

          {product.stock === 0 ? (
            <span className="rounded-full bg-[#EDE8DA] px-3 py-2 text-xs font-medium text-[#777D72]">
              Out of stock
            </span>
          ) : !canOrder ? (
            <span className="text-right text-xs font-medium text-amber-700">
              Only {product.stock} available
            </span>
          ) : (
            <button
              onClick={handleAdd}
              className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#263B2D] text-[#F8F5EC] shadow-sm transition-all duration-300 hover:scale-110 hover:bg-[#536B50] hover:shadow-lg active:scale-90"
              aria-label={`Add ${minimumQuantity} pieces to cart`}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Cart Feedback */}
        {message && (
          <p className="mt-3 flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-2 text-xs text-amber-800">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
            {message}
          </p>
        )}

        {!message && product.stock >= minimumQuantity && (
          <div className="mt-3 flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-wider text-[#536B50]">
            <ShoppingBag className="h-3 w-3" />
            Thoughtfully selected for you
          </div>
        )}
      </div>
    </div>
  );
}
```
