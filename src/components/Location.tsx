import { MapPin, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section id="location" className="py-20 bg-gradient-to-br from-orange-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Find <span className="text-orange-600">Us</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-4 animate-scale-in stagger-1"></div>
          <p className="text-lg text-gray-600 animate-fade-in-up stagger-2">Visit us at our locations</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div className="space-y-6 animate-fade-in-left">
            <div className="bg-white rounded-lg shadow-lg p-8 hover-lift animate-slide-in-up">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-orange-600 p-3 rounded-full flex-shrink-0 animate-scale-in">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Main Branch - Cantt</h3>
                  <p className="text-gray-600 text-lg">Opposite Mall Plaza, Cantt, Multan</p>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Opposite+Mall+Plaza+Cantt+Multan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-all duration-200 font-medium hover-lift"
              >
                <Navigation size={20} />
                <span>Get Directions</span>
              </a>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8 hover-lift animate-slide-in-up stagger-2">
              <div className="flex items-start space-x-4 mb-6">
                <div className="bg-orange-600 p-3 rounded-full flex-shrink-0 animate-scale-in stagger-1">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">Gulshan Market Branch</h3>
                  <p className="text-gray-600 text-lg">Noon Chowk, Gulshan Market, Multan</p>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Noon+Chowk+Gulshan+Market+Multan"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-all duration-200 font-medium hover-lift"
              >
                <Navigation size={20} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full animate-fade-in-right">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3455.123456789!2d71.4786!3d30.1889!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDExJzIwLjAiTiA3McKwMjgnNDMuMCJF!5e0!3m2!1sen!2s!4v1234567890"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[500px] animate-scale-in stagger-2"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
