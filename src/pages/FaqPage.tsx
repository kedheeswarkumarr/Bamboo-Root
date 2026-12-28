
```tsx
import { useState } from 'react';
import {
  Leaf,
  ChevronDown,
  MessageCircle,
  HelpCircle,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Reveal from '@/components/Reveal';

const faqs = [
  {
    q: 'How long does a bamboo toothbrush last?',
    a: 'Replace your toothbrush every 2–3 months, or sooner if the bristles become worn.',
  },
  {
    q: 'Are the bristles biodegradable?',
    a: 'The bamboo handle is biodegradable. Please remove the bristles according to your local waste rules because bristle materials can vary.',
  },
  {
    q: 'Can I pay with UPI?',
    a: 'Yes. Select UPI at checkout, scan the displayed business QR code, complete payment in your UPI app, and enter the payment reference before submitting the order.',
  },
  {
    q: 'How do I track my order?',
    a: 'Open Track Order and enter the order number and email used during checkout.',
  },
];

export default function FaqPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[#F8F5EC]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#263B2D] px-4 py-20 text-center sm:px-6 lg:py-24">
        <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

        <Reveal direction="up" className="relative mx-auto max-w-3xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
            <HelpCircle className="h-8 w-8 text-[#D9C99A]" />
          </div>

          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
            Help & Information
          </p>

          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#F8F5EC] sm:text-5xl">
            Frequently Asked Questions
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#F8F5EC]/75">
            Find helpful answers about our products, payments, and orders.
            We're here to make your experience simple.
          </p>
        </Reveal>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Reveal direction="up">
          <div className="mb-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8B7952]">
              Need to Know
            </p>

            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#263B2D]">
              How Can We Help?
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D9C99A]" />
          </div>
        </Reveal>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <Reveal key={faq.q} direction="up" delay={index * 0.08}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    isOpen
                      ? 'border-[#536B50] shadow-md'
                      : 'border-[#E6DFCF] shadow-sm hover:border-[#C9B98F]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(isOpen ? null : index)
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F1EEE3] font-serif text-sm font-semibold text-[#536B50]">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="font-serif text-base font-semibold text-[#263B2D] sm:text-lg">
                        {faq.q}
                      </span>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#536B50] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-[#EEE9DE] px-5 pb-6 pt-4 sm:px-6">
                        <p className="pl-0 text-sm leading-7 text-gray-600 sm:pl-[52px]">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-[#EEE9DE] px-4 py-16 text-center sm:px-6">
        <Reveal direction="up" className="mx-auto max-w-2xl">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white">
            <MessageCircle className="h-6 w-6 text-[#536B50]" />
          </div>

          <h2 className="mt-5 font-serif text-3xl font-semibold text-[#263B2D]">
            Still Have Questions?
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-600">
            Can't find the answer you're looking for? Get in touch with us.
            We're happy to help.
          </p>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#263B2D] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#536B50]"
          >
            Contact Us
            <MessageCircle className="h-4 w-4" />
          </Link>

          <div className="mt-10 flex items-center justify-center gap-2">
            <Leaf className="h-5 w-5 text-[#536B50]" />
            <span className="font-serif text-sm italic text-[#536B50]">
              Thoughtful Choices. Natural Living.
            </span>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
```
