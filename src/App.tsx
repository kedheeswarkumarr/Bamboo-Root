```tsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { CartProvider } from '@/context/CartContext';
import { AuthProvider } from '@/context/AuthContext';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';

import HomePage from '@/pages/HomePage';
import ShopPage from '@/pages/ShopPage';
import ProductDetailPage from '@/pages/ProductDetailPage';
import CheckoutPage from '@/pages/CheckoutPage';
import OrderConfirmationPage from '@/pages/OrderConfirmationPage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import WhyBambooPage from '@/pages/WhyBambooPage';
import ReviewsPage from '@/pages/ReviewsPage';
import TrackOrderPage from '@/pages/TrackOrderPage';
import ShippingPage from '@/pages/ShippingPage';
import ReturnsPage from '@/pages/ReturnsPage';
import FaqPage from '@/pages/FaqPage';
import WholesalePage from '@/pages/WholesalePage';

import AdminLoginPage from '@/pages/AdminLoginPage';
import AdminDashboardPage from '@/pages/AdminDashboardPage';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col">
            <Header />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/product/:slug" element={<ProductDetailPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />

                <Route
                  path="/order-confirmation/:orderNumber"
                  element={<OrderConfirmationPage />}
                />

                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/why-bamboo" element={<WhyBambooPage />} />
                <Route path="/reviews" element={<ReviewsPage />} />
                <Route path="/wholesale" element={<WholesalePage />} />

                <Route path="/track-order" element={<TrackOrderPage />} />
                <Route path="/shipping" element={<ShippingPage />} />
                <Route path="/returns" element={<ReturnsPage />} />
                <Route path="/faq" element={<FaqPage />} />

                <Route path="/admin" element={<AdminLoginPage />} />
                <Route
                  path="/admin/dashboard"
                  element={<AdminDashboardPage />}
                />
              </Routes>
            </main>

            <Footer />
            <CartDrawer />
          </div>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
```
