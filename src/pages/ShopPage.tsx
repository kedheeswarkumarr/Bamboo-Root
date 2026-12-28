
import { useEffect, useState } from 'react';
import { supabase, type Product } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import {
  Leaf,
  ArrowDown,
  Sprout,
  Heart,
  Recycle,
  Sparkles,
  ArrowRight,
  Package,
  ShieldCheck,
  TreeDeciduous
} from 'lucide-react';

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

      {/* SPECIAL FEATURED COLLECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <Reveal direction="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#263B2D] min-h-[300px] md:min-h-[350px] flex items-center">
            <div className="absolute -right-12 -bottom-32 w-80 h-80 rounded-full border border-[#D9C99A]/20" />
            <div className="absolute right-20 -top-24 w-64 h-64 rounded-full border border-[#D9C99A]/10" />

            <div className="relative z-10 max-w-2xl px-8 py-12 md:px-16 md:py-16">
              <div className="flex items-center gap-2 text-[#D9C99A] mb-5">
                <Sparkles size={17} />
                <span className="text-xs uppercase tracking-[0.3em] font-semibold">
                  THE PRITHVAYANA EXPERIENCE
                </span>
              </div>

              <h2 className="font-serif text-3xl md:text-5xl text-white leading-tight mb-5">
                More Than Products.
                <br />
                <span className="text-[#D9C99A]">A Thoughtful Way of Living.</span>
              </h2>

              <p className="text-white/65 leading-8 mb-8 max-w-lg">
                Discover everyday essentials chosen with care,
                inspired by nature and made for more mindful living.
              </p>

              <a
                href="#product-collection"
                className="inline-flex items-center gap-3 bg-[#D9C99A] text-[#263B2D] px-7 py-3.5 rounded-full font-semibold hover:bg-[#E8DDBD] transition"
              >
                Discover the Collection
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="hidden md:flex absolute right-16 top-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#D9C99A]/30 items-center justify-center">
              <div className="w-36 h-36 rounded-full border border-[#D9C99A]/40 flex items-center justify-center">
                <Leaf className="w-16 h-16 text-[#D9C99A]" />
              </div>
            </div>
          </div>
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

      {/* WHY CHOOSE PRITHVAYANA */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal direction="up">
            <div className="text-center mb-14">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-4">
                THE PRITHVAYANA PROMISE
              </p>

              <h2 className="font-serif text-3xl md:text-4xl mb-4">
                Thought Behind Every Choice
              </h2>

              <p className="text-[#7B847B] max-w-xl mx-auto leading-7">
                We believe shopping can be more thoughtful,
                meaningful and connected to nature.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Leaf,
                title: 'Nature Inspired',
                description: 'A collection guided by our appreciation for nature and mindful everyday choices.'
              },
              {
                icon: Heart,
                title: 'Chosen with Care',
                description: 'We focus on products that bring purpose and thoughtfulness to everyday living.'
              },
              {
                icon: Recycle,
                title: 'Conscious Living',
                description: 'Small, thoughtful choices can help encourage a more responsible lifestyle.'
              }
            ].map((item, index) => (
              <Reveal key={item.title} direction="up" delay={index * 0.1}>
                <div className="text-center p-8 rounded-3xl bg-[#F8F5EC] hover:-translate-y-1 transition-transform duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#EDE6D5] flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-7 h-7 text-[#536B50]" />
                  </div>

                  <h3 className="font-serif text-xl mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#7B847B] leading-7">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SHOPPING CONFIDENCE STRIP */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <Package className="text-[#9A8050] w-6 h-6" />
            <span className="text-sm font-medium">Carefully Packed Orders</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <ShieldCheck className="text-[#9A8050] w-6 h-6" />
            <span className="text-sm font-medium">Secure Shopping</span>
          </div>

          <div className="flex items-center justify-center gap-3">
            <TreeDeciduous className="text-[#9A8050] w-6 h-6" />
            <span className="text-sm font-medium">Inspired by Nature</span>
          </div>
        </div>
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
