import { useEffect, useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  useEffect(() => {
    supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        setProducts(data || []);
        const cats = Array.from(new Set((data || []).map((p) => p.category)));
        setCategories(['All', ...cats]);
        setLoading(false);
      });
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up">
        <div className="mb-8 text-center">
          <h1 className="font-serif text-4xl font-semibold text-[#1d4530]">Shop Our Collection</h1>
          <p className="mt-3 text-gray-500">Sustainable dental care products for every smile</p>
        </div>
      </Reveal>

      {/* Category Filters */}
      <Reveal direction="up" delay={0.1}>
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-[#2d5f3f] text-white shadow-md'
                  : 'bg-white border border-gray-200 text-gray-600 hover:border-[#2d5f3f] hover:shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="aspect-square rounded-2xl shimmer-bg" />
              <div className="mt-3 h-4 rounded shimmer-bg" />
              <div className="mt-2 h-3 rounded shimmer-bg w-2/3" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-gray-500">No products found in this category.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((product, i) => (
            <Reveal key={product.id} direction="up" delay={Math.min(i * 0.06, 0.4)}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
