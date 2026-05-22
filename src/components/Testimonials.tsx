import { Star, Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Aisha K.',
      review: 'Best burgers in Multan! The chicken is so crispy and juicy – my new favorite spot.',
      rating: 5,
    },
    {
      name: 'Ahmed R.',
      review: 'Love the loaded fries here. Great value and really tasty. Highly recommend Crispy Bae!',
      rating: 5,
    },
    {
      name: 'Sara M.',
      review: 'Friendly staff and fast service. The Super Dooper Pizza was cheesy and delicious!',
      rating: 5,
    },
    {
      name: 'Hassan A.',
      review: 'The Red Bae Burger is incredible! Perfect spice level and so much flavor. Will be back soon!',
      rating: 5,
    },
    {
      name: 'Fatima N.',
      review: 'Amazing pasta dishes! The Alfredo Pasta was creamy perfection. Great portions too.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            What Our <span className="text-orange-600">Customers Say</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-4 animate-scale-in stagger-1"></div>
          <p className="text-lg text-gray-600 animate-fade-in-up stagger-2">Don't just take our word for it</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 hover-lift animate-slide-in-up relative"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="absolute top-4 right-4 text-orange-200 animate-float">
                <Quote size={48} />
              </div>

              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={20} className="text-yellow-400 fill-current animate-scale-in" style={{ animationDelay: `${(index * 0.2) + (i * 0.1)}s` }} />
                ))}
              </div>

              <p className="text-gray-700 mb-6 leading-relaxed italic">
                "{testimonial.review}"
              </p>

              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center animate-scale-in" style={{ animationDelay: `${(index * 0.2) + 0.5}s` }}>
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
