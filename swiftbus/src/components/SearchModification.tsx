import React, { useState } from 'react';
import { MapPin, Calendar, User, Search, RefreshCw, X, ChevronDown } from 'lucide-react';
import { TripDetails } from '../types';
import { CITIES } from '../data';

interface SearchModificationProps {
  tripDetails: TripDetails;
  setTripDetails: (details: TripDetails) => void;
  onSearchChange?: () => void;
}

export default function SearchModification({ tripDetails, setTripDetails, onSearchChange }: SearchModificationProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [fromCity, setFromCity] = useState(tripDetails.fromCity);
  const [toCity, setToCity] = useState(tripDetails.toCity);
  const [date, setDate] = useState(tripDetails.date);
  const [travelers, setTravelers] = useState(tripDetails.travelers);
  const [errorMsg, setErrorMsg] = useState('');

  const formatDisplayDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  const handleSwapCities = () => {
    const temp = fromCity;
    setFromCity(toCity);
    setToCity(temp);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromCity === toCity) {
      setErrorMsg('Origin and destination cities must be different');
      return;
    }
    setErrorMsg('');
    setTripDetails({
      fromCity,
      toCity,
      date,
      travelers
    });
    setIsEditing(false);
    if (onSearchChange) {
      onSearchChange();
    }
  };

  return (
    <div className="bg-white border border-gray-200/80 p-5 md:p-6 rounded-xl shadow-xs transition-all duration-250">
      {!isEditing ? (
        <div id="trip-details-read" className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-primary font-sans">Trip Details</h2>
            <button 
              id="change-trip-btn"
              onClick={() => setIsEditing(true)}
              className="text-primary hover:text-primary-container text-xs md:text-sm font-semibold hover:underline flex items-center gap-1 cursor-pointer"
            >
              Change
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-gray-700">
              <MapPin className="h-5 w-5 text-gray-400 flex-shrink-0" />
              <span className="text-sm font-medium">{tripDetails.fromCity} &rarr; {tripDetails.toCity}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <Calendar className="h-5 w-5 text-gray-400 flex-shrink-0" />
              <span className="text-sm font-medium">{formatDisplayDate(tripDetails.date)}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-700">
              <User className="h-5 w-5 text-gray-400 flex-shrink-0" />
              <span className="text-sm font-medium">
                {tripDetails.travelers} {tripDetails.travelers === 1 ? 'Traveler' : 'Travelers'}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} id="trip-details-edit" className="space-y-4 animate-fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-gray-100">
            <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500">Edit Search</h2>
            <button 
              type="button" 
              onClick={() => {
                setFromCity(tripDetails.fromCity);
                setToCity(tripDetails.toCity);
                setDate(tripDetails.date);
                setTravelers(tripDetails.travelers);
                setErrorMsg('');
                setIsEditing(false);
              }}
              className="p-1 hover:bg-gray-100 rounded-full"
            >
              <X className="h-4 w-4 text-gray-500" />
            </button>
          </div>

          <div className="space-y-3">
            {/* Origin City */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">From</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <select
                  value={fromCity}
                  onChange={(e) => setFromCity(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-hidden appearance-none cursor-pointer"
                >
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center -my-2 relative z-10">
              <button
                type="button"
                onClick={handleSwapCities}
                className="bg-white border border-gray-200 hover:border-primary p-2 rounded-full shadow-xs text-gray-500 hover:text-primary transition-colors cursor-pointer"
                title="Swap locations"
              >
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            {/* Destination City */}
            <div className="relative">
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">To</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400 animate-pulse text-primary" />
                <select
                  value={toCity}
                  onChange={(e) => setToCity(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-3 text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-hidden appearance-none cursor-pointer"
                >
                  {CITIES.map(city => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3.5 h-5 w-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Date Input */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary focus:border-transparent outline-hidden cursor-pointer"
                  required
                />
              </div>
            </div>

            {/* Travelers counter */}
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase mb-1">Travelers</label>
              <div className="flex items-center justify-between border border-gray-200 rounded-lg p-2.5 bg-gray-50">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5 text-gray-400" />
                  <span className="text-sm font-semibold">{travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={travelers <= 1}
                    onClick={() => setTravelers(t => t - 1)}
                    className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 flex items-center justify-center font-bold text-sm"
                  >
                    -
                  </button>
                  <button
                    type="button"
                    disabled={travelers >= 6}
                    onClick={() => setTravelers(t => t + 1)}
                    className="w-8 h-8 rounded-md bg-white border border-gray-200 text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 flex items-center justify-center font-bold text-sm"
                  >
                    +
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-gray-400 mt-1">Book up to 6 seats in a single reservation.</p>
            </div>
          </div>

          {errorMsg && (
            <div className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-center" id="search-mod-error">
              {errorMsg}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-lg text-sm font-bold transition-all shadow-md active:scale-[98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Search className="h-4 w-4" />
            Search Buses
          </button>
        </form>
      )}
    </div>
  );
}
