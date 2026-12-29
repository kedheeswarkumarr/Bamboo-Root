
import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import Reveal from '@/components/Reveal';
import SEO from '@/components/SEO';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email Us',
      value: 'hello@bambooroot.in',
      desc: 'For questions and enquiries',
      href: 'mailto:hello@bambooroot.in',
    },
    {
      icon: Phone,
      title: 'Call Us',
      value: '+91 98765 43210',
      desc: 'Mon-Sat, 10am-6pm IST',
      href: 'tel:+919876543210',
    },
    {
      icon: MapPin,
      title: 'Our Location',
      value: 'Tirupati, Andhra Pradesh',
      desc: 'India',
      href: null,
    },
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // This form is currently a front-end preview.
    // Connect an email service or backend before accepting enquiries.
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });

    window.setTimeout(() => setSubmitted(false), 6000);
  };

  return (
    <>
      <SEO
        title="Contact Us | Get in Touch with PRITHVAYANA"
        description="Contact PRITHVAYANA for product enquiries, order assistance, partnerships and questions about our sustainable lifestyle mission."
        path="/contact"
      />

      <div className="bg-[#F8F5EC]">
        <section className="relative overflow-hidden bg-[#263B2D] px-4 py-20 text-center sm:px-6 lg:py-24">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -right-16 h-72 w-72 rounded-full border border-white/10" />

          <Reveal direction="up" className="relative mx-auto max-w-4xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C99A]/40 bg-white/10">
              <MessageCircle className="h-8 w-8 text-[#D9C99A]" />
            </div>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#D9C99A]">
              We Are Here to Help
            </p>

            <h1 className="mt-4 font-serif text-4xl font-semibold text-[#F8F5EC] sm:text-5xl lg:text-6xl">
              Let's Connect
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#F8F5EC]/75 sm:text-lg">
              Have a question about our collection, your order, or our
              sustainability journey? We'd love to hear from you.
            </p>
          </Reveal>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-3">
            <div className="space-y-5">
              <Reveal direction="up">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8B7952]">
                  Get in Touch
                </p>

                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#263B2D]">
                  We'd Love to Hear From You
                </h2>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Whether you need product information or assistance with an
                  order, our contact details are listed below.
                </p>
              </Reveal>

              {contactInfo.map((info, index) => (
                <Reveal key={info.title} direction="up" delay={index * 0.1}>
                  <div className="rounded-2xl border border-[#E6DFCF] bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F1EEE3]">
                      <info.icon className="h-6 w-6 text-[#536B50]" />
                    </div>

                    <h3 className="mt-4 font-serif text-xl font-semibold text-[#263B2D]">
                      {info.title}
                    </h3>

                    {info.href ? (
                      <a
                        href={info.href}
                        className="mt-2 inline-block text-sm font-medium text-[#536B50] transition hover:text-[#263B2D]"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="mt-2 text-sm font-medium text-[#536B50]">
                        {info.value}
                      </p>
                    )}

                    <p className="mt-2 text-sm text-gray-500">{info.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="lg:col-span-2">
              <Reveal direction="up">
                <div className="rounded-3xl border border-[#E6DFCF] bg-white p-6 shadow-sm sm:p-10">
                  <div className="mb-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8B7952]">
                      Send Us a Message
                    </p>

                    <h2 className="mt-3 font-serif text-3xl font-semibold text-[#263B2D]">
                      How Can We Help?
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      Share your question with us using the form below.
                    </p>
                  </div>

                  {submitted && (
                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      <p>
                        This is a form preview. Your message has not been sent.
                        An email service must be connected to receive enquiries.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-sm font-medium text-[#263B2D]"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) =>
                            setForm({ ...form, name: e.target.value })
                          }
                          placeholder="Enter your name"
                          className="w-full rounded-xl border border-[#E6DFCF] bg-[#FCFAF5] px-4 py-3 text-sm outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-sm font-medium text-[#263B2D]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) =>
                            setForm({ ...form, email: e.target.value })
                          }
                          placeholder="Enter your email"
                          className="w-full rounded-xl border border-[#E6DFCF] bg-[#FCFAF5] px-4 py-3 text-sm outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-sm font-medium text-[#263B2D]"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) =>
                          setForm({ ...form, subject: e.target.value })
                        }
                        placeholder="What is your enquiry about?"
                        className="w-full rounded-xl border border-[#E6DFCF] bg-[#FCFAF5] px-4 py-3 text-sm outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-sm font-medium text-[#263B2D]"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows={6}
                        value={form.message}
                        onChange={(e) =>
                          setForm({ ...form, message: e.target.value })
                        }
                        placeholder="Write your message here..."
                        className="w-full resize-none rounded-xl border border-[#E6DFCF] bg-[#FCFAF5] px-4 py-3 text-sm outline-none transition focus:border-[#536B50] focus:ring-2 focus:ring-[#536B50]/10"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#263B2D] px-8 py-4 text-sm font-semibold text-[#F8F5EC] transition hover:bg-[#536B50] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      Submit Message
                    </button>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-[#263B2D] px-4 py-12 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="font-serif text-2xl text-[#F8F5EC]">
              Our Roots Are in Nature.
            </p>
            <p className="mt-2 text-sm tracking-wide text-[#D9C99A]">
              Our Legacy Is for the Future.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
