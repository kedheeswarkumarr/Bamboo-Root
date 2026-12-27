import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag, Trash2, AlertCircle, Truck } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { calculateShipping, fetchStoreSettings, formatPrice, type StoreSettings } from '@/lib/supabase';

export default function CartDrawer() {
  const { items, isCartOpen, setCartOpen, updateQuantity, removeItem, totalAmount, totalItems, message, clearMessage, minimumQuantity } = useCart();
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  useEffect(() => {
    fetchStoreSettings().then(setSettings);
  }, []);

  const shipping = settings ? calculateShipping(totalAmount, settings) : 0;
  const finalTotal = totalAmount + shipping;
  const remainingForFreeShipping = settings ? Math.max(0, settings.free_shipping_threshold - totalAmount) : 0;

  return (
    <>
      {isCartOpen && <div className="fixed inset-0 z-50 bg-black/40 animate-fade-in" onClick={() => setCartOpen(false)} />}
      <div className={`fixed right-0 top-0 z-50 h-full w-full max-w-md transform bg-[#faf8f3] shadow-2xl transition-transform duration-500 ease-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
            <div className="flex items-center gap-2"><ShoppingBag className="h-5 w-5 text-[#2d5f3f]" /><h2 className="font-serif text-lg font-semibold text-gray-800">Your Cart {totalItems > 0 && `(${totalItems})`}</h2></div>
            <button onClick={() => setCartOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-gray-100 active:scale-90"><X className="h-5 w-5" /></button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center"><div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f5f0e6] animate-gentle-bounce"><ShoppingBag className="h-10 w-10 text-[#d4a574]" /></div><p className="text-gray-500">Your cart is empty</p><Link to="/shop" onClick={() => setCartOpen(false)} className="btn-primary">Start Shopping</Link></div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto px-5 py-4">
                {message && <div className="mb-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800"><AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /><span className="flex-1">{message}</span><button onClick={clearMessage} aria-label="Dismiss message"><X className="h-3.5 w-3.5" /></button></div>}
                {items.map((item, i) => (
                  <div key={item.product.id} className="flex gap-3 border-b border-gray-100 py-4 last:border-0" style={{ animation: `slideUpScale 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s both` }}>
                    <Link to={`/product/${item.product.slug}`} onClick={() => setCartOpen(false)} className="product-bg flex-shrink-0 rounded-lg"><img src={item.product.image_url || ''} alt={item.product.name} className="h-20 w-20 rounded-lg object-cover" /></Link>
                    <div className="flex flex-1 flex-col">
                      <Link to={`/product/${item.product.slug}`} onClick={() => setCartOpen(false)} className="text-sm font-medium text-gray-800 transition-colors hover:text-[#2d5f3f]">{item.product.name}</Link>
                      <p className="text-sm text-gray-500">{formatPrice(item.product.price)} each</p>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-white">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-90" aria-label="Decrease quantity"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, Math.max(minimumQuantity, item.quantity + 1))} className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-gray-50 active:scale-90" aria-label="Increase quantity"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <span className="text-sm font-semibold text-[#2d5f3f]">{formatPrice(item.product.price * item.quantity)}</span>
                        <button onClick={() => removeItem(item.product.id)} className="text-gray-400 transition-colors hover:text-red-500 active:scale-90" aria-label="Remove item"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 px-5 py-4">
                <div className="mb-3 rounded-xl bg-[#f5f0e6] p-3 text-xs text-[#2d5f3f]">
                  <div className="flex items-start gap-2"><Truck className="mt-0.5 h-4 w-4 flex-shrink-0" /><span>{remainingForFreeShipping > 0 ? `Add ${formatPrice(remainingForFreeShipping)} more to get FREE shipping!` : 'Congratulations! You qualify for FREE shipping.'}</span></div>
                </div>
                <div className="space-y-2 text-sm"><div className="flex items-center justify-between text-gray-600"><span>Subtotal</span><span>{formatPrice(totalAmount)}</span></div><div className="flex items-center justify-between text-gray-600"><span>Shipping</span><span className={shipping === 0 ? 'text-green-600' : 'text-gray-800'}>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span></div><div className="flex items-center justify-between border-t border-gray-200 pt-3 font-semibold text-gray-800"><span>Total</span><span className="font-serif text-xl text-[#2d5f3f]">{formatPrice(finalTotal)}</span></div></div>
                <p className="mb-3 mt-3 text-xs text-gray-500">Minimum order: {minimumQuantity} pieces per product.</p>
                <Link to="/checkout" onClick={() => setCartOpen(false)} className="btn-primary w-full">Proceed to Checkout</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
