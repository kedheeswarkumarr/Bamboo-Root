
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  HeartPulse,
  Truck,
  ArrowRight,
  Sparkles,
  Globe2,
  Sprout,
  HandHeart,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function HomePage() {
  return (
    <div className="home-entrance">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] via-[#faf8f3] to-[#e5eee4]">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.pexels.com/photos/957024/forest-trees-perspective-bright-957024.jpeg"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-medium text-[#2d5f3f]">
              <Sparkles className="h-4 w-4" />
              A movement towards mindful living
            </div>

            <h1 className="font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl lg:text-6xl">
              A Better Tomorrow Begins With Us.
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Welcome to PRITHVAYANA — where conscious choices,
              sustainable living and our connection with nature
              come together to shape a greener future.
            </p>

            <p className="mt-4 font-serif text-lg italic text-[#8b7044]">
              Our Roots Are in Nature. Our Legacy Is for the Future.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary text-base">
                Explore Our Products <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/about" className="btn-secondary text-base">
                Discover Our Story
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="max-w-md rounded-full border border-[#b69a62]/50 bg-white/40 p-3 shadow-xl">
              <img
                src="/images/Screenshot_2026-10-09_202235.png"
                alt="PRITHVAYANA sustainable living"
                className="aspect-square w-full rounded-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand values */}
      <section className="border-y border-[#e8e2d5] bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            { icon: Leaf, title: 'Nature First', desc: 'Inspired by the natural world' },
            { icon: Recycle, title: 'Conscious Choices', desc: 'Less waste, more awareness' },
            { icon: HeartPulse, title: 'Mindful Living', desc: 'Thoughtful everyday habits' },
            { icon: Globe2, title: 'Future Focused', desc: 'A greener vision for tomorrow' },
          ].map((item, i) => (
            <Reveal key={item.title} direction="up" delay={i * 0.1}
              className="flex flex-col items-center text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6]">
                <item.icon className="h-6 w-6 text-[#2d5f3f]" />
              </div>
              <h3 className="mt-3 font-serif font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-gray-500">{item.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Movement */}
      <section className="bg-[#244d35] px-4 py-16 text-center text-white sm:px-6">
        <Reveal direction="up">
          <Sprout className="mx-auto h-12 w-12 text-[#d5bd83]" />
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#d5bd83]">
            More Than a Brand
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold sm:text-4xl">
            More Than a Purchase. A Purpose.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl leading-relaxed text-[#e2eadd]">
            PRITHVAYANA is a growing movement that encourages people
            to reconnect with nature, make thoughtful choices and
            bring sustainability into everyday life.
          </p>
          <Link to="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e9dfc8] px-7 py-3 font-medium text-[#244d35] transition hover:bg-white">
            Be Part of Our Story <ArrowRight className="h-5 w-5" />
          </Link>
        </Reveal>
      </section>

      {/* Three pillars */}
      <section className="bg-[#faf8f3] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="up" className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8b7044]">
              The PRITHVAYANA Vision
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              A Lifestyle. A Movement. A Legacy.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-gray-600">
              Three connected ideas guide our journey towards
              a more thoughtful relationship with the Earth.
            </p>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Leaf,
                title: 'PRITHVAYANA Living',
                desc: 'Discover thoughtful products for more conscious everyday living.',
              },
              {
                icon: Globe2,
                title: 'PRITHVAYANA Earth',
                desc: 'Celebrate environmental awareness and meaningful action for nature.',
              },
              {
                icon: HandHeart,
                title: 'PRITHVAYANA Community',
                desc: 'Bring people together through shared ideas and greener habits.',
              },
            ].map((item, i) => (
              <Reveal key={item.title} direction="up" delay={i * 0.12}
                className="rounded-2xl border border-[#e8e2d5] bg-white p-8 text-center shadow-sm">
                <item.icon className="mx-auto h-10 w-10 text-[#8b7044]" />
                <h3 className="mt-5 font-serif text-xl font-semibold text-[#1d4530]">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-600">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Shop */}
      <section className="bg-gradient-to-r from-[#eee8d9] to-[#e5eee4] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal direction="up">
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              Small Choices. Meaningful Change.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Explore our current collection of bamboo and natural
              care products, and take a thoughtful step towards
              more sustainable everyday habits.
            </p>
            <Link to="/shop"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#2d5f3f] px-8 py-3 font-medium text-white transition hover:bg-[#1d4530]">
              Explore the Shop <ArrowRight className="h-5 w-5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Closing message */}
      <section className="bg-[#1d4530] px-4 py-12 text-center text-white">
        <p className="font-serif text-2xl sm:text-3xl">
          Our Roots Are in Nature.
        </p>
        <p className="mt-2 font-serif text-2xl text-[#d5bd83] sm:text-3xl">
          Our Legacy Is for the Future.
        </p>
        <p className="mt-5 text-sm tracking-[0.2em] text-[#dce7dc]">
          PRITHVAYANA
        </p>
      </section>
    </div>
  );
}
