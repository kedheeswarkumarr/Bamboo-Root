
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
  Quote,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <div className="home-entrance">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] via-[#faf8f3] to-[#e8f0e8]">
        <div className="absolute inset-0 opacity-30">
          <img
            src="https://images.pexels.com/photos/38279066/pexels-photo-38279066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="pointer-events-none absolute left-10 top-20 hidden lg:block">
          <Leaf className="h-8 w-8 text-[#2d5f3f]/20 animate-leaf-sway" />
        </div>

        <div className="pointer-events-none absolute right-20 bottom-10 hidden lg:block">
          <Leaf
            className="h-6 w-6 text-[#2d5f3f]/15 animate-leaf-sway"
            style={{ animationDelay: '1.5s' }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8 lg:py-12">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex animate-fade-in items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#2d5f3f] backdrop-blur">
              <Sparkles className="h-4 w-4 animate-pulse" />
              Eco-friendly dental care from India
            </div>

            <h1 className="animate-fade-in-up font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl lg:text-6xl text-balance">
              Brush with nature, smile with purpose
            </h1>

            <p className="mt-4 animate-fade-in-up text-base leading-relaxed text-gray-600 text-balance sm:text-lg [animation-delay:200ms]">
              Bamboo Root brings you handcrafted bamboo toothbrushes and natural dental care
              products. Say goodbye to plastic and hello to a sustainable, healthier smile.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 animate-fade-in-up [animation-delay:400ms]">
              <Link to="/shop" className="btn-primary text-base animate-pulse-ring">
                Shop Now <ArrowRight className="h-5 w-5" />
              </Link>

              <Link to="/about" className="btn-secondary text-base">
                Our Story
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="animate-float relative max-w-[17rem] rounded-full p-3 shadow-2xl ring-1 ring-white/70 sm:max-w-[21rem] lg:max-w-[23rem]">
              <div className="absolute inset-5 rounded-full border border-[#d4a574]/50" />
              <img
                src="/images/Screenshot_2026-10-09_202235.png"
                alt="Bamboo Root — rooted in nature, made for everyday"
                className="relative aspect-square w-full rounded-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-[#e8e2d5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-4 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, title: '100% Natural', desc: 'Sustainably sourced bamboo' },
            { icon: Recycle, title: 'Biodegradable', desc: 'Zero plastic waste' },
            { icon: HeartPulse, title: 'Gentle Care', desc: 'Soft on gums & teeth' },
            { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹499' },
          ].map((feat, i) => (
            <Reveal
              key={feat.title}
              direction="up"
              delay={i * 0.1}
              className="flex flex-col items-center text-center md:flex-row md:gap-3 md:text-left"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-[#f5f0e6] transition-transform duration-300 hover:scale-110 hover:bg-[#2d5f3f]/10">
                <feat.icon className="h-5 w-5 text-[#2d5f3f]" />
              </div>

              <div className="mt-1 md:mt-0">
                <h3 className="font-serif text-sm font-semibold text-gray-800">
                  {feat.title}
                </h3>
                <p className="text-xs text-gray-500">{feat.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Mission Banner */}
      <section className="relative overflow-hidden bg-[#2d5f3f] py-10 sm:py-12">
        <div className="pointer-events-none absolute -left-10 top-10 opacity-10">
          <Leaf className="h-32 w-32 text-white animate-leaf-sway" />
        </div>

        <div className="pointer-events-none absolute -right-10 bottom-10 opacity-10">
          <Recycle className="h-28 w-28 text-white" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal direction="up">
            <Leaf className="mx-auto h-10 w-10 text-[#a8c9b5] animate-leaf-sway" />
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Every brush makes a difference
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mt-3 text-base leading-relaxed text-[#a8c9b5] sm:text-lg text-balance">
              Over 3.5 billion plastic toothbrushes are sold worldwide each year. Most end up in
              landfills and oceans. By choosing Bamboo Root, you're choosing a cleaner planet —
              one brush at a time.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-medium text-[#2d5f3f] transition-all hover:bg-[#f5f0e6] hover:shadow-lg hover:gap-3"
            >
              Join the Movement <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <Reveal direction="up">
          <div className="mb-6 text-center">
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530]">
              What Our Customers Say
            </h2>
            <p className="mt-2 text-gray-500">
              Real stories from happy, eco-conscious smiles
            </p>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              quote:
                "Best bamboo toothbrush I've used! The bristles are so soft and it feels great to go plastic-free.",
              name: 'Priya S.',
              city: 'Bengaluru',
            },
            {
              quote:
                'I bought the family pack and everyone loves their own colored brush. Great quality and fast delivery!',
              name: 'Rahul M.',
              city: 'Mumbai',
            },
            {
              quote:
                "Bamboo Root's products are a perfect blend of sustainability and quality. Highly recommend!",
              name: 'Ananya K.',
              city: 'Delhi',
            },
          ].map((t, i) => (
            <Reveal key={t.name} direction="up" delay={i * 0.15}>
              <div className="card group relative p-5">
                <Quote className="absolute right-4 top-4 h-8 w-8 text-[#2d5f3f]/10 transition-transform duration-300 group-hover:scale-125" />

                <div className="mb-3 flex gap-1">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Sparkles key={j} className="h-4 w-4 text-[#d4a574]" />
                  ))}
                </div>

                <p className="text-sm leading-relaxed text-gray-600">
                  "{t.quote}"
                </p>

                <div className="mt-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2d5f3f]/10 font-serif text-sm font-semibold text-[#2d5f3f]">
                    {t.name.charAt(0)}
                  </div>

                  <div>
                    <p className="font-medium text-gray-800">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.city}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#f5f0e6] to-[#e8f0e8] py-8 sm:py-10">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal direction="up">
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              Ready to make the switch?
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mt-3 text-base text-gray-600 sm:text-lg text-balance">
              Explore our full range of bamboo toothbrushes and natural dental care products.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#2d5f3f] px-8 py-3 font-medium text-white transition-all hover:bg-[#1d4530] hover:shadow-lg hover:gap-3"
            >
              Browse Products <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
