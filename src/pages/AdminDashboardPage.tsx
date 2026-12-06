
import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import {
  LogOut,
  Package,
  ShoppingBag,
  LayoutDashboard,
  Plus,
  Pencil,
  Trash2,
  X,
  Search,
  TrendingUp,
  AlertTriangle,
  Image as ImageIcon,
  Settings,
  Save,
  Users,
  Boxes,
  Tag,
  FileText,
  CreditCard,
  Star,
  BarChart3,
  Bell,
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  IndianRupee,
} from 'lucide-react';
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

type Tab =
  | 'overview'
  | 'products'
  | 'orders'
  | 'customers'
  | 'inventory'
  | 'offers'
  | 'content'
  | 'payments'
  | 'reviews'
  | 'reports'
  | 'notifications'
  | 'settings';

const navigationItems: {
  value: Tab;
  label: string;
  icon: typeof Package;
}[] = [
  { value: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { value: 'products', label: 'Products', icon: Package },
  { value: 'orders', label: 'Orders', icon: ShoppingBag },
  { value: 'customers', label: 'Customers', icon: Users },
  { value: 'inventory', label: 'Inventory', icon: Boxes },
  { value: 'offers', label: 'Offers & Coupons', icon: Tag },
  { value: 'content', label: 'Website Content', icon: FileText },
  { value: 'payments', label: 'Payments', icon: CreditCard },
  { value: 'reviews', label: 'Reviews', icon: Star },
  { value: 'reports', label: 'Reports', icon: BarChart3 },
  { value: 'notifications', label: 'Notifications', icon: Bell },
  { value: 'settings', label: 'Settings', icon: Settings },
];

const placeholderTabs: Tab[] = [
  'inventory',
  'offers',
  'content',
  'payments',
  'reviews',
  'reports',
  'notifications',
];

type Customer = {
  key: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalValue: number;
  lastOrder: string;
};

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
  const [searchCustomer, setSearchCustomer] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  const [settingsForm, setSettingsForm] = useState({
    minimum_order_quantity: '30',
    free_shipping_threshold: '450',
    shipping_fee: '50',
    upi_id: '',
  });

  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settingsError, setSettingsError] = useState('');

  useEffect(() => {
    if (!session) return;

    loadProducts();
    loadOrders();
    loadSettings();
  }, [session]);

  const loadProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      setProducts(data || []);
    }
  };

  const loadOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) {
      setOrders(data || []);
    }

    setDataLoading(false);
  };

  const loadOrderItems = async (orderId: string) => {
    if (orderItems[orderId]) return;

    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId);

    if (!error) {
      setOrderItems((prev) => ({
        ...prev,
        [orderId]: data || [],
      }));
    }
  };

  const loadSettings = async () => {
    const data = await fetchStoreSettings();

    if (data) {
      setSettingsForm({
        minimum_order_quantity: String(data.minimum_order_quantity),
        free_shipping_threshold: String(data.free_shipping_threshold),
        shipping_fee: String(data.shipping_fee),
        upi_id: data.upi_id || '',
      });
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#8b704e] border-t-transparent" />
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

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      alert('The product could not be deleted. Please try again.');
      return;
    }

    await loadProducts();
  };

  const handleUpdateOrderStatus = async (orderId: string, status: string) => {
    const { error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', orderId);

    if (error) {
      alert('The order status could not be updated.');
      return;
    }

    await loadOrders();
  };

  const filteredOrders = orders.filter(
    (order) =>
      order.order_number.toLowerCase().includes(searchOrder.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(searchOrder.toLowerCase()) ||
      order.email.toLowerCase().includes(searchOrder.toLowerCase()),
  );

  // Create a customer directory from existing orders.
  // Email is the preferred customer identifier, followed by phone.
  const customerMap = new Map<string, Customer>();

  orders.forEach((order) => {
    const email = (order.email || '').trim().toLowerCase();
    const phone = (order.phone || '').trim();
    const name = (order.customer_name || '').trim();

    const key = email
      ? `email:${email}`
      : phone
        ? `phone:${phone}`
        : `order:${order.id}`;

    const existing = customerMap.get(key);

    if (existing) {
      existing.totalOrders += 1;
      existing.totalValue += Number(order.total_amount) || 0;

      if (
        new Date(order.created_at).getTime() >
        new Date(existing.lastOrder).getTime()
      ) {
        existing.lastOrder = order.created_at;
        existing.name = name || existing.name;
        existing.phone = phone || existing.phone;
        existing.email = order.email || existing.email;
      }
    } else {
      customerMap.set(key, {
        key,
        name: name || 'Customer',
        email: order.email || '',
        phone,
        totalOrders: 1,
        totalValue: Number(order.total_amount) || 0,
        lastOrder: order.created_at,
      });
    }
  });

  const customers = Array.from(customerMap.values()).sort(
    (a, b) =>
      new Date(b.lastOrder).getTime() -
      new Date(a.lastOrder).getTime(),
  );

  const filteredCustomers = customers.filter((customer) =>
    [
      customer.name,
      customer.email,
      customer.phone,
    ]
      .join(' ')
      .toLowerCase()
      .includes(searchCustomer.trim().toLowerCase()),
  );

  const totalCustomerOrderValue = customers.reduce(
    (sum, customer) => sum + customer.totalValue,
    0,
  );

  const repeatCustomers = customers.filter(
    (customer) => customer.totalOrders > 1,
  ).length;

  // Only paid orders count as received revenue.
  const totalRevenue = orders
    .filter((order) => order.payment_status === 'paid')
    .reduce((sum, order) => sum + Number(order.total_amount), 0);

  const pendingOrders = orders.filter(
    (order) => order.status === 'pending',
  ).length;

  const lowStockProducts = products.filter(
    (product) => product.stock <= 10,
  );

  const stats = [
    {
      label: 'Paid Revenue',
      value: formatPrice(totalRevenue),
      icon: TrendingUp,
      color: 'text-green-700 bg-green-50',
    },
    {
      label: 'Total Orders',
      value: orders.length,
      icon: ShoppingBag,
      color: 'text-blue-700 bg-blue-50',
    },
    {
      label: 'Pending Orders',
      value: pendingOrders,
      icon: Package,
      color: 'text-amber-700 bg-amber-50',
    },
    {
      label: 'Products',
      value: products.length,
      icon: LayoutDashboard,
      color: 'text-purple-700 bg-purple-50',
    },
  ];

  const activeNavigation = navigationItems.find(
    (item) => item.value === tab,
  );

  return (
    <div className="min-h-screen bg-[#f5f2eb]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">

        {/* Sidebar */}
        <aside className="sticky top-0 flex h-screen w-16 flex-shrink-0 flex-col bg-[#202020] text-white md:w-64">
          <div className="border-b border-white/10 px-2 py-6 text-center md:px-6 md:text-left">
            <h1 className="hidden font-serif text-2xl font-semibold md:block">
              Bamboo Root
            </h1>
            <h1 className="font-serif text-xl font-semibold md:hidden">
              BR
            </h1>
            <p className="mt-1 hidden text-xs text-gray-400 md:block">
              Store Administration
            </p>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-5 md:px-3">
            {navigationItems.map((item) => (
              <button
                key={item.value}
                onClick={() => setTab(item.value)}
                title={item.label}
                className={`flex w-full items-center justify-center gap-3 rounded-lg px-2 py-3 text-left text-sm transition md:justify-start md:px-4 ${
                  tab === item.value
                    ? 'bg-[#d4a574] font-semibold text-[#202020]'
                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="border-t border-white/10 p-2 md:p-4">
            <button
              onClick={handleSignOut}
              title="Sign Out"
              className="flex w-full items-center justify-center gap-3 rounded-lg px-2 py-3 text-sm text-gray-300 transition hover:bg-red-500/10 hover:text-red-400 md:justify-start md:px-4"
            >
              <LogOut className="h-5 w-5 flex-shrink-0" />
              <span className="hidden md:inline">Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl font-semibold text-[#29251f]">
                {activeNavigation?.label || 'Dashboard'}
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage your Bamboo Root store
              </p>
            </div>

            <span className="rounded-full border border-[#e5ddcf] bg-white px-4 py-2 text-xs font-medium text-gray-600">
              Admin Panel
            </span>
          </div>

          {/* Dashboard Overview */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="card p-5">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <p className="mt-3 font-serif text-2xl font-semibold text-gray-800">
                      {stat.value}
                    </p>
                    <p className="text-xs text-gray-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              {lowStockProducts.length > 0 && (
                <div className="card p-6">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-amber-500" />
                    <h2 className="font-serif text-lg font-semibold text-gray-800">
                      Low Stock Alert
                    </h2>
                  </div>

                  <div className="mt-4 space-y-2">
                    {lowStockProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between rounded-lg bg-amber-50 px-4 py-3"
                      >
                        <span className="text-sm font-medium text-gray-700">
                          {product.name}
                        </span>
                        <span className={`text-sm font-medium ${
                          product.stock === 0
                            ? 'text-red-600'
                            : 'text-amber-600'
                        }`}>
                          {product.stock === 0
                            ? 'Out of stock'
                            : `${product.stock} left`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="font-serif text-lg font-semibold text-gray-800">
                    Recent Orders
                  </h2>
                  <button
                    onClick={() => setTab('orders')}
                    className="text-sm font-medium text-[#8b704e] hover:underline"
                  >
                    View All Orders
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  {orders.slice(0, 5).map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-100 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {order.order_number}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.customer_name} · {formatPrice(order.total_amount)}
                        </p>
                      </div>

                      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </div>
                  ))}

                  {orders.length === 0 && (
                    <p className="text-sm text-gray-500">
                      No orders yet.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Products */}
          {tab === 'products' && (
            <div>
              <div className="mb-4 flex justify-end">
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setShowProductForm(true);
                  }}
                  className="btn-primary"
                >
                  <Plus className="h-5 w-5" />
                  Add Product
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
                        <th className="px-4 py-3 text-right font-medium">Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {products.map((product) => (
                        <tr
                          key={product.id}
                          className="border-b border-gray-50 last:border-0"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              {product.image_url ? (
                                <img
                                  src={product.image_url}
                                  alt={product.name}
                                  className="h-10 w-10 rounded-lg object-cover"
                                />
                              ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f0e6]">
                                  <Package className="h-5 w-5 text-gray-400" />
                                </div>
                              )}
                              <span className="font-medium text-gray-800">
                                {product.name}
                              </span>
                            </div>
                          </td>

                          <td className="px-4 py-3 text-gray-600">
                            {product.category}
                          </td>

                          <td className="px-4 py-3 font-medium text-[#8b704e]">
                            {formatPrice(product.price)}
                          </td>

                          <td className="px-4 py-3">
                            <span className={
                              product.stock <= 10
                                ? 'font-medium text-amber-600'
                                : 'text-gray-600'
                            }>
                              {product.stock}
                            </span>
                          </td>

                          <td className="px-4 py-3">
                            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                              product.is_active
                                ? 'bg-green-50 text-green-700'
                                : 'bg-gray-100 text-gray-500'
                            }`}>
                              {product.is_active ? 'Active' : 'Hidden'}
                            </span>
                          </td>

                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => {
                                  setEditingProduct(product);
                                  setShowProductForm(true);
                                }}
                                title="Edit product"
                                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-gray-100"
                              >
                                <Pencil className="h-4 w-4 text-gray-500" />
                              </button>

                              <button
                                onClick={() => handleDeleteProduct(product.id)}
                                title="Delete product"
                                className="flex h-8 w-8 items-center justify-center rounded-lg hover:bg-red-50"
                              >
                                <Trash2 className="h-4 w-4 text-red-400" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}

                      {products.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                            No products found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {showProductForm && (
                <ProductForm
                  product={editingProduct}
                  onClose={() => setShowProductForm(false)}
                  onSaved={() => {
                    setShowProductForm(false);
                    loadProducts();
                  }}
                />
              )}
            </div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by order no, name, or email..."
                    className="input-field py-2 pl-10"
                    value={searchOrder}
                    onChange={(event) => setSearchOrder(event.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {filteredOrders.map((order) => (
                  <div key={order.id} className="card overflow-hidden">
                    <button
                      type="button"
                      className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left"
                      onClick={() => {
                        const newId =
                          expandedOrder === order.id ? null : order.id;

                        setExpandedOrder(newId);

                        if (newId) {
                          loadOrderItems(order.id);
                        }
                      }}
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {order.order_number}
                        </p>
                        <p className="text-xs text-gray-500">
                          {order.customer_name} · {order.email} ·{' '}
                          {new Date(order.created_at).toLocaleDateString('en-IN')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-medium text-[#8b704e]">
                          {formatPrice(order.total_amount)}
                        </span>
                        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                      </div>
                    </button>

                    {expandedOrder === order.id && (
                      <div className="border-t border-gray-100 p-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <h4 className="text-xs uppercase tracking-wider text-gray-500">
                              Items
                            </h4>

                            <div className="mt-2 space-y-2">
                              {(orderItems[order.id] || []).map((item) => (
                                <div
                                  key={item.id}
                                  className="flex justify-between gap-3 text-sm"
                                >
                                  <span className="text-gray-700">
                                    {item.product_name} × {item.quantity}
                                  </span>
                                  <span className="font-medium text-gray-600">
                                    {formatPrice(item.unit_price * item.quantity)}
                                  </span>
                                </div>
                              ))}

                              {!orderItems[order.id] && (
                                <p className="text-sm text-gray-400">
                                  Loading order items...
                                </p>
                              )}

                              {orderItems[order.id]?.length === 0 && (
                                <p className="text-sm text-gray-400">
                                  No order items found.
                                </p>
                              )}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xs uppercase tracking-wider text-gray-500">
                              Delivery & Payment
                            </h4>

                            <div className="mt-2 text-sm text-gray-600">
                              <p>
                                {order.address_line1}
                                {order.address_line2
                                  ? `, ${order.address_line2}`
                                  : ''}
                              </p>
                              <p>
                                {order.city}, {order.state} - {order.pincode}
                              </p>
                              <p>Phone: {order.phone}</p>
                              <p className="mt-2">
                                Payment: {PAYMENT_LABELS[order.payment_method]}
                              </p>
                              <p>
                                Payment Status: {order.payment_status}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {[
                            'pending',
                            'confirmed',
                            'shipped',
                            'delivered',
                            'cancelled',
                          ].map((status) => (
                            <button
                              key={status}
                              onClick={() =>
                                handleUpdateOrderStatus(order.id, status)
                              }
                              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                                order.status === status
                                  ? 'bg-[#29251f] text-white'
                                  : 'border border-gray-200 text-gray-600 hover:border-[#8b704e]'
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

          {/* Customers */}
          {tab === 'customers' && (
            <div className="space-y-6">
              {/* Customer Statistics */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700">
                    <Users className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-2xl font-semibold text-gray-800">
                    {customers.length}
                  </p>
                  <p className="text-xs text-gray-500">Total Customers</p>
                </div>

                <div className="card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-50 text-purple-700">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-2xl font-semibold text-gray-800">
                    {orders.length}
                  </p>
                  <p className="text-xs text-gray-500">Total Orders</p>
                </div>

                <div className="card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-green-700">
                    <IndianRupee className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-xl font-semibold text-gray-800">
                    {formatPrice(totalCustomerOrderValue)}
                  </p>
                  <p className="text-xs text-gray-500">Total Customer Order Value</p>
                </div>

                <div className="card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700">
                    <UserRound className="h-5 w-5" />
                  </div>
                  <p className="mt-3 font-serif text-2xl font-semibold text-gray-800">
                    {repeatCustomers}
                  </p>
                  <p className="text-xs text-gray-500">Repeat Customers</p>
                </div>
              </div>

              {/* Customer Directory */}
              <div className="card overflow-hidden">
                <div className="border-b border-gray-100 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-gray-800">
                        Customer Directory
                      </h2>
                      <p className="mt-1 text-sm text-gray-500">
                        View customers who have placed orders in your store.
                      </p>
                    </div>

                    <span className="rounded-full bg-[#f5f0e6] px-3 py-1.5 text-xs font-medium text-[#8b704e]">
                      {filteredCustomers.length} customers
                    </span>
                  </div>

                  <div className="relative mt-5 max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name, email or phone..."
                      className="input-field py-2 pl-10"
                      value={searchCustomer}
                      onChange={(event) =>
                        setSearchCustomer(event.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-100 bg-[#f5f0e6] text-left text-xs uppercase tracking-wider text-gray-500">
                        <th className="px-4 py-4 font-medium">Customer</th>
                        <th className="px-4 py-4 font-medium">Contact Details</th>
                        <th className="px-4 py-4 font-medium">Orders</th>
                        <th className="px-4 py-4 font-medium">Order Value</th>
                        <th className="px-4 py-4 font-medium">Last Order</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredCustomers.map((customer) => (
                        <tr
                          key={customer.key}
                          className="border-b border-gray-50 transition hover:bg-[#fcfaf6] last:border-0"
                        >
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#f5f0e6] text-[#8b704e]">
                                <UserRound className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">
                                  {customer.name}
                                </p>
                                <p className="text-xs text-gray-400">
                                  Store customer
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-4 py-4">
                            <div className="space-y-1">
                              <p className="flex items-center gap-2 text-gray-600">
                                <Mail className="h-3.5 w-3.5 text-gray-400" />
                                {customer.email || 'Not provided'}
                              </p>
                              <p className="flex items-center gap-2 text-gray-500">
                                <Phone className="h-3.5 w-3.5 text-gray-400" />
                                {customer.phone || 'Not provided'}
                              </p>
                            </div>
                          </td>

                          <td className="px-4 py-4">
                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                              {customer.totalOrders}
                            </span>
                          </td>

                          <td className="px-4 py-4 font-semibold text-[#8b704e]">
                            {formatPrice(customer.totalValue)}
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <CalendarDays className="h-4 w-4 text-gray-400" />
                              {new Date(customer.lastOrder).toLocaleDateString('en-IN')}
                            </div>
                          </td>
                        </tr>
                      ))}

                      {filteredCustomers.length === 0 && (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center">
                            <Users className="mx-auto h-10 w-10 text-gray-300" />
                            <p className="mt-3 font-medium text-gray-600">
                              {orders.length === 0
                                ? 'No customers found yet'
                                : 'No matching customers found'}
                            </p>
                            <p className="mt-1 text-xs text-gray-400">
                              {orders.length === 0
                                ? 'Customer information will appear here when orders are placed.'
                                : 'Try searching with a different name, email or phone number.'}
                            </p>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {tab === 'settings' && (
            <div className="max-w-lg">
              <div className="card p-6">
                <h2 className="font-serif text-xl font-semibold text-gray-800">
                  Store Settings
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                  Configure store-wide preferences.
                </p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label className="label-text">
                      Minimum Order Quantity
                    </label>
                    <p className="mb-2 text-xs text-gray-500">
                      Customers must purchase at least this many pieces of each product.
                    </p>
                    <input
                      type="number"
                      min="1"
                      max="999"
                      className="input-field"
                      value={settingsForm.minimum_order_quantity}
                      onChange={(event) =>
                        setSettingsForm({
                          ...settingsForm,
                          minimum_order_quantity: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="label-text">
                      Free Shipping Threshold (₹)
                    </label>
                    <p className="mb-2 text-xs text-gray-500">
                      Orders at or above this eligible product subtotal receive free shipping.
                    </p>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="input-field"
                      value={settingsForm.free_shipping_threshold}
                      onChange={(event) =>
                        setSettingsForm({
                          ...settingsForm,
                          free_shipping_threshold: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="label-text">
                      Shipping Fee Below Threshold (₹)
                    </label>
                    <p className="mb-2 text-xs text-gray-500">
                      The shipping charge used below the free-shipping threshold.
                    </p>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="input-field"
                      value={settingsForm.shipping_fee}
                      onChange={(event) =>
                        setSettingsForm({
                          ...settingsForm,
                          shipping_fee: event.target.value,
                        })
                      }
                    />
                  </div>

                  <div>
                    <label className="label-text">
                      UPI ID for QR Code
                    </label>
                    <p className="mb-2 text-xs text-gray-500">
                      Enter your business UPI ID.
                    </p>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="e.g. bambooroot@upi"
                      value={settingsForm.upi_id}
                      onChange={(event) =>
                        setSettingsForm({
                          ...settingsForm,
                          upi_id: event.target.value,
                        })
                      }
                    />
                  </div>

                  {settingsForm.upi_id && (
                    <div className="flex flex-col items-center rounded-xl border border-[#d4a574]/50 bg-[#fffaf2] p-4">
                      <p className="mb-2 text-xs font-medium text-gray-600">
                        QR Code Preview
                      </p>
                      <img
                        src="/images/Screenshot_2026-10-09_223616.png"
                        alt="UPI QR preview"
                        className="h-36 w-36 rounded-lg object-contain"
                      />
                    </div>
                  )}
                </div>

                {settingsSaved && (
                  <div className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    Settings saved successfully.
                  </div>
                )}

                {settingsError && (
                  <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {settingsError}
                  </div>
                )}

                <button
                  onClick={async () => {
                    setSavingSettings(true);
                    setSettingsSaved(false);
                    setSettingsError('');

                    const { error } = await supabase
                      .from('store_settings')
                      .update({
                        minimum_order_quantity: Math.max(
                          1,
                          parseInt(settingsForm.minimum_order_quantity) || 30,
                        ),
                        free_shipping_threshold: Math.max(
                          0,
                          parseFloat(settingsForm.free_shipping_threshold) || 0,
                        ),
                        shipping_fee: Math.max(
                          0,
                          parseFloat(settingsForm.shipping_fee) || 0,
                        ),
                        upi_id: settingsForm.upi_id.trim(),
                        updated_at: new Date().toISOString(),
                      })
                      .eq('id', 1);

                    setSavingSettings(false);

                    if (error) {
                      setSettingsError(
                        'Settings could not be saved. Please try again.',
                      );
                      return;
                    }

                    setSettingsSaved(true);
                    await loadSettings();

                    window.setTimeout(() => {
                      setSettingsSaved(false);
                    }, 3000);
                  }}
                  disabled={savingSettings}
                  className="btn-primary mt-6 disabled:opacity-60"
                >
                  {savingSettings ? (
                    'Saving...'
                  ) : (
                    <>
                      <Save className="h-5 w-5" />
                      Save Settings
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Remaining sections */}
          {placeholderTabs.includes(tab) && (
            <div className="card p-8">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f5f0e6]">
                {activeNavigation && (
                  <activeNavigation.icon className="h-7 w-7 text-[#8b704e]" />
                )}
              </div>

              <h2 className="font-serif text-2xl font-semibold text-[#29251f]">
                {activeNavigation?.label}
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                This section will be connected in the next development step.
                Your existing store data will not be changed.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Product Form Modal */}
      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onClose={() => setShowProductForm(false)}
          onSaved={() => {
            setShowProductForm(false);
            loadProducts();
          }}
        />
      )}
    </div>
  );
}

function ProductForm({
  product,
  onClose,
  onSaved,
}: {
  product: Product | null;
  onClose: () => void;
  onSaved: () => void;
}) {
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

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const slug =
      form.slug ||
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    let imageUrl = form.image_url || null;

    if (imageFile) {
      const fileExtension =
        imageFile.name.split('.').pop()?.toLowerCase() || 'jpg';

      const filePath = `${crypto.randomUUID()}.${fileExtension}`;

      const uploadResult = await supabase.storage
        .from('product-images')
        .upload(filePath, imageFile, {
          contentType: imageFile.type,
          upsert: false,
        });

      if (uploadResult.error) {
        setError(
          'The product image could not be uploaded. Please try another image.',
        );
        setSaving(false);
        return;
      }

      imageUrl = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath).data.publicUrl;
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
      result = await supabase
        .from('products')
        .update(payload)
        .eq('id', product.id);
    } else {
      result = await supabase
        .from('products')
        .insert(payload);
    }

    if (result.error) {
      setError(
        'The product could not be saved. Please check the details and try again.',
      );
      setSaving(false);
    } else {
      onSaved();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-gray-800">
            {product ? 'Edit Product' : 'Add New Product'}
          </h2>

          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-gray-100"
          >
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
            <input
              type="text"
              required
              className="input-field"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label-text">Category *</label>
              <input
                type="text"
                required
                className="input-field"
                value={form.category}
                onChange={(event) =>
                  setForm({ ...form, category: event.target.value })
                }
              />
            </div>

            <div>
              <label className="label-text">Stock *</label>
              <input
                type="number"
                required
                min="0"
                className="input-field"
                value={form.stock}
                onChange={(event) =>
                  setForm({ ...form, stock: event.target.value })
                }
              />
            </div>
          </div>

          <div>
            <label className="label-text">Price (₹) *</label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              className="input-field"
              value={form.price}
              onChange={(event) =>
                setForm({ ...form, price: event.target.value })
              }
            />
          </div>

          <div>
            <label className="label-text">Description *</label>
            <textarea
              required
              rows={3}
              className="input-field resize-none"
              value={form.description}
              onChange={(event) =>
                setForm({ ...form, description: event.target.value })
              }
            />
          </div>

          <div>
            <label className="label-text">Product Image</label>

            <div className="rounded-2xl border border-dashed border-[#b9cdbd] bg-[#fafcf9] p-4">
              {(imageFile || form.image_url) && (
                <img
                  src={
                    imageFile
                      ? URL.createObjectURL(imageFile)
                      : form.image_url
                  }
                  alt="Product preview"
                  className="mb-4 h-36 w-full rounded-xl object-cover"
                />
              )}

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-[#8b704e] transition hover:border-[#8b704e]">
                <ImageIcon className="h-5 w-5" />
                {imageFile
                  ? 'Choose a different image'
                  : 'Upload product image'}

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0] || null;

                    if (!file) return;

                    if (file.size > 5 * 1024 * 1024) {
                      setError(
                        'Please choose an image smaller than 5 MB.',
                      );
                      return;
                    }

                    setError(null);
                    setImageFile(file);
                  }}
                />
              </label>

              <p className="mt-2 text-center text-xs text-gray-500">
                JPG, PNG, WEBP, or GIF up to 5 MB
              </p>
            </div>

            <p className="mt-2 text-xs text-gray-500">
              You can also paste an image URL below.
            </p>

            <input
              type="url"
              className="input-field mt-2"
              placeholder="https://..."
              value={form.image_url}
              onChange={(event) =>
                setForm({ ...form, image_url: event.target.value })
              }
            />
          </div>

          <div>
            <label className="label-text">Slug (URL)</label>
            <input
              type="text"
              className="input-field"
              placeholder="auto-generated from name"
              value={form.slug}
              onChange={(event) =>
                setForm({ ...form, slug: event.target.value })
              }
            />
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(event) =>
                setForm({ ...form, is_active: event.target.checked })
              }
              className="accent-[#8b704e]"
            />
            <span className="text-sm text-gray-700">
              Visible on storefront
            </span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex-1 disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : product
                  ? 'Save Changes'
                  : 'Add Product'}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
