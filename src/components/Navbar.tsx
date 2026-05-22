import { Phone } from 'lucide-react';
import { useState, useEffect } from 'react';
import logo from '../public/image-removebg-preview.png';

// ... other code remains unchanged

            <div className="w-[4rem] h-[4rem]">
              <img src={logo} alt="" />
            </div>

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Menu', href: '#menu' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Location', href: '#location' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);

      // Update active section based on scroll position
      const sections = navLinks.map(link => link.href.substring(1));
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const nav = document.querySelector('nav');
      if (nav && !nav.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-orange-100'
        : 'bg-white/90 backdrop-blur-sm shadow-md'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 flex items-center space-x-0.5">
            <div className="w-[4rem] h-[4rem]">
              <img src={logo} alt="Crispy Bae Logo" />
            </div>
            <h1 className="text-2xl font-bold text-orange-600 animate-scale-in">Crispy Bae</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`relative px-4 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105 ${
                  activeSection === link.href.substring(1)
                    ? 'text-orange-600 bg-orange-50 shadow-sm'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50/50'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {link.name}
                {activeSection === link.href.substring(1) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-orange-600 rounded-full animate-scale-in"></div>
                )}
              </a>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Phone Button */}
            <a
              href="tel:+923100444223"
              className="flex items-center space-x-2 text-gray-700 hover:text-orange-600 transition-all duration-200 hover:scale-105"
            >
              <Phone size={18} />
              <span className="hidden lg:inline font-medium">+92-310-0444223</span>
            </a>

            {/* Order Now Button */}
            <a
              href="#menu"
              className="bg-orange-600 text-white px-6 py-2.5 rounded-full hover:bg-orange-700 transition-all duration-300 font-semibold hover-lift hover-glow animate-pulse-glow shadow-lg hover:shadow-xl"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="relative p-2 text-gray-700 hover:text-orange-600 transition-all duration-200 hover:scale-110 rounded-lg hover:bg-orange-50"
            >
              <div className="w-6 h-6 relative">
                <span className={`absolute left-0 top-1/2 transform -translate-y-1/2 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isOpen ? 'rotate-45' : '-translate-y-2'
                }`}></span>
                <span className={`absolute left-0 top-1/2 transform -translate-y-1/2 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`absolute left-0 top-1/2 transform -translate-y-1/2 w-6 h-0.5 bg-current transition-all duration-300 ${
                  isOpen ? '-rotate-45' : 'translate-y-2'
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden transition-all duration-300 overflow-hidden ${
        isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="bg-white/95 backdrop-blur-md border-t border-orange-100 px-4 py-4 space-y-2">
          {/* Mobile Navigation Links */}
          <div className="space-y-1">
            {navLinks.map((link, index) => (
              <a
                key={link.name}
                href={link.href}
                className={`block px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeSection === link.href.substring(1)
                    ? 'text-orange-600 bg-orange-100 shadow-sm'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-orange-50'
                }`}
                onClick={() => setIsOpen(false)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="flex items-center justify-between">
                  <span>{link.name}</span>
                  {activeSection === link.href.substring(1) && (
                    <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                  )}
                </div>
              </a>
            ))}
          </div>

          {/* Mobile Action Buttons */}
          <div className="border-t border-orange-100 pt-4 space-y-3">
            <a
              href="tel:+923100444223"
              className="flex items-center space-x-3 w-full p-3 text-gray-700 hover:text-orange-600 hover:bg-orange-50 rounded-lg transition-all duration-200"
              onClick={() => setIsOpen(false)}
            >
              <Phone size={20} />
              <span className="font-medium">+92-310-0444223</span>
            </a>

            <a
              href="#menu"
              className="block w-full bg-orange-600 text-white py-3 px-4 rounded-lg hover:bg-orange-700 transition-all duration-200 text-center font-semibold hover-lift shadow-lg"
              onClick={() => setIsOpen(false)}
            >
              Order Now
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
