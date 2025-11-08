import { useState } from 'react';

const Features = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const features = [
    {
      title: "Luxury Fleet",
      description: "Our modern fleet of luxury yachts is equipped with the latest amenities for your comfort.",
      icon: "⛵"
    },
    {
      title: "Professional Crew",
      description: "Experienced captains and crew ensure your safety and comfort throughout your journey.",
      icon: "👨‍✈️"
    },
    {
      title: "Custom Itineraries",
      description: "Personalized routes and experiences tailored to your preferences and desires.",
      icon: "🗺️"
    }
  ];
  
  return (
    <div className="py-20 px-4 bg-navy-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Unforgettable Experiences
          </h2>
          <p className="text-xl text-gold-400 max-w-2xl mx-auto">
            Discover the luxury and comfort of our premium yacht charters
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="glass-effect-dark rounded-2xl p-8 text-center transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-gold-500/20"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transform: hoveredIndex === index ? 'scale(1.05)' : 'scale(1)',
                boxShadow: hoveredIndex === index ? '0 20px 25px -5px rgba(245, 158, 11, 0.2), 0 10px 10px -5px rgba(245, 158, 11, 0.1)' : 'none'
              }}
            >
              <div className="text-5xl mb-6 transition-transform duration-300" style={{
                transform: hoveredIndex === index ? 'scale(1.2)' : 'scale(1)'
              }}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-navy-200">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;