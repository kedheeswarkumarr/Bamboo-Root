import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
  Globe,
  ShieldCheck,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

const values = [
  {
    icon: Leaf,
    title: 'Nature Inspired',
    description: 'Thoughtfully selected products inspired by nature.',
  },
  {
    icon: Recycle,
    title: 'Conscious Choices',
    description: 'Encouraging a more responsible way of living.',
  },
  {
    icon: HeartPulse,
    title: 'Everyday Wellness',
    description: 'Bringing mindful choices into everyday life.',
  },
  {
    icon: Truck,
    title: 'Reliable Delivery',
    description: 'A convenient shopping experience at your doorstep.',
  },
];

export default function HomePage() {
  return (
    <>
      <SEO
        title="PRITHVAYANA | Sustainable Lifestyle & Nature Movement"
        description="Discover PRITHVAYANA, a sustainable lifestyle brand and nature movement. Explore eco-friendly products and make conscious choices for a greener future."
        path="/"
      />

      <main className="overflow-hidden bg-[#F8F5EC]">

        {/* HERO */}
        <section className="relative bg-[#263B2D]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=2000&q=85"
              alt="Nature and sustainable living"
              className="h-full w-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#172B20] via-[#263B2D]/90 to-[#263B2D]/45" />
          </div>

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-28">

            <Reveal direction="up">
              <div className="max-w-2xl">
                <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D9C99A]/40 bg-white/10 px-5 py-2.5 text-sm text-[#E8DAB6] backdrop-blur-sm">
                  <Sparkles className="h-4 w-4" />
                  A Sustainable Lifestyle Movement
                </div>

                <h1 className="font-serif text-5xl font-semibold leading-[1.12] tracking-tight text-[#F8F5EC] sm:text-6xl lg:text-7xl">
                  Our Roots Are
                  <span className="block">in Nature.</span>
                  <span className="mt-2 block text-[#D9C99A]">
                    Our Legacy Is for the Future.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg">
                  Discover a thoughtful approach to everyday living.
                  Explore nature-inspired products and make choices
                  that reflect a more conscious lifestyle.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-3 rounded-full bg-[#263B2D] border border-[#D9C99A] px-8 py-4 text-sm font-semibold text-[#F8F5EC] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9C99A] hover:text-[#263B2D] hover:shadow-lg"
                  >
                    Explore Collection
                    <ArrowRight className="h-5 w-5" />
                  </Link>

                  <Link
                    to="/about"
                    className="inline-flex items-center gap-3 rounded-full border border-white/50 px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-white hover:text-[#263B2D]"
                  >
                    Discover Our Story
                  </Link>
                </div>

                <div className="mt-10 flex items-center gap-3 text-xs font-medium tracking-[0.25em] text-[#D9C99A]">
                  <span className="h-px w-10 bg-[#D9C99A]" />
                  LIVE NATURALLY. CHOOSE RESPONSIBLY.
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="relative mx-auto w-full max-w-lg lg:ml-auto">
                <div className="absolute -inset-4 rounded-[2rem] border border-[#D9C99A]/30 rotate-3" />

                <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85"
                    alt="Beautiful green forest representing nature"
                    className="h-[420px] w-full object-cover sm:h-[520px]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#172B20]/85 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
                      PRITHVAYANA
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
                      Inspired by Nature.
                      <span className="block text-[#D9C99A]">
                        Made for Living.
                      </span>
                    </h2>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* BRAND VALUES */}
        <section className="border-b border-[#E6DFCF] bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:gap-10">
            {values.map((value, index) => (
              <Reveal
                key={value.title}
                direction="up"
                delay={index * 0.1}
                className="flex items-start gap-4"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F3F0E5]">
                  <value.icon className="h-6 w-6 text-[#536B50]" />
                </div>

                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#263B2D]">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-gray-500">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* PHILOSOPHY */}
        <section className="bg-[#F8F5EC] px-5 py-20 sm:px-8 lg:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <Reveal direction="up">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1100&q=85"
                  alt="Sunlight across a natural landscape"
                  className="h-[350px] w-full rounded-2xl object-cover shadow-lg sm:h-[480px]"
                />

                <div className="absolute -bottom-6 -right-3 rounded-xl bg-[#263B2D] p-5 text-center shadow-xl sm:-right-6 sm:p-7">
                  <Leaf className="mx-auto h-8 w-8 text-[#D9C99A]" />
                  <p className="mt-2 font-serif text-lg text-white">
                    Live Naturally
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.15}>
              <div className="lg:pl-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9B8050]">
                  OUR PHILOSOPHY
                </p>

                <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-[#263B2D] sm:text-5xl">
                  Small Choices.
                  <span className="block text-[#A18450]">
                    Meaningful Change.
                  </span>
                </h2>

                <p className="mt-7 text-base leading-8 text-gray-600">
                  We believe sustainability begins with the choices
                  we make every day. PRITHVAYANA brings together
                  nature-inspired products and conscious living to
                  encourage a better relationship between people
                  and our planet.
                </p>

                <p className="mt-4 text-base leading-8 text-gray-600">
                  Our vision is to make thoughtful living an everyday
                  experience through products and ideas that celebrate
                  our connection with nature.
                </p>

                <Link
                  to="/about"
                  className="mt-8 inline-flex items-center gap-3 border-b border-[#536B50] pb-2 text-sm font-semibold text-[#263B2D] transition hover:gap-5"
                >
                  Discover Our Story
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* WHOLESALE */}
        <section className="relative overflow-hidden bg-[#263B2D] px-5 py-20 sm:px-8 lg:py-24">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
          <div className="absolute -bottom-40 -left-24 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
            <Reveal direction="up">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
                GROW WITH US
              </p>

              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Building a Greener Future Together.
              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/70">
                Are you a retailer, distributor, business or organisation?
                Explore wholesale opportunities and become part of the
                PRITHVAYANA sustainable lifestyle movement.
              </p>

              <Link
                to="/wholesale"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#263B2D] border border-[#D9C99A] px-8 py-4 text-sm font-semibold text-[#F8F5EC] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D9C99A] hover:text-[#263B2D]"
              >
                Explore Wholesale
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="rounded-3xl border border-white/15 bg-white/[0.07] p-9 backdrop-blur-sm sm:p-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D9C99A]/15">
                  <Globe className="h-9 w-9 text-[#D9C99A]" />
                </div>

                <h3 className="mt-7 font-serif text-3xl font-semibold text-white">
                  Together for Tomorrow
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/70">
                  Join a growing community that believes responsible
                  choices can create a positive difference.
                </p>

                <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-6">
                  <ShieldCheck className="h-6 w-6 text-[#D9C99A]" />
                  <span className="text-sm text-white/80">
                    Thoughtful living. A better tomorrow.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#EEE9DB] px-5 py-20 text-center sm:px-8 lg:py-24">
          <Reveal direction="up">
            <div className="mx-auto max-w-3xl">
              <Leaf className="mx-auto h-10 w-10 text-[#A18450]" />

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#9B8050]">
                YOUR JOURNEY STARTS HERE
              </p>

              <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-[#263B2D] sm:text-6xl">
                Make Every Choice Count.
              </h2>

              <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600">
                Discover a more thoughtful way to live.
                Explore PRITHVAYANA and take your first step towards
                conscious living.
              </p>

              <Link
                to="/shop"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#D9C99A] border border-[#263B2D] px-9 py-4 text-sm font-semibold text-[#263B2D] transition-all duration-300 hover:-translate-y-1 hover:bg-[#263B2D] hover:text-white hover:shadow-xl"
              >
                Shop PRITHVAYANA
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
