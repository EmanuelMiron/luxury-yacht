import { useState } from 'react';

const Footer = () => {
  const [hoveredSocial, setHoveredSocial] = useState<number | null>(null);
  const [hoveredDestination, setHoveredDestination] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  
  const socialMedia = ['facebook', 'twitter', 'instagram'];
  const destinations = ['Mediterranean', 'Caribbean', 'Greek Islands', 'French Riviera', 'Amalfi Coast'];
  const services = ['Yacht Charters', 'Crew Services', 'Event Planning', 'Water Sports', 'Catering'];
  
  return (
    <footer className="bg-navy-900 text-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Luxury <span className="text-gold-400">Yachts</span>
            </h3>
            <p className="text-navy-200 mb-4">
              Providing unforgettable experiences on the water since 2010.
            </p>
            <div className="flex space-x-4">
              {socialMedia.map((social, index) => (
                <div 
                  key={index}
                  className="w-10 h-10 rounded-full bg-navy-700 flex items-center justify-center transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
                  onMouseEnter={() => setHoveredSocial(index)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  style={{
                    backgroundColor: hoveredSocial === index ? '#f59e0b' : '#1f304c',
                    transform: hoveredSocial === index ? 'scale(1.1)' : 'scale(1)'
                  }}
                  aria-label={`Follow us on ${social}`}
                >
                  <span className="font-bold" style={{ color: hoveredSocial === index ? '#000' : '#fff' }}>
                    {social.charAt(0).toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Destinations</h4>
            <ul className="space-y-2">
              {destinations.map((destination, index) => (
                <li 
                  key={index} 
                  className="text-navy-200 transition-all duration-300 cursor-pointer focus:outline-none focus:text-gold-400 rounded px-2 py-1"
                  onMouseEnter={() => setHoveredDestination(index)}
                  onMouseLeave={() => setHoveredDestination(null)}
                  style={{
                    color: hoveredDestination === index ? '#fbbf24' : '#cbd5e1',
                    transform: hoveredDestination === index ? 'translateX(5px)' : 'translateX(0)'
                  }}
                  aria-label={`Learn more about ${destination} charters`}
                >
                  {destination}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li 
                  key={index} 
                  className="text-navy-200 transition-all duration-300 cursor-pointer focus:outline-none focus:text-gold-400 rounded px-2 py-1"
                  onMouseEnter={() => setHoveredService(index)}
                  onMouseLeave={() => setHoveredService(null)}
                  style={{
                    color: hoveredService === index ? '#fbbf24' : '#cbd5e1',
                    transform: hoveredService === index ? 'translateX(5px)' : 'translateX(0)'
                  }}
                  aria-label={`Learn more about ${service}`}
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <address className="not-italic text-navy-200">
              <p className="mb-2">123 Marina Boulevard</p>
              <p className="mb-2">Monaco, 98000</p>
              <p className="mb-2">info@luxuryyachts.com</p>
              <p>+377 123 456 789</p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-navy-700 mt-12 pt-8 text-center text-navy-300">
          <p>© {new Date().getFullYear()} Luxury Yachts Charter. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;