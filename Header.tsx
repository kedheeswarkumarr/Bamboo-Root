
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
          ? 'border-[#e8e2d5] bg-[#faf8f3]/95 shadow-md backdrop-blur-md'
          : 'border-transparent bg-[#faf8f3]/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">

        {/* PRITHVAYANA Brand Logo */}
        <Link
          to="/"
          className="group flex min-w-0 items-center gap-2 sm:gap-3"
          onClick={() => setMobileMenuOpen(false)}
        >
          <img
            src="/images/prithvayana-logo.webp"
            alt="PRITHVAYANA - Our Roots Are in Nature. Our Legacy Is for the Future."
            className="h-12 w-12 shrink-0 rounded-full object-contain transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14"
          />

          <div className="flex min-w-0 flex-col leading-tight">
            <span className="font-serif text-lg font-bold tracking-wide text-[#1d4530] sm:text-2xl">
              PRITHVAYANA
            </span>
            <span className="mt-1 text-[8px] font-medium tracking-[0.12em] text-[#8b7044] sm:text-[10px] sm:tracking-[0.16em]">
              A SUSTAINABLE LIFESTYLE MOVEMENT
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-5 lg:gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`relative whitespace-nowrap text-sm font-medium transition-colors hover:text-[#1d4530] ${
                isActive(link.to)
                  ? 'text-[#1d4530]'
                  : 'text-gray-600'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-[#b69a62] transition-all duration-300 ${
                  isActive(link.to) ? 'w-full' : 'w-0'
                }`}
              />
            </Link>
          ))}
        </nav>

        {/* Cart and Mobile Menu */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e2d5] bg-white transition-all hover:border-[#2d5f3f] hover:shadow-md active:scale-90 sm:h-11 sm:w-11"
            aria-label="Open cart"
          >
            <ShoppingCart className="h-5 w-5 text-[#1d4530]" />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#b69a62] px-1 text-xs font-bold text-white animate-scale-in">
                {totalItems}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e8e2d5] bg-white transition-all active:scale-90 md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen
              ? <X className="h-5 w-5 text-[#1d4530]" />
              : <Menu className="h-5 w-5 text-[#1d4530]" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="border-t border-[#e8e2d5] bg-[#faf8f3] md:hidden animate-fade-in">
          <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            {navLinks.map((link, i) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className={`block border-b border-[#eee9df] py-3 text-sm font-medium transition-colors hover:text-[#1d4530] ${
                  isActive(link.to)
                    ? 'text-[#1d4530]'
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
