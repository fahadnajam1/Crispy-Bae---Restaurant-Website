export default function Gallery() {
  const galleryImages = [
    {
      url: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Juicy chicken burger at Crispy Bae',
    },
    {
      url: 'https://images.pexels.com/photos/1633525/pexels-photo-1633525.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Loaded fries overflowing with cheese and toppings',
    },
    {
      url: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Delicious creamy Alfredo pasta',
    },
    {
      url: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Large Super Dooper Pizza with melted cheese',
    },
    {
      url: 'https://images.pexels.com/photos/2271107/pexels-photo-2271107.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Crispy chicken wings with dipping sauce',
    },
    {
      url: 'https://images.pexels.com/photos/1552635/pexels-photo-1552635.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Fresh beef burger with cheese and toppings',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 animate-fade-in-up">
            Food <span className="text-orange-600">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-orange-600 mx-auto mb-4 animate-scale-in stagger-1"></div>
          <p className="text-lg text-gray-600 animate-fade-in-up stagger-2">A taste of what awaits you</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer hover-lift animate-fade-in-up"
              style={{ paddingBottom: '75%', animationDelay: `${index * 0.15}s` }}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="text-white p-4 font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
