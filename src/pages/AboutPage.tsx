import { Leaf, Heart, Recycle, Sprout, Users, Award } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#f5f0e6] to-[#e8f0e8] py-16">
        <Reveal direction="up" className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2d5f3f]">
            <Leaf className="h-8 w-8 text-white" />
          </div>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-[#1d4530] sm:text-5xl">
            Our Story
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600 text-balance">
            Bamboo Root was born from a simple idea: your daily toothbrush shouldn't outlive you.
            Every year, billions of plastic toothbrushes pollute our planet. We're here to change that,
            one bamboo brush at a time.
          </p>
        </Reveal>
      </section>

      {/* Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Reveal direction="up" className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#1d4530]">Our Mission</h2>
            <p className="mt-4 leading-relaxed text-gray-600">
              At Bamboo Root, we believe that small choices create big impact. Our mission is to
              replace plastic dental care products with sustainable, natural alternatives that are
              kind to your teeth and gentle on the Earth.
            </p>
            <p className="mt-4 leading-relaxed text-gray-600">
              Bamboo Root is built around a simple promise: natural care for everyday smiles. It is your tooth's
              friend. We craft each product with care, using bamboo that's sustainably sourced from
              Indian forests and bristles designed for gentle, effective cleaning.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl">
            <img
              src="https://images.pexels.com/photos/7055289/pexels-photo-7055289.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Bamboo toothbrushes"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="bg-[#f5f0e6] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-serif text-3xl font-semibold text-[#1d4530]">What We Stand For</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: Recycle, title: 'Sustainability', desc: 'Every product is 100% biodegradable and packaged in plastic-free materials.' },
              { icon: Heart, title: 'Quality First', desc: 'We never compromise on the quality of bristles, handles, or your brushing experience.' },
              { icon: Sprout, title: 'Made in India', desc: 'Our bamboo is sustainably sourced from Indian forests and crafted by local artisans.' },
              { icon: Users, title: 'Fair Trade', desc: 'We ensure fair wages and safe working conditions for everyone in our supply chain.' },
              { icon: Award, title: 'Certified Eco', desc: 'Our products meet international standards for environmental safety and quality.' },
              { icon: Leaf, title: 'Vegan & Cruelty-Free', desc: 'No animal products, no animal testing — just pure, natural dental care.' },
            ].map((val, index) => (
              <Reveal key={val.title} direction="up" delay={index * 0.1}>
                <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#f5f0e6]">
                    <val.icon className="h-7 w-7 text-[#2d5f3f]" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-gray-800">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{val.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="bg-[#2d5f3f] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { num: '50,000+', label: 'Plastic brushes replaced' },
              { num: '15 tons', label: 'Plastic waste prevented' },
              { num: '100%', label: 'Biodegradable products' },
              { num: '28', label: 'States delivering to' },
            ].map((stat, index) => (
              <Reveal key={stat.label} direction="up" delay={index * 0.1}>
                <div>
                  <p className="font-serif text-4xl font-semibold text-white">{stat.num}</p>
                  <p className="mt-1 text-sm text-[#a8c9b5]">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
