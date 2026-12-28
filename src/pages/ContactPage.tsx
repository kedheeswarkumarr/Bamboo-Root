
```tsx
import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Leaf,
  MessageCircle,
} from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 6000);
  };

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
      value: 'Bengaluru, Karnataka',
      desc: 'India 560001',
      href: null,
    },
  ];

  return (
    <div className="bg-[#F8F5EC]">
      {/* Hero */}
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

      {/* Contact Content */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Contact Information */}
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
                      className="mt
