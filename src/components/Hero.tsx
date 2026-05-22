import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50">
      <div className="absolute inset-0 bg-black opacity-20"></div>

      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundBlendMode: 'overlay'
        }}
      ></div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg animate-fade-in-up">
          Taste the Crisp at <span className="text-orange-400 animate-pulse-glow">Crispy Bae</span>
        </h1>
        <p className="text-xl md:text-2xl text-white mb-4 drop-shadow-lg animate-fade-in-up stagger-2">
          Multan's Favorite Burger Spot!
        </p>
        <p className="text-lg md:text-xl text-white mb-8 drop-shadow-lg animate-fade-in-up stagger-3">
          Located Opposite Mall Plaza, Cantt, Multan
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up stagger-4">
          <a
            href="#menu"
            className="bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-orange-700 transform hover:scale-105 transition-all duration-200 shadow-xl hover-lift hover-glow"
          >
            Order Now
          </a>
          <a
            href="#menu"
            className="bg-white text-orange-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-200 shadow-xl hover-lift"
          >
            View Menu
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-float">
        <a href="#about" className="block p-2 rounded-full hover:bg-white/10 transition-all duration-300">
          <ChevronDown size={40} className="text-white drop-shadow-lg" />
        </a>
      </div>
    </section>
  );
}
