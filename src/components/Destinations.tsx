import { useState } from 'react';

const Destinations = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const destinations = [
    {
      name: "French Riviera",
      description: "Experience the glamour of Cannes, Monaco, and Saint-Tropez",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80"
    },
    {
      name: "Greek Islands",
      description: "Discover the beauty of Mykonos, Santorini, and Crete",
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80"
    },
    {
      name: "Amalfi Coast",
      description: "Sail along Italy's stunning coastline with picturesque towns",
      image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80"
    }
  ];
  
  return (
    <div className="py-20 px-4 bg-navy-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Popular Destinations
          </h2>
          <p className="text-xl text-gold-400 max-w-2xl mx-auto">
            Explore the most breathtaking locations in the Mediterranean
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <div 
              key={index} 
              className="relative rounded-2xl overflow-hidden h-96 group transition-all duration-300 transform hover:-translate-y-2"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700"
                style={{ 
                  backgroundImage: `url(${destination.image})`,
                  transform: hoveredIndex === index ? 'scale(1.1)' : 'scale(1)'
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent transition-opacity duration-300"
                style={{
                  opacity: hoveredIndex === index ? 0.7 : 0.9
                }}
              ></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2 transition-colors duration-300"
                  style={{
                    color: hoveredIndex === index ? '#fbbf24' : 'white'
                  }}
                >
                  {destination.name}
                </h3>
                <p className="text-navy-200">{destination.description}</p>
                <button 
                  className="mt-4 text-gold-400 font-semibold hover:text-gold-300 transition-all duration-300 transform hover:translate-x-1 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 rounded px-2 py-1"
                  aria-label={`Explore ${destination.name}`}
                >
                  Explore →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Destinations;