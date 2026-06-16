import { useState } from 'react';
import { Armchair, Compass, ArrowDownToLine, ArrowUpFromLine, CheckCircle2 } from 'lucide-react';
import { Bus } from '../types';

interface SeatSelectionProps {
  bus: Bus;
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  onConfirm: () => void;
  travelerLimit: number;
}

export default function SeatSelection({ bus, selectedSeats, onToggleSeat, onConfirm, travelerLimit }: SeatSelectionProps) {
  // Seat state representation: Seater (4cols: A B | walkway | C D) or Sleeper (3cols: A | walkway | B C)
  // For sleeper we support Lower & Upper sections (Decks) to make it premium!
  const [activeDeck, setActiveDeck] = useState<'lower' | 'upper'>('lower');

  const maxRows = bus.rows;
  const isSleeper = bus.layoutType === 'sleeper';
  
  // Columns
  const cols = isSleeper ? ['A', 'B', 'C'] : ['A', 'B', 'C', 'D'];

  const getSeatId = (row: number, col: string, deck: 'lower' | 'upper') => {
    return isSleeper ? `${deck[0].toUpperCase()}-${row}${col}` : `${row}${col}`;
  };

  const handleSeatClick = (seatId: string) => {
    const isOccupied = bus.occupiedSeats.includes(seatId);
    if (isOccupied) return;

    const isSelected = selectedSeats.includes(seatId);
    if (!isSelected && selectedSeats.length >= travelerLimit) {
      alert(`You can only select up to ${travelerLimit} seats as requested in your Trip Details.`);
      return;
    }
    
    onToggleSeat(seatId);
  };

  const renderSeatIcon = (seatId: string, isSelected: boolean, isOccupied: boolean) => {
    // Sleeper berths look like beds/rectangles, seater looks like standard chairs!
    if (isSleeper) {
      return (
        <div 
          className={`w-full h-11 rounded-md border flex flex-col justify-between p-1 text-[10px] font-bold transition-all relative ${
            isOccupied 
              ? 'bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed' 
              : isSelected
                ? 'bg-primary border-primary text-white shadow-sm ring-2 ring-primary/20 scale-[1.03]'
                : 'bg-white hover:bg-primary/5 hover:border-primary border-gray-200 text-gray-500 hover:text-primary'
          }`}
        >
          <div className="flex justify-between items-center w-full">
            <span>{seatId.replace('L-', '').replace('U-', '')}</span>
            <div className={`w-2.5 h-1.5 rounded-xs ${isOccupied ? 'bg-gray-200' : isSelected ? 'bg-white' : 'bg-primary/30'}`} title="Pillow" />
          </div>
          <div className={`h-1.5 w-full rounded-xs ${isOccupied ? 'bg-gray-200/55' : isSelected ? 'bg-white/30' : 'bg-gray-100'} self-end`} />
        </div>
      );
    }

    // Seater look
    return (
      <div 
        className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center text-xs font-bold transition-all ${
          isOccupied 
            ? 'bg-gray-100 border-gray-200 text-gray-300 cursor-not-allowed' 
            : isSelected
              ? 'bg-primary border-primary text-white shadow-sm scale-105'
              : 'bg-white hover:bg-primary/5 hover:border-primary border-gray-300 text-gray-700 hover:text-primary'
        }`}
      >
        <Armchair className="h-4.5 w-4.5 stroke-[2]" />
      </div>
    );
  };

  return (
    <div className="p-4 md:p-6 bg-slate-50 rounded-xl border border-gray-200/60 mt-3 animate-slide-down">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Layout Column */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          {/* Deck tab controller for Sleeper Buses */}
          {isSleeper && (
            <div className="flex gap-2 mb-6 bg-gray-200/60 p-1 rounded-lg w-full max-w-xs justify-center">
              <button
                type="button"
                onClick={() => setActiveDeck('lower')}
                className={`flex-1 py-1.5 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeDeck === 'lower' ? 'bg-white text-primary shadow-xs' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <ArrowDownToLine className="h-3.5 w-3.5" />
                Lower Deck
              </button>
              <button
                type="button"
                onClick={() => setActiveDeck('upper')}
                className={`flex-1 py-1.5 px-3 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeDeck === 'upper' ? 'bg-white text-primary shadow-xs' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <ArrowUpFromLine className="h-3.5 w-3.5" />
                Upper Deck
              </button>
            </div>
          )}

          {/* Core bus chassis simulation */}
          <div className="w-full max-w-[320px] bg-white border border-gray-200 shadow-md rounded-2xl p-5 relative border-t-8 border-t-primary/75">
            
            {/* Front windshield & driver wheel */}
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-1.5 text-gray-400">
                <Compass className="h-4.5 w-4.5 text-gray-300 animate-spin-slow" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Front Deck</span>
              </div>
              {/* Driver Steering wheel representation on Right side */}
              <div className="flex flex-col items-center mr-1" title="Driver Seat">
                <div className="w-6 h-6 border-4 border-dashed border-gray-400 rounded-full flex items-center justify-center animate-spin-slow">
                  <div className="w-2 h-2 bg-gray-400 rounded-full" />
                </div>
                <span className="text-[8px] font-bold text-gray-400 uppercase mt-1">Driver</span>
              </div>
            </div>

            {/* Seat selection rendering */}
            <div className="space-y-4">
              {Array.from({ length: maxRows }).map((_, rIndex) => {
                const rowNum = rIndex + 1;
                return (
                  <div key={rowNum} className="flex justify-between items-center gap-2">
                    {/* Left Column(s) */}
                    {isSleeper ? (
                      /* Sleeper Layout is 1 Seat | walkway | 2 Seats */
                      <>
                        <div className="w-[28%]">
                          {(() => {
                            const seatId = getSeatId(rowNum, 'A', activeDeck);
                            const isSelected = selectedSeats.includes(seatId);
                            const isOccupied = bus.occupiedSeats.includes(seatId);
                            return (
                              <button
                                type="button"
                                onClick={() => handleSeatClick(seatId)}
                                className="w-full text-left focus:outline-hidden"
                              >
                                {renderSeatIcon(seatId, isSelected, isOccupied)}
                              </button>
                            );
                          })()}
                        </div>

                        {/* Walkway in center */}
                        <div className="w-8 flex justify-center text-[10px] text-gray-300 font-medium rotate-90 tracking-widest">
                          WALKWAY
                        </div>

                        {/* Right column (Double berths B and C) */}
                        <div className="w-[52%] flex gap-2">
                          {['B', 'C'].map(col => {
                            const seatId = getSeatId(rowNum, col, activeDeck);
                            const isSelected = selectedSeats.includes(seatId);
                            const isOccupied = bus.occupiedSeats.includes(seatId);
                            return (
                              <button
                                key={col}
                                type="button"
                                onClick={() => handleSeatClick(seatId)}
                                className="flex-grow select-none focus:outline-hidden"
                              >
                                {renderSeatIcon(seatId, isSelected, isOccupied)}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    ) : (
                      /* Seater Layout is 2 Seats | walkway | 2 Seats */
                      <>
                        <div className="flex gap-2 w-[42%]">
                          {['A', 'B'].map(col => {
                            const seatId = getSeatId(rowNum, col, activeDeck);
                            const isSelected = selectedSeats.includes(seatId);
                            const isOccupied = bus.occupiedSeats.includes(seatId);
                            return (
                              <button
                                key={col}
                                type="button"
                                onClick={() => handleSeatClick(seatId)}
                                className="flex-1 select-none focus:outline-hidden"
                              >
                                {renderSeatIcon(seatId, isSelected, isOccupied)}
                              </button>
                            );
                          })}
                        </div>

                        {/* Walkway in center */}
                        <div className="w-6 flex justify-center text-[9px] text-gray-300 font-semibold tracking-wider">
                          ||
                        </div>

                        <div className="flex gap-2 w-[42%]">
                          {['C', 'D'].map(col => {
                            const seatId = getSeatId(rowNum, col, activeDeck);
                            const isSelected = selectedSeats.includes(seatId);
                            const isOccupied = bus.occupiedSeats.includes(seatId);
                            return (
                              <button
                                key={col}
                                type="button"
                                onClick={() => handleSeatClick(seatId)}
                                className="flex-1 select-none focus:outline-hidden"
                              >
                                {renderSeatIcon(seatId, isSelected, isOccupied)}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Back Deck */}
            <div className="mt-5 pt-3 border-t border-gray-100 flex justify-center text-[10px] uppercase font-bold tracking-wider text-gray-300">
              Rear Engine
            </div>
          </div>
        </div>

        {/* Legend & Checkout summaries on Right Column of seat layout container */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white p-4 rounded-xl border border-gray-100 space-y-3 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Legend</h4>
            <div className="grid grid-cols-3 gap-2">
              <div className="flex items-center gap-2">
                <div className={`border rounded-md ${isSleeper ? 'w-5 h-7' : 'w-5 h-5'} border-gray-300 bg-white`} />
                <span className="text-xs font-medium text-gray-600">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`border rounded-md ${isSleeper ? 'w-5 h-7' : 'w-5 h-5'} border-gray-200 bg-gray-100`} />
                <span className="text-xs font-medium text-gray-600">Occupied</span>
              </div>
              <div className="flex items-center gap-2">
                <div className={`border rounded-md ${isSleeper ? 'w-5 h-7' : 'w-5 h-5'} border-primary bg-primary`} />
                <span className="text-xs font-medium text-gray-600">Selected</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-5 rounded-xl border border-gray-100 space-y-4 shadow-xs">
            <h4 className="text-sm font-semibold text-gray-800">Booking Details</h4>
            
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Selected Seats:</span>
                <span className="font-bold text-gray-800">
                  {selectedSeats.length > 0 ? (
                    selectedSeats.map(s => s.replace('L-', 'L').replace('U-', 'U')).join(', ')
                  ) : (
                    <span className="text-gray-400 font-normal italic">None selected</span>
                  )}
                </span>
              </div>
              
              <div className="flex justify-between text-gray-500">
                <span>Base Fare (per seat):</span>
                <span className="font-semibold text-gray-700">${bus.price}</span>
              </div>

              {selectedSeats.length > 0 && isSleeper && (
                <div className="flex justify-between text-[11px] text-amber-600 font-semibold bg-amber-50 p-1.5 rounded-md">
                  <span>* Deck comfort charge:</span>
                  <span>Included</span>
                </div>
              )}
              
              <div className="pt-3 border-t border-gray-100 flex justify-between items-end">
                <span className="text-gray-700 font-semibold">Total Amount:</span>
                <span className="text-2xl font-black text-primary">${bus.price * selectedSeats.length}</span>
              </div>
            </div>

            {selectedSeats.length > 0 ? (
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-2.5 rounded-lg flex items-center gap-2 text-xs font-medium md:mb-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                <span>
                  You selected <b>{selectedSeats.length}</b> of <b>{travelerLimit}</b> seats requested.
                </span>
              </div>
            ) : (
              <div className="bg-blue-50 text-blue-800 border border-blue-100 px-3 py-2.5 rounded-lg text-xs font-medium md:mb-2">
                Please select at least one seat to proceed. Tap on a physical seat/berth.
              </div>
            )}

            <button
              type="button"
              disabled={selectedSeats.length === 0}
              onClick={onConfirm}
              className="w-full bg-primary hover:bg-primary-container text-white py-3 rounded-lg text-sm font-bold shadow-md cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[98]"
            >
              Confirm Seats
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
