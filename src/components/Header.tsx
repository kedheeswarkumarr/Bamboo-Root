
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X } from 'lucide-react';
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
    { to: '/why-bamboo', label: 'Why Sustainable' },
    { to: '/reviews', label: 'Reviews' },
    { to: '/track-order', label: 'Track Order' },
    { to: '/about', label: 'Our Story' },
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
          ? 'border-[#EAE5D9] bg-[#FCFAF5]/95 shadow-md backdrop-blur-md'
          : 'border-transparent bg-[#FCFAF5]/80 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">

        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex items-center gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-white transition-transform duration-300 group-hover:scale-110">
            <img
              src="/images/prithvayana-logo.webp"
              alt="PRITHVAYANA Logo"
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-wide text-[#263B2D]">
              PRITHVAYANA
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8B7950]">
              A Sustainable Lifestyle Movement
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative text-sm font-medium transition-colors hover:text-[#263B2D] ${
                isActive(link.to)
                  ? 'text-[#263B2D]'
                  : 'text-gray-600'
              }`}
            >
              {link.label}

              <span
                className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#D9C99A] transition-all duration-300 ${
                  isActive(link.to) ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Cart and Mobile Menu */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#E1D9C8] bg-white transition-all hover:border-[#263B2D] hover:shadow-md active:scale-90"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5 text-[#263B2D]" />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#D9C99A] px-1 text-xs font-bold text-[#263B2D] animate-scale-in">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E1D9C8] bg-white transition-all active:scale-90 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5 text-[#263B2D]" />
            ) : (
              <Menu className="h-5 w-5 text-[#263B2D]" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-[#EAE5D9] bg-[#F8F5EC] animate-fade-in lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block border-b border-[#EAE5D9] py-3 text-sm font-medium transition-colors hover:text-[#263B2D] ${
                  isActive(link.to)
                    ? 'text-[#263B2D]'
                    : 'text-gray-600'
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
