
import {
  RotateCcw,
  ShieldCheck,
  MessageCircle,
  Leaf,
  ArrowRight,
  PackageCheck,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

export default function ReturnsPage() {
  return (
    <>
      <SEO
        title="Returns & Refund Policy | PRITHVAYANA"
        description="Learn about PRITHVAYANA's 7-day return window, damaged or incorrect deliveries, product concerns, replacement requests and customer support."
        path="/returns"
      />

      <div className="min-h-screen bg-[#F8F5EC]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#263B2D] px-4 py-20 text-center sm:px-6 lg:py-24">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

          <Reveal direction="up" className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
              <RotateCcw className="h-8 w-8 text-[#D9C99A]" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
              Customer Care
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[#F8F5EC] sm:text-5xl">
              Returns & Support
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#F8F5EC]/75">
              Your experience matters to us. Find out how we handle
              return requests and product concerns.
            </p>
          </Reveal>
        </section>

        {/* Return Policy */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <Reveal direction="up">
            <div className="rounded-3xl border border-[#E6DFCF] bg-white p-7 shadow-sm sm:p-10">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#F1EEE3]">
                  <PackageCheck className="h-8 w-8 text-[#536B50]" />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8B7952]">
                    Our Return Policy
                  </p>

                  <h2 className="mt-2 font-serif text-2xl font-semibold text-[#263B2D] sm:text-3xl">
                    7-Day Return Window
                  </h2>

                  <p className="mt-4 text-sm leading-8 text-gray-600">
                    If your order arrives damaged, incorrect, or has a
                    quality issue, contact us within 7 days of delivery
                    with your order number and photos. We'll review the
                    request and guide you through the next step.
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F1EEE3] px-4 py-2 text-xs font-semibold text-[#536B50]">
                    <ShieldCheck className="h-4 w-4" />
                    Customer Support
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Information Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal direction="up" delay={0.1}>
              <div className="h-full rounded-2xl border border-[#E6DFCF] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EEE3]">
                  <ShieldCheck className="h-7 w-7 text-[#536B50]" />
                </div>

                <h2 className="mt-6 font-serif text-xl font-semibold text-[#263B2D]">
                  What Qualifies?
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Unused products in their original packaging, damaged
                  deliveries, or items that do not match your order can
                  be reviewed for replacement or refund.
                </p>

                <div className="mt-6 h-px bg-[#EEE9DE]" />

                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#536B50]">
                  Every concern deserves attention.
                </p>
              </div>
            </Reveal>

            <Reveal direction="up" delay={0.2}>
              <div className="h-full rounded-2xl border border-[#E6DFCF] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F1EEE3]">
                  <MessageCircle className="h-7 w-7 text-[#536B50]" />
                </div>

                <h2 className="mt-6 font-serif text-xl font-semibold text-[#263B2D]">
                  Need Help?
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Use the Contact Us page and include your order number.
                  Our support team will reply with the available
                  resolution.
                </p>

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#536B50] transition hover:text-[#263B2D]"
                >
                  Contact Our Team
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Closing Section */}
        <section className="bg-[#EEE9DE] px-4 py-16 text-center sm:px-6">
          <Reveal direction="up" className="mx-auto max-w-2xl">
            <Leaf className="mx-auto h-8 w-8 text-[#536B50]" />

            <h2 className="mt-5 font-serif text-3xl font-semibold text-[#263B2D]">
              We're Here to Help
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Thank you for choosing thoughtful products and supporting
              a more conscious way of living.
            </p>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#536B50]"
            >
              Get in Touch
              <MessageCircle className="h-4 w-4" />
            </Link>

            <p className="mt-8 font-serif text-sm italic text-[#536B50]">
              PRITHVAYANA — A Sustainable Lifestyle Movement
            </p>
          </Reveal>
        </section>
      </div>
    </>
  );
}
