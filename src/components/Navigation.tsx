import { useState } from 'react';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  // Smooth scrolling function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false); // Close mobile menu after clicking
    }
  };
  
  // Navigation items with corresponding section IDs
  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Fleet', id: 'fleet' },
    { name: 'Destinations', id: 'destinations' },
    { name: 'Experiences', id: 'experiences' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-4 px-4 backdrop-blur-md bg-navy-900/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-white">
          Luxury <span className="text-gold-400">Yachts</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item, index) => (
            <button 
              key={index} 
              onClick={() => scrollToSection(item.id)}
              className="text-white hover:text-gold-400 transition font-medium focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 rounded px-2 py-1"
              aria-label={`Navigate to ${item.name} section`}
            >
              {item.name}
            </button>
          ))}
        </div>
        
        {/* CTA Button */}
        <button 
          className="hidden md:block bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-2 px-6 rounded-full transition duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
          aria-label="Book a yacht charter now"
        >
          Book Now
        </button>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 rounded-full p-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div 
          className="md:hidden mt-4 backdrop-blur-md bg-navy-900/90 rounded-2xl p-4 border border-white/10"
          role="navigation"
          aria-label="Mobile navigation menu"
        >
          <div className="flex flex-col space-y-4">
            {navItems.map((item, index) => (
              <button 
                key={index} 
                onClick={() => scrollToSection(item.id)}
                className="text-white hover:text-gold-400 transition py-2 text-left focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 rounded px-2"
                aria-label={`Navigate to ${item.name} section`}
              >
                {item.name}
              </button>
            ))}
            <button 
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-2 px-4 rounded-full transition duration-300 mt-2 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
              aria-label="Book a yacht charter now"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;