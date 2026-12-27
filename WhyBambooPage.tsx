import { Link } from 'react-router-dom';
import { Leaf, Recycle, Droplets, Globe2, Heart, Sprout, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const reasons = [
  { icon: Recycle, title: 'A better end of life', text: 'A bamboo handle can naturally return to the earth when composted, unlike plastic that can remain for centuries. Every brush you switch is one less piece of plastic in a landfill or ocean.' },
  { icon: Sprout, title: 'Fast-growing material', text: 'Bamboo is one of the fastest-growing plants on Earth. It can grow up to a metre a day and regrows from its own roots after harvest, so it needs no replanting and keeps soil healthy.' },
  { icon: Droplets, title: 'Less water, less waste', text: 'Bamboo needs far less water than many conventional crops and naturally resists pests, so it can be grown without heavy chemicals. That means cleaner soil and water around it.' },
  { icon: Globe2, title: 'Made for conscious choices', text: 'Switching one toothbrush at a time is a small daily action that adds up across families and communities. India alone throws away over 150 million plastic brushes every year.' },
  { icon: Heart, title: 'Gentle daily care', text: 'Our soft-bristle designs are made to care for your gums while keeping your routine comfortable. Dentist-recommended bristle firmness for a clean that feels good.' },
  { icon: Leaf, title: 'A more natural routine', text: 'Simple materials, thoughtful packaging, and an easy habit change for a cleaner bathroom shelf. No plastic wrap, no unnecessary waste.' },
];

export default function WhyBambooPage() {
  return (
    <div>
      <Reveal direction="up" delay={0}>
        <section className="bg-gradient-to-br from-[#f5f0e6] to-[#e8f0e8] py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2d5f3f]"><Leaf className="h-8 w-8 text-white" /></div>
            <h1 className="mt-6 font-serif text-4xl font-semibold text-[#1d4530] sm:text-5xl">Why Bamboo?</h1>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">A toothbrush is a small object, but it is used every day. Bamboo helps us make that everyday choice kinder to the planet.</p>
          </div>
        </section>
      </Reveal>

      <Reveal direction="up" delay={0.1}>
        <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-serif text-2xl font-semibold text-[#1d4530]">A few lines about bamboo</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              Bamboo is a giant grass, not a tree, and it is one of nature's most renewable materials. It grows quickly,
              needs little water, and regrows from its own roots after harvest. Its natural fibres are smooth, light,
              and strong enough for everyday use, which makes bamboo a thoughtful replacement for plastic in simple
              things like a toothbrush handle. When its useful life is over, a bamboo handle can return to the earth
              instead of sitting in a landfill for hundreds of years.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              At Bamboo Root we use bamboo that is sustainably sourced from Indian forests and shaped by local artisans.
              It is a small choice, but when millions of us make it, the everyday plastic brush becomes a thing of the past.
            </p>
          </div>
        </section>
      </Reveal>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} direction="up" delay={index * 0.1}>
              <article className="card p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6]"><Icon className="h-6 w-6 text-[#2d5f3f]" /></div>
                <h2 className="mt-5 font-serif text-xl font-semibold text-gray-800">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal direction="up" delay={0}>
        <section className="bg-[#f5f0e6] py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530]">Bamboo vs. plastic, at a glance</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-6 text-left shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-gray-800">Plastic toothbrush</h3>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li>Takes hundreds of years to break down</li>
                  <li>Made from petroleum-based plastic</li>
                  <li>Often cannot be recycled curbside</li>
                  <li>Ends up in landfills and oceans</li>
                </ul>
              </div>
              <div className="rounded-2xl bg-[#2d5f3f] p-6 text-left shadow-sm">
                <h3 className="font-serif text-lg font-semibold text-white">Bamboo toothbrush</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#c8dfcf]">
                  <li>Biodegradable handle, composts naturally</li>
                  <li>Made from a fast-growing renewable plant</li>
                  <li>Needs little water and no replanting</li>
                  <li>Returns to the earth at end of life</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal direction="up" delay={0.1}>
        <section className="bg-[#2d5f3f] py-16 text-center">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-3xl font-semibold text-white">Make your next brush a better one</h2>
            <p className="mt-3 text-[#c8dfcf]">Choose a simple switch that feels good for your smile and your surroundings.</p>
            <Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-[#2d5f3f] transition hover:bg-[#f5f0e6]">Shop Products <ArrowRight className="h-5 w-5" /></Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
