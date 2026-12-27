import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Leaf, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useCart } from '@/context/CartContext';

export default function Header() {
  const { totalItems, setCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/wholesale', label: 'Wholesale' },
    { to: '/why-bamboo', label: 'Why Bamboo' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/track-order', label: 'Track Order' },
    { to: '/about', label: 'About Us' },
    { to: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#e8e2d5] bg-[#faf8f3]/95 shadow-md backdrop-blur-md'
          : 'border-transparent bg-[#faf8f3]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2d5f3f] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
            <Leaf className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold text-[#2d5f3f]">Bamboo Root</span>
            <span className="text-[10px] tracking-wider text-[#8a9a8e]">ECO-FRIENDLY DENTAL CARE</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative text-sm font-medium transition-colors hover:text-[#2d5f3f] ${
                isActive(link.to) ? 'text-[#2d5f3f]' : 'text-gray-600'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#2d5f3f] transition-all duration-300 ${
                  isActive(link.to) ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200 transition-all hover:border-[#2d5f3f] hover:shadow-md active:scale-90"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5 text-[#2d5f3f]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d4a574] px-1 text-xs font-bold text-white animate-scale-in">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white border border-gray-200 transition-all active:scale-90 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-[#e8e2d5] bg-[#faf8f3] md:hidden animate-fade-in">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-3 text-sm font-medium transition-colors hover:text-[#2d5f3f] ${
                  isActive(link.to) ? 'text-[#2d5f3f]' : 'text-gray-600'
                }`}
                style={{
                  animation: `slideUpScale 0.3s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.05}s both`,
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
