
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <main className="overflow-hidden">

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
          <Leaf className="h-8 w-8 text-[#2d5f3f]/20" />
        </div>

        <div className="pointer-events-none absolute right-20 bottom-10 hidden lg:block">
          <Leaf className="h-6 w-6 text-[#2d5f3f]/15" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:px-8 lg:py-20">

          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#2d5f3f] backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Eco-friendly dental care from India
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl lg:text-6xl">
              Rooted in Nature,
              <span className="mt-2 block text-[#668b6b]">
                Made for a Better Tomorrow.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Bamboo Root brings you handcrafted bamboo toothbrushes and natural dental care
              products. Say goodbye to plastic and hello to a sustainable, healthier smile.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="btn-primary inline-flex items-center gap-2"
              >
                Shop Now <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/about"
                className="btn-secondary inline-flex items-center gap-2"
              >
                Our Story
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="max-w-[17rem] rounded-full p-3 shadow-xl ring-1 ring-white/70 sm:max-w-[21rem] lg:max-w-[23rem]">
              <img
                src="/images/Screenshot_2026-10-09_202235.png"
                alt="Bamboo Root natural products"
                className="aspect-square w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-[#e8e2d5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-4 py-7 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, title: '100% Natural', desc: 'Sustainably sourced bamboo' },
            { icon: Recycle, title: 'Biodegradable', desc: 'Zero plastic waste' },
            { icon: HeartPulse, title: 'Gentle Care', desc: 'Soft on gums & teeth' },
            { icon: Truck, title: 'Free Shipping', desc: 'On orders above ₹499' },
          ].map((feat) => (
            <div
              key={feat.title}
              className="flex flex-col items-center text-center md:flex-row md:gap-3 md:text-left"
            >
              <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-[#f5f0e6]">
                <feat.icon className="h-5 w-5 text-[#2d5f3f]" />
              </div>

              <div className="mt-2 md:mt-0">
                <h3 className="font-serif text-sm font-semibold text-gray-800">
                  {feat.title}
                </h3>
                <p className="text-xs text-gray-500">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission Banner */}
      <section className="relative overflow-hidden bg-[#2d5f3f] py-14 sm:py-16">
        <div className="pointer-events-none absolute -left-10 top-10 opacity-10">
          <Leaf className="h-32 w-32 text-white" />
        </div>

        <div className="pointer-events-none absolute -right-10 bottom-10 opacity-10">
          <Recycle className="h-28 w-28 text-white" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal direction="up">
            <Leaf className="mx-auto h-10 w-10 text-[#a8c9b5]" />

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Every Brush Makes a Difference
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mt-4 text-base leading-relaxed text-[#a8c9b5] sm:text-lg">
              By choosing alternatives like bamboo toothbrushes, we can take
              small steps towards reducing everyday plastic waste and caring
              for our planet.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-medium text-[#2d5f3f] transition-colors hover:bg-[#f5f0e6]"
            >
              Join the Movement <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#f5f0e6] to-[#e8f0e8] py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal direction="up">
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              Ready to Make the Switch?
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mt-4 text-base text-gray-600 sm:text-lg">
              Explore our full range of bamboo toothbrushes and natural dental care products.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#2d5f3f] px-8 py-3 font-medium text-white transition-colors hover:bg-[#1d4530]"
            >
              Browse Products <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>

          <p className="mt-8 font-serif text-sm italic text-[#66816d]">
            Rooted in Nature, Made for a Better Tomorrow.
          </p>
        </div>
      </section>

    </main>
  );
}
