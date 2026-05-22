import { Heart, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            About <span className="text-orange-600">Crispy Bae</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto animate-scale-in stagger-1"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in-left">
            <p className="text-lg text-gray-700 leading-relaxed">
              At Crispy Bae, we're passionate about crafting the crispiest fried chicken and juiciest burgers in Multan. Founded by local food lovers, we blend bold flavors with high-quality ingredients to create meals that make your heart (and stomach) happy.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Whether you're here for our signature Zinger burgers, cheesy fries, or pizza specialties, our goal is to serve every customer a little bit of comfort and a lot of taste!
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              We believe in using only the freshest ingredients, creating bold flavors that stand out, and providing a warm, welcoming atmosphere for every guest who walks through our doors.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 animate-fade-in-right">
            <div className="bg-orange-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover-lift animate-slide-in-up">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-600 p-3 rounded-full animate-scale-in">
                  <Heart className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Fresh Ingredients</h3>
                  <p className="text-gray-600">We source the finest ingredients to ensure every bite is packed with flavor and quality.</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover-lift animate-slide-in-up stagger-2">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-600 p-3 rounded-full animate-scale-in stagger-1">
                  <Award className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Bold Flavors</h3>
                  <p className="text-gray-600">Our secret recipes and unique combinations create unforgettable taste experiences.</p>
                </div>
              </div>
            </div>

            <div className="bg-orange-50 p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover-lift animate-slide-in-up stagger-4">
              <div className="flex items-start space-x-4">
                <div className="bg-orange-600 p-3 rounded-full animate-scale-in stagger-2">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Local Favorites</h3>
                  <p className="text-gray-600">Proudly serving Multan with dishes that have become community favorites.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
