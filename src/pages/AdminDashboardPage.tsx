
import { useEffect, useState, type FormEvent } from 'react';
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
  CheckCircle,
  Clock,
  Truck,
  CircleAlert,
  Eye,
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

// These sections need their own database tables/features before they can
// safely create, edit, or store information.
const placeholderTabs: Tab[] = ['offers', 'content', 'reviews'];

type Customer = {
  key: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalValue: number;
  lastOrder: string;
};

const cardClass = 'rounded-2xl border border-[#ebe5da] bg-white shadow-sm';
const tableHeadClass =
  'border-b border-gray-100 bg-[#f5f0e6] text-left text-xs uppercase tracking-wider text-gray-500';

function formatDate(value: string) {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleDateString('en-IN');
}

function StatusPill({ children, tone = 'gray' }: {
  children: React.ReactNode;
  tone?: 'green' | 'amber' | 'red' | 'blue' | 'gray';
}) {
  const tones = {
    green: 'bg-green-50 text-green-700',
    amber: 'bg-amber-50 text-amber-700',
    red: 'bg-red-50 text-red-700',
    blue: 'bg-blue-50 text-blue-700',
    gray: 'bg-gray-100 text-gray-600',
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  color = 'text-gray-700 bg-gray-100',
}: {
  label: string;
  value: string | number;
  icon: typeof Package;
  color?: string;
}) {
  return (
    <div className={`${cardClass} p-5`}>
      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 break-words font-serif text-2xl font-semibold text-gray-800">
        {value}
      </p>
      <p className="mt-1 text-xs text-gray-500">{label}</p>
    </div>
  );
}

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
  const [searchInventory, setSearchInventory] = useState('');
  const [searchPayment, setSearchPayment] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const [loadError, setLoadError] = useState('');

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

    let active = true;

    const loadData = async () => {
      setDataLoading(true);
      setLoadError('');

      const [productResult, orderResult] = await Promise.all([
        supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('orders')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      if (!active) return;

      if (productResult.error || orderResult.error) {
        setLoadError(
          'Some store data could not be loaded. Check your Supabase connection and table permissions.',
        );
      }

      setProducts(productResult.data || []);
      setOrders(orderResult.data || []);
      setDataLoading(false);

      const settings = await fetchStoreSettings();

      if (!active || !settings) return;

      setSettingsForm({
        minimum_order_quantity: String(settings.minimum_order_quantity),
        free_shipping_threshold: String(settings.free_shipping_threshold),
        shipping_fee: String(settings.shipping_fee),
        upi_id: settings.upi_id || '',
      });
    };

    loadData();

    return () => {
      active = false;
    };
  }, [session]);

  const loadProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setLoadError('Products could not be refreshed. Please try again.');
      return;
    }

    setProducts(data || []);
  };

  const loadOrders = async () => {
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setLoadError('Orders could not be refreshed. Please try again.');
      return;
    }

    setOrders(data || []);
  };

  const loadOrderItems = async (orderId: string) => {
    if (orderItems[orderId]) return;

    const { data, error } = await supabase
      .from('order_items')
      .select('*')
      .eq('order_id', orderId);

    if (!error) {
      setOrderItems((previous) => ({
        ...previous,
        [orderId]: data || [],
      }));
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
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      window.alert('The product could not be deleted. Please try again.');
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
      window.alert('The order status could not be updated.');
      return;
    }

    await loadOrders();
  };

  const filteredOrders = orders.filter((order) => {
    const query = searchOrder.trim().toLowerCase();

    return (
      (order.order_number || '').toLowerCase().includes(query) ||
      (order.customer_name || '').toLowerCase().includes(query) ||
      (order.email || '').toLowerCase().includes(query)
    );
  });

  // Customer directory is calculated from existing order records.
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
      new Date(b.lastOrder).getTime() - new Date(a.lastOrder).getTime(),
  );

  const filteredCustomers = customers.filter((customer) =>
    [customer.name, customer.email, customer.phone]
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

  const paidOrders = orders.filter(
    (order) => order.payment_status === 'paid',
  );

  const totalRevenue = paidOrders.reduce(
    (sum, order) => sum + (Number(order.total_amount) || 0),
    0,
  );

  const pendingOrders = orders.filter(
    (order) => order.status === 'pending',
  );

  const deliveredOrders = orders.filter(
    (order) => order.status === 'delivered',
  );

  const lowStockProducts = products.filter(
    (product) => Number(product.stock) <= 10,
  );

  const outOfStockProducts = products.filter(
    (product) => Number(product.stock) <= 0,
  );

  const activeProducts = products.filter(
    (product) => product.is_active,
  );

  const filteredInventory = products.filter((product) =>
    [
      product.name,
      product.category,
      String(product.stock),
    ]
      .join(' ')
      .toLowerCase()
      .includes(searchInventory.trim().toLowerCase()),
  );

  const filteredPayments = orders.filter((order) => {
    const query = searchPayment.trim().toLowerCase();

    return (
      (order.order_number || '').toLowerCase().includes(query) ||
      (order.customer_name || '').toLowerCase().includes(query) ||
      (order.email || '').toLowerCase().includes(query) ||
      (order.payment_status || '').toLowerCase().includes(query)
    );
  });

  // Monthly report uses the current calendar year.
  const currentYear = new Date().getFullYear();
  const monthlySales = Array.from({ length: 12 }, (_, month) => {
    const monthOrders = paidOrders.filter((order) => {
      const date = new Date(order.created_at);
      return date.getFullYear() === currentYear && date.getMonth() === month;
    });

    return {
      month: new Date(currentYear, month, 1).toLocaleDateString('en-IN', {
        month: 'short',
      }),
      count: monthOrders.length,
      revenue: monthOrders.reduce(
        (sum, order) => sum + (Number(order.total_amount) || 0),
        0,
      ),
    };
  });

  const maxMonthlyRevenue = Math.max(
    1,
    ...monthlySales.map((month) => month.revenue),
  );

  const notifications = [
    ...pendingOrders.map((order) => ({
      key: `order-${order.id}`,
      title: `Order ${order.order_number} is pending`,
      description: `${order.customer_name || 'Customer'} · ${formatPrice(order.total_amount)}`,
      date: order.created_at,
      type: 'order' as const,
    })),
    ...lowStockProducts.map((product) => ({
      key: `stock-${product.id}`,
      title:
        Number(product.stock) <= 0
          ? `${product.name} is out of stock`
          : `${product.name} has low stock`,
      description:
        Number(product.stock) <= 0
          ? 'This product currently has no available stock.'
          : `Only ${product.stock} units are remaining.`,
      date: product.created_at,
      type: 'stock' as const,
    })),
  ].sort(
    (a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime(),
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
      value: pendingOrders.length,
      icon: Clock,
      color: 'text-amber-700 bg-amber-50',
    },
    {
      label: 'Active Products',
      value: activeProducts.length,
      icon: Package,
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
            <h1 className="font-serif text-xl font-semibold md:hidden">BR</h1>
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

          {loadError && (
            <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              <CircleAlert className="mt-0.5 h-5 w-5 flex-shrink-0" />
              {loadError}
            </div>
          )}

          {/* Dashboard */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <StatCard key={stat.label} {...stat} />
                ))}
              </div>

              <div className="grid gap-4 lg:grid-cols-2">
                <div className={`${cardClass} p-5`}>
                  <h2 className="font-serif text-lg font-semibold text-gray-800">
                    Store Summary
                  </h2>
                  <div className="mt-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Delivered orders</span>
                      <strong className="text-gray-800">{deliveredOrders.length}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Customers</span>
                      <strong className="text-gray-800">{customers.length}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Low-stock products</span>
                      <strong className="text-amber-700">{lowStockProducts.length}</strong>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Out-of-stock products</span>
                      <strong className="text-red-600">{outOfStockProducts.length}</strong>
                    </div>
                  </div>
                </div>

                <div className={`${cardClass} p-5`}>
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-lg font-semibold text-gray-800">
                      Stock Alerts
                    </h2>
                    <button
                      onClick={() => setTab('inventory')}
                      className="text-sm font-medium text-[#8b704e] hover:underline"
                    >
                      View Inventory
                    </button>
                  </div>
                  {lowStockProducts.length ? (
                    <div className="mt-4 space-y-3">
                      {lowStockProducts.slice(0, 5).map((product) => (
                        <div key={product.id} className="flex items-center justify-between gap-3 rounded-lg bg-amber-50 px-3 py-3">
                          <span className="text-sm font-medium text-gray-700">{product.name}</span>
                          <StatusPill tone={Number(product.stock) <= 0 ? 'red' : 'amber'}>
                            {Number(product.stock) <= 0 ? 'Out of stock' : `${product.stock} left`}
                          </StatusPill>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-gray-500">All products have more than 10 units in stock.</p>
                  )}
                </div>
              </div>

              <div className={`${cardClass} p-6`}>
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
                    <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-gray-100 px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-gray-800">{order.order_number}</p>
                        <p className="text-xs text-gray-500">
                          {order.customer_name} · {formatPrice(order.total_amount)}
                        </p>
                      </div>
                      <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                        {ORDER_STATUS_LABELS[order.status]}
                      </span>
                    </div>
                  ))}
                  {!orders.length && (
                    <p className="text-sm text-gray-500">
                      {dataLoading ? 'Loading orders...' : 'No orders yet.'}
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

              <div className={`${cardClass} overflow-hidden`}>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className={tableHeadClass}>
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
                        <tr key={product.id} className="border-b border-gray-50 last:border-0">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              {product.image_url ? (
                                <img src={product.image_url} alt={product.name} className="h-10 w-10 rounded-lg object-cover" />
                              ) : (
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#f5f0e6]">
                                  <Package className="h-5 w-5 text-gray-400" />
                                </div>
                              )}
                              <span className="font-medium text-gray-800">{product.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-gray-600">{product.category}</td>
                          <td className="px-4 py-3 font-medium text-[#8b704e]">{formatPrice(product.price)}</td>
                          <td className="px-4 py-3">
                            <span className={Number(product.stock) <= 10 ? 'font-medium text-amber-600' : 'text-gray-600'}>
                              {product.stock}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <StatusPill tone={product.is_active ? 'green' : 'gray'}>
                              {product.is_active ? 'Active' : 'Hidden'}
                            </StatusPill>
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
                      {!products.length && (
                        <tr>
                          <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                            {dataLoading ? 'Loading products...' : 'No products found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders */}
          {tab === 'orders' && (
            <div>
              <div className="mb-4">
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
                  <div key={order.id} className={`${cardClass} overflow-hidden`}>
                    <button
                      type="button"
                      className="flex w-full flex-wrap items-center justify-between gap-3 p-4 text-left"
                      onClick={() => {
                        const nextId = expandedOrder === order.id ? null : order.id;
                        setExpandedOrder(nextId);
                        if (nextId) loadOrderItems(order.id);
                      }}
                    >
                      <div>
                        <p className="font-medium text-gray-800">{order.order_number}</p>
                        <p className="text-xs text-gray-500">
                          {order.customer_name} · {order.email} · {formatDate(order.created_at)}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-medium text-[#8b704e]">{formatPrice(order.total_amount)}</span>
                        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${ORDER_STATUS_COLORS[order.status]}`}>
                          {ORDER_STATUS_LABELS[order.status]}
                        </span>
                      </div>
                    </button>

                    {expandedOrder === order.id && (
                      <div className="border-t border-gray-100 p-4">
                        <div className="grid gap-4 md:grid-cols-2">
                          <div>
                            <h4 className="text-xs uppercase tracking-wider text-gray-500">Items</h4>
                            <div className="mt-2 space-y-2">
                              {(orderItems[order.id] || []).map((item) => (
                                <div key={item.id} className="flex justify-between gap-3 text-sm">
                                  <span className="text-gray-700">{item.product_name} × {item.quantity}</span>
                                  <span className="font-medium text-gray-600">
                                    {formatPrice(item.unit_price * item.quantity)}
                                  </span>
                                </div>
                              ))}
                              {!orderItems[order.id] && (
                                <p className="text-sm text-gray-400">Loading order items...</p>
                              )}
                              {orderItems[order.id]?.length === 0 && (
                                <p className="text-sm text-gray-400">No order items found.</p>
                              )}
                            </div>
                          </div>

                          <div>
                            <h4 className="text-xs uppercase tracking-wider text-gray-500">Delivery & Payment</h4>
                            <div className="mt-2 space-y-1 text-sm text-gray-600">
                              <p>{order.address_line1}{order.address_line2 ? `, ${order.address_line2}` : ''}</p>
                              <p>{order.city}, {order.state} - {order.pincode}</p>
                              <p>Phone: {order.phone}</p>
                              <p className="mt-2">Payment: {PAYMENT_LABELS[order.payment_method]}</p>
                              <p>Payment Status: {order.payment_status}</p>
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

                {!filteredOrders.length && (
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total Customers" value={customers.length} icon={Users} color="text-blue-700 bg-blue-50" />
                <StatCard label="Total Orders" value={orders.length} icon={ShoppingBag} color="text-purple-700 bg-purple-50" />
                <StatCard label="Total Customer Order Value" value={formatPrice(totalCustomerOrderValue)} icon={IndianRupee} color="text-green-700 bg-green-50" />
                <StatCard label="Repeat Customers" value={repeatCustomers} icon={UserRound} color="text-amber-700 bg-amber-50" />
              </div>

              <div className={`${cardClass} overflow-hidden`}>
                <div className="border-b border-gray-100 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-gray-800">Customer Directory</h2>
                      <p className="mt-1 text-sm text-gray-500">Customers who have placed orders in your store.</p>
                    </div>
                    <StatusPill tone="blue">{filteredCustomers.length} customers</StatusPill>
                  </div>
                  <div className="relative mt-5 max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search by name, email or phone..."
                      className="input-field py-2 pl-10"
                      value={searchCustomer}
                      onChange={(event) => setSearchCustomer(event.target.value)}
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className={tableHeadClass}>
                        <th className="px-4 py-4 font-medium">Customer</th>
                        <th className="px-4 py-4 font-medium">Contact Details</th>
                        <th className="px-4 py-4 font-medium">Orders</th>
                        <th className="px-4 py-4 font-medium">Order Value</th>
                        <th className="px-4 py-4 font-medium">Last Order</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCustomers.map((customer) => (
                        <tr key={customer.key} className="border-b border-gray-50 transition hover:bg-[#fcfaf6] last:border-0">
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f0e6] text-[#8b704e]">
                                <UserRound className="h-5 w-5" />
                              </div>
                              <div>
                                <p className="font-medium text-gray-800">{customer.name}</p>
                                <p className="text-xs text-gray-400">Store customer</p>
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
                            <StatusPill tone="blue">{customer.totalOrders}</StatusPill>
                          </td>
                          <td className="px-4 py-4 font-semibold text-[#8b704e]">
                            {formatPrice(customer.totalValue)}
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2 text-gray-600">
                              <CalendarDays className="h-4 w-4 text-gray-400" />
                              {formatDate(customer.lastOrder)}
                            </div>
                          </td>
                        </tr>
                      ))}
                      {!filteredCustomers.length && (
                        <tr>
                          <td colSpan={5} className="px-4 py-12 text-center text-gray-500">
                            {orders.length === 0
                              ? 'Customer information will appear here when orders are placed.'
                              : 'No matching customers found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Inventory */}
          {tab === 'inventory' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Total Products" value={products.length} icon={Package} color="text-blue-700 bg-blue-50" />
                <StatCard label="Active Products" value={activeProducts.length} icon={CheckCircle} color="text-green-700 bg-green-50" />
                <StatCard label="Low Stock (10 or less)" value={lowStockProducts.length} icon={AlertTriangle} color="text-amber-700 bg-amber-50" />
                <StatCard label="Out of Stock" value={outOfStockProducts.length} icon={CircleAlert} color="text-red-700 bg-red-50" />
              </div>

              <div className={`${cardClass} overflow-hidden`}>
                <div className="border-b border-gray-100 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-gray-800">Inventory Overview</h2>
                      <p className="mt-1 text-sm text-gray-500">Stock levels are read from your existing products.</p>
                    </div>
                    <button onClick={() => setTab('products')} className="btn-primary">
                      <Pencil className="h-4 w-4" />
                      Manage Products
                    </button>
                  </div>
                  <div className="relative mt-5 max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search product or category..."
                      className="input-field py-2 pl-10"
                      value={searchInventory}
                      onChange={(event) => setSearchInventory(event.target.value)}
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className={tableHeadClass}>
                        <th className="px-4 py-4 font-medium">Product</th>
                        <th className="px-4 py-4 font-medium">Category</th>
                        <th className="px-4 py-4 font-medium">Available Stock</th>
                        <th className="px-4 py-4 font-medium">Stock Status</th>
                        <th className="px-4 py-4 font-medium">Store Status</th>
                        <th className="px-4 py-4 text-right font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInventory.map((product) => {
                        const stock = Number(product.stock) || 0;
                        const tone = stock <= 0 ? 'red' : stock <= 10 ? 'amber' : 'green';

                        return (
                          <tr key={product.id} className="border-b border-gray-50 last:border-0">
                            <td className="px-4 py-4 font-medium text-gray-800">{product.name}</td>
                            <td className="px-4 py-4 text-gray-600">{product.category}</td>
                            <td className="px-4 py-4 font-semibold text-gray-800">{stock}</td>
                            <td className="px-4 py-4">
                              <StatusPill tone={tone}>
                                {stock <= 0 ? 'Out of stock' : stock <= 10 ? 'Low stock' : 'In stock'}
                              </StatusPill>
                            </td>
                            <td className="px-4 py-4">
                              <StatusPill tone={product.is_active ? 'green' : 'gray'}>
                                {product.is_active ? 'Active' : 'Hidden'}
                              </StatusPill>
                            </td>
                            <td className="px-4 py-4 text-right">
                              <button
                                onClick={() => {
                                  setEditingProduct(product);
                                  setShowProductForm(true);
                                }}
                                className="inline-flex items-center gap-1 text-sm font-medium text-[#8b704e] hover:underline"
                              >
                                <Pencil className="h-4 w-4" />
                                Update
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                      {!filteredInventory.length && (
                        <tr>
                          <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                            {dataLoading ? 'Loading inventory...' : 'No matching products found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Payments */}
          {tab === 'payments' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Paid Revenue" value={formatPrice(totalRevenue)} icon={IndianRupee} color="text-green-700 bg-green-50" />
                <StatCard label="Paid Orders" value={paidOrders.length} icon={CheckCircle} color="text-green-700 bg-green-50" />
                <StatCard label="Unpaid / Pending" value={orders.filter((order) => order.payment_status !== 'paid').length} icon={Clock} color="text-amber-700 bg-amber-50" />
                <StatCard label="Total Orders" value={orders.length} icon={CreditCard} color="text-blue-700 bg-blue-50" />
              </div>

              <div className={`${cardClass} overflow-hidden`}>
                <div className="border-b border-gray-100 p-5">
                  <h2 className="font-serif text-xl font-semibold text-gray-800">Payment Records</h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Payment details are displayed from your existing order records.
                  </p>
                  <div className="relative mt-5 max-w-md">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search order, customer or status..."
                      className="input-field py-2 pl-10"
                      value={searchPayment}
                      onChange={(event) => setSearchPayment(event.target.value)}
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className={tableHeadClass}>
                        <th className="px-4 py-4 font-medium">Order</th>
                        <th className="px-4 py-4 font-medium">Customer</th>
                        <th className="px-4 py-4 font-medium">Payment Method</th>
                        <th className="px-4 py-4 font-medium">Amount</th>
                        <th className="px-4 py-4 font-medium">Payment Status</th>
                        <th className="px-4 py-4 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredPayments.map((order) => (
                        <tr key={order.id} className="border-b border-gray-50 last:border-0">
                          <td className="px-4 py-4 font-medium text-gray-800">{order.order_number}</td>
                          <td className="px-4 py-4">
                            <p className="font-medium text-gray-700">{order.customer_name}</p>
                            <p className="text-xs text-gray-400">{order.email}</p>
                          </td>
                          <td className="px-4 py-4 text-gray-600">
                            {PAYMENT_LABELS[order.payment_method] || order.payment_method || '—'}
                          </td>
                          <td className="px-4 py-4 font-semibold text-[#8b704e]">
                            {formatPrice(order.total_amount)}
                          </td>
                          <td className="px-4 py-4">
                            <StatusPill tone={order.payment_status === 'paid' ? 'green' : order.payment_status === 'failed' ? 'red' : 'amber'}>
                              {order.payment_status || 'Unknown'}
                            </StatusPill>
                          </td>
                          <td className="px-4 py-4 text-gray-500">{formatDate(order.created_at)}</td>
                        </tr>
                      ))}
                      {!filteredPayments.length && (
                        <tr>
                          <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                            {dataLoading ? 'Loading payment records...' : 'No payment records found.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="text-xs text-gray-500">
                This page displays payment information already saved with orders. It does not initiate payments or issue refunds.
              </p>
            </div>
          )}

          {/* Reports */}
          {tab === 'reports' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <StatCard label="Paid Revenue" value={formatPrice(totalRevenue)} icon={TrendingUp} color="text-green-700 bg-green-50" />
                <StatCard label="Paid Orders" value={paidOrders.length} icon={CheckCircle} color="text-blue-700 bg-blue-50" />
                <StatCard label="Delivered Orders" value={deliveredOrders.length} icon={Truck} color="text-purple-700 bg-purple-50" />
                <StatCard label="Total Customers" value={customers.length} icon={Users} color="text-amber-700 bg-amber-50" />
              </div>

              <div className={`${cardClass} p-5`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-gray-800">
                      Monthly Paid Sales
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Monthly revenue for {currentYear}, based only on orders marked as paid.
                    </p>
                  </div>
                  <StatusPill tone="blue">{currentYear}</StatusPill>
                </div>

                <div className="mt-6 space-y-4">
                  {monthlySales.map((month) => (
                    <div key={month.month} className="grid grid-cols-[42px_1fr_auto] items-center gap-3">
                      <span className="text-xs font-medium text-gray-500">{month.month}</span>
                      <div className="h-3 overflow-hidden rounded-full bg-[#f0ece4]">
                        <div
                          className="h-full rounded-full bg-[#8b704e]"
                          style={{ width: `${(month.revenue / maxMonthlyRevenue) * 100}%` }}
                        />
                      </div>
                      <span className="min-w-20 text-right text-xs font-medium text-gray-700">
                        {formatPrice(month.revenue)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${cardClass} p-5`}>
                <h2 className="font-serif text-xl font-semibold text-gray-800">Order Summary</h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-xl bg-[#faf8f4] p-4">
                    <p className="text-sm text-gray-500">Pending orders</p>
                    <p className="mt-1 text-2xl font-semibold text-gray-800">{pendingOrders.length}</p>
                  </div>
                  <div className="rounded-xl bg-[#faf8f4] p-4">
                    <p className="text-sm text-gray-500">Repeat customers</p>
                    <p className="mt-1 text-2xl font-semibold text-gray-800">{repeatCustomers}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Notifications */}
          {tab === 'notifications' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <StatCard label="Total Alerts" value={notifications.length} icon={Bell} color="text-blue-700 bg-blue-50" />
                <StatCard label="Pending Orders" value={pendingOrders.length} icon={Clock} color="text-amber-700 bg-amber-50" />
                <StatCard label="Stock Alerts" value={lowStockProducts.length} icon={AlertTriangle} color="text-red-700 bg-red-50" />
              </div>

              <div className={`${cardClass} p-5`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-gray-800">Store Alerts</h2>
                    <p className="mt-1 text-sm text-gray-500">
                      Alerts are generated from current orders and product stock.
                    </p>
                  </div>
                  <StatusPill tone={notifications.length ? 'amber' : 'green'}>
                    {notifications.length ? `${notifications.length} alerts` : 'All clear'}
                  </StatusPill>
                </div>

                <div className="mt-5 space-y-3">
                  {notifications.map((notification) => (
                    <div key={notification.key} className="flex items-start gap-3 rounded-xl border border-gray-100 p-4">
                      <div className={`mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${
                        notification.type === 'order'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-red-50 text-red-600'
                      }`}>
                        {notification.type === 'order'
                          ? <ShoppingBag className="h-5 w-5" />
                          : <AlertTriangle className="h-5 w-5" />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-800">{notification.title}</p>
                        <p className="mt-1 text-sm text-gray-500">{notification.description}</p>
                        <p className="mt-2 text-xs text-gray-400">{formatDate(notification.date)}</p>
                      </div>
                      {notification.type === 'order' && (
                        <button
                          onClick={() => setTab('orders')}
                          className="text-xs font-medium text-[#8b704e] hover:underline"
                        >
                          View orders
                        </button>
                      )}
                      {notification.type === 'stock' && (
                        <button
                          onClick={() => setTab('inventory')}
                          className="text-xs font-medium text-[#8b704e] hover:underline"
                        >
                          View stock
                        </button>
                      )}
                    </div>
                  ))}

                  {!notifications.length && (
                    <div className="py-10 text-center">
                      <CheckCircle className="mx-auto h-10 w-10 text-green-600" />
                      <p className="mt-3 font-medium text-gray-700">No alerts right now</p>
                      <p className="mt-1 text-sm text-gray-500">There are no pending orders or low-stock products.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Settings */}
          {tab === 'settings' && (
            <div className="max-w-lg">
              <div className={`${cardClass} p-6`}>
                <h2 className="font-serif text-xl font-semibold text-gray-800">Store Settings</h2>
                <p className="mt-1 text-sm text-gray-500">Configure store-wide preferences.</p>

                <div className="mt-6 space-y-5">
                  <div>
                    <label className="label-text">Minimum Order Quantity</label>
                    <p className="mb-2 text-xs text-gray-500">
                      Customers must purchase at least this many pieces of each product.
                    </p>
                    <input
                      type="number"
                      min="1"
                      max="999"
                      className="input-field"
                      value={settingsForm.minimum_order_quantity}
                      onChange={(event) => setSettingsForm({ ...settingsForm, minimum_order_quantity: event.target.value })}
                    />
                  </div>

                  <div>
                    <label className="label-text">Free Shipping Threshold (₹)</label>
                    <p className="mb-2 text-xs text-gray-500">
                      Orders at or above this eligible product subtotal receive free shipping.
                    </p>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="input-field"
                      value={settingsForm.free_shipping_threshold}
                      onChange={(event) => setSettingsForm({ ...settingsForm, free_shipping_threshold: event.target.value })}
                    />
                  </div>

                  <div>
                    <label className="label-text">Shipping Fee Below Threshold (₹)</label>
                    <p className="mb-2 text-xs text-gray-500">
                      The shipping charge used below the free-shipping threshold.
                    </p>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      className="input-field"
                      value={settingsForm.shipping_fee}
                      onChange={(event) => setSettingsForm({ ...settingsForm, shipping_fee: event.target.value })}
                    />
                  </div>

                  <div>
                    <label className="label-text">UPI ID for QR Code</label>
                    <p className="mb-2 text-xs text-gray-500">Enter your business UPI ID.</p>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="e.g. bambooroot@upi"
                      value={settingsForm.upi_id}
                      onChange={(event) => setSettingsForm({ ...settingsForm, upi_id: event.target.value })}
                    />
                  </div>

                  {settingsForm.upi_id && (
                    <div className="flex flex-col items-center rounded-xl border border-[#d4a574]/50 bg-[#fffaf2] p-4">
                      <p className="mb-2 text-xs font-medium text-gray-600">QR Code Preview</p>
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

                    const minimumQuantity = Number.parseInt(settingsForm.minimum_order_quantity, 10);
                    const shippingThreshold = Number.parseFloat(settingsForm.free_shipping_threshold);
                    const shippingFee = Number.parseFloat(settingsForm.shipping_fee);

                    if (
                      !Number.isFinite(minimumQuantity) ||
                      minimumQuantity < 1 ||
                      !Number.isFinite(shippingThreshold) ||
                      shippingThreshold < 0 ||
                      !Number.isFinite(shippingFee) ||
                      shippingFee < 0
                    ) {
                      setSettingsError('Please enter valid non-negative settings values. Minimum quantity must be at least 1.');
                      setSavingSettings(false);
                      return;
                    }

                    const { error } = await supabase
                      .from('store_settings')
                      .update({
                        minimum_order_quantity: minimumQuantity,
                        free_shipping_threshold: shippingThreshold,
                        shipping_fee: shippingFee,
                        upi_id: settingsForm.upi_id.trim(),
                        updated_at: new Date().toISOString(),
                      })
                      .eq('id', 1);

                    setSavingSettings(false);

                    if (error) {
                      setSettingsError('Settings could not be saved. Please try again.');
                      return;
                    }

                    setSettingsSaved(true);
                    window.setTimeout(() => setSettingsSaved(false), 3000);
                  }}
                  disabled={savingSettings}
                  className="btn-primary mt-6 disabled:opacity-60"
                >
                  {savingSettings ? 'Saving...' : (
                    <>
                      <Save className="h-5 w-5" />
                      Save Settings
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Sections awaiting database support */}
          {placeholderTabs.includes(tab) && (
            <div className={`${cardClass} p-8`}>
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#f5f0e6]">
                {activeNavigation && (
                  <activeNavigation.icon className="h-7 w-7 text-[#8b704e]" />
                )}
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#29251f]">
                {activeNavigation?.label}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                This section is not connected yet. It needs its own database structure and management functions before it can safely save changes. Your existing store data will not be changed here.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Product Form Modal - rendered only once */}
      {showProductForm && (
        <ProductForm
          product={editingProduct}
          onClose={() => {
            setShowProductForm(false);
            setEditingProduct(null);
          }}
          onSaved={async () => {
            setShowProductForm(false);
            setEditingProduct(null);
            await loadProducts();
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
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl('');
      return;
    }

    const url = URL.createObjectURL(imageFile);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [imageFile]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError(null);

    const productName = form.name.trim();
    const slug =
      form.slug.trim() ||
      productName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const price = Number.parseFloat(form.price);
    const stock = Number.parseInt(form.stock, 10);

    if (!productName || !form.category.trim() || !form.description.trim()) {
      setError('Please complete all required product fields.');
      setSaving(false);
      return;
    }

    if (!Number.isFinite(price) || price < 0 || !Number.isInteger(stock) || stock < 0) {
      setError('Please enter a valid price and stock quantity.');
      setSaving(false);
      return;
    }

    let imageUrl = form.image_url.trim() || null;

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
        setError('The product image could not be uploaded. Please try another image.');
        setSaving(false);
        return;
      }

      imageUrl = supabase.storage
        .from('product-images')
        .getPublicUrl(filePath).data.publicUrl;
    }

    const payload = {
      name: productName,
      slug,
      description: form.description.trim(),
      price,
      image_url: imageUrl,
      category: form.category.trim(),
      stock,
      is_active: form.is_active,
    };

    const result = product
      ? await supabase.from('products').update(payload).eq('id', product.id)
      : await supabase.from('products').insert(payload);

    if (result.error) {
      setError('The product could not be saved. Please check the details and try again.');
      setSaving(false);
      return;
    }

    onSaved();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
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
            type="button"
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
              onChange={(event) => setForm({ ...form, name: event.target.value })}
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
                onChange={(event) => setForm({ ...form, category: event.target.value })}
              />
            </div>
            <div>
              <label className="label-text">Stock *</label>
              <input
                type="number"
                required
                min="0"
                step="1"
                className="input-field"
                value={form.stock}
                onChange={(event) => setForm({ ...form, stock: event.target.value })}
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
              onChange={(event) => setForm({ ...form, price: event.target.value })}
            />
          </div>

          <div>
            <label className="label-text">Description *</label>
            <textarea
              required
              rows={3}
              className="input-field resize-none"
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </div>

          <div>
            <label className="label-text">Product Image</label>
            <div className="rounded-2xl border border-dashed border-[#b9cdbd] bg-[#fafcf9] p-4">
              {(previewUrl || form.image_url) && (
                <img
                  src={previewUrl || form.image_url}
                  alt="Product preview"
                  className="mb-4 h-36 w-full rounded-xl object-cover"
                />
              )}

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-[#8b704e] transition hover:border-[#8b704e]">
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
                      event.target.value = '';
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
              onChange={(event) => {
                setForm({ ...form, image_url: event.target.value });
                setImageFile(null);
              }}
            />
          </div>

          <div>
            <label className="label-text">Slug (URL)</label>
            <input
              type="text"
              className="input-field"
              placeholder="auto-generated from name"
              value={form.slug}
              onChange={(event) => setForm({ ...form, slug: event.target.value })}
            />
          </div>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(event) => setForm({ ...form, is_active: event.target.checked })}
              className="accent-[#8b704e]"
            />
            <span className="text-sm text-gray-700">Visible on storefront</span>
          </label>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary flex-1 disabled:opacity-60"
            >
              {saving ? 'Saving...' : product ? 'Save Changes' : 'Add Product'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
