import { useState } from 'react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  dates: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  dates?: string;
  message?: string;
}

const ContactForm = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    dates: '',
    message: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [hoveredButton, setHoveredButton] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.dates) {
      newErrors.dates = 'Preferred dates are required';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name as keyof FormErrors];
        return newErrors;
      });
    }
  };

  const handleFocus = (fieldName: string) => {
    setFocusedField(fieldName);
  };

  const handleBlur = () => {
    setFocusedField(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSubmitting(true);
      
      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          dates: '',
          message: ''
        });
        
        // Reset success message after 5 seconds
        setTimeout(() => {
          setSubmitSuccess(false);
        }, 5000);
      }, 1500);
    }
  };

  return (
    <div className="py-16 bg-navy-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              Ready to plan your luxury yacht charter? Get in touch with our team for personalized assistance.
            </p>
          </div>

          <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-8 glass-effect transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/10">
            {submitSuccess ? (
              <div className="text-center py-12 transition-all duration-500 animate-fade-in">
                <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-500 hover:scale-110">
                  <svg className="w-8 h-8 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-300 mb-6">
                  Thank you for contacting us. Our team will get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setSubmitSuccess(false)}
                  className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
                  aria-label="Send another message"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="relative">
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onFocus={() => handleFocus('fullName')}
                      onBlur={handleBlur}
                      className={`w-full bg-transparent border-b-2 py-3 px-4 text-white focus:outline-none transition-all duration-300 ${
                        errors.fullName ? 'border-red-500' : 'border-gray-300 focus:border-gold-400'
                      }`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="fullName"
                      className={`absolute left-4 transition-all duration-300 ${
                        formData.fullName || focusedField === 'fullName' 
                          ? 'top-0 text-xs text-gold-400' 
                          : 'top-3 text-gray-300'
                      }`}
                    >
                      Full Name *
                    </label>
                    {errors.fullName && (
                      <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => handleFocus('email')}
                      onBlur={handleBlur}
                      className={`w-full bg-transparent border-b-2 py-3 px-4 text-white focus:outline-none transition-all duration-300 ${
                        errors.email ? 'border-red-500' : 'border-gray-300 focus:border-gold-400'
                      }`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="email"
                      className={`absolute left-4 transition-all duration-300 ${
                        formData.email || focusedField === 'email' 
                          ? 'top-0 text-xs text-gold-400' 
                          : 'top-3 text-gray-300'
                      }`}
                    >
                      Email Address *
                    </label>
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => handleFocus('phone')}
                      onBlur={handleBlur}
                      className={`w-full bg-transparent border-b-2 py-3 px-4 text-white focus:outline-none transition-all duration-300 ${
                        errors.phone ? 'border-red-500' : 'border-gray-300 focus:border-gold-400'
                      }`}
                      placeholder=" "
                    />
                    <label 
                      htmlFor="phone"
                      className={`absolute left-4 transition-all duration-300 ${
                        formData.phone || focusedField === 'phone' 
                          ? 'top-0 text-xs text-gold-400' 
                          : 'top-3 text-gray-300'
                      }`}
                    >
                      Phone Number *
                    </label>
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.phone}</p>
                    )}
                  </div>

                  {/* Dates */}
                  <div className="relative">
                    <input
                      type="date"
                      id="dates"
                      name="dates"
                      value={formData.dates}
                      onChange={handleChange}
                      onFocus={() => handleFocus('dates')}
                      onBlur={handleBlur}
                      className={`w-full bg-transparent border-b-2 py-3 px-4 text-white focus:outline-none transition-all duration-300 ${
                        errors.dates ? 'border-red-500' : 'border-gray-300 focus:border-gold-400'
                      }`}
                    />
                    <label 
                      htmlFor="dates"
                      className={`absolute left-4 transition-all duration-300 ${
                        formData.dates || focusedField === 'dates'
                          ? 'top-0 text-xs text-gold-400' 
                          : 'top-3 text-gray-300'
                      }`}
                    >
                      Preferred Charter Dates *
                    </label>
                    {errors.dates && (
                      <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.dates}</p>
                    )}
                  </div>
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={handleBlur}
                    rows={4}
                    className={`w-full bg-transparent border-b-2 py-3 px-4 text-white focus:outline-none transition-all duration-300 resize-none ${
                      errors.message ? 'border-red-500' : 'border-gray-300 focus:border-gold-400'
                    }`}
                    placeholder=" "
                  ></textarea>
                  <label 
                    htmlFor="message"
                    className={`absolute left-4 transition-all duration-300 ${
                      formData.message || focusedField === 'message' 
                        ? 'top-0 text-xs text-gold-400' 
                        : 'top-3 text-gray-300'
                    }`}
                  >
                    Your Message *
                  </label>
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1 animate-fade-in">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <div className="text-center pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-gold-500 text-navy-900 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                    onMouseEnter={() => setHoveredButton(true)}
                    onMouseLeave={() => setHoveredButton(false)}
                    style={{
                      transform: hoveredButton && !isSubmitting ? 'scale(1.05)' : 'scale(1)',
                      boxShadow: hoveredButton && !isSubmitting ? '0 10px 25px -5px rgba(245, 158, 11, 0.3), 0 10px 10px -5px rgba(245, 158, 11, 0.2)' : 'none'
                    }}
                    aria-label="Send message"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-navy-900" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;