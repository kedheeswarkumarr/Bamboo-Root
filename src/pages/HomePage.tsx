
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
  Sprout,
  Globe2,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

const features = [
  {
    icon: Leaf,
    title: '100% Natural',
    desc: 'Sustainably sourced bamboo',
  },
  {
    icon: Recycle,
    title: 'Biodegradable',
    desc: 'A thoughtful alternative to plastic',
  },
  {
    icon: HeartPulse,
    title: 'Gentle Care',
    desc: 'Designed for everyday oral care',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    desc: 'On orders above ₹499',
  },
];

const values = [
  {
    icon: Sprout,
    title: 'Naturally Inspired',
    desc: 'Bringing nature closer to your everyday routine with thoughtful alternatives.',
  },
  {
    icon: Globe2,
    title: 'Planet Conscious',
    desc: 'Encouraging simple choices that can help reduce everyday plastic waste.',
  },
  {
    icon: ShieldCheck,
    title: 'Quality First',
    desc: 'Making everyday essentials with care, comfort and attention to detail.',
  },
];

export default function HomePage() {
  return (
    <main className="home-entrance overflow-hidden">

      {/* HERO SECTION */}
      <section className="br-hero relative isolate overflow-hidden bg-gradient-to-br from-[#f5f0e6] via-[#faf8f3] to-[#e2eee3]">

        <div className="br-glow br-glow-one" />
        <div className="br-glow br-glow-two" />

        <div className="pointer-events-none absolute left-[8%] top-16 hidden lg:block">
          <Leaf className="br-floating-leaf h-10 w-10 text-[#2d5f3f]/20" />
        </div>

        <div className="pointer-events-none absolute right-[8%] top-24 hidden lg:block">
          <Sprout className="br-floating-leaf br-delay-2 h-12 w-12 text-[#b8934a]/30" />
        </div>

        <div className="pointer-events-none absolute bottom-10 left-[45%] hidden lg:block">
          <Leaf className="br-floating-leaf br-delay-3 h-7 w-7 text-[#2d5f3f]/20" />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-8 lg:py-24">

          <div className="max-w-2xl">

            <div className="br-hero-label mb-6 inline-flex items-center gap-2 rounded-full border border-[#2d5f3f]/10 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#2d5f3f] shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-[#b8934a]" />
              Eco-friendly dental care from India
            </div>

            <h1 className="br-hero-title font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl lg:text-7xl">
              Rooted in Nature,
              <span className="br-title-highlight mt-2 block">
                Made for a Better Tomorrow.
              </span>
            </h1>

            <p className="br-hero-description mt-6 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Bamboo Root brings you handcrafted bamboo toothbrushes and natural
              dental care products. Say goodbye to plastic and hello to a more
              thoughtful everyday routine.
            </p>

            <div className="br-hero-buttons mt-8 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="br-primary-button inline-flex items-center gap-3 rounded-full bg-[#24402f] px-8 py-4 font-semibold text-white shadow-lg"
              >
                Shop Now
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/about"
                className="br-secondary-button inline-flex items-center gap-3 rounded-full border border-[#24402f]/30 bg-white/60 px-8 py-4 font-semibold text-[#24402f]"
              >
                Discover Our Story
                <Leaf className="h-5 w-5" />
              </Link>
            </div>

            <div className="br-hero-note mt-9 flex items-center gap-3 text-sm text-[#66816d]">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dce9dc]">
                <Leaf className="h-4 w-4" />
              </span>
              Small choices. Greener futures.
            </div>
          </div>

          {/* HERO IMAGE */}
          <div className="br-hero-visual relative mx-auto w-full max-w-md lg:max-w-lg">

            <div className="br-image-orbit absolute inset-0 rounded-full border border-[#b8934a]/30" />

            <div className="br-image-orbit br-orbit-two absolute inset-5 rounded-full border border-dashed border-[#2d5f3f]/20" />

            <div className="br-image-glow absolute inset-10 rounded-full bg-[#b8934a]/20 blur-3xl" />

            <div className="br-main-image relative z-10 mx-auto w-[88%] overflow-hidden rounded-full border-[8px] border-white/80 shadow-2xl">
              <img
                src="/images/Screenshot_2026-10-09_202235.png"
                alt="Bamboo Root natural products"
                className="aspect-square w-full object-cover"
                fetchPriority="high"
              />
            </div>

            <div className="br-floating-card absolute -bottom-2 -left-2 z-20 flex items-center gap-3 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur sm:-left-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8f0e8]">
                <Recycle className="h-6 w-6 text-[#2d5f3f]" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold text-[#24402f]">
                  Choose Natural
                </p>
                <p className="text-xs text-gray-500">
                  Think about tomorrow
                </p>
              </div>
            </div>

            <div className="br-floating-badge absolute -right-1 top-8 z-20 flex h-20 w-20 items-center justify-center rounded-full bg-[#24402f] text-center text-xs font-semibold leading-tight text-white shadow-xl sm:-right-4">
              LIVE
              <br />
              GREENER
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section className="relative z-20 border-y border-[#e8e2d5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <Reveal
                key={feature.title}
                direction="up"
                delay={index * 0.12}
                className="br-feature-card group flex flex-col items-center text-center md:flex-row md:gap-4 md:text-left"
              >
                <div className="br-feature-icon flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-[#f5f0e6]">
                  <Icon className="h-6 w-6 text-[#2d5f3f]" />
                </div>

                <div className="mt-3 md:mt-0">
                  <h3 className="font-serif text-base font-semibold text-gray-800">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">
                    {feature.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-[#faf8f3] px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">

          <Reveal direction="up">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-[#b8934a]">
                The Bamboo Root Promise
              </span>

              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#24402f] sm:text-5xl">
                A Little More Nature in Every Day
              </h2>

              <p className="mt-5 text-base leading-relaxed text-gray-600">
                We believe that better everyday choices can help create a
                more thoughtful and sustainable future.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <Reveal
                  key={value.title}
                  direction="up"
                  delay={index * 0.15}
                  className="h-full"
                >
                  <div className="br-value-card group h-full rounded-3xl border border-[#e8e2d5] bg-white p-8 text-center shadow-sm">
                    <div className="br-value-icon mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e8f0e8]">
                      <Icon className="h-8 w-8 text-[#2d5f3f]" />
                    </div>

                    <h3 className="mt-6 font-serif text-2xl font-semibold text-[#24402f]">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {value.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* MISSION BANNER */}
      <section className="br-mission relative isolate overflow-hidden bg-[#24402f] px-4 py-20 sm:px-6 lg:px-8">

        <div className="br-mission-glow absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#6e9a75]/20 blur-3xl" />
        <div className="br-mission-glow br-mission-glow-two absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#b8934a]/15 blur-3xl" />

        <Leaf className="br-mission-leaf absolute left-8 top-10 h-24 w-24 text-white/10" />
        <Recycle className="br-mission-leaf br-delay-2 absolute bottom-8 right-8 h-28 w-28 text-white/10" />

        <div className="relative mx-auto max-w-4xl text-center">

          <Reveal direction="up">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-white/10">
              <Leaf className="h-8 w-8 text-[#c3d8c5]" />
            </div>

            <span className="mt-6 block text-sm font-semibold uppercase tracking-[0.3em] text-[#b8934a]">
              Our Mission
            </span>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
              Every Brush Makes a Difference
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-[#d6e4d7] sm:text-lg">
              Plastic pollution is a global challenge. By choosing alternatives
              like bamboo toothbrushes, we can take small steps towards
              reducing everyday plastic waste and caring for our planet.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="br-light-button mt-9 inline-flex items-center gap-3 rounded-full bg-white px-9 py-4 font-semibold text-[#24402f] shadow-lg"
            >
              Join the Movement
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="br-cta relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] to-[#e2eee3] px-4 py-20 sm:px-6 lg:px-8">

        <Leaf className="br-floating-leaf absolute left-[10%] top-10 h-12 w-12 text-[#2d5f3f]/15" />
        <Sprout className="br-floating-leaf br-delay-2 absolute bottom-8 right-[10%] h-14 w-14 text-[#b8934a]/30" />

        <div className="relative mx-auto max-w-4xl text-center">

          <Reveal direction="up">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#b8934a]">
              Make the Natural Choice
            </span>

            <h2 className="mt-5 font-serif text-3xl font-semibold text-[#1d4530] sm:text-5xl lg:text-6xl">
              Ready to Make the Switch?
            </h2>
          </Reveal>

          <Reveal direction="up" delay={0.15}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-600 sm:text-lg">
              Explore our range of bamboo toothbrushes and natural dental
              care products. Make your everyday routine a little greener.
            </p>
          </Reveal>

          <Reveal direction="up" delay={0.3}>
            <Link
              to="/shop"
              className="br-primary-button mt-9 inline-flex items-center gap-3 rounded-full bg-[#24402f] px-10 py-4 font-semibold text-white shadow-xl"
            >
              Explore Our Collection
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>

          <Reveal direction="up" delay={0.4}>
            <p className="mt-10 font-serif text-lg italic text-[#66816d]">
              Rooted in Nature, Made for a Better Tomorrow.
            </p>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
