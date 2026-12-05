import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-[#f5f0e6] to-[#e8f0e8] py-16">
        <Reveal direction="up" className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-semibold text-[#1d4530] sm:text-5xl">Get in Touch</h1>
          <p className="mt-4 text-lg text-gray-600 text-balance">
            Have a question about our products, your order, or sustainability? We'd love to hear from you.
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Contact Info */}
          <div className="space-y-4">
            {[
              { icon: Mail, title: 'Email Us', value: 'hello@bambooroot.in', desc: 'We reply within 24 hours' },
              { icon: Phone, title: 'Call Us', value: '+91 98765 43210', desc: 'Mon-Sat, 10am-6pm IST' },
              { icon: MapPin, title: 'Visit Us', value: 'Bengaluru, Karnataka', desc: 'India 560001' },
            ].map((info, index) => (
              <Reveal key={info.title} direction="up" delay={index * 0.1}>
                <div className="card p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6]">
                    <info.icon className="h-6 w-6 text-[#2d5f3f]" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-gray-800">{info.title}</h3>
                  <p className="mt-1 font-medium text-[#2d5f3f]">{info.value}</p>
                  <p className="text-sm text-gray-500">{info.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Contact Form */}
          <Reveal direction="up" className="lg:col-span-2">
            <div className="card p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-semibold text-gray-800">Send us a message</h2>
              {sent && (
                <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-700">
                  <CheckCircle2 className="h-5 w-5" />
                  Thank you! Your message has been sent. We'll get back to you soon.
                </div>
              )}
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label-text">Your Name *</label>
                    <input
                      type="text"
                      required
                      className="input-field"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="label-text">Email *</label>
                    <input
                      type="email"
                      required
                      className="input-field"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>
                <div>
                  <label className="label-text">Subject *</label>
                  <input
                    type="text"
                    required
                    className="input-field"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  />
                </div>
                <div>
                  <label className="label-text">Message *</label>
                  <textarea
                    required
                    rows={5}
                    className="input-field resize-none"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
                <button type="submit" className="btn-primary w-full sm:w-auto">
                  <Send className="h-5 w-5" /> Send Message
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
