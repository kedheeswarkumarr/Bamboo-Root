import { RotateCcw, ShieldCheck, MessageCircle } from 'lucide-react';
import Reveal from '@/components/Reveal';

export default function ReturnsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up" delay={0}>
        <div className="text-center">
          <RotateCcw className="mx-auto h-10 w-10 text-[#2d5f3f]" />
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1d4530]">Returns & Support</h1>
          <p className="mt-3 text-gray-500">We want your Bamboo Root experience to feel right.</p>
        </div>
      </Reveal>
      <div className="mt-10 space-y-6">
        <Reveal direction="up" delay={0.1}>
          <div className="card p-6">
            <h2 className="font-serif text-xl font-semibold">7-day return window</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">If your order arrives damaged, incorrect, or has a quality issue, contact us within 7 days of delivery with your order number and photos. We'll review the request and guide you through the next step.</p>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal direction="up" delay={0.2}>
            <div className="card p-6">
              <ShieldCheck className="h-7 w-7 text-[#2d5f3f]" />
              <h2 className="mt-4 font-serif text-xl font-semibold">What qualifies</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">Unused products in their original packaging, damaged deliveries, or items that do not match your order can be reviewed for replacement or refund.</p>
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.3}>
            <div className="card p-6">
              <MessageCircle className="h-7 w-7 text-[#2d5f3f]" />
              <h2 className="mt-4 font-serif text-xl font-semibold">Need help?</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">Use the Contact Us page and include your order number. Our support team will reply with the available resolution.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
