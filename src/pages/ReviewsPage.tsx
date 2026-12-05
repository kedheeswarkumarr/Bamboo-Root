import { Link } from 'react-router-dom';
import { MessageSquareQuote, Star, Leaf, ArrowRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const reviews = [
  { name: 'Priya S.', city: 'Bengaluru', title: 'Soft and comfortable', text: 'The bristles are gentle on my gums, and the bamboo handle feels smooth. I am happy to have a plastic-free option in my daily routine.' },
  { name: 'Rahul M.', city: 'Mumbai', title: 'Perfect family choice', text: 'The family pack is excellent value. Everyone at home has their own brush, and the quality is much better than I expected.' },
  { name: 'Ananya K.', city: 'Delhi', title: 'A thoughtful switch', text: 'I bought Bamboo Root because of the sustainability mission and stayed for the quality. The packaging was simple, neat, and plastic-free.' },
  { name: 'Vikram R.', city: 'Hyderabad', title: 'Fast delivery', text: 'My order arrived quickly and the toothbrush is comfortable to use. The order updates made the experience feel reliable.' },
  { name: 'Meera P.', city: 'Chennai', title: 'Good for everyday use', text: 'The kids brush is a nice size for small hands. My daughter enjoys using it, which makes the switch away from plastic easier.' },
  { name: 'Arjun N.', city: 'Pune', title: 'Feels genuinely natural', text: 'Bamboo Root makes a small everyday product feel more meaningful. I have already recommended it to friends.' },
  { name: 'Kavya R.', city: 'Kochi', title: 'Beautiful packaging', text: 'Everything arrived neatly packed without unnecessary plastic. The brush looks lovely in our bathroom.' },
  { name: 'Suresh T.', city: 'Jaipur', title: 'A simple daily change', text: 'It works just like my old toothbrush, but the handle feels much nicer and the choice feels better.' },
  { name: 'Nisha B.', city: 'Kolkata', title: 'Gentle on sensitive gums', text: 'The soft bristles are exactly what I needed. Brushing feels comfortable and my gums do not feel irritated.' },
  { name: 'Aditya P.', city: 'Ahmedabad', title: 'Great first experience', text: 'Ordering was easy, delivery was smooth, and the product quality made a very good first impression.' },
  { name: 'Ritu J.', city: 'Lucknow', title: 'The whole family likes them', text: 'We ordered a family pack and everyone found the handles comfortable. It is an easy sustainable habit to keep.' },
  { name: 'Manoj D.', city: 'Indore', title: 'Strong bamboo handle', text: 'The handle feels sturdy and well finished. It has held up very well through daily use.' },
  { name: 'Isha M.', city: 'Noida', title: 'A mindful bathroom swap', text: 'I love replacing small plastic items with better alternatives. This brush makes the change feel simple.' },
  { name: 'Farhan A.', city: 'Bhopal', title: 'Worth recommending', text: 'Good quality, a comfortable grip, and quick support when I had a question about care.' },
  { name: 'Sneha V.', city: 'Surat', title: 'Comfortable grip', text: 'The handle has a natural feel and is easy to hold. The brush is gentle but still leaves my teeth feeling clean.' },
  { name: 'Kiran G.', city: 'Visakhapatnam', title: 'Lovely natural finish', text: 'The finish is smooth and the simple design is beautiful. It feels like a considered product.' },
  { name: 'Pooja C.', city: 'Nagpur', title: 'Easy choice for children', text: 'My son likes the size and I like that the packaging is simple. It helped make brushing more enjoyable.' },
  { name: 'Dev S.', city: 'Gurugram', title: 'Clean and minimal', text: 'The design is minimal, the brush is comfortable, and the overall experience feels premium.' },
  { name: 'Aditi L.', city: 'Mysuru', title: 'A better morning routine', text: 'Using bamboo makes an ordinary morning habit feel a little more connected to nature.' },
  { name: 'Rohan E.', city: 'Patna', title: 'Helpful order updates', text: 'I appreciated the clear delivery updates. The product arrived safely and matched the description.' },
  { name: 'Swati H.', city: 'Thiruvananthapuram', title: 'Soft but effective', text: 'The bristles feel soft without making brushing feel incomplete. A very pleasant everyday brush.' },
  { name: 'Naveen W.', city: 'Coimbatore', title: 'Good value pack', text: 'The multi-pack is practical for the family and the quality is consistent across every brush.' },
  { name: 'Tanvi S.', city: 'Amritsar', title: 'Plastic-free feels good', text: 'I was looking for a simple way to reduce bathroom plastic and this was an easy place to start.' },
  { name: 'Gaurav Y.', city: 'Ranchi', title: 'Smooth finish', text: 'There are no rough edges and the handle is comfortable from the first use. Nicely made.' },
  { name: 'Lata F.', city: 'Nashik', title: 'A thoughtful gift', text: 'I gifted the set to my sister and she loved the natural look and the sustainability story.' },
  { name: 'Harish K.', city: 'Vadodara', title: 'Reliable quality', text: 'The brush feels dependable and the checkout process was straightforward. I will order again.' },
  { name: 'Neha T.', city: 'Bhubaneswar', title: 'Fresh and natural', text: 'The packaging arrived clean and fresh, and the brush has a comfortable shape for daily use.' },
  { name: 'Yash P.', city: 'Chandigarh', title: 'Good for conscious shoppers', text: 'It is reassuring to see a brand make sustainable choices without compromising on the basics.' },
  { name: 'Divya A.', city: 'Madurai', title: 'My favourite small swap', text: 'This is one of the easiest changes I have made at home. The product looks and feels great.' },
  { name: 'Aman Z.', city: 'Kanpur', title: 'Comfortable from day one', text: 'No adjustment period was needed. The brush feels natural and cleans well.' },
  { name: 'Shruti I.', city: 'Siliguri', title: 'Beautiful and practical', text: 'I like that it is attractive enough to leave out and practical enough for the whole family.' },
  { name: 'Vivek O.', city: 'Rajkot', title: 'A brand with purpose', text: 'The product quality and the environmental mission work well together. Bamboo Root has earned my trust.' },
];

export default function ReviewsPage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-[#f5f0e6] to-[#e8f0e8] py-16">
        <Reveal direction="up" className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2d5f3f]"><MessageSquareQuote className="h-8 w-8 text-white" /></div>
          <h1 className="mt-6 font-serif text-4xl font-semibold text-[#1d4530] sm:text-5xl">Customer Reviews</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">Real experiences from people choosing a cleaner, more natural brushing routine.</p>
          <div className="mt-6 flex items-center justify-center gap-2 text-[#d4a574]"><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><Star className="h-5 w-5 fill-current" /><span className="ml-1 text-sm font-medium text-gray-600">32 customer stories</span></div>
        </Reveal>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <Reveal key={`${review.name}-${review.city}`} direction="up" delay={index * 0.05}>
              <article className="card flex flex-col p-6">
                <div className="flex gap-1 text-[#d4a574]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}</div>
                <h2 className="mt-4 font-serif text-xl font-semibold text-gray-800">{review.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">“{review.text}”</p>
                <div className="mt-5 flex items-center gap-3 border-t border-gray-100 pt-4"><div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f0e6]"><Leaf className="h-5 w-5 text-[#2d5f3f]" /></div><div><p className="text-sm font-semibold text-gray-800">{review.name}</p><p className="text-xs text-gray-500">{review.city}</p></div></div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-[#2d5f3f] py-14 text-center"><Reveal direction="up" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8"><h2 className="font-serif text-3xl font-semibold text-white">Ready to try a better brush?</h2><p className="mt-3 text-[#c8dfcf]">Make a simple switch for your smile and the planet.</p><Link to="/shop" className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-medium text-[#2d5f3f] transition hover:bg-[#f5f0e6]">Shop Products <ArrowRight className="h-5 w-5" /></Link></Reveal></section>
    </div>
  );
}
