```ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Supabase configuration is missing. Please check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image_url: string | null;
  category: string;
  stock: number;
  is_active: boolean;
  created_at: string;
};

export type OrderItem = {
  id: string;
  order_id: string;
  product_id: string | null;
  product_name: string;
  quantity: number;
  unit_price: number;
};

export type Order = {
  id: string;
  order_number: string;
  customer_name: string;
  email: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  state: string;
  pincode: string;
  payment_method: 'upi' | 'online' | 'cod';
  payment_status:
    | 'awaiting_payment'
    | 'submitted'
    | 'paid'
    | 'failed'
    | 'cod_pending';
  payment_reference: string | null;
  total_amount: number;
  subtotal_amount: number;
  shipping_amount: number;
  free_shipping_threshold: number;
  status:
    | 'pending'
    | 'confirmed'
    | 'shipped'
    | 'delivered'
    | 'cancelled';
  created_at: string;
  email_status?: 'sent' | 'failed' | 'not_configured';
  whatsapp_status?: 'sent' | 'failed' | 'not_configured';
  whatsapp_recipient?: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export type StoreSettings = {
  id: number;
  minimum_order_quantity: number;
  upi_id: string;
  free_shipping_threshold: number;
  shipping_fee: number;
  updated_at: string;
};

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  id: 1,
  minimum_order_quantity: 30,
  upi_id: '',
  free_shipping_threshold: 699,
  shipping_fee: 64,
  updated_at: '',
};

export const calculateShipping = (
  subtotal: number,
  settings: StoreSettings
): number => {
  return subtotal >= settings.free_shipping_threshold
    ? 0
    : settings.shipping_fee;
};

export const PAYMENT_LABELS: Record<string, string> = {
  upi: 'UPI',
  online: 'Online Payment',
  cod: 'Cash on Delivery',
};

export const fetchStoreSettings = async (): Promise<StoreSettings> => {
  const { data, error } = await supabase
    .from('store_settings')
    .select('*')
    .eq('id', 1)
    .maybeSingle();

  if (error) {
    console.error('Unable to fetch store settings:', error);
    return DEFAULT_STORE_SETTINGS;
  }

  return data
    ? (data as StoreSettings)
    : DEFAULT_STORE_SETTINGS;
};

export const ORDER_STATUS_LABELS: Record<string, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800 border-amber-200',
  confirmed: 'bg-blue-100 text-blue-800 border-blue-200',
  shipped: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  delivered: 'bg-green-100 text-green-800 border-green-200',
  cancelled: 'bg-red-100 text-red-800 border-red-200',
};

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Puducherry',
  'Chandigarh',
  'Andaman and Nicobar Islands',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Lakshadweep',
];
```
