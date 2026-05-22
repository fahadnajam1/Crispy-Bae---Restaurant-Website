import { Phone, Clock, MapPin, Facebook, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Get In <span className="text-orange-600">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-4 animate-scale-in stagger-1"></div>
          <p className="text-lg text-gray-600 animate-fade-in-up stagger-2">Come visit us or call to order!</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-orange-50 to-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-left">
            <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in">
              <Phone className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Phone</h3>
            <a href="tel:+923100444223" className="text-gray-600 hover:text-orange-600 text-lg transition-colors duration-200">
              +92-310-0444223
            </a>
            <br />
            <a href="tel:+923090444223" className="text-gray-600 hover:text-orange-600 text-lg transition-colors duration-200">
              +92-309-0444223
            </a>
            <p className="text-sm text-gray-500 mt-2">For orders & inquiries</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up stagger-2">
            <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in stagger-1">
              <Clock className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Hours</h3>
            <p className="text-gray-600 text-lg font-semibold">Open Daily</p>
            <p className="text-gray-600">5:00 PM - 3:00 AM</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-up stagger-4">
            <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in stagger-2">
              <MapPin className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Location</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Opposite Mall Plaza<br />
              Cantt, Multan
            </p>
            <p className="text-gray-600 text-sm mt-2 leading-relaxed">
              Noon Chowk<br />
              Gulshan Market, Multan
            </p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-white rounded-lg shadow-lg p-8 text-center hover:shadow-xl transition-all duration-300 hover-lift animate-fade-in-right">
            <div className="bg-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 animate-scale-in stagger-3">
              <Instagram className="text-white" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-3">Social</h3>
            <div className="flex justify-center space-x-4 mt-4">
              <a
                href="https://facebook.com/crispybae.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 p-3 rounded-full hover:bg-orange-700 transition-all duration-200 hover:scale-110 animate-float"
              >
                <Facebook className="text-white" size={20} />
              </a>
              <a
                href="https://instagram.com/crispybae.pk"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-600 p-3 rounded-full hover:bg-orange-700 transition-all duration-200 hover:scale-110 animate-float stagger-1"
              >
                <Instagram className="text-white" size={20} />
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">@crispybae.pk</p>
          </div>
        </div>
      </div>
    </section>
  );
}
