import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchStoreSettings, type CartItem, type Product } from '@/lib/supabase';

type CartContextValue = {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => string | null;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => string | null;
  clearCart: () => void;
  totalItems: number;
  totalAmount: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  message: string | null;
  clearMessage: () => void;
  minimumQuantity: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = 'dantamitra_cart';

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [minimumQuantity, setMinimumQuantity] = useState(30);

  useEffect(() => {
    fetchStoreSettings().then((settings) => setMinimumQuantity(Math.max(1, settings.minimum_order_quantity)));
  }, []);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setItems(JSON.parse(stored));
    } catch {
      setItems([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product: Product, quantity = minimumQuantity): string | null => {
    if (product.stock < minimumQuantity) {
      const error = `${product.name} has only ${product.stock} available. The minimum order is ${minimumQuantity} pieces.`;
      setMessage(error);
      return error;
    }
    if (quantity < minimumQuantity) {
      const error = `The minimum order quantity is ${minimumQuantity} pieces.`;
      setMessage(error);
      return error;
    }

    const existing = items.find((item) => item.product.id === product.id);
    const nextQuantity = (existing?.quantity || 0) + quantity;
    if (nextQuantity > product.stock) {
      const error = `Only ${product.stock} pieces of ${product.name} are available.`;
      setMessage(error);
      return error;
    }
    setItems((prev) => {
      if (existing) {
        return prev.map((item) => item.product.id === product.id ? { ...item, quantity: nextQuantity } : item);
      }
      return [...prev, { product, quantity }];
    });
    setMessage(null);
    setCartOpen(true);
    return null;
  };

  const removeItem = (productId: string) => setItems((prev) => prev.filter((item) => item.product.id !== productId));

  const updateQuantity = (productId: string, quantity: number): string | null => {
    const item = items.find((entry) => entry.product.id === productId);
    if (!item) return null;
    if (quantity < minimumQuantity) {
      const error = `The minimum order quantity is ${minimumQuantity} pieces per product.`;
      setMessage(error);
      return error;
    }
    if (quantity > item.product.stock) {
      const error = `Only ${item.product.stock} pieces of ${item.product.name} are available.`;
      setMessage(error);
      return error;
    }
    setItems((prev) => prev.map((entry) => entry.product.id === productId ? { ...entry, quantity } : entry));
    setMessage(null);
    return null;
  };

  const clearCart = () => setItems([]);
  const clearMessage = () => setMessage(null);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalAmount, isCartOpen, setCartOpen, message, clearMessage, minimumQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
