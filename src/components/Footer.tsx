import { Link } from 'react-router-dom';
import { Leaf, Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e8e2d5] bg-[#f5f0e6]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <Reveal direction="up" className="md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2d5f3f]">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <span className="font-serif text-xl font-semibold text-[#2d5f3f]">Bamboo Root</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
              Bamboo Root brings you eco-friendly bamboo toothbrushes and natural dental care
              products. Say goodbye to plastic and hello to a sustainable smile.
            </p>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white border border-gray-200 text-gray-500 transition-all hover:border-[#2d5f3f] hover:text-[#2d5f3f] hover:scale-110 active:scale-95"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#2d5f3f]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li><Link to="/shop" className="transition-colors hover:text-[#2d5f3f]">Shop Products</Link></li>
              <li><Link to="/why-bamboo" className="transition-colors hover:text-[#2d5f3f]">Why Bamboo</Link></li>
              <li><Link to="/reviews" className="transition-colors hover:text-[#2d5f3f]">Reviews</Link></li>
              <li><Link to="/track-order" className="transition-colors hover:text-[#2d5f3f]">Track Order</Link></li>
              <li><Link to="/shipping" className="transition-colors hover:text-[#2d5f3f]">Shipping</Link></li>
              <li><Link to="/returns" className="transition-colors hover:text-[#2d5f3f]">Returns</Link></li>
              <li><Link to="/faq" className="transition-colors hover:text-[#2d5f3f]">FAQs</Link></li>
              <li><Link to="/about" className="transition-colors hover:text-[#2d5f3f]">About Us</Link></li>
              <li><Link to="/contact" className="transition-colors hover:text-[#2d5f3f]">Contact Us</Link></li>
              <li><Link to="/admin" className="transition-colors hover:text-[#2d5f3f]">Admin Login</Link></li>
            </ul>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-[#2d5f3f]">
              Our Promise
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li>100% Biodegradable</li>
              <li>Sustainably Sourced Bamboo</li>
              <li>Cruelty-Free & Vegan</li>
              <li>Plastic-Free Packaging</li>
            </ul>
          </Reveal>
        </div>

        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Bamboo Root. Made with care for a greener planet.</p>
        </div>
      </div>
    </footer>
  );
}
