import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Rajesh Kumar",
    role: "Homeowner, Mumbai",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    text: "The installation team was very professional. They hid all the wires perfectly and the night vision quality is amazing. Highly recommended!"
  },
  {
    name: "Priya Sharma",
    role: "Cafe Owner, Delhi",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    text: "I can monitor my staff and cash counter from my home. The mobile app is very fast and easy to use. Best investment for my business."
  },
  {
    name: "Amit Patel",
    role: "Warehouse Manager",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    text: "We needed a complex setup for our factory. SecureEye provided a custom solution with 32 cameras. Their after-sales support is excellent."
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Trusted by 500+ Clients</h2>
          <p className="text-slate-600">Don't just take our word for it. Here is what our customers say.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 relative">
              <Quote className="absolute top-8 right-8 text-blue-100 w-12 h-12" />
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-slate-700 mb-6 relative z-10">"{review.text}"</p>
              <div className="flex items-center gap-4">
                <img src={review.image} alt={review.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-slate-900">{review.name}</h4>
                  <p className="text-sm text-slate-500">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}