import React, { useState } from 'react';
import { Bus, MapPin, Calendar, Users, ShieldCheck, Sparkles, Coffee, HeartHandshake } from 'lucide-react';
import { CITIES } from '../data';
import { TripDetails } from '../types';

interface HomeHeroProps {
  tripDetails: TripDetails;
  setTripDetails: (details: TripDetails) => void;
  onSearchSubmit: () => void;
}

export default function HomeHero({ tripDetails, setTripDetails, onSearchSubmit }: HomeHeroProps) {
  const [fromCity, setFromCity] = useState(tripDetails.fromCity);
  const [toCity, setToCity] = useState(tripDetails.toCity === tripDetails.fromCity ? CITIES[1] : tripDetails.toCity);
  const [date, setDate] = useState(tripDetails.date);
  const [travelers, setTravelers] = useState(tripDetails.travelers);
  const [err, setErr] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (fromCity === toCity) {
      setErr('Departure and destination cities must be different.');
      return;
    }
    setErr('');
    setTripDetails({
      fromCity,
      toCity,
      date,
      travelers
    });
    onSearchSubmit(); // switches tab to search results
  };

  const featureCards = [
    {
      icon: Sparkles,
      title: 'Premium Comfort',
      desc: 'Ergonomic luxury sleepers with pillows, blankets, reading lights, and direct power outlet chargers.'
    },
    {
      icon: Coffee,
      title: 'On-Board Catering',
      desc: 'Complimentary snack boxes, fresh cookies, and refreshing bottled mineral water on premium routes.'
    },
    {
      icon: ShieldCheck,
      title: 'Safe & Verified',
      desc: 'Tested safety protocols, professional vetted operators, and fully encrypted checkout mechanisms.'
    },
    {
      icon: HeartHandshake,
      title: '24/7 Priority Support',
      desc: 'Always-on help desk ready to handle seat modifications, delays, or immediate cancellations.'
    }
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      
      {/* Hero Header Area */}
      <div className="relative rounded-2xl overflow-hidden bg-radial from-slate-900 to-primary/95 text-white p-6 md:p-12 shadow-xl border border-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-white/10 text-white rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-amber-300 fill-amber-300" /> Redefining Bus Commuting
            </div>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Premium Intercity <span className="text-amber-300">Travel</span> Made Simple.
            </h1>
            <p className="text-sm md:text-base text-gray-200/90 leading-relaxed font-medium">
              SwiftBus brings premium layouts, fully-reclining berths, complimentary meals, and high-speed routes to modern commuters. Skip the airport stress.
            </p>
          </div>

          {/* Embedded Interactive Search Widget */}
          <div className="lg:col-span-6">
            <div className="bg-white text-gray-800 p-5 md:p-6 rounded-xl shadow-2xl border border-gray-100">
              <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center gap-1.5 border-b border-gray-100 pb-2">
                <Bus className="h-5 w-5 text-primary" /> Book Your Next Ride
              </h3>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* From */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Departure From</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <select
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden cursor-pointer"
                      >
                        {CITIES.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* To */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Destination To</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 h-5 w-5 text-primary animate-pulse" />
                      <select
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden cursor-pointer"
                      >
                        {CITIES.map(c => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Date */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Travel Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                      <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2 text-sm font-medium focus:ring-1 focus:ring-primary outline-hidden cursor-pointer"
                        required
                      />
                    </div>
                  </div>

                  {/* Travelers counter */}
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Pass count</label>
                    <div className="relative flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5">
                      <div className="flex items-center gap-1.5">
                        <Users className="h-4.5 w-4.5 text-gray-400" />
                        <span className="text-xs font-semibold text-gray-700">{travelers} traveler(s)</span>
                      </div>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          disabled={travelers <= 1}
                          onClick={() => setTravelers(t => t - 1)}
                          className="w-6 h-6 rounded-md bg-white border border-gray-200 flex items-center justify-center font-bold text-xs disabled:opacity-40"
                        >
                          -
                        </button>
                        <button
                          type="button"
                          disabled={travelers >= 6}
                          onClick={() => setTravelers(t => t + 1)}
                          className="w-6 h-6 rounded-md bg-white border border-gray-200 flex items-center justify-center font-bold text-xs disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {err && (
                  <p className="text-xs text-rose-600 bg-rose-50 border border-rose-100 p-2.5 rounded-lg text-center font-medium">
                    {err}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-lg text-sm font-bold shadow-md active:scale-[98] transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  Find Buses Now
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section Grid */}
      <div className="space-y-6">
        <div className="text-center space-y-1.5 max-w-xl mx-auto">
          <span className="text-primary font-bold text-xs uppercase tracking-widest block">SwiftBus Comfort API</span>
          <h2 className="text-2xl font-black text-gray-800">Redefining Long-Distance Road Journeys</h2>
          <p className="text-xs md:text-sm text-gray-500">Every seat matches premium, high-speed standards. We engineer comfortable, luxurious, and timely schedules.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" id="features-list">
          {featureCards.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-xl p-5 shadow-xs flex flex-col space-y-2.5">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Icon className="h-5.5 w-5.5 text-primary stroke-[2]" />
                </div>
                <h4 className="font-extrabold text-sm text-gray-800">{feat.title}</h4>
                <p className="text-xs text-gray-500 leading-relaxed font-medium">{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
