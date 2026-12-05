import Reveal from '@/components/Reveal';

const faqs = [
  { q: 'How long does a bamboo toothbrush last?', a: 'Replace your toothbrush every 2–3 months, or sooner if the bristles become worn.' },
  { q: 'Are the bristles biodegradable?', a: 'The bamboo handle is biodegradable. Please remove the bristles according to your local waste rules because bristle materials can vary.' },
  { q: 'Can I pay with UPI?', a: 'Yes. Select UPI at checkout, scan the displayed business QR code, complete payment in your UPI app, and enter the payment reference before submitting the order.' },
  { q: 'How do I track my order?', a: 'Open Track Order and enter the order number and email used during checkout.' },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Reveal direction="up" delay={0}>
        <div className="text-center">
          <h1 className="font-serif text-4xl font-semibold text-[#1d4530]">Frequently Asked Questions</h1>
          <p className="mt-3 text-gray-500">Everything you need to know about Bamboo Root.</p>
        </div>
      </Reveal>
      <Reveal direction="up" delay={0.1}>
        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => (
            <details key={faq.q} className="card group p-5" style={{ transitionDelay: `${index * 0.1}s` }}>
              <summary className="cursor-pointer font-serif text-lg font-semibold text-gray-800">{faq.q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.a}</p>
            </details>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
