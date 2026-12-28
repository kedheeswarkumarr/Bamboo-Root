```tsx
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  AlertCircle,
  Truck,
  Leaf,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';
import {
  calculateShipping,
  fetchStoreSettings,
  formatPrice,
  type StoreSettings,
} from '@/lib/supabase';

export default function CartDrawer() {
  const {
    items,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeItem,
    totalAmount,
    totalItems,
    message,
    clearMessage,
    minimumQuantity,
  } = useCart();

  const [settings, setSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    fetchStoreSettings().then(setSettings);
  }, []);

  const shipping = settings
    ? calculateShipping(totalAmount, settings)
    : 0;

  const finalTotal = totalAmount + shipping;

  const remainingForFreeShipping = settings
    ? Math.max(0, settings.free_shipping_threshold - totalAmount)
    : 0;

  return (
    <>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#17251B]/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setCartOpen(false)}
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform bg-[#F8F5EC] shadow-2xl transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#263B2D]/10 px-5 py-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#263B2D]">
                <ShoppingBag className="h-5 w-5 text-[#D9C99A]" />
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-[#263B2D]">
                  Your Cart
                </h2>
                <p className="text-xs text-[#536B50]">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <button
              onClick={() => setCartOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#263B2D] transition-colors hover:bg-[#EDE8DA] active:scale-90"
              aria-label="Close cart"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-5 px-6 text-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#EDE8DA]">
                <ShoppingBag className="h-11 w-11 text-[#536B50]" />
              </div>

              <div>
                <h3 className="font-serif text-2xl text-[#263B2D]">
                  Your cart is waiting
                </h3>
                <p className="mt-2 text-sm text-[#687467]">
                  Discover thoughtful products inspired by nature.
                </p>
              </div>

              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#263B2D] px-8 py-3 text-sm font-semibold text-[#F8F5EC] transition-colors hover:bg-[#536B50]"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <>
              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {message && (
                  <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                    <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
                    <span className="flex-1">{message}</span>
                    <button
                      onClick={clearMessage}
                      aria-label="Dismiss message"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                {items.map((item, i) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 border-b border-[#263B2D]/10 py-5 last:border-0"
                    style={{
                      animation: `slideUpScale 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s both`,
                    }}
                  >
                    <Link
                      to={`/product/${item.product.slug}`}
                      onClick={() => setCartOpen(false)}
                      className="flex-shrink-0"
                    >
                      <img
                        src={item.product.image_url || ''}
                        alt={item.product.name}
                        className="h-24 w-24 rounded-xl bg-[#EDE8DA] object-cover"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col">
                      <Link
                        to={`/product/${item.product.slug}`}
                        onClick={() => setCartOpen(false)}
                        className="text-sm font-semibold text-[#263B2D] transition-colors hover:text-[#536B50]"
                      >
                        {item.product.name}
                      </Link>

                      <p className="mt-1 text-sm text-[#687467]">
                        {formatPrice(item.product.price)} each
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                        <div className="flex items-center gap-1 rounded-full border border-[#263B2D]/15 bg-white">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity - 1
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#263B2D] transition-colors hover:bg-[#EDE8DA] active:scale-90"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>

                          <span className="w-8 text-center text-sm font-medium text-[#263B2D]">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                Math.max(
                                  minimumQuantity,
                                  item.quantity + 1
                                )
                              )
                            }
                            className="flex h-8 w-8 items-center justify-center rounded-full text-[#263B2D] transition-colors hover:bg-[#EDE8DA] active:scale-90"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#263B2D]">
                          {formatPrice(
                            item.product.price * item.quantity
                          )}
                        </span>

                        <button
                          onClick={() => removeItem(item.product.id)}
                          className="text-[#8A7568] transition-colors hover:text-red-600 active:scale-90"
                          aria-label="Remove item"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Cart Summary */}
              <div className="border-t border-[#263B2D]/10 bg-[#FCFAF5] px-5 py-5">
                <div className="mb-4 rounded-xl border border-[#D9C99A]/50 bg-[#F3EEDC] p-3 text-xs text-[#263B2D]">
                  <div className="flex items-start gap-2">
                    <Truck className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#536B50]" />

                    <span>
                      {remainingForFreeShipping > 0
                        ? `Add ${formatPrice(remainingForFreeShipping)} more to get free shipping!`
                        : 'Congratulations! You qualify for free shipping.'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-[#687467]">
                    <span>Subtotal</span>
                    <span>{formatPrice(totalAmount)}</span>
                  </div>

                  <div className="flex items-center justify-between text-[#687467]">
                    <span>Shipping</span>
                    <span
                      className={
                        shipping === 0
                          ? 'font-medium text-[#536B50]'
                          : 'text-[#263B2D]'
                      }
                    >
                      {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#263B2D]/15 pt-4 font-semibold text-[#263B2D]">
                    <span>Total</span>
                    <span className="font-serif text-2xl">
                      {formatPrice(finalTotal)}
                    </span>
                  </div>
                </div>

                <p className="mb-4 mt-3 text-xs text-[#687467]">
                  Minimum order: {minimumQuantity} pieces per product.
                </p>

                <Link
                  to="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] px-6 py-4 text-sm font-semibold text-[#F8F5EC] transition-all hover:bg-[#536B50] active:scale-[0.98]"
                >
                  <Leaf className="h-4 w-4 text-[#D9C99A]" />
                  Proceed to Checkout
                </Link>

                <p className="mt-3 text-center text-[10px] tracking-wide text-[#8A8D7F]">
                  THANK YOU FOR CHOOSING A MORE THOUGHTFUL LIFESTYLE
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
```
