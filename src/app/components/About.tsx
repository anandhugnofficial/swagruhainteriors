import { Award, Users, Home, CheckCircle2 } from 'lucide-react';
import aboutImg from '../../assets/about.avif';

export function About() {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-72 h-72 bg-[#F7941D]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
            <div className="absolute -bottom-4 -right-4 w-72 h-72 bg-[#003366]/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={aboutImg}
                alt="Interior Design Process"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Stats Card */}
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="bg-[#F7941D]/10 p-3 rounded-full">
                  <Award className="text-[#F7941D]" size={32} />
                </div>
                <div>
                  <p className="text-3xl font-bold text-[#003366]">10+</p>
                  <p className="text-sm text-gray-600 font-medium">Years Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Side */}
          <div>
            <span className="text-[#F7941D] font-semibold tracking-wider uppercase text-sm">About Us</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6 text-[#003366]">
              We Create Schemes That Make You Happy
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              At Swagruha Interiors, we believe that your home should be a reflection of who you are. We are passionate about creating beautiful, functional spaces that enhance your daily living experience.
            </p>

            <div className="space-y-4 mb-8">
              {[
                "Personalized Design Approach",
                "Expert Space Planning",
                "Quality Materials & Finishes",
                "Timely Project Completion"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-[#F7941D]" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div className="flex items-start gap-4">
                <div className="bg-[#003366]/5 p-3 rounded-lg">
                  <Users className="text-[#003366]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#003366] text-lg">Expert Team</h4>
                  <p className="text-sm text-gray-500">Professional designers dedicated to your vision</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-[#003366]/5 p-3 rounded-lg">
                  <Home className="text-[#003366]" size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#003366] text-lg">Custom Solutions</h4>
                  <p className="text-sm text-gray-500">Tailored designs that match your lifestyle</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
