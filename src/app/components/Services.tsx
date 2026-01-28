import { Sofa, Hammer, Lightbulb, PaintBucket, Ruler, Package } from 'lucide-react';

const services = [
  {
    icon: Sofa,
    title: 'Residential Design',
    description: 'Complete home interior solutions from concept to execution.'
  },
  {
    icon: Hammer,
    title: 'Renovation',
    description: 'Transform your existing space with our expert renovation services.'
  },
  {
    icon: Lightbulb,
    title: 'Lighting Design',
    description: 'Create the perfect ambiance with our strategic lighting solutions.'
  },
  {
    icon: PaintBucket,
    title: 'Color Consultation',
    description: 'Professional guidance to choose the perfect color palette.'
  },
  {
    icon: Ruler,
    title: 'Space Planning',
    description: 'Optimize your space for maximum functionality and beauty.'
  },
  {
    icon: Package,
    title: 'Furniture Selection',
    description: 'Curated furniture pieces that complement your design theme.'
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <span className="text-[#F7941D] font-semibold tracking-wider uppercase text-sm">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-[#003366]">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive interior design solutions tailored to your unique lifestyle and needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:-translate-y-2"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[#003366]/5 rounded-2xl mb-6 group-hover:bg-[#003366] transition-colors duration-300">
                  <Icon className="text-[#003366] group-hover:text-white transition-colors duration-300" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-[#003366]">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
