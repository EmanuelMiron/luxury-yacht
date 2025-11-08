import ParallaxHero from "../components/ParallaxHero";
import Features from "../components/Features";
import Destinations from "../components/Destinations";
import FleetShowcase from "../components/FleetShowcase";
import Footer from "../components/Footer";
import BookingCalendar from "../components/BookingCalendar";
import YachtConfigurator from "../components/YachtConfigurator";
import TestimonialCarousel from "../components/TestimonialCarousel";
import ContactForm from "../components/ContactForm";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <div id="home">
        <ParallaxHero />
      </div>
      <div id="features">
        <Features />
      </div>
      <div id="fleet">
        <FleetShowcase />
      </div>
      <div id="experiences" className="py-16 bg-navy-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Plan Your Charter</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Customize your perfect yacht experience with our easy-to-use configurator
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <BookingCalendar />
            <YachtConfigurator />
          </div>
        </div>
      </div>
      <div id="destinations">
        <Destinations />
      </div>
      <div id="testimonials">
        <TestimonialCarousel />
      </div>
      <div id="contact">
        <ContactForm />
      </div>
      <Footer />
    </div>
  );
}
