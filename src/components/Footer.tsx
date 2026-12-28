```tsx
import { Link } from 'react-router-dom';
import { Leaf, Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#EAE5D9] bg-[#F8F5EC]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">

          {/* Brand */}
          <Reveal direction="up" className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#263B2D]">
                <Leaf className="h-5 w-5 text-[#D9C99A]" />
              </div>

              <div>
                <span className="font-serif text-2xl font-semibold tracking-wide text-[#263B2D]">
                  PRITHVAYANA
                </span>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8B7950]">
                  A Sustainable Lifestyle Movement
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-600">
              Our Roots Are in Nature. Our Legacy Is for the Future.
              Discover thoughtful products inspired by nature and a more
              sustainable way of living.
            </p>

            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={['Instagram', 'Facebook', 'Twitter', 'Email'][i]}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E1D9C8] bg-white text-[#536B50] transition-all hover:border-[#263B2D] hover:bg-[#263B2D] hover:text-white hover:scale-110 active:scale-95"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Quick Links */}
          <Reveal direction="up" delay={0.15}>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#263B2D]">
              Explore
            </h4>

            <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
              <li><Link to="/shop" className="hover:text-[#263B2D]">Shop Products</Link></li>
              <li><Link to="/why-bamboo" className="hover:text-[#263B2D]">Why Sustainable</Link></li>
              <li><Link to="/wholesale" className="hover:text-[#263B2D]">Wholesale</Link></li>
              <li><Link to="/reviews" className="hover:text-[#263B2D]">Reviews</Link></li>
              <li><Link to="/track-order" className="hover:text-[#263B2D]">Track Order</Link></li>
              <li><Link to="/shipping" className="hover:text-[#263B2D]">Shipping</Link></li>
              <li><Link to="/returns" className="hover:text-[#263B2D]">Returns</Link></li>
              <li><Link to="/faq" className="hover:text-[#263B2D]">FAQs</Link></li>
              <li><Link to="/about" className="hover:text-[#263B2D]">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-[#263B2D]">Contact Us</Link></li>
              <li><Link to="/admin" className="hover:text-[#263B2D]">Admin Login</Link></li>
            </ul>
          </Reveal>

          {/* Brand Promise */}
          <Reveal direction="up" delay={0.3}>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#263B2D]">
              Our Philosophy
            </h4>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7950]" />
                Thoughtful Living
              </li>
              <li className="flex items-start gap-2">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7950]" />
                Nature-Inspired Choices
              </li>
              <li className="flex items-start gap-2">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7950]" />
                Conscious Consumption
              </li>
              <li className="flex items-start gap-2">
                <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-[#8B7950]" />
                A Greener Tomorrow
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Copyright */}
        <div className="mt-10 border-t border-[#E1D9C8] pt-6 text-center">
          <p className="text-xs tracking-wide text-gray-500">
            © {new Date().getFullYear()} PRITHVAYANA. All rights reserved.
          </p>

          <p className="mt-2 font-serif text-sm italic text-[#536B50]">
            Our Roots Are in Nature. Our Legacy Is for the Future.
          </p>
        </div>
      </div>
    </footer>
  );
}
```
