import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    review: 'Swagruha Interiors transformed our home into a beautiful sanctuary. Their attention to detail and creative approach exceeded our expectations!.',
    rating: 5
  },
  {
    name: 'Rajesh Kumar',
    review: 'Professional, responsive, and incredibly talented. The team at Swagruha made our renovation process smooth and stress-free.',
    rating: 5
  },
  {
    name: 'Anita Desai',
    review: 'Outstanding service and exceptional design quality. They truly understood our vision and brought it to life perfectly.',
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#003366] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#F7941D] font-semibold tracking-wider uppercase text-sm">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-white">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Stories of satisfaction and beautiful transformations from our happy clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-xl relative hover:-translate-y-2 transition-transform duration-300">
              <Quote className="absolute top-8 right-8 text-[#F7941D]/20 transform rotate-180" size={48} />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-[#F7941D] text-[#F7941D]" />
                ))}
              </div>

              <p className="text-gray-600 mb-8 italic leading-relaxed relative z-10">
                "{testimonial.review}"
              </p>

              <div className="border-t border-gray-100 pt-6">
                <p className="font-bold text-[#003366]">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
