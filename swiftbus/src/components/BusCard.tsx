import React, { useState } from 'react';
import { Star, Wifi, Usb, Armchair, HelpCircle, Utensils, Bed, Compass, ChevronDown, ChevronUp } from 'lucide-react';
import { Bus, TripDetails } from '../types';
import SeatSelection from './SeatSelection';

interface BusCardProps {
  key?: string;
  bus: Bus;
  tripDetails: TripDetails;
  expandedBusId: string | null;
  setExpandedBusId: (id: string | null) => void;
  onConfirmBooking: (bus: Bus, selectedSeats: string[]) => void;
}

export default function BusCard({ bus, tripDetails, expandedBusId, setExpandedBusId, onConfirmBooking }: BusCardProps) {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const isExpanded = expandedBusId === bus.id;

  const handleToggleSeat = (seatId: string) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatId));
    } else {
      setSelectedSeats([...selectedSeats, seatId]);
    }
  };

  const handleSelectSeatsToggle = () => {
    if (isExpanded) {
      setExpandedBusId(null);
    } else {
      setExpandedBusId(bus.id);
      setSelectedSeats([]); // reset selection
    }
  };

  // Helper to map amenities to Lucide icons
  const renderAmenityIcon = (amenity: string) => {
    const formatted = amenity.toLowerCase();
    if (formatted.includes('wifi') || formatted.includes('internet')) {
      return <Wifi className="h-4 w-4 stroke-[2]" />;
    }
    if (formatted.includes('outlet') || formatted.includes('usb') || formatted.includes('charger')) {
      return <Usb className="h-4 w-4 stroke-[2]" />;
    }
    if (formatted.includes('seat')) {
      return <Armchair className="h-4 w-4 stroke-[2]" />;
    }
    if (formatted.includes('meal') || formatted.includes('food') || formatted.includes('snack')) {
      return <Utensils className="h-4 w-4 stroke-[2]" />;
    }
    if (formatted.includes('pillow') || formatted.includes('blanket') || formatted.includes('bed')) {
      return <Bed className="h-4 w-4 stroke-[2]" />;
    }
    return <HelpCircle className="h-4 w-4 stroke-[2]" />;
  };

  return (
    <div className="bg-white border border-gray-200/80 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 group">
      
      {/* Upper Main Card Part */}
      <div className="p-5 md:p-6 flex flex-col lg:flex-row lg:items-center gap-6">
        
        {/* Left Section: Company Name, Tags & Ratings */}
        <div className="flex-shrink-0 space-y-1 md:w-48">
          <h3 className="text-lg font-black text-slate-800 leading-tight block">{bus.name}</h3>
          
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="bg-primary/5 text-primary border border-primary/10 px-2.5 py-0.5 rounded-full text-xs font-bold whitespace-nowrap">
              {bus.type}
            </span>
            
            <div className="flex items-center text-amber-600 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full text-xs font-bold">
              <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 mr-1 stroke-none" />
              <span>{bus.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Center Section: Visual Journey Time Connector */}
        <div className="flex-grow flex items-center justify-between gap-4 max-w-lg mt-2 lg:mt-0 relative">
          
          {/* Departure */}
          <div className="flex flex-col text-left">
            <span className="text-xl font-bold text-gray-800 font-mono tracking-tight">{bus.departureTime}</span>
            <span className="text-xs text-gray-400 font-semibold tracking-wide whitespace-nowrap overflow-hidden text-ellipsis max-w-xs">{bus.departureDetail}</span>
          </div>

          {/* Connection Visualizer */}
          <div className="flex-grow flex flex-col items-center relative px-2">
            <span className="text-xs text-slate-500 font-bold mb-1">{bus.duration}</span>
            <div className="w-full h-[2px] bg-slate-200 relative">
              <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2 rounded-full border border-primary bg-white" />
              <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2 rounded-full bg-primary" />
            </div>
            {/* Tiny micro bus visual centered on bar */}
            <div className="bg-white border border-gray-100 p-0.5 rounded-full shadow-xs absolute top-[-9px] self-center">
              <Compass className="h-3.5 w-3.5 text-primary animate-spin-slow" />
            </div>
          </div>

          {/* Arrival */}
          <div className="flex flex-col text-right">
            <span className="text-xl font-bold text-gray-800 font-mono tracking-tight">{bus.arrivalTime}</span>
            <span className="text-xs text-gray-400 font-semibold tracking-wide whitespace-nowrap overflow-hidden text-ellipsis max-w-xs">{bus.arrivalDetail}</span>
          </div>

        </div>

        {/* Right Section: Price & Booking Action */}
        <div className="flex items-center lg:flex-col lg:items-end justify-between lg:justify-center border-t lg:border-t-0 lg:border-l border-gray-100 pt-5 lg:pt-0 lg:pl-6 gap-4 min-w-[150px]">
          <div className="flex flex-col lg:items-end justify-center">
            {bus.originalPrice && (
              <span className="text-xs text-gray-400 line-through font-medium block">${bus.originalPrice}</span>
            )}
            <span className="text-2xl font-black text-amber-600 block leading-tight">${bus.price}</span>
          </div>

          <button
            onClick={handleSelectSeatsToggle}
            className={`w-auto font-bold px-5 py-2.5 rounded-lg text-sm transition-all focus:outline-hidden flex items-center justify-center gap-1 cursor-pointer active:scale-95 ${
              isExpanded
                ? 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                : 'bg-primary text-white hover:bg-primary-container shadow-md hover:shadow-lg'
            }`}
          >
            <span>{isExpanded ? 'Hide Layout' : 'Select Seats'}</span>
            {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

      </div>

      {/* Footer Amenities Bar */}
      <div className="bg-gray-50/60 border-t border-gray-100 px-5 md:px-6 py-2.5 flex justify-between items-center text-xs text-slate-500 font-semibold gap-4">
        <div className="flex flex-wrap gap-x-4 gap-y-1 items-center">
          {bus.amenities.slice(0, 3).map((amenity, idx) => (
            <span key={idx} className="flex items-center gap-1" id={`amenity-${idx}`}>
              {renderAmenityIcon(amenity)}
              <span>{amenity}</span>
            </span>
          ))}
        </div>
        
        {bus.warning ? (
          <span className="text-rose-600 font-extrabold animate-pulse">{bus.warning}</span>
        ) : (
          <span className="text-gray-400 text-[11px] font-bold uppercase tracking-wider">Regular Schedule</span>
        )}
      </div>

      {/* Expanded Inline Drawer (for seat layout matching) */}
      {isExpanded && (
        <div className="border-t border-gray-150">
          <SeatSelection 
            bus={bus}
            selectedSeats={selectedSeats}
            onToggleSeat={handleToggleSeat}
            travelerLimit={tripDetails.travelers}
            onConfirm={() => onConfirmBooking(bus, selectedSeats)}
          />
        </div>
      )}

    </div>
  );
}
