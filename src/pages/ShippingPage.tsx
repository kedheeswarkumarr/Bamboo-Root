
import {
  Truck,
  MapPin,
  Clock,
  PackageCheck,
  Leaf,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

const cards = [
  {
    icon: MapPin,
    number: '01',
    title: 'Where We Deliver',
    text: 'We currently deliver to serviceable pin codes across India. Your exact delivery availability is checked during checkout.',
  },
  {
    icon: Clock,
    number: '02',
    title: 'Delivery Timelines',
    text: 'Orders are usually dispatched within 1–2 business days and delivered in approximately 3–7 business days, depending on location.',
  },
  {
    icon: PackageCheck,
    number: '03',
    title: 'Shipping Charges',
    text: 'Free shipping is available on orders above ₹499. Any applicable charge is shown before you place the order.',
  },
  {
    icon: Truck,
    number: '04',
    title: 'Order Updates',
    text: 'Use your order number and checkout email on the Track Order page to view the latest status.',
  },
];

export default function ShippingPage() {
  return (
    <>
      <SEO
        title="Shipping & Delivery Policy | PRITHVAYANA"
        description="Learn about PRITHVAYANA shipping across India, delivery timelines, shipping charges and order updates. Find the information you need before placing your order."
        path="/shipping"
      />

      <div className="min-h-screen bg-[#F8F5EC]">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-[#263B2D] px-4 py-20 text-center sm:px-6 lg:py-24">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

          <Reveal direction="up" className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
              <Truck className="h-8 w-8 text-[#D9C99A]" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
              Delivery Information
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[#F8F5EC] sm:text-5xl">
              Shipping & Delivery
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#F8F5EC]/75">
              From our collection to your doorstep, discover everything you
              need to know about receiving your PRITHVAYANA order.
            </p>
          </Reveal>
        </section>

        {/* Shipping Information */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal direction="up">
            <div className="mb-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8B7952]">
                The Delivery Experience
              </p>

              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#263B2D]">
                Everything You Need to Know
              </h2>

              <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D9C99A]" />

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600">
                We aim to make receiving your order as simple and convenient
                as possible. Here are the important details about our
                shipping process.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2">
            {cards.map((card, index) => (
              <Reveal key={card.title} direction="up" delay={index * 0.08}>
                <div className="group h-full rounded-2xl border border-[#E6DFCF] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EEE3] transition-transform duration-300 group-hover:scale-110">
                      <card.icon className="h-7 w-7 text-[#536B50]" />
                    </div>

                    <span className="font-serif text-3xl text-[#D9C99A]">
                      {card.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-serif text-xl font-semibold text-[#263B2D]">
                    {card.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    {card.text}
                  </p>

                  <div className="mt-6 h-px w-full bg-[#EEE9DE]" />
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#536B50]">
                    <Leaf className="h-4 w-4" />
                    PRITHVAYANA
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Track Order CTA */}
        <section className="bg-[#EEE9DE] px-4 py-16 text-center sm:px-6">
          <Reveal direction="up" className="mx-auto max-w-2xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
              <PackageCheck className="h-7 w-7 text-[#536B50]" />
            </div>

            <h2 className="mt-5 font-serif text-3xl font-semibold text-[#263B2D]">
              Where Is Your Order?
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Already placed an order? Check its latest status using your
              order number and checkout email.
            </p>

            <Link
              to="/track-order"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#536B50]"
            >
              Track Your Order
              <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-9 flex items-center justify-center gap-2">
              <Leaf className="h-5 w-5 text-[#536B50]" />
              <span className="font-serif text-sm italic text-[#536B50]">
                Our Roots Are in Nature. Our Legacy Is for the Future.
              </span>
            </div>
          </Reveal>
        </section>
      </div>
    </>
  );
}
