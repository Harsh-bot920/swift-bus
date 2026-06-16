import { useRef } from 'react';
import { Bus, Clock, Calendar, CheckSquare, Armchair, ChevronRight, CheckCircle, Printer, MapPin, Sparkles } from 'lucide-react';
import { Booking } from '../types';

interface TicketPassProps {
  booking: Booking;
  onClose: () => void;
  onGoToBookings?: () => void;
}

export default function TicketPass({ booking, onClose, onGoToBookings }: TicketPassProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const formatDisplayDate = (dateString: string) => {
    try {
      const options: Intl.DateTimeFormatOptions = { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' };
      return new Date(dateString + 'T00:00:00').toLocaleDateString('en-US', options);
    } catch {
      return dateString;
    }
  };

  const cleanSeats = booking.seats.map(s => s.replace('L-', 'L').replace('U-', 'U')).join(', ');

  const handlePrint = () => {
    // Elegant fallback simulation or browser prompt
    window.print();
  };

  return (
    <div className="flex flex-col items-center justify-center p-3 md:p-6 max-w-xl mx-auto space-y-6">
      
      {/* Success Banner */}
      <div className="text-center space-y-2 animate-fade-in">
        <div className="mx-auto w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-xs mb-1">
          <CheckCircle className="h-7 w-7" />
        </div>
        <h2 className="text-xl md:text-2xl font-black text-gray-800 flex items-center justify-center gap-1.5">
          Booking Confirmed! <Sparkles className="h-5 w-5 text-amber-500 animate-bounce" />
        </h2>
        <p className="text-xs md:text-sm text-gray-500 max-w-md mx-auto">
          Your reservation is verified. We generated a secure digital ticket below. A confirmation has been stored in your active SwiftBus session.
        </p>
      </div>

      {/* Ticket Wrapper */}
      <div 
        ref={ticketRef}
        id="boarding-ticket"
        className="w-full bg-white border border-gray-200/80 rounded-2xl shadow-xl overflow-hidden relative"
      >
        {/* Banner */}
        <div className="bg-primary px-6 py-4 flex justify-between items-center text-white">
          <div className="flex items-center gap-2">
            <Bus className="h-5 w-5 stroke-[2.5]" />
            <span className="font-bold text-sm tracking-widest uppercase">SwiftBus Boarding Pass</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/70 block">Ticket Code</span>
            <span className="font-mono text-sm font-extrabold tracking-wider">{booking.ticketNumber}</span>
          </div>
        </div>

        {/* Cities Section */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-11 gap-4 items-center bg-linear-to-b from-gray-50/40 to-white">
          <div className="md:col-span-5">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Departure City</span>
            <span className="text-lg font-black text-gray-800">{booking.fromCity}</span>
            <span className="text-xs text-gray-500 block mt-0.5"><MapPin className="h-3 w-3 inline mr-1 text-gray-400" />{booking.departureDetail}</span>
          </div>

          <div className="md:col-span-1 flex justify-center text-gray-300 py-2 md:py-0">
            <ChevronRight className="h-6 w-6 rotate-90 md:rotate-0" />
          </div>

          <div className="md:col-span-5 md:text-right">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-1">Destination City</span>
            <span className="text-lg font-black text-gray-800">{booking.toCity}</span>
            <span className="text-xs text-gray-500 block mt-0.5 md:justify-end"><MapPin className="h-3 w-3 inline mr-1 text-gray-400" />{booking.arrivalDetail}</span>
          </div>
        </div>

        {/* Perforated Separating Line */}
        <div className="relative flex items-center my-1 select-none">
          <div className="absolute left-[-12px] w-6 h-6 rounded-full bg-gray-50 border-r border-gray-200" />
          <div className="w-full border-t-2 border-dashed border-gray-200/90 mx-5" />
          <div className="absolute right-[-12px] w-6 h-6 rounded-full bg-gray-50 border-l border-gray-200" />
        </div>

        {/* Ticket Stats & Passengers */}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4 border-b border-gray-100">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Departure Time</span>
              <span className="font-mono text-sm font-bold text-gray-700 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-primary" /> {booking.departureTime}
              </span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Arrival Time</span>
              <span className="font-mono text-sm font-bold text-gray-700">🕒 {booking.arrivalTime}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Travel Date</span>
              <span className="text-sm font-bold text-gray-700">{booking.date}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">Seat Numbers</span>
              <span className="font-mono text-sm font-extrabold text-primary flex items-center gap-1">
                <Armchair className="w-3.5 h-3.5 text-primary" /> {cleanSeats}
              </span>
            </div>
          </div>

          {/* Passenger Registry */}
          <div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block mb-2">Verified Traveler(s)</span>
            <div className="bg-gray-50 rounded-xl border border-gray-100 p-3 space-y-2.5">
              {booking.passengers.map((p, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="font-semibold text-gray-700">{p.name || 'Anonymous (Self)'}</span>
                  </div>
                  <span className="text-gray-500">{p.age} yrs • {p.gender}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-end pt-3 border-t border-gray-100 text-sm">
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Reservations Date</span>
              <span className="text-xs text-gray-500 font-medium">{booking.bookingTime}</span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Total Fare Paid</span>
              <span className="text-xl font-extrabold text-gray-900">${booking.totalPrice}</span>
            </div>
          </div>
        </div>

        {/* Receipt Mock Barcode segment */}
        <div className="bg-slate-50 border-t border-gray-100 px-6 py-5 flex flex-col items-center space-y-2">
          {/* Authentic-looking line-based mock barcode */}
          <div className="w-full max-w-sm flex h-10 items-stretch select-none" title="Scan at boarding gate">
            {[1, 2, 4, 1, 3, 1, 2, 1, 5, 1, 2, 3, 1, 4, 1, 2, 1, 2, 3, 1, 5, 2, 1, 3, 1, 2, 4, 1, 2, 1, 1, 3].map((width, idx) => (
              <div 
                key={idx} 
                className={`flex-grow ${idx % 2 === 0 ? 'bg-black' : 'bg-transparent'}`} 
                style={{ flexBasis: `${width}px` }} 
              />
            ))}
          </div>
          <span className="font-mono text-[9px] tracking-[6px] text-gray-500 uppercase font-semibold">{booking.ticketNumber}-GATE-SFT</span>
        </div>

      </div>

      {/* Action Utilities */}
      <div className="flex flex-wrap gap-3 w-full max-w-md justify-center">
        <button
          onClick={handlePrint}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-2.5 px-4 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer border border-gray-200"
        >
          <Printer className="h-4 w-4 text-gray-600" />
          Print Ticket
        </button>
        {onGoToBookings && (
          <button
            onClick={onGoToBookings}
            className="border-2 border-primary hover:bg-primary/5 text-primary py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            My Trips History
          </button>
        )}
        <button
          onClick={onClose}
          className="bg-primary hover:bg-primary-container text-white py-2.5 px-5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
        >
          Go Back to Search
        </button>
      </div>

    </div>
  );
}
