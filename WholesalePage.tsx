import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, MessageCircle, PackageCheck, Store } from 'lucide-react';
import Reveal from '@/components/Reveal';

const WHATSAPP_NUMBER = '919493320083';

type EnquiryForm = {
  name: string;
  business: string;
  phone: string;
  city: string;
  brushType: string;
  quantity: string;
  message: string;
};

const initialForm: EnquiryForm = {
  name: '',
  business: '',
  phone: '',
  city: '',
  brushType: '',
  quantity: '',
  message: '',
};

const inputClass = 'mt-1.5 w-full rounded-xl border border-[#e6ddc7] bg-white px-4 py-3 text-sm text-[#26382c] outline-none transition placeholder:text-gray-400 focus:border-[#2d5f3f] focus:ring-2 focus:ring-[#2d5f3f]/10';

export default function WholesalePage() {
  const [form, setForm] = useState<EnquiryForm>(initialForm);
  const set = (key: keyof EnquiryForm, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      'Hello Bamboo Root! I would like to enquire about a wholesale order.',
      '',
      `Name: ${form.name.trim()}`,
      `Business name: ${form.business.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `City: ${form.city.trim()}`,
      `Brush type: ${form.brushType}`,
      `Approximate quantity: ${form.quantity} pieces`,
      `Additional message: ${form.message.trim() || 'Not provided'}`,
    ].join('\n');

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-[#fffdf8]">
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:py-16 lg:px-8">
        <Reveal direction="right">
          <div className="pt-2 md:sticky md:top-28">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#f7e8b5]/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#426047]">
              <Store className="h-4 w-4" /> Bamboo Root Wholesale
            </span>
            <h1 className="mt-6 max-w-xl font-serif text-4xl font-semibold leading-tight text-[#1d4530] sm:text-5xl">
              Better choices, <span className="text-[#9a783e]">in every</span> bulk order.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-gray-600">
              Bring eco-friendly bamboo toothbrushes to your store, hotel, clinic or organisation. Tell us what you need and our team will get back to you with wholesale pricing and delivery details.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { icon: PackageCheck, title: 'Bulk order support', description: 'Share your estimated quantity and product requirements.' },
                { icon: MessageCircle, title: 'Personalised quote', description: 'Discuss pricing and delivery directly with our team.' },
                { icon: CheckCircle2, title: 'Simple process', description: 'Send your enquiry securely through WhatsApp.' },
              ].map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4 rounded-2xl border border-[#eee7d7] bg-white p-4 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f7e8b5]/70 text-[#426047]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h2 className="font-semibold text-[#244631]">{title}</h2>
                    <p className="mt-1 text-sm leading-6 text-gray-500">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal direction="left" delay={0.1}>
          <div className="rounded-[1.75rem] border border-[#eadfbe] bg-[#fbf3d5] p-5 shadow-[0_18px_55px_rgba(69,57,25,0.08)] sm:p-8">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7b704f]">Wholesale enquiry</p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#1d4530] sm:text-3xl">Request a bulk quote</h2>
              <p className="mt-2 text-sm leading-6 text-gray-600">Fill in the details below. Required fields are marked with an asterisk.</p>
            </div>

            <form onSubmit={send} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-[#34483a]">Full name *
                  <input required autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" className={inputClass} />
                </label>
                <label className="block text-sm font-medium text-[#34483a]">Business name *
                  <input required autoComplete="organization" value={form.business} onChange={(e) => set('business', e.target.value)} placeholder="Your store or business" className={inputClass} />
                </label>
                <label className="block text-sm font-medium text-[#34483a]">Phone number *
                  <input required type="tel" autoComplete="tel" inputMode="tel" pattern="[0-9+() .-]{7,20}" title="Enter a valid phone number" value={form.phone} onChange={(e) => set('phone', e.target.value)} placeholder="Your contact number" className={inputClass} />
                </label>
                <label className="block text-sm font-medium text-[#34483a]">City *
                  <input required autoComplete="address-level2" value={form.city} onChange={(e) => set('city', e.target.value)} placeholder="Your city" className={inputClass} />
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-[#34483a]">Brush type *
                  <select required value={form.brushType} onChange={(e) => set('brushType', e.target.value)} className={inputClass}>
                    <option value="" disabled>Select brush type</option>
                    <option value="Adult">Adult</option>
                    <option value="Kids">Kids</option>
                    <option value="Both adult and kids">Both adult and kids</option>
                  </select>
                </label>
                <label className="block text-sm font-medium text-[#34483a]">Approximate quantity (pieces) *
                  <input required type="number" min="1" step="1" inputMode="numeric" value={form.quantity} onChange={(e) => set('quantity', e.target.value)} placeholder="e.g. 500" className={inputClass} />
                </label>
              </div>

              <label className="block text-sm font-medium text-[#34483a]">Additional message
                <textarea rows={4} value={form.message} onChange={(e) => set('message', e.target.value)} placeholder="Tell us about your requirements (optional)" className={`${inputClass} resize-y`} />
              </label>

              <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#218c50] px-5 py-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#176e3d] hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#218c50] focus:ring-offset-2">
                <MessageCircle className="h-5 w-5" /> Request a Quote on WhatsApp <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-xs leading-5 text-gray-500">Your enquiry will open in WhatsApp with the details filled in. You can review and send the message there.</p>
            </form>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
