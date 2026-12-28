
import { useState } from 'react';
import { MessageCircle, Package, Truck, Leaf, CheckCircle } from 'lucide-react';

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

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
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

    const message = `Hello Bamboo Root! I am interested in wholesale products.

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
    <main className="min-h-screen bg-[#FAF8F1] text-[#263B2D]">
      <section className="bg-[#263B2D] text-white px-6 py-20 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[#D9C99A] mb-4">
          Bamboo Root Wholesale
        </p>
        <h1 className="text-4xl md:text-6xl font-serif mb-5">
          Grow Your Business With Us
        </h1>
        <p className="max-w-2xl mx-auto text-white/75 leading-7">
          Partner with Bamboo Root and bring sustainable bamboo products
          to your customers with our wholesale supply options.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl font-serif mb-5">
            Wholesale Partnerships
          </h2>
          <p className="text-gray-600 leading-7 mb-8">
            Whether you run a retail store, supermarket, distribution
            business or online shop, Bamboo Root welcomes bulk enquiries.
            Contact us to discuss your requirements and pricing.
          </p>

          <div className="space-y-6">
            <div className="flex gap-4">
              <Package className="w-7 h-7 text-green-700 shrink-0" />
              <div>
                <h3 className="font-semibold">Bulk Orders</h3>
                <p className="text-gray-600 text-sm">
                  Enquire about quantities that suit your business.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Truck className="w-7 h-7 text-green-700 shrink-0" />
              <div>
                <h3 className="font-semibold">Wholesale Enquiries</h3>
                <p className="text-gray-600 text-sm">
                  Discuss delivery availability and order requirements.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Leaf className="w-7 h-7 text-green-700 shrink-0" />
              <div>
                <h3 className="font-semibold">Sustainable Products</h3>
                <p className="text-gray-600 text-sm">
                  Explore our bamboo-based product range.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-xl bg-[#F0E9D7] p-6">
            <h3 className="font-semibold mb-2">Interested in bulk buying?</h3>
            <p className="text-sm text-gray-600">
              Submit the enquiry form and our team can discuss your
              wholesale requirements.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
          <h2 className="text-2xl font-serif mb-2">
            Wholesale Enquiry
          </h2>
          <p className="text-gray-500 text-sm mb-6">
            Fill in your details to contact our team.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Your Name *</label>
              <input name="name" value={form.name} onChange={update}
                placeholder="Enter your name"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Business Name *</label>
              <input name="business" value={form.business} onChange={update}
                placeholder="Enter business name"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Phone Number *</label>
              <input name="phone" value={form.phone} onChange={update}
                placeholder="Enter phone number"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">City *</label>
              <input name="city" value={form.city} onChange={update}
                placeholder="Enter your city"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Product Type</label>
              <select name="type" value={form.type} onChange={update}
                className="w-full border rounded-lg p-3 bg-white">
                <option>Adult</option>
                <option>Kids</option>
                <option>Both</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Approximate Quantity *</label>
              <input name="quantity" value={form.quantity} onChange={update}
                placeholder="e.g. 100 pieces"
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Additional Message</label>
              <textarea name="message" value={form.message} onChange={update}
                placeholder="Tell us about your requirements"
                rows={3}
                className="w-full border rounded-lg p-3 outline-none focus:border-green-700 resize-none" />
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <button onClick={sendWhatsApp}
              className="w-full bg-[#287A45] hover:bg-[#205F36] text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2">
              <MessageCircle size={20} />
              Send Wholesale Enquiry
            </button>

            <p className="text-xs text-gray-400 text-center">
              Your enquiry will open in WhatsApp for you to send.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
