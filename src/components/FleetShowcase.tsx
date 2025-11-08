import React, { useState, useEffect, useRef } from 'react';

interface Yacht {
  id: number;
  name: string;
  description: string;
  length: string;
  guests: number;
  crew: number;
  price: string;
  image: string;
}

const FleetShowcase: React.FC = () => {
  const [yachts] = useState<Yacht[]>([
    {
      id: 1,
      name: "Azure Dream",
      description: "Luxury motor yacht with panoramic windows and modern amenities",
      length: "32m",
      guests: 10,
      crew: 5,
      price: "€25,000/week",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
    },
    {
      id: 2,
      name: "Ocean Majesty",
      description: "Classic sailing yacht with elegant interiors and spacious decks",
      length: "28m",
      guests: 8,
      crew: 4,
      price: "€18,000/week",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
    },
    {
      id: 3,
      name: "Golden Horizon",
      description: "Modern explorer yacht with advanced stabilization technology",
      length: "42m",
      guests: 12,
      crew: 7,
      price: "€45,000/week",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    },
    {
      id: 4,
      name: "Serenity Bay",
      description: "Luxury catamaran perfect for families and water sports",
      length: "24m",
      guests: 6,
      crew: 3,
      price: "€15,000/week",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&q=80"
    },
    {
      id: 5,
      name: "Royal Escape",
      description: "Flagship yacht with helicopter pad and underwater observation deck",
      length: "50m",
      guests: 16,
      crew: 12,
      price: "€75,000/week",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    },
    {
      id: 6,
      name: "Mediterranean Breeze",
      description: "Elegant sailing yacht with classic design and modern comfort",
      length: "36m",
      guests: 10,
      crew: 6,
      price: "€32,000/week",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
    }
  ]);

  // Parallax effect for fleet cards
  const [scrollY, setScrollY] = useState(0);
  const fleetRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  return (
    <div 
      ref={fleetRef}
      className="py-20 px-4 bg-navy-900 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Luxury Fleet
          </h2>
          <p className="text-xl text-gold-400 max-w-2xl mx-auto">
            Discover our exclusive collection of world-class yachts
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {yachts.map((yacht, index) => {
            // Calculate parallax effect based on card position
            const cardSpeed = 0.1 * (index % 3 + 1); // Different speed for each column
            const parallaxOffset = -(scrollY * cardSpeed * 0.1);
            
            return (
              <div 
                key={yacht.id}
                className="relative rounded-2xl overflow-hidden h-full group transition-all duration-500 hover:scale-[1.02] transform-gpu"
                style={{ transform: `translateY(${parallaxOffset}px)` }}
              >
                {/* Yacht Image with 3D effect */}
                <div className="relative h-64 overflow-hidden rounded-t-2xl">
                  <div className="absolute inset-0 z-10 transition-all duration-500 group-hover:bg-gradient-to-t group-hover:from-navy-900/40 group-hover:to-transparent"></div>
                  <img 
                    src={yacht.image} 
                    alt={yacht.name}
                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
                </div>
                
                {/* Yacht Details with glassmorphism */}
                <div className="glass-effect-dark rounded-b-2xl p-6 backdrop-blur-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{yacht.name}</h3>
                      <p className="text-navy-200 mt-1">{yacht.description}</p>
                    </div>
                    <div className="text-gold-400 font-bold text-xl">{yacht.price}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-navy-700 my-4">
                    <div className="text-center">
                      <div className="text-gold-400 font-bold">{yacht.length}</div>
                      <div className="text-navy-300 text-sm">Length</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gold-400 font-bold">{yacht.guests}</div>
                      <div className="text-navy-300 text-sm">Guests</div>
                    </div>
                    <div className="text-center">
                      <div className="text-gold-400 font-bold">{yacht.crew}</div>
                      <div className="text-navy-300 text-sm">Crew</div>
                    </div>
                  </div>
                  
                  <button 
                    className="w-full bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-4 rounded-lg text-lg transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
                    aria-label={`View details for ${yacht.name}`}
                  >
                    View Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FleetShowcase;