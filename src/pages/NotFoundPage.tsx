
```tsx
import { Link } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  Leaf,
  ArrowLeft,
} from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-[#F8F5EC] px-5 py-16">
      {/* Background Decoration */}
      <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-[#D9C99A]/40" />
      <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border border-[#D9C99A]/40" />

      <div className="relative mx-auto max-w-2xl text-center">
        {/* Brand Logo */}
        <Link to="/" className="mb-8 inline-flex justify-center">
          <img
            src="/images/prithvayana-logo.webp"
            alt="PRITHVAYANA"
            className="h-20 w-auto object-contain"
          />
        </Link>

        {/* Illustration */}
        <div className="relative mx-auto mb-8 flex h-56 w-56 items-center justify-center rounded-full border border-[#D9C99A]/50 bg-[#EEE9DE]">
          <div className="absolute inset-4 rounded-full border border-[#D9C99A]/40" />
          <Leaf
            className="relative h-28 w-28 text-[#536B50]"
            strokeWidth={1}
          />

          <span className="absolute -right-1 top-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#263B2D] font-serif text-3xl text-[#D9C99A]">
            ?
          </span>
        </div>

        {/* Error Message */}
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#8B7952]">
          Error 404
        </p>

        <h1 className="mb-5 font-serif text-4xl font-semibold text-[#263B2D] sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mx-auto mb-9 max-w-md text-base leading-8 text-gray-600">
          Looks like this page has wandered into the forest.
          Don't worry, let's help you find your way back to
          PRITHVAYANA.
        </p>

        {/* Navigation Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#536B50] hover:shadow-lg"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#263B2D] px-7 py-3.5 text-sm font-semibold text-[#263B2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#EEE9DE]"
          >
            <ShoppingBag size={18} />
            Explore Collection
          </Link>
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#536B50] transition hover:text-[#263B2D]"
        >
          <ArrowLeft size={15} />
          Return to Homepage
        </Link>

        {/* Brand Message */}
        <div className="mt-12">
          <div className="mx-auto mb-4 h-px w-16 bg-[#D9C99A]" />

          <p className="font-serif text-sm italic text-[#536B50]">
            Our Roots Are in Nature. Our Legacy Is for the Future.
          </p>

          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#8B7952]">
            PRITHVAYANA — A Sustainable Lifestyle Movement
          </p>
        </div>
      </div>
    </main>
  );
}
```
