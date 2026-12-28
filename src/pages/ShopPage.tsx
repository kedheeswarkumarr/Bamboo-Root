```tsx
import { useEffect, useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import { Leaf, ArrowDown, Sprout } from 'lucide-react';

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

        const cats = Array.from(
          new Set((data || []).map((p) => p.category))
        );

        setCategories(['All', ...cats]);
        setLoading(false);
      });
  }, []);

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory);

  return (
    <main className="min-h-screen bg-[#F8F5EC] text-[#263B2D]">

      {/* SHOP HERO */}
      <section className="relative overflow-hidden bg-[#263B2D] px-6 py-20 md:py-28 text-center">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full border border-[#D9C99A]/20" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-[#D9C99A]/20" />

        <Reveal direction="up">
          <div className="relative max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Leaf className="w-9 h-9 text-[#D9C99A]" />
            </div>

            <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-[#D9C99A] mb-5">
              PRITHVAYANA · OUR COLLECTION
            </p>

            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
              Thoughtful Choices.
              <br />
              <span className="text-[#D9C99A]">Natural Living.</span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-white/70 leading-8 text-base md:text-lg">
              Discover our collection of thoughtfully selected products
              designed to bring nature-inspired choices into everyday life.
            </p>

            <a
              href="#product-collection"
              className="inline-flex items-center gap-3 mt-9 rounded-full bg-[#D9C99A] px-8 py-4 font-semibold text-[#263B2D] hover:bg-[#E8DDBD] transition"
            >
              Explore Collection
              <ArrowDown size={18} />
            </a>
          </div>
        </Reveal>
      </section>

      {/* BRAND MESSAGE */}
      <section className="max-w-5xl mx-auto px-6 py-14 text-center">
        <Reveal direction="up">
          <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-4">
            A SUSTAINABLE LIFESTYLE MOVEMENT
          </p>

          <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-5">
            Make Every Choice Meaningful
          </h2>

          <p className="max-w-2xl mx-auto text-[#68736A] leading-8">
            Explore products that reflect our belief in thoughtful living,
            conscious choices and a closer connection with nature.
          </p>
        </Reveal>
      </section>

      {/* PRODUCT COLLECTION */}
      <section
        id="product-collection"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 scroll-mt-24"
      >
        <Reveal direction="up">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-9">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-3">
                DISCOVER PRITHVAYANA
              </p>

              <h2 className="font-serif text-3xl md:text-4xl">
                Shop Our Collection
              </h2>

              <p className="mt-3 text-sm text-[#7B847B]">
                Find products for your everyday lifestyle.
              </p>
            </div>

            {!loading && (
              <p className="text-sm text-[#7B847B]">
                {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
              </p>
            )}
          </div>
        </Reveal>

        {/* CATEGORY FILTERS */}
        {!loading && categories.length > 1 && (
          <Reveal direction="up" delay={0.1}>
            <div className="mb-9 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-6 py-3 text-sm font-medium transition-all ${
                    activeCategory === cat
                      ? 'bg-[#263B2D] text-white shadow-sm'
                      : 'bg-white border border-[#E5E0D4] text-[#68736A] hover:border-[#536B50] hover:text-[#263B2D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {/* LOADING STATE */}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-square rounded-2xl shimmer-bg bg-[#EDE6D5]" />
                <div className="mt-3 h-4 rounded shimmer-bg bg-[#EDE6D5]" />
                <div className="mt-2 h-3 rounded shimmer-bg bg-[#EDE6D5] w-2/3" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          /* EMPTY STATE */
          <div className="py-24 text-center bg-white rounded-3xl border border-[#EAE5D9]">
            <Sprout className="w-12 h-12 text-[#9A8050] mx-auto mb-5" />

            <h3 className="font-serif text-2xl mb-3">
              No Products Found
            </h3>

            <p className="text-[#7B847B] mb-6">
              There are currently no products in this category.
            </p>

            {activeCategory !== 'All' && (
              <button
                onClick={() => setActiveCategory('All')}
                className="bg-[#263B2D] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#3B5941] transition"
              >
                View All Products
              </button>
            )}
          </div>
        ) : (
          /* PRODUCT GRID */
          <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product, i) => (
              <Reveal
                key={product.id}
                direction="up"
                delay={Math.min(i * 0.06, 0.4)}
              >
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      {/* CLOSING BRAND SECTION */}
      <section className="bg-[#EDE6D5] px-6 py-16 text-center">
        <Reveal direction="up">
          <div className="max-w-3xl mx-auto">
            <Leaf className="w-8 h-8 text-[#536B50] mx-auto mb-5" />

            <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-4">
              PRITHVAYANA
            </p>

            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-5">
              Our Roots Are in Nature.
              <br />
              Our Legacy Is for the Future.
            </h2>

            <p className="text-[#68736A] leading-7 max-w-xl mx-auto">
              Every thoughtful choice is a step towards a more conscious
              lifestyle.
            </p>
          </div>
        </Reveal>
      </section>

    </main>
  );
}
```
