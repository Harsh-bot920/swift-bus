import { useState, useEffect } from 'react';
import { BookOpen, Bus, Calendar, Armchair, Ticket, XCircle, ChevronRight, RefreshCw, Eye } from 'lucide-react';
import { Booking } from '../types';
import TicketPass from './TicketPass';

interface MyBookingsProps {
  onGoToSearch: () => void;
}

export default function MyBookings({ onGoToSearch }: MyBookingsProps) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('swiftbus_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse bookings from cache: ', e);
      }
    }
  }, []);

  const handleCancelBooking = (bookingId: string) => {
    const confirmCancel = window.confirm('Are you sure you want to cancel this bus ticket? This action is irreversible.');
    if (!confirmCancel) return;

    const updated = bookings.filter(b => b.id !== bookingId);
    setBookings(updated);
    localStorage.setItem('swiftbus_bookings', JSON.stringify(updated));
    alert('Your reservation was cancelled successfully. Any payment has been refunded to your card.');
  };

  if (selectedBooking) {
    return (
      <div className="bg-white border border-gray-200/80 p-6 rounded-2xl shadow-xs">
        <button
          onClick={() => setSelectedBooking(null)}
          className="mb-4 text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
        >
          &larr; Back to My Bookings list
        </button>
        <TicketPass 
          booking={selectedBooking} 
          onClose={() => setSelectedBooking(null)} 
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center pb-3 border-b border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            My Bookings
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">Manage and track your active bus reservations.</p>
        </div>
        <span className="bg-primary/10 text-primary font-bold text-xs py-1 px-2.5 rounded-full">
          {bookings.length} Reservation{bookings.length !== 1 ? 's' : ''}
        </span>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-gray-200/85 rounded-2xl p-10 text-center space-y-5 shadow-xs flex flex-col items-center justify-center min-h-[340px] animate-fade-in">
          <div className="w-16 h-16 bg-gray-100/70 rounded-full flex items-center justify-center text-gray-400">
            <Ticket className="h-9 w-9 text-gray-400 stroke-[1.5]" />
          </div>
          <div className="space-y-1.5 max-w-sm">
            <h3 className="text-lg font-bold text-gray-800">No boarding passes found</h3>
            <p className="text-xs text-gray-500">
              You haven't purchased any tickets for current sessions. Your secure local vault is empty.
            </p>
          </div>
          <button
            onClick={onGoToSearch}
            className="bg-primary hover:bg-primary-container text-white py-2.5 px-6 rounded-lg text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer flex items-center gap-1.5"
          >
            <Bus className="h-4 w-4" />
            Search and Book Buses
          </button>
        </div>
      ) : (
        <div className="space-y-4" id="bookings-grid">
          {bookings.map((booking) => {
            const seatsStr = booking.seats.map(s => s.replace('L-', 'L').replace('U-', 'U')).join(', ');
            return (
              <div 
                key={booking.id} 
                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-xs hover:border-gray-300 transition-all flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-gray-100"
              >
                {/* Trip Overview */}
                <div className="p-5 flex-grow space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-xs text-primary bg-primary/5 border border-primary/10 px-2.5 py-0.5 rounded-full font-mono uppercase">
                      Pass: {booking.ticketNumber}
                    </span>
                    <span className="text-xs text-gray-400 font-semibold">{booking.bookingTime}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-sm">
                      <span className="text-xs font-semibold text-gray-400 uppercase block">Route</span>
                      <span className="font-extrabold text-gray-800">{booking.fromCity} &rarr; {booking.toCity}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                    <div className="text-xs">
                      <span className="text-gray-400 font-medium block">Date</span>
                      <span className="font-bold text-gray-700">{booking.date}</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-400 font-medium block">Time</span>
                      <span className="font-bold text-gray-700 font-mono">{booking.departureTime} - {booking.arrivalTime}</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-400 font-medium block">Seat No</span>
                      <span className="font-extrabold text-primary font-mono">{seatsStr}</span>
                    </div>
                    <div className="text-xs">
                      <span className="text-gray-400 font-medium block">Passengers</span>
                      <span className="font-bold text-gray-700">{booking.passengers.length} traveler(s)</span>
                    </div>
                  </div>
                </div>

                {/* Booking controls */}
                <div className="p-5 flex flex-row md:flex-col justify-between md:justify-center items-center gap-3 bg-gray-50/40 md:w-56 flex-shrink-0">
                  <div className="text-left md:text-center w-full">
                    <span className="text-[10px] text-gray-400 font-bold uppercase block">Amount Paid</span>
                    <span className="text-lg font-black text-gray-800">${booking.totalPrice}</span>
                  </div>
                  
                  <div className="flex flex-wrap md:flex-nowrap gap-2 w-full">
                    <button
                      onClick={() => setSelectedBooking(booking)}
                      className="flex-1 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5 text-gray-500" />
                      View
                    </button>
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="flex-1 bg-rose-50 hover:bg-rose-100 border border-rose-100 text-rose-700 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                    >
                      <XCircle className="h-3.5 w-3.5 text-rose-600" />
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
