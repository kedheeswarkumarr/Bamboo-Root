```tsx
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
  Globe,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <div className="home-entrance">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] via-[#faf8f3] to-[#e8f0e8]">

        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/38279066/pexels-photo-38279066.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">

          <div className="max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#2d5f3f]">
              <Sparkles className="h-4 w-4" />
              A Sustainable Lifestyle Movement
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl lg:text-6xl">
              Our Roots Are in Nature.
              <span className="block text-[#a18450]">
                Our Legacy Is for the Future.
              </span>
            </h1>

            <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
              Welcome to PRITHVAYANA — where conscious choices meet
              everyday living. Discover thoughtfully selected sustainable
              products that inspire a greener and more responsible lifestyle.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">

              <Link
                to="/shop"
                className="btn-primary text-base"
              >
                Explore Collection
                <ArrowRight className="h-5 w-5" />
              </Link>

              <Link
                to="/wholesale"
                className="btn-secondary text-base"
              >
                Wholesale Enquiry
              </Link>

            </div>

            <p className="mt-6 text-xs font-medium tracking-[0.2em] text-[#8b7044]">
              LIVE NATURALLY • CHOOSE RESPONSIBLY
            </p>

          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative max-w-[22rem] rounded-full p-3 shadow-2xl ring-1 ring-white/70 sm:max-w-[27rem]">

              <div className="absolute inset-5 rounded-full border border-[#d4a574]/50" />

              <img
                src="/images/prithvayana-logo.webp"
                alt="PRITHVAYANA"
                className="relative aspect-square w-full rounded-full object-contain bg-white p-8"
              />

            </div>
          </div>

        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="border-y border-[#e8e2d5] bg-white">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">

          {[
            {
              icon: Leaf,
              title: 'Nature Inspired',
              desc: 'Thoughtful everyday choices',
            },
            {
              icon: Recycle,
              title: 'Sustainability',
              desc: 'A more responsible lifestyle',
            },
            {
              icon: HeartPulse,
              title: 'Conscious Living',
              desc: 'Better choices for tomorrow',
            },
            {
              icon: Truck,
              title: 'Reliable Delivery',
              desc: 'Convenience at your doorstep',
            },
          ].map((feat, i) => (

            <Reveal
              key={feat.title}
              direction="up"
              delay={i * 0.1}
              className="flex flex-col items-center text-center"
            >

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6]">
                <feat.icon className="h-6 w-6 text-[#2d5f3f]" />
              </div>

              <h3 className="mt-3 font-serif text-base font-semibold text-[#1d4530]">
                {feat.title}
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                {feat.desc}
              </p>

            </Reveal>

          ))}

        </div>
      </section>

      {/* OUR PHILOSOPHY */}
      <section className="bg-[#faf8f3] py-16 sm:py-20">

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

          <Reveal direction="up">

            <Leaf className="mx-auto h-10 w-10 text-[#a18450]" />

            <p className="mt-4 text-xs font-semibold tracking-[0.25em] text-[#a18450]">
              OUR PHILOSOPHY
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-[#1d4530] sm:text-5xl">
              Small Choices.
              <span className="block text-[#a18450]">
                Meaningful Change.
              </span>
            </h2>

          </Reveal>

          <Reveal direction="up" delay={0.15}>

            <p className="mt-6 text-base leading-relaxed text-gray-600 sm:text-lg">
              We believe sustainability begins with the choices we make
              every day. PRITHVAYANA brings together nature-inspired
              products and conscious living to encourage a better
              relationship between people and our planet.
            </p>

          </Reveal>

          <Reveal direction="up" delay={0.3}>

            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-[#2d5f3f] hover:gap-3 transition-all"
            >
              Discover Our Story
              <ArrowRight className="h-5 w-5" />
            </Link>

          </Reveal>

        </div>
      </section>

      {/* WHOLESALE SECTION */}
      <section className="bg-[#1d4530] py-16 sm:py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">

          <Reveal direction="up">

            <p className="text-xs font-semibold tracking-[0.25em] text-[#c8b17c]">
              GROW WITH US
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
              Building a Greener Future Together.
            </h2>

            <p className="mt-5 leading-relaxed text-[#d4dfd6]">
              Are you a retailer, distributor, business or organisation?
              Explore wholesale opportunities and become part of the
              PRITHVAYANA sustainable lifestyle movement.
            </p>

            <Link
              to="/wholesale"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8b17c] px-7 py-3 font-semibold text-[#1d4530] transition-all hover:bg-white hover:gap-3"
            >
              Explore Wholesale
              <ArrowRight className="h-5 w-5" />
            </Link>

          </Reveal>

          <Reveal direction="up" delay={0.2}>

            <div className="rounded-2xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-sm">

              <Globe className="mx-auto h-14 w-14 text-[#c8b17c]" />

              <h3 className="mt-5 font-serif text-2xl font-semibold text-white">
                Together for Tomorrow
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#d4dfd6]">
                Join a growing community that believes responsible
                choices can create a positive difference.
              </p>

            </div>

          </Reveal>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-gradient-to-r from-[#f5f0e6] to-[#e8f0e8] py-16">

        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

          <Reveal direction="up">

            <h2 className="font-serif text-3xl font-semibold text-[#1d4530] sm:text-5xl">
              Make Every Choice Count.
            </h2>

            <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">
              Discover a more thoughtful way to live.
              Explore PRITHVAYANA and take your first step towards
              conscious living.
            </p>

            <Link
              to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2d5f3f] px-8 py-3 font-semibold text-white transition-all hover:bg-[#1d4530] hover:gap-3"
            >
              Shop PRITHVAYANA
              <ArrowRight className="h-5 w-5" />
            </Link>

          </Reveal>

        </div>
      </section>

    </div>
  );
}
```
