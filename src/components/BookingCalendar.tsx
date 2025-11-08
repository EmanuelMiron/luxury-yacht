import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import type { CalendarProps } from 'react-calendar';

interface BookingCalendarProps {
  onDateRangeChange?: (startDate: Date | null, endDate: Date | null) => void;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({ onDateRangeChange }) => {
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [activeStartDate, setActiveStartDate] = useState<Date>(new Date());
  const [isCalendarLoaded, setIsCalendarLoaded] = useState(false);
  const [hoveredButton, setHoveredButton] = useState(false);

  // Sample unavailable dates (in a real app, this would come from an API)
  const unavailableDates = [
    new Date(new Date().getFullYear(), new Date().getMonth(), 10),
    new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    new Date(new Date().getFullYear(), new Date().getMonth(), 20),
  ];

  // Simulate lazy loading for the calendar
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsCalendarLoaded(true);
    }, 300);
    
    return () => clearTimeout(timer);
  }, []);

  const handleDateChange: CalendarProps['onChange'] = (value) => {
    if (Array.isArray(value)) {
      // Range selection
      const [start, end] = value;
      
      // Validate that end date is after start date
      if (start && end && start > end) {
        setDateRange([end, start]);
        onDateRangeChange?.(end, start);
      } else {
        setDateRange([start || null, end || null]);
        onDateRangeChange?.(start || null, end || null);
      }
    } else if (value instanceof Date) {
      // Single date selection - start a new range
      setDateRange([value, null]);
      onDateRangeChange?.(value, null);
    } else {
      // Clear selection
      setDateRange([null, null]);
      onDateRangeChange?.(null, null);
    }
  };

  const isDateUnavailable = (date: Date) => {
    return unavailableDates.some(unavailable => 
      unavailable.getDate() === date.getDate() &&
      unavailable.getMonth() === date.getMonth() &&
      unavailable.getFullYear() === date.getFullYear()
    );
  };

  const tileDisabled: CalendarProps['tileDisabled'] = ({ date }) => {
    return isDateUnavailable(date);
  };

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="glass-effect rounded-2xl p-6 w-full max-w-md mx-auto transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/10">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">Book Your Charter</h2>
      
      <div className="mb-6">
        {isCalendarLoaded ? (
          <Calendar
            onChange={handleDateChange}
            value={dateRange}
            selectRange={true}
            activeStartDate={activeStartDate}
            onActiveStartDateChange={({ activeStartDate }) => setActiveStartDate(activeStartDate || new Date())}
            tileDisabled={tileDisabled}
            className="!bg-transparent !border-0 transition-all duration-300"
            tileClassName={({ date, view }) => {
              if (view === 'month') {
                if (isDateUnavailable(date)) {
                  return 'react-calendar__tile--unavailable';
                }
                
                // Highlight selected range
                const [start, end] = dateRange;
                if (start && end && date >= start && date <= end) {
                  return 'react-calendar__tile--range';
                }
                if (start && date.getTime() === start.getTime()) {
                  return 'react-calendar__tile--rangeStart';
                }
                if (end && date.getTime() === end.getTime()) {
                  return 'react-calendar__tile--rangeEnd';
                }
              }
              return '';
            }}
          />
        ) : (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gold-500"></div>
          </div>
        )}
      </div>

      <div className="mt-6 space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-white font-medium">Start Date:</span>
          <span className="text-gold-400 font-medium transition-colors duration-300">
            {dateRange[0] ? formatDate(dateRange[0]) : 'Not selected'}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-white font-medium">End Date:</span>
          <span className="text-gold-400 font-medium transition-colors duration-300">
            {dateRange[1] ? formatDate(dateRange[1]) : 'Not selected'}
          </span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-white/20">
          <span className="text-white font-medium">Duration:</span>
          <span className="text-gold-400 font-medium transition-colors duration-300">
            {dateRange[0] && dateRange[1] 
              ? `${Math.ceil((dateRange[1].getTime() - dateRange[0].getTime()) / (1000 * 60 * 60 * 24))} days` 
              : '0 days'}
          </span>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <button 
          className="bg-gold-500 text-navy-900 font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-opacity-50"
          disabled={!dateRange[0] || !dateRange[1]}
          onMouseEnter={() => setHoveredButton(true)}
          onMouseLeave={() => setHoveredButton(false)}
          style={{
            transform: hoveredButton && dateRange[0] && dateRange[1] ? 'scale(1.05)' : 'scale(1)',
            boxShadow: hoveredButton && dateRange[0] && dateRange[1] ? '0 10px 25px -5px rgba(245, 158, 11, 0.3), 0 10px 10px -5px rgba(245, 158, 11, 0.2)' : 'none'
          }}
          aria-label="Check yacht availability for selected dates"
        >
          Check Availability
        </button>
      </div>
    </div>
  );
};

export default BookingCalendar;