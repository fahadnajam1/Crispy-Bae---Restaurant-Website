import { Facebook, Instagram, Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="animate-fade-in-left">
            <h3 className="text-2xl font-bold text-orange-600 mb-4 animate-scale-in">Crispy Bae</h3>
            <p className="text-gray-400 mb-4">
              Multan's favorite spot for crispy chicken, juicy burgers, and bold flavors.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://facebook.com/crispybae.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 p-2 rounded-full hover:bg-orange-700 transition-all duration-200 hover:scale-110 animate-float"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/crispybae.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 p-2 rounded-full hover:bg-orange-700 transition-all duration-200 hover:scale-110 animate-float stagger-1"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div className="animate-fade-in-up stagger-2">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-gray-400 hover:text-orange-600 transition-colors duration-200 hover:translate-x-1 transform">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-400 hover:text-orange-600 transition-colors duration-200 hover:translate-x-1 transform">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="text-gray-400 hover:text-orange-600 transition-colors duration-200 hover:translate-x-1 transform">
                  Menu
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 hover:text-orange-600 transition-colors duration-200 hover:translate-x-1 transform">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-orange-600 transition-colors duration-200 hover:translate-x-1 transform">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-up stagger-4">
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-orange-600 mt-1 flex-shrink-0 animate-scale-in" />
                <div>
                  <a href="tel:+923100444223" className="text-gray-400 hover:text-orange-600 transition-colors duration-200">
                    +92-310-0444223
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Phone size={20} className="text-orange-600 mt-1 flex-shrink-0 animate-scale-in" />
                <div>
                  <a href="tel:+923090444223" className="text-gray-400 hover:text-orange-600 transition-colors duration-200">
                    +92-309-0444223
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-orange-600 mt-1 flex-shrink-0 animate-scale-in stagger-1" />
                <div className="text-gray-400">
                  <p>Opposite Mall Plaza, Cantt</p>
                  <p>Noon Chowk, Gulshan Market</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={20} className="text-orange-600 mt-1 flex-shrink-0 animate-scale-in stagger-2" />
                <div className="text-gray-400">
                  <p>Open Daily</p>
                  <p>5:00 PM - 3:00 AM</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="animate-fade-in-right">
            <h4 className="text-lg font-semibold mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Sunday</span>
              </li>
              <li className="flex justify-between">
                <span className="text-orange-600 font-semibold">5:00 PM - 3:00 AM</span>
              </li>
            </ul>
            <div className="mt-6 bg-orange-600 p-4 rounded-lg animate-pulse-glow">
              <p className="text-sm font-semibold">Ready to order?</p>
              <a
                href="tel:+923100444223"
                className="inline-block mt-2 bg-white text-orange-600 px-4 py-2 rounded font-semibold hover:bg-gray-100 transition-all duration-200 hover-lift"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center animate-fade-in-up">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Crispy Bae. All rights reserved. Made with love in Multan.
          </p>
        </div>
      </div>
    </footer>
  );
}
