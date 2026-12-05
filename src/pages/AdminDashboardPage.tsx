import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LogOut, Package, ShoppingBag, LayoutDashboard, Plus, Pencil, Trash2, X, Search, TrendingUp, AlertTriangle, Image as ImageIcon, Settings, Save } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import {
  supabase,
  type Product,
  type Order,
  type OrderItem,
  fetchStoreSettings,
  formatPrice,
  PAYMENT_LABELS,
  ORDER_STATUS_LABELS,
  ORDER_STATUS_COLORS,
} from '@/lib/supabase';

type Tab = 'overview' | 'products' | 'orders' | 'settings';

export default function AdminDashboardPage() {
  const { session, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('overview');
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderItems, setOrderItems] = useState<Record<string, OrderItem[]>>({});
  const [dataLoading, setDataLoading] = useState(true);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchOrder, setSearchOrder] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const [settingsForm, setSettingsForm] = useState({ minimum_order_quantity: '30', free_shipping_threshold: '450', shipping_fee: '50', upi_id: '' });
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  useEffect(() => {
    if (!session) return;
    loadProducts();
    loadOrders();
    loadSettings();
  }, [session]);

  const loadProducts = async () => {
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setProducts(data || []);
  };

  const loadOrders = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    setOrders(data || []);
    setDataLoading(false);
  };

  const loadOrderItems = async (orderId: string) => {
    if (orderItems[orderId]) return;
    const { data } = await supabase.from('order_items').select('*').eq('order_id', orderId);
    setOrderItems((prev) => ({ ...prev, [orderId]: data || [] }));
  };

  const loadSettings = async () => {
    const data = await fetchStoreSettings();
    if (data) {
      setSettingsForm({ minimum_order_quantity: String(data.minimum_order_quantity), free_shipping_threshold: String(data.free_shipping_threshold), shipping_fee: String(data.shipping_fee), upi_id: data.upi_id || '' });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#2d5f3f] border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return <Navigate to="/admin" replace />;
  }

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to delete this product?')) return;
    await supabase.from('products').delete().eq('id', id);
    loadProducts();
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    await supabase.from('orders').update({ status }).eq('id', orderId);
    loadOrders();
  };

  const filteredOrders = orders.filter(
    (o) =>
      o.order_number.toLowerCase().includes(searchOrder.toLowerCase()) ||
      o.customer_name.toLowerCase().includes(searchOrder.toLowerCase()) ||
      o.email.toLowerCase().includes(searchOrder.toLowerCase()),
  );

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total_amount), 0);
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;
  const lowStockProducts = products.filter((p) => p.stock <= 10);

  const stats = [
    { label: 'Total Revenue', value: formatPrice(totalRevenue), icon: TrendingUp, color: 'text-green-600 bg-green-50' },
    { label: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-blue-600 bg-blue-50' },
    { label: 'Pending Orders', value: pendingOrders, icon: Package, color: 'text-amber-600 bg-amber-50' },
    { label: 'Products', value: products.length, icon: LayoutDashboard, color: 'text-purple-600 bg-purple-50' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-[#1d4530]">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">Manage your Bamboo Root store</p>
        </div>
        <button
          onClick={handleSignOut}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-600 hover:border-red-300 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="mt-6 flex gap-2 overflow-x-auto border-b border-gray-200">
        {([
          { value: 'overview', label: 'Overview', icon: LayoutDashboard },
          { value: 'products', label: 'Products', icon: Package },
          { value: 'orders', label: 'Orders', icon: ShoppingBag },
          { value: 'settings', label: 'Settings', icon: Settings },
        ] as { value: Tab; label: string; icon: typeof Package }[]).map((t) => (
          <button
            key={t.value}
            onClick={() => setTab(t.value)}
            className={`flex flex-shrink-0 items-center gap-2 whitespace-nowrap border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              tab === t.value
                ? 'border-[#2d5f3f] text-[#2d5f3f]'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {tab === 'overview' && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="card p-5">
                <div className={`flex h-10 w-10 items-center justify-center rounded-full ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <p className="mt-3 font-serif text-2xl font-semibold text-gray-800">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>

          {lowStockProducts.length > 0 && (
            <div className="card p-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
                <h2 className="font-serif text-lg font-semibold text-gray-800">Low Stock Alert</h2>
              </div>
              <div className="mt-4 space-y-2">
                {lowStockProducts.map((p) => (
                  <div key={p.id} className="flex items-center justify-between rounded-lg bg-amber-50 px-4 py-2">
                    <span className="text-sm font-medium text-gray-700">{p.name}</span>
                    <span className={`text-sm font-medium ${p.stock === 0 ? 'text-red-600' : 'text-amber-600'}`}>
                      {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="card p-6">
            <h2 className="font-serif text-lg font-semibold text-gray-800">Recent Orders</h2>
            <div className="mt-4 space-y-3">
              {orders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{order.order_number}</p>
                    <p className="text-xs text-gray-500">{order.customer_name} · {formatPrice(order.total_amount)}</p>
                  </div>
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                    {ORDER_STATUS_LABELS[order.status]}
                  </span>
                </div>
              ))}
              {orders.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
            </div>
          </div>
        </div>
      )}

      {/* Products Tab */}
      {tab === 'products' && (
        <div className="mt-6">
          <div className="mb-4 flex justify-end">
            <button
              onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
              className="btn-primary"
            >
              <Plus className="h-5 w-5" /> Add Product
            </button>
          </div>

          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-[#f5f0e6] text-left text-xs uppercase tracking-wider text-gray-500">
                    <th className="px-4 py-3 font-medium">Product</th>
                    <th className="px-4 py-3 font-medium">Category</th>
                    <th className="px-4 py-3 font-medium">Price</th>
                    <th className="px-4 py-3 font-medium">Stock</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                    <th className="px-4 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} className="border-b border-gray-50 last:border-0">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image_url || ''} alt={p.name} className="h-10 w-10 rounded-lg object-cover" />
                          <span className="font-medium text-gray-800">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-gray-600">{p.category}</td>
                      <td className="px-4 py-3 font-medium text-[#2d5f3f]">{formatPrice(p.price)}</td>
                      <td className="px-4 py-3">
                        <span className={p.stock <= 10 ? 'font-medium text-amber-600' : 'text-gray-600'}>
                          {p.stock}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          p.is_active ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-500'
                        }`}>
                          {p.is_active ? 'Active' : 'Hidden'}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => { setEditingProduct(p); setShowProductForm(true); }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-gray-100"
                          >
                            <Pencil className="h-4 w-4 text-gray-500" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-red-50"
                          >
                            <Trash2 className="h-4 w-4 text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {showProductForm && (
            <ProductForm
              product={editingProduct}
              onClose={() => setShowProductForm(false)}
              onSaved={() => { setShowProductForm(false); loadProducts(); }}
            />
          )}
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="mt-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by order no, name, or email..."
                className="input-field pl-10 py-2"
                value={searchOrder}
                onChange={(e) => setSearchOrder(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div key={order.id} className="card overflow-hidden">
                <div
                  className="flex cursor-pointer flex-wrap items-center justify-between gap-3 p-4"
                  onClick={() => {
                    const newId = expandedOrder === order.id ? null : order.id;
                    setExpandedOrder(newId);
                    if (newId) loadOrderItems(order.id);
                  }}
                >
                  <div>
                    <p className="font-medium text-gray-800">{order.order_number}</p>
                    <p className="text-xs text-gray-500">
                      {order.customer_name} · {order.email} · {new Date(order.created_at).toLocaleDateString('en-IN')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-medium text-[#2d5f3f]">{formatPrice(order.total_amount)}</span>
                    <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </div>
                </div>

                {expandedOrder === order.id && (
                  <div className="border-t border-gray-100 p-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-gray-500">Items</h4>
                        <div className="mt-2 space-y-2">
                          {(orderItems[order.id] || []).map((item) => (
                            <div key={item.id} className="flex justify-between text-sm">
                              <span className="text-gray-700">{item.product_name} × {item.quantity}</span>
                              <span className="font-medium text-gray-600">{formatPrice(item.unit_price * item.quantity)}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs uppercase tracking-wider text-gray-500">Delivery & Payment</h4>
                        <div className="mt-2 text-sm text-gray-600">
                          <p>{order.address_line1}{order.address_line2 ? `, ${order.address_line2}` : ''}</p>
                          <p>{order.city}, {order.state} - {order.pincode}</p>
                          <p>Phone: {order.phone}</p>
                          <p className="mt-2">Payment: {PAYMENT_LABELS[order.payment_method]}</p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map((status) => (
                        <button
                          key={status}
                          onClick={() => handleUpdateOrderStatus(order.id, status)}
                          className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                            order.status === status
                              ? 'bg-[#2d5f3f] text-white'
                              : 'border border-gray-200 text-gray-600 hover:border-[#2d5f3f]'
                          }`}
                        >
                          {ORDER_STATUS_LABELS[status]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            {filteredOrders.length === 0 && (
              <div className="py-12 text-center text-gray-500">
                {dataLoading ? 'Loading orders...' : 'No orders found.'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {tab === 'settings' && (
        <div className="mt-6 max-w-lg">
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold text-gray-800">Store Settings</h2>
            <p className="mt-1 text-sm text-gray-500">Configure store-wide preferences.</p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="label-text">Minimum Order Quantity</label>
                <p className="mb-2 text-xs text-gray-500">Customers must purchase at least this many pieces of each product.</p>
                <input
                  type="number"
                  min="1"
                  max="999"
                  className="input-field"
                  value={settingsForm.minimum_order_quantity}
                  onChange={(e) => setSettingsForm({ ...settingsForm, minimum_order_quantity: e.target.value })}
                />
              </div>

              <div>
                <label className="label-text">Free Shipping Threshold (₹)</label>
                <p className="mb-2 text-xs text-gray-500">Orders at or above this eligible product subtotal receive free shipping.</p>
                <input type="number" min="0" step="0.01" className="input-field" value={settingsForm.free_shipping_threshold} onChange={(e) => setSettingsForm({ ...settingsForm, free_shipping_threshold: e.target.value })} />
              </div>

              <div>
                <label className="label-text">Shipping Fee Below Threshold (₹)</label>
                <p className="mb-2 text-xs text-gray-500">The shipping charge used below the free-shipping threshold.</p>
                <input type="number" min="0" step="0.01" className="input-field" value={settingsForm.shipping_fee} onChange={(e) => setSettingsForm({ ...settingsForm, shipping_fee: e.target.value })} />
              </div>

              <div>
                <label className="label-text">UPI ID for QR Code</label>
                <p className="mb-2 text-xs text-gray-500">Enter your business UPI ID. A QR code will be generated automatically on the checkout page.</p>
                <input
                  type="text"
                  className="input-field"
                  placeholder="e.g. bambooroot@upi"
                  value={settingsForm.upi_id}
                  onChange={(e) => setSettingsForm({ ...settingsForm, upi_id: e.target.value })}
                />
              </div>

              {settingsForm.upi_id && (
                <div className="flex flex-col items-center rounded-xl border border-[#d4a574]/50 bg-[#fffaf2] p-4">
                  <p className="mb-2 text-xs font-medium text-gray-600">QR Code Preview</p>
                  <img src="/images/Screenshot_2026-10-09_223616.png" alt="UPI QR preview" className="h-36 w-36 rounded-lg object-contain" />
                </div>
              )}
            </div>

            {settingsSaved && (
              <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                Settings saved successfully.
              </div>
            )}

            <button
              onClick={async () => {
                setSavingSettings(true);
                setSettingsSaved(false);
                await supabase.from('store_settings').update({
                  minimum_order_quantity: Math.max(1, parseInt(settingsForm.minimum_order_quantity) || 30),
                  free_shipping_threshold: Math.max(0, parseFloat(settingsForm.free_shipping_threshold) || 450),
                  shipping_fee: Math.max(0, parseFloat(settingsForm.shipping_fee) || 50),
                  upi_id: settingsForm.upi_id.trim(),
                  updated_at: new Date().toISOString(),
                }).eq('id', 1);
                setSavingSettings(false);
                setSettingsSaved(true);
                setTimeout(() => setSettingsSaved(false), 3000);
                loadSettings();
              }}
              disabled={savingSettings}
              className="btn-primary mt-6 disabled:opacity-60"
            >
              {savingSettings ? 'Saving...' : <><Save className="h-5 w-5" /> Save Settings</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductForm({ product, onClose, onSaved }: { product: Product | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    description: product?.description || '',
    price: product?.price?.toString() || '',
    image_url: product?.image_url || '',
    category: product?.category || 'Toothbrushes',
    stock: product?.stock?.toString() || '0',
    is_active: product?.is_active ?? true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const slug = form.slug || form.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    let imageUrl = form.image_url || null;

    if (imageFile) {
      const fileExtension = imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${crypto.randomUUID()}.${fileExtension}`;
      const uploadResult = await supabase.storage.from('product-images').upload(filePath, imageFile, {
        contentType: imageFile.type,
        upsert: false,
      });

      if (uploadResult.error) {
        setError('The product image could not be uploaded. Please try another image.');
        setSaving(false);
        return;
      }

      imageUrl = supabase.storage.from('product-images').getPublicUrl(filePath).data.publicUrl;
    }

    const payload = {
      name: form.name,
      slug,
      description: form.description,
      price: parseFloat(form.price) || 0,
      image_url: imageUrl,
      category: form.category,
      stock: parseInt(form.stock) || 0,
      is_active: form.is_active,
    };

    let result;
    if (product) {
      result = await supabase.from('products').update(payload).eq('id', product.id);
    } else {
      result = await supabase.from('products').insert(payload);
    }

    if (result.error) {
      setError('The product could not be saved. Please check the details and try again.');
      setSaving(false);
    } else {
      onSaved();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-gray-800">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="label-text">Product Name *</label>
            <input type="text" required className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Category *</label>
              <input type="text" required className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div>
              <label className="label-text">Stock *</label>
              <input type="number" required min="0" className="input-field" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
            </div>
          </div>
          <div>
            <label className="label-text">Price (₹) *</label>
            <input type="number" required min="0" step="0.01" className="input-field" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          </div>
          <div>
            <label className="label-text">Description *</label>
            <textarea required rows={3} className="input-field resize-none" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className="label-text">Product Image</label>
            <div className="rounded-2xl border border-dashed border-[#b9cdbd] bg-[#fafcf9] p-4">
              {(imageFile || form.image_url) && (
                <img
                  src={imageFile ? URL.createObjectURL(imageFile) : form.image_url}
                  alt="Product preview"
                  className="mb-4 h-36 w-full rounded-xl object-cover"
                />
              )}
              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-[#2d5f3f] transition hover:border-[#2d5f3f]">
                <ImageIcon className="h-5 w-5" />
                {imageFile ? 'Choose a different image' : 'Upload product image'}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0] || null;
                    if (!file) return;
                    if (file.size > 5 * 1024 * 1024) {
                      setError('Please choose an image smaller than 5 MB.');
                      return;
                    }
                    setError(null);
                    setImageFile(file);
                  }}
                />
              </label>
              <p className="mt-2 text-center text-xs text-gray-500">JPG, PNG, WEBP, or GIF up to 5 MB</p>
            </div>
            <p className="mt-2 text-xs text-gray-500">You can also paste an image URL below.</p>
            <input type="url" className="input-field mt-2" placeholder="https://..." value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
          </div>
          <div>
            <label className="label-text">Slug (URL)</label>
            <input type="text" className="input-field" placeholder="auto-generated from name" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.is_active} onChange={(e) => setForm({ ...form, is_active: e.target.checked })} className="accent-[#2d5f3f]" />
            <span className="text-sm text-gray-700">Visible on storefront</span>
          </label>
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary flex-1 disabled:opacity-60">
              {saving ? 'Saving...' : product ? 'Save Changes' : 'Add Product'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
