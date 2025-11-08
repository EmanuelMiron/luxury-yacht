import { useState, useEffect } from 'react';

interface Testimonial {
  id: number;
  name: string;
  title: string;
  text: string;
  rating: number;
  photo: string;
}

const TestimonialCarousel = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sophia Williams",
      title: "CEO, Ocean Ventures",
      text: "The charter experience exceeded all our expectations. The yacht was immaculate, the crew was exceptional, and the itinerary was perfectly tailored to our preferences. We'll definitely be booking again!",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&q=80"
    },
    {
      id: 2,
      name: "James Rodriguez",
      title: "Luxury Travel Blogger",
      text: "As someone who reviews luxury experiences worldwide, I can confidently say this yacht charter is among the finest. The attention to detail, personalized service, and breathtaking destinations make it truly unforgettable.",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Elena Petrov",
      title: "International Model",
      text: "Our Mediterranean charter was pure magic. From the moment we stepped aboard, we were treated like royalty. The captain's knowledge of hidden coves and the chef's culinary creations made for an incredible week.",
      rating: 5,
      photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&q=80"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  // Auto-rotate testimonials
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, testimonials.length]);

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % testimonials.length
    );
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-gold-400' : 'text-gray-300'} transition-transform duration-300 hover:scale-110`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="py-16 bg-navy-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Client Testimonials</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Hear from our satisfied guests about their unforgettable luxury yacht experiences
          </p>
        </div>

        <div 
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Carousel container */}
          <div className="relative h-96 overflow-hidden rounded-2xl">
            {testimonials.map((testimonial, index) => (
              <div 
                key={testimonial.id}
                className={`absolute inset-0 transition-all duration-1000 ease-in-out flex items-center justify-center p-4 ${
                  index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                }`}
                style={{
                  transform: index === currentIndex ? 'translateX(0)' : 
                            index === (currentIndex + 1) % testimonials.length ? 'translateX(100%)' : 
                            'translateX(-100%)'
                }}
              >
                <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-8 w-full h-full flex flex-col md:flex-row items-center glass-effect transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/10">
                  {/* Client photo */}
                  <div className="mb-6 md:mb-0 md:mr-8 flex-shrink-0">
                    <img 
                      src={testimonial.photo} 
                      alt={testimonial.name} 
                      className="w-32 h-32 rounded-full object-cover border-4 border-gold-400 shadow-lg transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/30"
                    />
                  </div>
                  
                  {/* Testimonial content */}
                  <div className="text-center md:text-left flex-1">
                    <div className="flex justify-center md:justify-start mb-4">
                      {renderStars(testimonial.rating)}
                    </div>
                    <p className="text-xl text-white italic mb-6 max-w-2xl transition-all duration-500">
                      "{testimonial.text}"
                    </p>
                    <div>
                      <h4 className="text-xl font-bold text-gold-400 transition-colors duration-300 hover:text-gold-300">{testimonial.name}</h4>
                      <p className="text-gray-300">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation buttons */}
          <button 
            onClick={goToPrev}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-navy-700/50 hover:bg-navy-600 text-white p-3 rounded-full z-20 transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
            aria-label="Previous testimonial"
            onMouseEnter={() => setHoveredButton('prev')}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              transform: hoveredButton === 'prev' ? 'translateY(-50%) scale(1.1)' : 'translateY(-50%) scale(1)'
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          
          <button 
            onClick={goToNext}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-navy-700/50 hover:bg-navy-600 text-white p-3 rounded-full z-20 transition-all duration-300 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
            aria-label="Next testimonial"
            onMouseEnter={() => setHoveredButton('next')}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              transform: hoveredButton === 'next' ? 'translateY(-50%) scale(1.1)' : 'translateY(-50%) scale(1)'
            }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 ${
                  index === currentIndex ? 'bg-gold-400 w-6' : 'bg-gray-400 hover:bg-gold-300'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;