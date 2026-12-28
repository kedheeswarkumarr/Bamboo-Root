
import { useState } from 'react';
import type { Product } from '@/lib/supabase';
import { Link } from 'react-router-dom';
import {
  Plus,
  AlertCircle,
  ShoppingBag,
  Check,
  Package,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/supabase';

function readableName(value: string) {
  return value
    .replace(/\.(jpg|jpeg|png|webp|avif)$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function ProductCard({
  product,
}: {
  product: Product;
}) {
  const { addItem, minimumQuantity } = useCart();
  const [message, setMessage] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  const canOrder = product.stock >= minimumQuantity;
  const displayName = readableName(product.name || 'Natural Product');

  const description = product.description?.trim() || '';
  const displayDescription = readableName(description);

  const showDescription =
    description.length > 0 &&
    displayDescription.toLowerCase() !== displayName.toLowerCase() &&
    !/\.(jpg|jpeg|png|webp|avif)$/i.test(description);

  const handleAdd = () => {
    const error = addItem(product, minimumQuantity);
    setMessage(error);

    if (!error) {
      setAdded(true);

      window.setTimeout(() => {
        setAdded(false);
      }, 1800);
    }
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E6DFCF] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* PRODUCT IMAGE */}
      <Link
        to={`/product/${product.slug}`}
        className="relative block overflow-hidden bg-[#F4F1E8]"
      >
        <div className="relative aspect-square p-4 sm:p-6">
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={displayName}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Package className="h-16 w-16 text-[#B5B09F]" />
            </div>
          )}

          <div className="absolute inset-0 bg-[#263B2D]/[0.02] transition-colors group-hover:bg-[#263B2D]/[0.05]" />

          <span className="absolute left-3 top-3 max-w-[85%] truncate rounded-full border border-[#E3D9C0] bg-[#FCFAF4]/95 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#536B50]">
            {product.category}
          </span>

          {product.stock === 0 && (
            <span className="absolute bottom-3 right-3 rounded-full bg-[#263B2D] px-3 py-1.5 text-[10px] font-semibold text-white">
              Sold Out
            </span>
          )}
        </div>
      </Link>

      {/* PRODUCT DETAILS */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        <div className="flex-1">
          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif text-base font-semibold leading-snug text-[#263B2D] transition-colors group-hover:text-[#536B50] sm:text-lg">
              {displayName}
            </h3>
          </Link>

          {showDescription && (
            <p className="mt-2 line-clamp-2 text-xs leading-6 text-[#85877C] sm:text-sm">
              {description}
            </p>
          )}
        </div>

        {/* PRICE AND CART */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#EAE5D9] pt-4">

          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9A8050]">
              Price
            </p>

            <p className="mt-1 font-serif text-xl font-semibold text-[#263B2D] sm:text-2xl">
              {formatPrice(product.price)}
            </p>
          </div>

          {product.stock === 0 ? (
            <span className="rounded-full bg-[#F1EEE5] px-3 py-2 text-[10px] font-medium text-[#85877C]">
              Unavailable
            </span>
          ) : !canOrder ? (
            <span className="max-w-[100px] text-right text-[10px] font-medium leading-4 text-amber-700">
              Only {product.stock} available
            </span>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              aria-label={`Add ${minimumQuantity} pieces of ${displayName} to cart`}
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-300 active:scale-90 ${
                added
                  ? 'bg-[#536B50] text-white'
                  : 'bg-[#263B2D] text-[#F8F5EC] hover:scale-110 hover:bg-[#536B50]'
              }`}
            >
              {added ? (
                <Check className="h-5 w-5" />
              ) : (
                <Plus className="h-5 w-5" />
              )}
            </button>
          )}
        </div>

        {/* FEEDBACK */}
        {message && (
          <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-2.5 text-xs leading-5 text-amber-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {message}
          </p>
        )}

        {!message && (
          <div className="mt-4 flex items-center gap-2">
            <ShoppingBag className="h-3.5 w-3.5 text-[#8B7950]" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-[#85877C]">
              {canOrder && product.stock > 0
                ? `Minimum ${minimumQuantity} pieces`
                : product.stock === 0
                  ? 'Currently unavailable'
                  : 'Limited availability'}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
