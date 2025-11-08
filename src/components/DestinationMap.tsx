import React, { useState, useEffect, useRef } from 'react';

interface Destination {
  id: number;
  name: string;
  description: string;
  coordinates: { x: number; y: number };
  image: string;
}

const DestinationMap: React.FC = () => {
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const mapRef = useRef<HTMLDivElement>(null);

  const destinations: Destination[] = [
    {
      id: 1,
      name: "French Riviera",
      description: "Experience the glamour of Cannes, Monaco, and Saint-Tropez with crystal-clear waters and vibrant nightlife.",
      coordinates: { x: 48, y: 35 },
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80"
    },
    {
      id: 2,
      name: "Greek Islands",
      description: "Discover the beauty of Mykonos, Santorini, and Crete with their white-washed buildings and stunning sunsets.",
      coordinates: { x: 52, y: 32 },
      image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800&q=80"
    },
    {
      id: 3,
      name: "Amalfi Coast",
      description: "Sail along Italy's stunning coastline with picturesque towns like Positano and Ravello perched on cliffs.",
      coordinates: { x: 46, y: 36 },
      image: "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=800&q=80"
    },
    {
      id: 4,
      name: "Croatian Coast",
      description: "Explore the Adriatic with its emerald islands, historic cities like Dubrovnik, and crystal-clear waters.",
      coordinates: { x: 50, y: 28 },
      image: "https://images.unsplash.com/photo-1555993533-5e4c3e3b3c3b?w=800&q=80"
    },
    {
      id: 5,
      name: "Turkish Riviera",
      description: "Discover ancient ruins, turquoise waters, and charming coastal towns along Turkey's stunning Mediterranean coast.",
      coordinates: { x: 55, y: 33 },
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"
    }
  ];

  const handleDestinationClick = (destination: Destination) => {
    setSelectedDestination(destination);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDestination(null);
  };

  // Parallax effect for map container
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  // Calculate parallax effect for pins
  const pinSpeed = 0.15;
  const pinParallaxOffset = -(scrollY * pinSpeed * 0.1);

  return (
    <div 
      ref={mapRef}
      className="py-20 px-4 bg-navy-900 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Explore Destinations
          </h2>
          <p className="text-xl text-gold-400 max-w-2xl mx-auto">
            Discover our most popular yacht charter destinations
          </p>
        </div>
        
        {/* Map Container */}
        <div className="relative rounded-2xl overflow-hidden glass-effect-dark p-4 md:p-8 shadow-xl">
          <div className="relative w-full h-0 pb-[56.25%]"> {/* 16:9 Aspect Ratio */}
            <div className="absolute inset-0">
              {/* World Map SVG */}
              <svg 
                viewBox="0 0 100 50" 
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Simplified world map representation */}
                <path 
                  d="M10,25 Q20,20 30,25 T50,25 T70,30 T90,25" 
                  stroke="#475a72" 
                  strokeWidth="0.5" 
                  fill="none" 
                />
                <path 
                  d="M15,30 Q25,25 35,30 T55,30 T75,35 T95,30" 
                  stroke="#475a72" 
                  strokeWidth="0.5" 
                  fill="none" 
                />
                <path 
                  d="M5,20 Q15,15 25,20 T45,20 T65,25 T85,20" 
                  stroke="#475a72" 
                  strokeWidth="0.5" 
                  fill="none" 
                />
                
                {/* Continents */}
                <path 
                  d="M20,20 Q25,15 30,20 Q25,25 20,20 Z" 
                  fill="#172439" 
                  stroke="#475a72" 
                  strokeWidth="0.2"
                />
                <path 
                  d="M40,25 Q50,20 60,25 Q50,30 40,25 Z" 
                  fill="#172439" 
                  stroke="#475a72" 
                  strokeWidth="0.2"
                />
                <path 
                  d="M70,28 Q75,25 80,28 Q75,32 70,28 Z" 
                  fill="#172439" 
                  stroke="#475a72" 
                  strokeWidth="0.2"
                />
                
                {/* Destination Pins with Parallax */}
                {destinations.map((destination) => (
                  <g 
                    key={destination.id}
                    className="cursor-pointer transition-all duration-500 hover:scale-125"
                    onClick={() => handleDestinationClick(destination)}
                    style={{ transform: `translateY(${pinParallaxOffset}px)` }}
                  >
                    {/* Animated pulse effect */}
                    <circle 
                      cx={destination.coordinates.x} 
                      cy={destination.coordinates.y} 
                      r="2" 
                      fill="#f59e0b" 
                      className="opacity-30 animate-ping"
                      style={{ animationDuration: '2s' }}
                    />
                    {/* Main pin */}
                    <circle 
                      cx={destination.coordinates.x} 
                      cy={destination.coordinates.y} 
                      r="1.2" 
                      fill="#f59e0b" 
                      className="transition-all duration-300"
                    />
                    <circle 
                      cx={destination.coordinates.x} 
                      cy={destination.coordinates.y} 
                      r="0.6" 
                      fill="#000000" 
                    />
                    <circle 
                      cx={destination.coordinates.x} 
                      cy={destination.coordinates.y} 
                      r="0.3" 
                      fill="#f59e0b" 
                    />
                    <text 
                      x={destination.coordinates.x} 
                      y={destination.coordinates.y - 2} 
                      textAnchor="middle" 
                      fill="#f59e0b" 
                      fontSize="1.5"
                      className="font-bold pointer-events-none drop-shadow-lg"
                    >
                      {destination.name.split(' ')[0]}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      {/* Destination Modal */}
      {isModalOpen && selectedDestination && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <div 
            className="relative glass-effect-dark rounded-2xl max-w-2xl w-full overflow-hidden transform transition-all duration-500 scale-100 opacity-100 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-navy-800 text-gold-400 flex items-center justify-center hover:bg-navy-700 transition-colors shadow-lg focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
              aria-label="Close destination details"
            >
              ✕
            </button>
            
            <div className="relative h-64">
              <img 
                src={selectedDestination.image} 
                alt={selectedDestination.name}
                className="w-full h-full object-cover transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 to-transparent"></div>
              <div className="absolute bottom-4 left-6">
                <h3 id="modal-title" className="text-3xl font-bold text-white drop-shadow-lg">{selectedDestination.name}</h3>
              </div>
            </div>
            
            <div className="p-6">
              <p className="text-navy-200 text-lg mb-6">
                {selectedDestination.description}
              </p>
              
              <div className="flex flex-wrap gap-4">
                <button 
                  className="flex-1 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
                  aria-label={`Plan charter to ${selectedDestination.name}`}
                >
                  Plan Charter
                </button>
                <button 
                  onClick={closeModal}
                  className="flex-1 bg-transparent border-2 border-navy-700 hover:border-navy-600 text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-navy-400 focus:ring-opacity-50"
                  aria-label="Close destination details"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationMap;