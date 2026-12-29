
import { Link } from 'react-router-dom';
import {
  Leaf,
  Recycle,
  Droplets,
  Globe2,
  Heart,
  Sprout,
  ArrowRight,
  TreePine,
  Sun,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

const reasons = [
  {
    icon: Recycle,
    title: 'Reduce Everyday Waste',
    text: 'Choosing reusable and thoughtfully designed products can help reduce unnecessary waste and encourage responsible consumption.',
  },
  {
    icon: Sprout,
    title: 'Respect Nature',
    text: 'Nature provides the resources we depend on. Making mindful choices helps us appreciate and protect our natural surroundings.',
  },
  {
    icon: Droplets,
    title: 'Conserve Resources',
    text: 'Water, energy and raw materials are valuable. Sustainable habits encourage us to use these resources more responsibly.',
  },
  {
    icon: Globe2,
    title: 'Think Beyond Today',
    text: 'Our choices have an impact beyond our homes. Responsible living helps create awareness for a better future.',
  },
  {
    icon: Heart,
    title: 'Live Consciously',
    text: 'A sustainable lifestyle starts with simple decisions, from the products we purchase to the habits we develop.',
  },
  {
    icon: Leaf,
    title: 'Choose Thoughtfully',
    text: 'Explore products made with care, consider their materials and packaging, and choose quality over unnecessary consumption.',
  },
];

export default function WhyBambooPage() {
  return (
    <>
      <SEO
        title="Why Sustainable Living? | PRITHVAYANA"
        description="Discover the importance of sustainable living, reducing everyday waste, conserving resources and making conscious choices for a greener future with PRITHVAYANA."
        path="/why-bamboo"
      />

      <div className="home-entrance">

        {/* HERO */}
        <Reveal direction="up">
          <section className="bg-gradient-to-br from-[#f5f0e6] to-[#e8f0e8] py-20">

            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1d4530]">
                <Leaf className="h-8 w-8 text-white" />
              </div>

              <p className="mt-6 text-xs font-semibold tracking-[0.3em] text-[#a18450]">
                THE POWER OF CONSCIOUS CHOICES
              </p>

              <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1d4530] sm:text-6xl">
                Why Sustainable Living?
              </h1>

              <p className="mx-auto mt-5 max-w-3xl text-lg leading-relaxed text-gray-600">
                A better future begins with the choices we make today.
                Discover how thoughtful everyday decisions can help
                create a more responsible relationship with nature.
              </p>

            </div>
          </section>
        </Reveal>

        {/* INTRODUCTION */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

          <Reveal direction="up" className="grid items-center gap-10 md:grid-cols-2">

            <div>

              <p className="text-xs font-semibold tracking-[0.25em] text-[#a18450]">
                LIVE WITH PURPOSE
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
                Small Changes. A Greener Tomorrow.
              </h2>

              <p className="mt-5 leading-relaxed text-gray-600">
                Sustainable living is about making conscious decisions
                that consider the environment, our communities and
                future generations.
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                It does not require changing everything overnight.
                Simple actions such as reducing waste, reusing products,
                conserving resources and choosing thoughtfully can
                become meaningful everyday habits.
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                At PRITHVAYANA, we believe that every thoughtful choice
                is a step towards a more sustainable lifestyle.
              </p>

            </div>

            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/4503735/pexels-photo-4503735.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Green plants and nature"
                className="h-[350px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

          </Reveal>
        </section>

        {/* BENEFITS */}
        <section className="bg-[#f5f0e6] py-16">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <Reveal direction="up" className="text-center">

              <p className="text-xs font-semibold tracking-[0.25em] text-[#a18450]">
                WHY IT MATTERS
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
                The Beauty of Sustainable Choices
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Discover simple principles that can guide a more
                thoughtful and responsible lifestyle.
              </p>

            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {reasons.map(({ icon: Icon, title, text }, index) => (

                <Reveal key={title} direction="up" delay={index * 0.1}>

                  <article className="h-full rounded-2xl bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6]">
                      <Icon className="h-6 w-6 text-[#2d5f3f]" />
                    </div>

                    <h2 className="mt-5 font-serif text-xl font-semibold text-[#1d4530]">
                      {title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {text}
                    </p>

                  </article>

                </Reveal>

              ))}

            </div>
          </div>
        </section>

        {/* EVERYDAY ACTIONS */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

          <Reveal direction="up" className="text-center">

            <p className="text-xs font-semibold tracking-[0.25em] text-[#a18450]">
              START TODAY
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
              Simple Ways to Live Sustainably
            </h2>

          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">

            {[
              {
                icon: Recycle,
                title: 'Reduce & Reuse',
                text: 'Avoid unnecessary single-use products and give reusable items a place in your routine.',
              },
              {
                icon: TreePine,
                title: 'Connect With Nature',
                text: 'Appreciate green spaces, care for plants and make choices that respect natural resources.',
              },
              {
                icon: Sun,
                title: 'Save Resources',
                text: 'Use water and electricity mindfully and develop habits that reduce unnecessary consumption.',
              },
            ].map(({ icon: Icon, title, text }, index) => (

              <Reveal key={title} direction="up" delay={index * 0.1}>

                <div className="rounded-2xl border border-[#e8e2d5] p-7 text-center">

                  <Icon className="mx-auto h-10 w-10 text-[#2d5f3f]" />

                  <h3 className="mt-4 font-serif text-xl font-semibold text-[#1d4530]">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {text}
                  </p>

                </div>

              </Reveal>

            ))}

          </div>
        </section>

        {/* BRAND COMMITMENT */}
        <Reveal direction="up">
          <section className="bg-[#1d4530] py-16 text-center">

            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">

              <Leaf className="mx-auto h-12 w-12 text-[#c8b17c]" />

              <p className="mt-5 text-xs font-semibold tracking-[0.3em] text-[#c8b17c]">
                THE PRITHVAYANA COMMITMENT
              </p>

              <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
                Nature Deserves a Better Tomorrow.
              </h2>

              <p className="mt-5 leading-relaxed text-[#d4dfd6]">
                We invite you to become part of a movement that
                celebrates conscious choices, responsible living
                and a deeper connection with nature.
              </p>

              <Link
                to="/shop"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#c8b17c] px-8 py-3 font-semibold text-[#1d4530] transition-all hover:bg-white hover:gap-3"
              >
                Explore Our Collection
                <ArrowRight className="h-5 w-5" />
              </Link>

            </div>
          </section>
        </Reveal>

      </div>
    </>
  );
}
