import { Truck, MapPin, Clock, PackageCheck } from 'lucide-react';
import Reveal from '@/components/Reveal';

const cards = [
  { icon: MapPin, title: 'Where we deliver', text: 'We currently deliver to serviceable pin codes across India. Your exact delivery availability is checked during checkout.' },
  { icon: Clock, title: 'Delivery timelines', text: 'Orders are usually dispatched within 1–2 business days and delivered in approximately 3–7 business days, depending on location.' },
  { icon: PackageCheck, title: 'Shipping charges', text: 'Free shipping is available on orders above ₹499. Any applicable charge is shown before you place the order.' },
  { icon: Truck, title: 'Order updates', text: 'Use your order number and checkout email on the Track Order page to view the latest status.' },
];

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up">
        <div className="text-center">
          <Truck className="mx-auto h-10 w-10 text-[#2d5f3f]" />
          <h1 className="mt-4 font-serif text-4xl font-semibold text-[#1d4530]">Shipping & Delivery</h1>
          <p className="mt-3 text-gray-500">Simple, dependable delivery across India.</p>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {cards.map((card, i) => (
          <Reveal key={card.title} direction="up" delay={i * 0.1}>
            <div className="card group p-6 transition-all duration-300 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f0e6] transition-transform duration-300 group-hover:scale-110">
                <card.icon className="h-7 w-7 text-[#2d5f3f]" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{card.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
