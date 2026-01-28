import { ArrowRight, ChevronDown } from 'lucide-react';
import heroBg from '../../assets/hero.avif';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Modern Interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#003366]/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#003366] via-transparent to-transparent opacity-90"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight animate-fade-in-up animation-delay-100">
          Crafting Spaces That <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F7941D] to-[#f9b158]">Inspire</span>
        </h1>

        <p className="text-xl md:text-2xl mb-10 text-gray-200 max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
          Transform your home into a masterpiece with Swagruha Interiors. We blend aesthetics with functionality to create living environments that reflect your unique personality.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up animation-delay-300">
          <button
            onClick={scrollToContact}
            className="group relative inline-flex items-center gap-2 bg-[#F7941D] hover:bg-[#e6820a] text-white px-8 py-4 rounded-full transition-all duration-300 text-lg font-medium shadow-[0_0_20px_rgba(247,148,29,0.5)] hover:shadow-[0_0_30px_rgba(247,148,29,0.7)] hover:-translate-y-1"
          >
            Contact Us
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full transition-all duration-300 text-lg font-medium hover:-translate-y-1"
          >
            View Portfolio
          </button>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer group" onClick={scrollToAbout}>
        <div className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20 transition-colors">
          <ChevronDown size={24} className="text-white/80" />
        </div>
      </div>
    </section>
  );
}
