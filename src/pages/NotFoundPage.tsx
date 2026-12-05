
import { Link } from 'react-router-dom';
import { Home, ShoppingBag, Leaf } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <main className="flex min-h-[80vh] items-center justify-center bg-[#f7f2e7] px-5 py-16">
      <div className="mx-auto max-w-2xl text-center">

        <div className="mb-6 flex justify-center">
          <img
            src="/logo.png"
            alt="Bamboo Root"
            className="h-20 w-auto object-contain"
          />
        </div>

        <div className="relative mx-auto mb-6 flex h-56 w-56 items-center justify-center rounded-full bg-[#ebe2cd]">
          <Leaf className="h-28 w-28 text-[#35593f]" strokeWidth={1} />
          <span className="absolute -right-2 top-4 text-6xl font-serif text-[#b8934a]">
            ?
          </span>
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#b8934a]">
          Error 404
        </p>

        <h1 className="mb-4 font-serif text-4xl font-bold text-[#24402f] sm:text-5xl">
          Page Not Found
        </h1>

        <p className="mx-auto mb-8 max-w-md text-base leading-7 text-gray-600">
          Looks like this page has wandered into the forest.
          Don't worry, let's help you find your way back to Bamboo Root.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#24402f] px-7 py-3 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#35593f] hover:shadow-lg"
          >
            <Home size={18} />
            Back to Home
          </Link>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 rounded-full border border-[#24402f] px-7 py-3 font-medium text-[#24402f] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ebe2cd]"
          >
            <ShoppingBag size={18} />
            Shop Now
          </Link>
        </div>

        <p className="mt-12 font-serif text-sm italic text-[#8a9a8e]">
          Grow naturally. Live thoughtfully.
        </p>
      </div>
    </main>
  );
}
