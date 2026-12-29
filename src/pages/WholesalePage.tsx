
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import {
  MessageCircle,
  Package,
  Truck,
  Leaf,
  ArrowRight,
  Store,
  Handshake,
  CheckCircle
} from 'lucide-react';
import SEO from '@/components/SEO';

export default function WholesalePage() {
  const [form, setForm] = useState({
    name: '',
    business: '',
    phone: '',
    city: '',
    type: 'Both',
    quantity: '',
    message: ''
  });

  const [error, setError] = useState('');

  const update = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const sendWhatsApp = () => {
    if (
      !form.name.trim() ||
      !form.business.trim() ||
      !form.phone.trim() ||
      !form.city.trim() ||
      !form.quantity.trim()
    ) {
      setError('Please fill in all required fields.');
      return;
    }

    if (!/^[0-9+\-\s]{8,15}$/.test(form.phone.trim())) {
      setError('Please enter a valid phone number.');
      return;
    }

    const message = `Hello PRITHVAYANA! I am interested in wholesale products.

Name: ${form.name}
Business: ${form.business}
Phone: ${form.phone}
City: ${form.city}
Product: ${form.type}
Approximate Quantity: ${form.quantity}
Message: ${form.message}`;

    window.open(
      `https://wa.me/919493320083?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <>
      <SEO
        title="Wholesale & Business Partnerships | PRITHVAYANA"
        description="Partner with PRITHVAYANA for wholesale and bulk product enquiries. Explore opportunities for retailers, distributors, resellers and online businesses."
        path="/wholesale"
      />

      <main className="min-h-screen bg-[#F8F5EC] text-[#263B2D]">

        {/* 1. HERO */}
        <section className="relative overflow-hidden bg-[#263B2D] px-6 py-24 md:py-32 text-center">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-20 -right-20 w-80 h-80 border border-[#D9C99A] rounded-full" />
            <div className="absolute -bottom-32 -left-20 w-96 h-96 border border-[#D9C99A] rounded-full" />
          </div>

          <div className="relative max-w-4xl mx-auto">
            <p className="text-xs md:text-sm uppercase tracking-[0.35em] text-[#D9C99A] mb-6">
              PRITHVAYANA · BUSINESS PARTNERSHIPS
            </p>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight text-white mb-7">
              Grow Together.
              <br />
              <span className="text-[#D9C99A]">Make a Difference.</span>
            </h1>

            <p className="max-w-2xl mx-auto text-white/75 text-base md:text-lg leading-8 mb-10">
              Bring thoughtful, nature-inspired products to your customers.
              Partner with PRITHVAYANA and explore wholesale opportunities
              for your business.
            </p>

            <a
              href="#wholesale-enquiry"
              className="inline-flex items-center gap-3 bg-[#D9C99A] hover:bg-[#E8DDBD] text-[#263B2D] px-8 py-4 rounded-full font-semibold transition"
            >
              Become a Partner
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

        {/* 4. ENQUIRY FORM */}
        <section id="wholesale-enquiry" className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-14 items-start">

            <div className="md:sticky md:top-24">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-4">
                LET'S CONNECT
              </p>

              <h2 className="text-3xl md:text-5xl font-serif leading-tight mb-6">
                Start Your Wholesale Journey
              </h2>

              <p className="text-[#68736A] leading-8 mb-9">
                Tell us a little about your business and what you are
                looking for. Submit the form to open WhatsApp with your
                enquiry details.
              </p>

              <div className="space-y-6">

                <div className="flex gap-4 items-start">
                  <div className="bg-[#EDE6D5] p-3 rounded-xl">
                    <MessageCircle className="text-[#536B50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Direct Communication</h3>
                    <p className="text-sm text-[#68736A] leading-6">
                      Discuss your requirements with our team through WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="bg-[#EDE6D5] p-3 rounded-xl">
                    <Package className="text-[#536B50]" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Your Business Needs</h3>
                    <p className="text-sm text-[#68736A] leading-6">
                      Share your product preferences and approximate quantities.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm border border-[#EAE5D9] p-6 md:p-9">

              <div className="mb-8">
                <h3 className="text-2xl font-serif mb-2">
                  Wholesale Enquiry Form
                </h3>
                <p className="text-sm text-[#8A928A]">
                  Fields marked with * are required.
                </p>
              </div>

              <div className="space-y-5">

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Your Name *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Enter your full name"
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Business Name *
                  </label>
                  <input
                    name="business"
                    value={form.business}
                    onChange={update}
                    placeholder="Enter your business name"
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={update}
                    placeholder="Enter your phone number"
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    City *
                  </label>
                  <input
                    name="city"
                    value={form.city}
                    onChange={update}
                    placeholder="Enter your city"
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Product Type
                  </label>
                  <select
                    name="type"
                    value={form.type}
                    onChange={update}
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 bg-white outline-none focus:border-[#536B50] transition"
                  >
                    <option>Adult</option>
                    <option>Kids</option>
                    <option>Both</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Approximate Quantity *
                  </label>
                  <input
                    name="quantity"
                    value={form.quantity}
                    onChange={update}
                    placeholder="e.g. 100 pieces"
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Tell us about your wholesale requirements..."
                    rows={4}
                    className="w-full border border-[#E5E2D9] rounded-xl p-3.5 outline-none focus:border-[#536B50] transition resize-none"
                  />
                </div>

                {error && (
                  <p className="text-red-600 text-sm">{error}</p>
                )}

                <button
                  type="button"
                  onClick={sendWhatsApp}
                  className="w-full bg-[#263B2D] hover:bg-[#3B5941] text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 transition"
                >
                  <MessageCircle size={20} />
                  Send Wholesale Enquiry
                  <ArrowRight size={18} />
                </button>

                <p className="text-xs text-[#9A9A90] text-center leading-5">
                  Your enquiry details will open in WhatsApp.
                  You can review and send the message there.
                </p>

              </div>
            </div>
          </div>
        </section>

        {/* 2. INTRODUCTION */}
        <section className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-14 items-center">

            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] font-semibold mb-4">
                PARTNER WITH US
              </p>

              <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-6">
                A Partnership Rooted in Purpose
              </h2>

              <p className="text-[#68736A] leading-8 mb-5">
                At PRITHVAYANA, we believe that meaningful change begins
                with everyday choices. We welcome retailers, distributors,
                resellers and businesses interested in exploring our
                product range.
              </p>

              <p className="text-[#68736A] leading-8">
                Whether you are starting a retail business or expanding
                your existing collection, connect with us to discuss
                your wholesale requirements.
              </p>

              <div className="mt-8 flex items-center gap-3 text-[#536B50]">
                <CheckCircle size={20} />
                <span className="text-sm font-medium">
                  Enquire about products, quantities and pricing.
                </span>
              </div>
            </div>

            <div className="bg-[#EDE6D5] rounded-3xl p-8 md:p-12">
              <div className="grid grid-cols-2 gap-8">

                <div>
                  <Package className="w-9 h-9 text-[#536B50] mb-4" />
                  <h3 className="font-serif text-xl mb-2">Bulk Orders</h3>
                  <p className="text-sm text-[#68736A] leading-6">
                    Discuss order quantities that match your business needs.
                  </p>
                </div>

                <div>
                  <Truck className="w-9 h-9 text-[#536B50] mb-4" />
                  <h3 className="font-serif text-xl mb-2">Order Support</h3>
                  <p className="text-sm text-[#68736A] leading-6">
                    Connect with us about order and delivery requirements.
                  </p>
                </div>

                <div>
                  <Leaf className="w-9 h-9 text-[#536B50] mb-4" />
                  <h3 className="font-serif text-xl mb-2">Our Products</h3>
                  <p className="text-sm text-[#68736A] leading-6">
                    Explore our bamboo-based product collection.
                  </p>
                </div>

                <div>
                  <Handshake className="w-9 h-9 text-[#536B50] mb-4" />
                  <h3 className="font-serif text-xl mb-2">Partnerships</h3>
                  <p className="text-sm text-[#68736A] leading-6">
                    Build a business relationship with our team.
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 3. WHO CAN PARTNER */}
        <section className="bg-[#263B2D] text-white px-6 py-20">
          <div className="max-w-6xl mx-auto text-center">

            <p className="text-xs uppercase tracking-[0.3em] text-[#D9C99A] mb-4">
              BUSINESS OPPORTUNITIES
            </p>

            <h2 className="text-3xl md:text-4xl font-serif mb-5">
              Let's Grow Together
            </h2>

            <p className="max-w-2xl mx-auto text-white/65 leading-7 mb-12">
              We welcome enquiries from businesses interested in
              bringing our products to more customers.
            </p>

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">

              {[
                { icon: Store, title: 'Retail Stores', desc: 'For shops and local retailers.' },
                { icon: Package, title: 'Distributors', desc: 'For bulk supply enquiries.' },
                { icon: Handshake, title: 'Resellers', desc: 'For independent business partners.' },
                { icon: Leaf, title: 'Online Sellers', desc: 'For online retail businesses.' }
              ].map((item) => (
                <div
                  key={item.title}
                  className="border border-white/15 rounded-2xl p-7 hover:bg-white/5 transition"
                >
                  <item.icon className="w-9 h-9 text-[#D9C99A] mx-auto mb-5" />
                  <h3 className="font-serif text-xl mb-2">{item.title}</h3>
                  <p className="text-sm text-white/60 leading-6">{item.desc}</p>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* 5. FINAL CTA */}
        <section className="bg-[#EDE6D5] px-6 py-16 text-center">
          <div className="max-w-3xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-[#9A8050] mb-4">
              PRITHVAYANA
            </p>

            <h2 className="text-3xl md:text-4xl font-serif mb-5">
              Our Roots Are in Nature.
              <br />
              Our Legacy Is for the Future.
            </h2>

            <p className="text-[#68736A] leading-7 mb-8">
              Let's create meaningful business opportunities together.
            </p>

            <a
              href="#wholesale-enquiry"
              className="inline-flex items-center gap-3 bg-[#263B2D] hover:bg-[#3B5941] text-white px-8 py-4 rounded-full font-semibold transition"
            >
              Enquire Now
              <ArrowRight size={18} />
            </a>
          </div>
        </section>

      </main>
    </>
  );
}
