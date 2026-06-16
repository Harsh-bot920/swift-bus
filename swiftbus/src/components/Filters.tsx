import React from 'react';
import { Sun, Sunset, Moon, Sunrise, RotateCcw } from 'lucide-react';
import { FilterState, DepartureTimeSlot, BusType } from '../types';

interface FiltersProps {
  filters: FilterState;
  setFilters: (filters: FilterState) => void;
  busesFoundCount: number;
}

export default function Filters({ filters, setFilters, busesFoundCount }: FiltersProps) {
  
  const handleReset = () => {
    setFilters({
      departureTimeSlots: [],
      busTypes: [],
      maxPrice: 200,
    });
  };

  const toggleTimeSlot = (slot: DepartureTimeSlot) => {
    const isSelected = filters.departureTimeSlots.includes(slot);
    let newSlots: DepartureTimeSlot[];
    if (isSelected) {
      newSlots = filters.departureTimeSlots.filter(s => s !== slot);
    } else {
      newSlots = [...filters.departureTimeSlots, slot];
    }
    setFilters({ ...filters, departureTimeSlots: newSlots });
  };

  const toggleBusType = (type: BusType) => {
    const isSelected = filters.busTypes.includes(type);
    let newTypes: BusType[];
    if (isSelected) {
      newTypes = filters.busTypes.filter(t => t !== type);
    } else {
      newTypes = [...filters.busTypes, type];
    }
    setFilters({ ...filters, busTypes: newTypes });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, maxPrice: parseInt(e.target.value) });
  };

  // Helper metadata for time slots
  const timeSlotsMeta = [
    { id: 'before_6_am' as DepartureTimeSlot, label: 'Before 6 AM', icon: Sunrise },
    { id: '6_am_12_pm' as DepartureTimeSlot, label: '6 AM - 12 PM', icon: Sun },
    { id: '12_pm_6_pm' as DepartureTimeSlot, label: '12 PM - 6 PM', icon: Sunset },
    { id: 'after_6_pm' as DepartureTimeSlot, label: 'After 6 PM', icon: Moon },
  ];

  const busTypesList: BusType[] = ['AC Sleeper', 'AC Seater', 'Non-AC Sleeper', 'Non-AC Seater'];

  return (
    <div className="bg-white border border-gray-200/80 p-5 md:p-6 rounded-xl shadow-xs space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <h2 className="text-lg font-bold text-gray-800">Filters</h2>
        <button
          onClick={handleReset}
          className="text-gray-400 hover:text-primary text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
          title="Reset filters"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset All
        </button>
      </div>

      {/* Departure Time Slots */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Departure Time</h3>
        <div className="grid grid-cols-2 gap-2.5">
          {timeSlotsMeta.map(slot => {
            const IconComponent = slot.icon;
            const isSelected = filters.departureTimeSlots.includes(slot.id);
            return (
              <button
                key={slot.id}
                type="button"
                onClick={() => toggleTimeSlot(slot.id)}
                className={`flex flex-col items-center justify-center p-3 border rounded-xl text-center cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-primary border-primary text-white shadow-xs'
                    : 'bg-white border-gray-200 hover:border-gray-300 text-gray-700'
                }`}
              >
                <IconComponent className={`h-5 w-5 mb-1.5 ${isSelected ? 'text-white' : 'text-gray-400'}`} />
                <span className="text-[11px] font-semibold">{slot.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bus Types Checkboxes */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Bus Type</h3>
        <div className="space-y-1">
          {busTypesList.map(type => {
            const isChecked = filters.busTypes.includes(type);
            return (
              <label
                key={type}
                className="flex items-center gap-3 p-2.5 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleBusType(type)}
                  className="w-5 h-5 accent-primary rounded border-gray-300 text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                />
                <span className="text-sm font-medium text-gray-700">{type}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">Max Budget</h3>
          <span className="text-sm font-bold text-primary">${filters.maxPrice}</span>
        </div>
        <input
          type="range"
          min="20"
          max="200"
          value={filters.maxPrice}
          onChange={handlePriceChange}
          className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary border border-gray-100"
        />
        <div className="flex justify-between mt-1.5 text-xs text-gray-400 font-medium">
          <span>$20</span>
          <span>$200</span>
        </div>
      </div>

      {/* Helper Counter for Desktop */}
      <div className="bg-primary/5 border border-primary/10 rounded-xl p-3.5 text-center">
        <span className="text-xs font-medium text-gray-600 block">Matches found</span>
        <span className="text-lg font-extrabold text-primary">{busesFoundCount} Buses available</span>
      </div>
    </div>
  );
}
