import {
  Leaf,
  Heart,
  Recycle,
  Sprout,
  Users,
  Globe,
  Target,
  Eye,
  HandHeart,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Us | Our Story & Vision | PRITHVAYANA"
        description="Discover the story, mission and vision of PRITHVAYANA — a sustainable lifestyle movement inspired by nature and dedicated to conscious everyday choices."
        path="/about"
      />

      <div className="home-entrance">

        {/* HERO */}
        <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] via-[#faf8f3] to-[#e8f0e8] py-20">

          <Reveal direction="up" className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1d4530]">
              <Leaf className="h-8 w-8 text-white" />
            </div>

            <p className="mt-6 text-xs font-semibold tracking-[0.3em] text-[#a18450]">
              WELCOME TO PRITHVAYANA
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1d4530] sm:text-6xl">
              Our Story
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Our Roots Are in Nature. Our Legacy Is for the Future.
            </p>

            <p className="mx-auto mt-4 max-w-3xl leading-relaxed text-gray-600">
              PRITHVAYANA is a sustainable lifestyle movement inspired by
              nature and driven by conscious choices. We believe that
              creating a better future begins with how we live today.
            </p>

          </Reveal>
        </section>

        {/* BRAND STORY */}
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

          <Reveal direction="up" className="grid items-center gap-10 md:grid-cols-2">

            <div>

              <p className="text-xs font-semibold tracking-[0.25em] text-[#a18450]">
                WHO WE ARE
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
                Inspired by Nature. Created for Tomorrow.
              </h2>

              <p className="mt-5 leading-relaxed text-gray-600">
                PRITHVAYANA was created with a simple belief: our everyday
                choices should respect the world around us.
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                We bring together thoughtfully selected lifestyle products
                that encourage responsible consumption, conscious living
                and a closer connection with nature.
              </p>

              <p className="mt-4 leading-relaxed text-gray-600">
                Our journey is about making sustainability more accessible
                and inspiring individuals, families and businesses to
                embrace a more thoughtful way of living.
              </p>

            </div>

            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src="https://images.pexels.com/photos/7055289/pexels-photo-7055289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Nature-inspired sustainable lifestyle"
                className="h-full min-h-[300px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

          </Reveal>
        </section>

        {/* MISSION AND VISION */}
        <section className="bg-[#f5f0e6] py-16">

          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">

            <Reveal direction="up">
              <div className="h-full rounded-2xl bg-white p-8 shadow-sm">

                <Target className="h-10 w-10 text-[#2d5f3f]" />

                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#1d4530]">
                  Our Mission
                </h2>

                <p className="mt-4 leading-relaxed text-gray-600">
                  To inspire sustainable living by offering thoughtful
                  products and encouraging responsible everyday choices
                  that contribute to a healthier relationship with nature.
                </p>

              </div>
            </Reveal>

            <Reveal direction="up" delay={0.15}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-sm">

                <Eye className="h-10 w-10 text-[#a18450]" />

                <h2 className="mt-5 font-serif text-3xl font-semibold text-[#1d4530]">
                  Our Vision
                </h2>

                <p className="mt-4 leading-relaxed text-gray-600">
                  To build a community where sustainable choices become
                  a natural part of everyday life and where future
                  generations inherit a more responsible world.
                </p>

              </div>
            </Reveal>

          </div>
        </section>

        {/* VALUES */}
        <section className="py-16">

          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

            <Reveal direction="up" className="text-center">

              <p className="text-xs font-semibold tracking-[0.25em] text-[#a18450]">
                OUR PRINCIPLES
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1d4530] sm:text-4xl">
                What We Stand For
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                Our values guide every decision and shape the future
                we want to create.
              </p>

            </Reveal>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {[
                {
                  icon: Recycle,
                  title: 'Sustainability',
                  desc: 'Encouraging responsible choices and mindful consumption.',
                },
                {
                  icon: Heart,
                  title: 'Quality & Care',
                  desc: 'Thoughtfully selected products with quality and care in mind.',
                },
                {
                  icon: Sprout,
                  title: 'Nature First',
                  desc: 'Inspired by nature and committed to a greener future.',
                },
                {
                  icon: Users,
                  title: 'Community',
                  desc: 'Building connections with people who believe in conscious living.',
                },
                {
                  icon: Globe,
                  title: 'Responsibility',
                  desc: 'Promoting awareness of our impact on the planet.',
                },
                {
                  icon: HandHeart,
                  title: 'Conscious Living',
                  desc: 'Making thoughtful lifestyle choices part of everyday life.',
                },
              ].map((val, index) => (

                <Reveal key={val.title} direction="up" delay={index * 0.1}>

                  <div className="h-full rounded-2xl border border-[#e8e2d5] bg-white p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f5f0e6]">
                      <val.icon className="h-7 w-7 text-[#2d5f3f]" />
                    </div>

                    <h3 className="mt-5 font-serif text-xl font-semibold text-[#1d4530]">
                      {val.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-gray-600">
                      {val.desc}
                    </p>

                  </div>

                </Reveal>

              ))}

            </div>

          </div>
        </section>

        {/* BRAND PROMISE */}
        <section className="bg-[#1d4530] py-16 sm:py-20">

          <Reveal direction="up" className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">

            <Leaf className="mx-auto h-12 w-12 text-[#c8b17c]" />

            <p className="mt-5 text-xs font-semibold tracking-[0.3em] text-[#c8b17c]">
              OUR PROMISE
            </p>

            <h2 className="mt-4 font-serif text-3xl font-semibold text-white sm:text-5xl">
              A Better Tomorrow Begins Today.
            </h2>

            <p className="mt-5 leading-relaxed text-[#d4dfd6] sm:text-lg">
              Every thoughtful choice is an opportunity to make a
              difference. Together, let's create a lifestyle that
              respects nature and inspires generations.
            </p>

            <p className="mt-8 font-serif text-xl italic text-[#c8b17c]">
              PRITHVAYANA — A Sustainable Lifestyle Movement.
            </p>

          </Reveal>
        </section>

      </div>
    </>
  );
}
 
