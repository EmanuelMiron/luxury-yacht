import React, { useState, useEffect } from 'react';

interface YachtSizeOption {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  capacity: number;
}

interface AddonOption {
  id: string;
  name: string;
  description: string;
  price: number;
  selected: boolean;
}

interface DurationOption {
  id: string;
  name: string;
  days: number;
}

const YachtConfigurator: React.FC = () => {
  // Step management
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  const [hoveredButton, setHoveredButton] = useState<string | null>(null);

  // Yacht size selection
  const yachtSizes: YachtSizeOption[] = [
    { id: 'luxury', name: 'Luxury 40ft', description: 'Perfect for couples and small groups', basePrice: 1200, capacity: 6 },
    { id: 'premium', name: 'Premium 50ft', description: 'Ideal for families and larger groups', basePrice: 1800, capacity: 10 },
    { id: 'supreme', name: 'Supreme 65ft', description: 'Ultimate luxury for special occasions', basePrice: 2800, capacity: 16 },
  ];
  const [selectedYachtSize, setSelectedYachtSize] = useState<YachtSizeOption | null>(null);

  // Duration selection
  const durationOptions: DurationOption[] = [
    { id: '3days', name: '3 Days', days: 3 },
    { id: '5days', name: '5 Days', days: 5 },
    { id: '7days', name: '7 Days', days: 7 },
    { id: '10days', name: '10 Days', days: 10 },
    { id: '14days', name: '14 Days', days: 14 },
  ];
  const [selectedDuration, setSelectedDuration] = useState<DurationOption | null>(null);

  // Add-ons selection
  const [addons, setAddons] = useState<AddonOption[]>([
    { id: 'chef', name: 'Private Chef', description: 'Professional chef for all meals', price: 300, selected: false },
    { id: 'watersports', name: 'Water Sports Package', description: 'Jet ski, snorkeling, and diving equipment', price: 200, selected: false },
    { id: 'spa', name: 'Onboard Spa', description: 'Massages and wellness treatments', price: 250, selected: false },
    { id: 'photographer', name: 'Professional Photographer', description: 'Capture your memories', price: 150, selected: false },
    { id: 'catering', name: 'Premium Catering', description: 'Gourmet meals and premium beverages', price: 400, selected: false },
  ]);

  // Form validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Price calculation
  const [totalPrice, setTotalPrice] = useState(0);
  const [basePrice, setBasePrice] = useState(0);
  const [addonsPrice, setAddonsPrice] = useState(0);

  // Calculate prices whenever selections change
  useEffect(() => {
    let newBasePrice = 0;
    let newAddonsPrice = 0;

    if (selectedYachtSize && selectedDuration) {
      newBasePrice = selectedYachtSize.basePrice * selectedDuration.days;
    }

    addons.forEach(addon => {
      if (addon.selected) {
        newAddonsPrice += addon.price;
      }
    });

    setBasePrice(newBasePrice);
    setAddonsPrice(newAddonsPrice);
    setTotalPrice(newBasePrice + newAddonsPrice);
  }, [selectedYachtSize, selectedDuration, addons]);

  // Handle addon selection
  const toggleAddon = (id: string) => {
    setAddons(prevAddons => 
      prevAddons.map(addon => 
        addon.id === id ? { ...addon, selected: !addon.selected } : addon
      )
    );
  };

  // Navigation
  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Validation
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!selectedYachtSize) {
          newErrors.yachtSize = 'Please select a yacht size';
        }
        break;
      case 2:
        if (!selectedDuration) {
          newErrors.duration = 'Please select a duration';
        }
        break;
      case 3:
        // Add-ons are optional, so no validation needed
        break;
      case 4:
        // Final review step - no validation needed
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Reset form
  const resetForm = () => {
    setSelectedYachtSize(null);
    setSelectedDuration(null);
    setAddons(addons.map(addon => ({ ...addon, selected: false })));
    setCurrentStep(1);
    setErrors({});
  };

  // Submit form
  const submitForm = () => {
    // In a real app, this would send data to a backend
    alert('Booking submitted successfully! We will contact you shortly to confirm your reservation.');
    resetForm();
  };

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-4">Select Yacht Size</h3>
            <div className="space-y-4">
              {yachtSizes.map((yacht) => (
                <div 
                  key={yacht.id}
                  className={`glass-effect rounded-xl p-4 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-gold-500/20 ${
                    selectedYachtSize?.id === yacht.id 
                      ? 'ring-2 ring-gold-500 bg-navy-700/50' 
                      : 'hover:bg-navy-700/30'
                  }`}
                  onClick={() => {
                    setSelectedYachtSize(yacht);
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.yachtSize;
                      return newErrors;
                    });
                  }}
                  style={{
                    transform: selectedYachtSize?.id === yacht.id ? 'scale(1.02)' : 'scale(1)'
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-white text-lg">{yacht.name}</h4>
                      <p className="text-gray-300 text-sm mt-1">{yacht.description}</p>
                      <p className="text-gold-400 font-medium mt-2">
                        Capacity: {yacht.capacity} guests
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-gold-400 font-bold text-lg">${yacht.basePrice}/day</p>
                    </div>
                  </div>
                </div>
              ))}
              {errors.yachtSize && (
                <p className="text-red-400 text-sm mt-2 animate-fade-in">{errors.yachtSize}</p>
              )}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-4">Select Duration</h3>
            <div className="space-y-4">
              {durationOptions.map((duration) => (
                <div 
                  key={duration.id}
                  className={`glass-effect rounded-xl p-4 cursor-pointer transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-gold-500/20 ${
                    selectedDuration?.id === duration.id 
                      ? 'ring-2 ring-gold-500 bg-navy-700/50' 
                      : 'hover:bg-navy-700/30'
                  }`}
                  onClick={() => {
                    setSelectedDuration(duration);
                    setErrors(prev => {
                      const newErrors = { ...prev };
                      delete newErrors.duration;
                      return newErrors;
                    });
                  }}
                  style={{
                    transform: selectedDuration?.id === duration.id ? 'scale(1.02)' : 'scale(1)'
                  }}
                >
                  <div className="flex justify-between items-center">
                    <h4 className="font-bold text-white text-lg">{duration.name}</h4>
                    <p className="text-gold-400 font-bold">{duration.days} days</p>
                  </div>
                </div>
              ))}
              {errors.duration && (
                <p className="text-red-400 text-sm mt-2 animate-fade-in">{errors.duration}</p>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-4">Select Add-ons</h3>
            <p className="text-gray-300 mb-6">Enhance your experience with our premium add-ons</p>
            <div className="space-y-4">
              {addons.map((addon) => (
                <div 
                  key={addon.id}
                  className={`glass-effect rounded-xl p-4 transition-all duration-300 transform hover:scale-[1.01] hover:shadow-lg hover:shadow-gold-500/20 ${
                    addon.selected 
                      ? 'ring-2 ring-gold-500 bg-navy-700/50' 
                      : 'hover:bg-navy-700/30'
                  }`}
                  onClick={() => toggleAddon(addon.id)}
                  style={{
                    transform: addon.selected ? 'scale(1.01)' : 'scale(1)'
                  }}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-start">
                      <div className={`mt-1 w-5 h-5 rounded border flex items-center justify-center mr-3 transition-all duration-300 ${
                        addon.selected 
                          ? 'bg-gold-500 border-gold-500' 
                          : 'border-gray-400'
                      }`}>
                        {addon.selected && (
                          <svg className="w-4 h-4 text-navy-900 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                          </svg>
                        )}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{addon.name}</h4>
                        <p className="text-gray-300 text-sm mt-1">{addon.description}</p>
                      </div>
                    </div>
                    <p className="text-gold-400 font-bold">+${addon.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-bold text-white mb-4">Review Your Booking</h3>
            
            <div className="glass-effect rounded-xl p-6 transition-all duration-500 hover:shadow-lg hover:shadow-gold-500/10">
              <h4 className="font-bold text-white text-lg mb-4">Yacht Details</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Yacht:</span>
                  <span className="text-white font-medium">{selectedYachtSize?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Duration:</span>
                  <span className="text-white font-medium">{selectedDuration?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-300">Guests:</span>
                  <span className="text-white font-medium">{selectedYachtSize?.capacity} guests</span>
                </div>
              </div>
            </div>
            
            <div className="glass-effect rounded-xl p-6 transition-all duration-500 hover:shadow-lg hover:shadow-gold-500/10">
              <h4 className="font-bold text-white text-lg mb-4">Add-ons</h4>
              {addons.filter(addon => addon.selected).length > 0 ? (
                <div className="space-y-3">
                  {addons.filter(addon => addon.selected).map(addon => (
                    <div key={addon.id} className="flex justify-between">
                      <span className="text-gray-300">{addon.name}</span>
                      <span className="text-white font-medium">+${addon.price}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400">No add-ons selected</p>
              )}
            </div>
            
            <div className="glass-effect rounded-xl p-6 transition-all duration-500 hover:shadow-lg hover:shadow-gold-500/10">
              <h4 className="font-bold text-white text-lg mb-4">Price Breakdown</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-300">Base Price:</span>
                  <span className="text-white font-medium">${basePrice}</span>
                </div>
                {addonsPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-300">Add-ons:</span>
                    <span className="text-white font-medium">+${addonsPrice}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 border-t border-white/20">
                  <span className="text-white font-bold">Total:</span>
                  <span className="text-gold-400 font-bold text-xl">${totalPrice}</span>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Progress bar
  const progressPercentage = (currentStep / totalSteps) * 100;

  return (
    <div className="glass-effect-dark rounded-2xl p-6 w-full max-w-2xl mx-auto transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/10">
      <h2 className="text-2xl font-bold text-white mb-2 text-center">Yacht Configurator</h2>
      <p className="text-gray-300 text-center mb-6">Customize your perfect charter experience</p>
      
      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-400 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round(progressPercentage)}% Complete</span>
        </div>
        <div className="h-2 bg-navy-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gold-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      
      {/* Step content */}
      <div className="min-h-[300px]">
        {renderStepContent()}
      </div>
      
      {/* Navigation buttons */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`py-3 px-6 rounded-full font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50 ${
            currentStep === 1
              ? 'opacity-50 cursor-not-allowed'
              : 'bg-navy-700 text-white hover:bg-navy-600'
          }`}
          onMouseEnter={() => setHoveredButton('back')}
          onMouseLeave={() => setHoveredButton(null)}
          style={{
            transform: hoveredButton === 'back' && currentStep > 1 ? 'scale(1.05)' : 'scale(1)'
          }}
          aria-label="Go to previous step"
        >
          Back
        </button>
        
        {currentStep < totalSteps ? (
          <button
            onClick={nextStep}
            className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
            onMouseEnter={() => setHoveredButton('next')}
            onMouseLeave={() => setHoveredButton(null)}
            style={{
              transform: hoveredButton === 'next' ? 'scale(1.05)' : 'scale(1)',
              boxShadow: hoveredButton === 'next' ? '0 10px 25px -5px rgba(245, 158, 11, 0.3), 0 10px 10px -5px rgba(245, 158, 11, 0.2)' : 'none'
            }}
            aria-label="Go to next step"
          >
            Next
          </button>
        ) : (
          <div className="flex space-x-4">
            <button
              onClick={resetForm}
              className="bg-navy-700 hover:bg-navy-600 text-white font-medium py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
              onMouseEnter={() => setHoveredButton('reset')}
              onMouseLeave={() => setHoveredButton(null)}
              style={{
                transform: hoveredButton === 'reset' ? 'scale(1.05)' : 'scale(1)'
              }}
              aria-label="Reset form"
            >
              Reset
            </button>
            <button
              onClick={submitForm}
              className="bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
              onMouseEnter={() => setHoveredButton('confirm')}
              onMouseLeave={() => setHoveredButton(null)}
              style={{
                transform: hoveredButton === 'confirm' ? 'scale(1.05)' : 'scale(1)',
                boxShadow: hoveredButton === 'confirm' ? '0 10px 25px -5px rgba(245, 158, 11, 0.3), 0 10px 10px -5px rgba(245, 158, 11, 0.2)' : 'none'
              }}
              aria-label="Confirm booking"
            >
              Confirm Booking
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default YachtConfigurator;