import { Instagram, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../../assets/logo.svg';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#003366] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <img src={logo} alt="Swagruha" className="h-24 w-auto object-contain" />
            </div>
            <p className="text-gray-300 leading-relaxed">
              Creating beautiful living solutions that transform spaces into dream homes.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/swagruhainteriors?igsh=am55MnFmc2E0ZHZ0" className="text-white hover:text-[#F7941D] transition-colors"><Instagram size={30} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-6 border-b border-[#F7941D] inline-block pb-2">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About', 'Services', 'Portfolio', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-300 hover:text-[#F7941D] transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D]"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold mb-6 border-b border-[#F7941D] inline-block pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin size={20} className="text-[#F7941D] flex-shrink-0 mt-1" />
                <span>Shed No. 5, Plot No. 288/2, Muthanallur Cross, Dommasandra, Bengaluru, Karnataka 562125</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone size={20} className="text-[#F7941D] flex-shrink-0" />
                <span>+91 86181 54903</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Mail size={20} className="text-[#F7941D] flex-shrink-0" />
                <span>sgiinteriors2025@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div>
            <h3 className="text-xl font-semibold mb-6 border-b border-[#F7941D] inline-block pb-2">Working Hours</h3>
            <ul className="space-y-3 text-gray-300">
              <li className="flex justify-between">
                <span>Mon - Sat:</span>
                <span className="font-medium">9:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="font-medium">10:00 AM - 1:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-400 gap-4">
          <p>&copy; {currentYear} Swagruha Interiors. All rights reserved.</p>
          <p>Developed by <a href="https://ducbotinnovations.com" className='text-white hover:text-[#F7941D]' target="_blank" rel="noopener noreferrer">Ducbot</a></p>
        </div>
      </div>
    </footer>
  );
}
