import React, { useState, useMemo, useEffect } from 'react';
import { SlidersHorizontal, ChevronsUpDown, Landmark, Search, BookOpen, Clock, AlertCircle } from 'lucide-react';

import Header from './components/Header';
import SearchModification from './components/SearchModification';
import Filters from './components/Filters';
import BusCard from './components/BusCard';
import BookingModal from './components/BookingModal';
import TicketPass from './components/TicketPass';
import MyBookings from './components/MyBookings';
import HomeHero from './components/HomeHero';
import AboutUs from './components/AboutUs';
import Footer from './components/Footer';

import { getBuses } from './data';
import { TripDetails, FilterState, Bus, DepartureTimeSlot, Booking } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'bookings' | 'about'>('search');
  
  // Trip details initialized with top precision
  const [tripDetails, setTripDetails] = useState<TripDetails>({
    fromCity: 'San Francisco',
    toCity: 'Los Angeles',
    date: '2024-10-24', // Consistent with mockups
    travelers: 1
  });

  // Filters State
  const [filters, setFilters] = useState<FilterState>({
    departureTimeSlots: ['6_am_12_pm'], // 6 AM - 12 PM active by default in mock image
    busTypes: ['AC Sleeper', 'AC Seater'], // active by default in mock image
    maxPrice: 150, // default budget slider limit loaded
  });

  // Sorting
  const [sortBy, setSortBy] = useState<'earliest' | 'cheapest' | 'fastest'>('earliest');

  const [expandedBusId, setExpandedBusId] = useState<string | null>(null);
  const [activeCheckout, setActiveCheckout] = useState<{ bus: Bus; selectedSeats: string[] } | null>(null);
  const [newlyCreatedTicket, setNewlyCreatedTicket] = useState<Booking | null>(null);

  // Sync state values when changing search parameters
  const handleSearchModification = () => {
    setExpandedBusId(null);
    setActiveCheckout(null);
  };

  // Helper parser for duration string e.g. "6h 30m" -> minutes
  const parseDurationToMins = (duration: string) => {
    try {
      const parts = duration.split(' ');
      let mins = 0;
      for (const part of parts) {
        if (part.includes('h')) {
          mins += parseInt(part) * 60;
        } else if (part.includes('m')) {
          mins += parseInt(part);
        }
      }
      return mins || 300;
    } catch {
      return 300;
    }
  };

  // Check if a time string ("08:00") matches slot constraints
  const isBusInTimeSlot = (depTime: string, slot: DepartureTimeSlot) => {
    const hr = parseInt(depTime.split(':')[0]) || 0;
    if (slot === 'before_6_am') return hr < 6;
    if (slot === '6_am_12_pm') return hr >= 6 && hr < 12;
    if (slot === '12_pm_6_pm') return hr >= 12 && hr < 18;
    if (slot === 'after_6_pm') return hr >= 18;
    return true;
  };

  // Dynamically obtain raw buses for current route path
  const rawBuses = useMemo(() => {
    return getBuses(tripDetails.fromCity, tripDetails.toCity, tripDetails.date);
  }, [tripDetails.fromCity, tripDetails.toCity, tripDetails.date]);

  // Apply filters and sorting on the fly!
  const processedBuses = useMemo(() => {
    // 1. Filter
    let buses = rawBuses.filter(bus => {
      // Filter by Departure Slots
      if (filters.departureTimeSlots.length > 0) {
        const matchesSlot = filters.departureTimeSlots.some(slot => isBusInTimeSlot(bus.departureTime, slot));
        if (!matchesSlot) return false;
      }

      // Filter by Bus Types
      if (filters.busTypes.length > 0) {
        if (!filters.busTypes.includes(bus.type)) return false;
      }

      // Filter by Price Cap
      if (bus.price > filters.maxPrice) return false;

      return true;
    });

    // 2. Sort
    buses.sort((a, b) => {
      if (sortBy === 'cheapest') {
        return a.price - b.price;
      }
      if (sortBy === 'fastest') {
        return parseDurationToMins(a.duration) - parseDurationToMins(b.duration);
      }
      // default: earliest departure
      return a.departureTime.localeCompare(b.departureTime);
    });

    return buses;
  }, [rawBuses, filters, sortBy]);

  // Booking persistence callback wrapper
  const handleBookingComplete = (booking: Booking) => {
    // 1. Read existing
    const existingStr = localStorage.getItem('swiftbus_bookings');
    let existingList: Booking[] = [];
    if (existingStr) {
      try {
        existingList = JSON.parse(existingStr);
      } catch (e) {
        console.error('Failed parsing cached tickets: ', e);
      }
    }

    // 2. Add and store
    const updatedList = [booking, ...existingList];
    localStorage.setItem('swiftbus_bookings', JSON.stringify(updatedList));

    // 3. Set display state
    setActiveCheckout(null);
    setExpandedBusId(null);
    setNewlyCreatedTicket(booking);
    setActiveTab('search'); // Stay on search or display pass immediately
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans flex flex-col antialiased">
      
      {/* Upper Navigation Rail/Header */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Hero Banner only displayed on Home Tab */}
      {activeTab === 'home' && (
        <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-6 py-6" id="home-main">
          <HomeHero 
            tripDetails={tripDetails} 
            setTripDetails={setTripDetails} 
            onSearchSubmit={() => {
              setActiveTab('search');
              handleSearchModification();
            }}
          />
        </main>
      )}

      {/* Core Bus Booking Finder UI (The Primary Tab) */}
      {activeTab === 'search' && (
        <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-6 py-6">
          
          {newlyCreatedTicket ? (
            /* Newly Created Ticket Boarding Pass celebrate viewport */
            <div className="bg-white border border-gray-200/90 rounded-2xl p-6 md:p-8 shadow-md">
              <button
                type="button"
                onClick={() => setNewlyCreatedTicket(null)}
                className="mb-4 text-xs font-bold text-gray-500 hover:text-primary hover:underline flex items-center gap-1 cursor-pointer"
              >
                &larr; Get back to buscando buses list
              </button>
              <TicketPass 
                booking={newlyCreatedTicket}
                onClose={() => setNewlyCreatedTicket(null)}
                onGoToBookings={() => {
                  setNewlyCreatedTicket(null);
                  setActiveTab('bookings');
                }}
              />
            </div>
          ) : (
            /* Regular search layout viewport */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Sidebars controls */}
              <aside className="lg:col-span-4 space-y-5" id="filter-sidebar">
                {/* Router Info Modification */}
                <SearchModification 
                  tripDetails={tripDetails}
                  setTripDetails={setTripDetails}
                  onSearchChange={handleSearchModification}
                />

                {/* Filters card */}
                <Filters 
                  filters={filters}
                  setFilters={setFilters}
                  busesFoundCount={processedBuses.length}
                />
              </aside>

              {/* Right Results column */}
              <section className="lg:col-span-8 space-y-4">
                
                {/* Column summary & sort trigger */}
                <div className="flex items-center justify-between px-2 bg-white/40 p-2 rounded-xl border border-gray-100 shadow-xs">
                  <span className="text-xs md:text-sm font-extrabold text-slate-800">
                    {processedBuses.length} dynamic bus{processedBuses.length !== 1 ? 'es' : ''} found
                  </span>
                  
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Sort by:</span>
                    <div className="relative">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as any)}
                        className="bg-white border border-gray-200/80 rounded-lg text-xs font-extrabold py-1.5 pl-2.5 pr-8 text-primary shadow-xs focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden cursor-pointer appearance-none"
                      >
                        <option value="earliest">🕒 Earliest</option>
                        <option value="cheapest">💵 Cheapest</option>
                        <option value="fastest">⚡ Fastest</option>
                      </select>
                      <ChevronsUpDown className="absolute right-2 top-2.5 h-3.5 w-3.5 text-primary pointer-events-none" />
                    </div>
                  </div>
                </div>

                {/* Cards rendering */}
                <div className="space-y-4" id="results-cards-stack">
                  {processedBuses.length === 0 ? (
                    <div className="bg-white border border-gray-200 rounded-xl p-10 text-center space-y-4 flex flex-col items-center">
                      <div className="bg-amber-100 text-amber-800 w-12 h-12 rounded-full flex items-center justify-center">
                        <AlertCircle className="h-6 w-6 stroke-[2]" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-sm text-gray-800">No coaches match filters</h4>
                        <p className="text-xs text-gray-500 max-w-sm">
                          Try resetting filters or adjusting budget thresholds to find schedules on this route.
                        </p>
                      </div>
                      <button
                        onClick={() => setFilters({ departureTimeSlots: [], busTypes: [], maxPrice: 200 })}
                        className="bg-primary hover:bg-primary-container text-white text-xs font-extrabold py-2 px-4 rounded-lg transition-colors cursor-pointer"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    processedBuses.map((bus) => (
                      <BusCard 
                        key={bus.id}
                        bus={bus}
                        tripDetails={tripDetails}
                        expandedBusId={expandedBusId}
                        setExpandedBusId={setExpandedBusId}
                        onConfirmBooking={(confirmedBus, selectedSeats) => {
                          setActiveCheckout({ bus: confirmedBus, selectedSeats });
                        }}
                      />
                    ))
                  )}
                </div>

              </section>

            </div>
          )}

        </main>
      )}

      {/* Bookings View History List Tab */}
      {activeTab === 'bookings' && (
        <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-6 py-6">
          <MyBookings onGoToSearch={() => setActiveTab('search')} />
        </main>
      )}

      {/* About Us Tab */}
      {activeTab === 'about' && (
        <main className="flex-grow w-full max-w-[1280px] mx-auto px-4 md:px-6 py-8">
          <AboutUs />
        </main>
      )}

      {/* Booking Checkout passenger modal overlay */}
      {activeCheckout && (
        <BookingModal 
          bus={activeCheckout.bus}
          selectedSeats={activeCheckout.selectedSeats}
          date={tripDetails.date}
          fromCity={tripDetails.fromCity}
          toCity={tripDetails.toCity}
          onClose={() => setActiveCheckout(null)}
          onBookingComplete={handleBookingComplete}
        />
      )}

      {/* Footer bar */}
      <Footer onNavClick={(tab) => {
        setActiveTab(tab);
        handleSearchModification();
      }} />

    </div>
  );
}
