import React, { useState } from 'react';
import { X, UserRound, ArrowRight, ShieldCheck, CreditCard, Lock, Loader2, Sparkles } from 'lucide-react';
import { Bus, Passenger, Booking } from '../types';

interface BookingModalProps {
  bus: Bus;
  selectedSeats: string[];
  date: string;
  fromCity: string;
  toCity: string;
  onClose: () => void;
  onBookingComplete: (booking: Booking) => void;
}

export default function BookingModal({ bus, selectedSeats, date, fromCity, toCity, onClose, onBookingComplete }: BookingModalProps) {
  const [passengers, setPassengers] = useState<Passenger[]>(
    selectedSeats.map(() => ({ name: '', age: 25, gender: 'Male' }))
  );
  const [payCardNum, setPayCardNum] = useState('');
  const [payExpiry, setPayExpiry] = useState('');
  const [payCvv, setPayCvv] = useState('');
  const [payName, setPayName] = useState('');
  const [step, setStep] = useState<'passengers' | 'payment' | 'authenticating'>('passengers');

  const handlePassengerChange = (index: number, field: keyof Passenger, value: any) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    setPassengers(updated);
  };

  const handlePassengerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('authenticating');

    // Simulate safe secure booking processing time
    setTimeout(() => {
      const ticketNumber = `SWIFT-${Math.floor(100000 + Math.random() * 900000)}`;
      const newBooking: Booking = {
        id: `book-${Date.now()}`,
        busId: bus.id,
        busName: bus.name,
        busType: bus.type,
        fromCity,
        toCity,
        departureDetail: bus.departureDetail,
        arrivalDetail: bus.arrivalDetail,
        departureTime: bus.departureTime,
        arrivalTime: bus.arrivalTime,
        date,
        seats: selectedSeats,
        totalPrice: bus.price * selectedSeats.length,
        passengers,
        bookingTime: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        ticketNumber,
      };

      onBookingComplete(newBooking);
    }, 2000);
  };

  const sanitizedSeats = selectedSeats.map(s => s.replace('L-', 'L').replace('U-', 'U')).join(', ');
  const totalPrice = bus.price * selectedSeats.length;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden border border-gray-200 animate-slide-up">
        
        {/* Top Header */}
        <div className="flex justify-between items-center bg-primary px-6 py-5 text-white">
          <div>
            <h3 className="text-lg font-bold">Complete Reservation</h3>
            <p className="text-xs text-white/85 mt-0.5">{bus.name} • {bus.type}</p>
          </div>
          <button 
            onClick={onClose} 
            className="p-1 hover:bg-white/10 rounded-full text-white transition-colors cursor-pointer"
          >
            <X className="h-5.5 w-5.5" />
          </button>
        </div>

        {/* Dynamic step visual progress indicator */}
        <div className="flex border-b border-gray-100 bg-gray-50/50">
          <div className={`flex-1 py-3 text-center text-xs font-bold border-b-2 ${step === 'passengers' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}>
            1. Passenger Details
          </div>
          <div className={`flex-1 py-3 text-center text-xs font-bold border-b-2 ${step === 'payment' ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}>
            2. Secure Payment
          </div>
          <div className={`flex-1 py-3 text-center text-xs font-bold border-b-2 ${step === 'authenticating' ? 'border-primary text-primary animate-pulse' : 'border-transparent text-gray-400'}`}>
            3. Confirmation
          </div>
        </div>

        {/* Main interactive screen frames */}
        {step === 'passengers' && (
          <form onSubmit={handlePassengerSubmit} className="p-6 space-y-6">
            <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex justify-between items-center text-sm">
              <div className="space-y-0.5">
                <span className="text-gray-400 block text-xs font-semibold uppercase">Route details</span>
                <span className="font-bold text-gray-800">{fromCity} to {toCity}</span>
              </div>
              <div className="text-right space-y-0.5">
                <span className="text-gray-400 block text-xs font-semibold uppercase">Seats selected</span>
                <span className="font-bold text-primary">{sanitizedSeats}</span>
              </div>
            </div>

            <div className="space-y-5 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
              {selectedSeats.map((seat, index) => (
                <div key={seat} className="border border-gray-150 rounded-xl p-4 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                    <div className="bg-primary-container/10 text-primary w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold">
                      {index + 1}
                    </div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-gray-500">
                      Seat {seat.replace('L-', 'L').replace('U-', 'U')} Passenger
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                    <div className="md:col-span-6">
                      <label className="block text-xs font-medium text-gray-600 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={passengers[index].name}
                        onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden"
                      />
                    </div>
                    <div className="md:col-span-3 col-span-6">
                      <label className="block text-xs font-medium text-gray-600 mb-1">Age</label>
                      <input
                        type="number"
                        min="1"
                        max="120"
                        required
                        value={passengers[index].age}
                        onChange={(e) => handlePassengerChange(index, 'age', parseInt(e.target.value) || '')}
                        className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden"
                      />
                    </div>
                    <div className="md:col-span-3 col-span-6">
                      <label className="block text-xs font-medium text-gray-600 mb-1">Gender</label>
                      <select
                        value={passengers[index].gender}
                        onChange={(e) => handlePassengerChange(index, 'gender', e.target.value as any)}
                        className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-1 focus:ring-primary focus:border-transparent outline-hidden cursor-pointer"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-400">Grand Total</span>
                <span className="block text-xl font-bold text-gray-800">${totalPrice}</span>
              </div>
              <button
                type="submit"
                className="bg-primary hover:bg-primary-container text-white py-2.5 px-6 rounded-lg text-sm font-bold flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
              >
                Proceed to Pay
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </form>
        )}

        {/* Secure checkout page */}
        {step === 'payment' && (
          <form onSubmit={handlePaymentSubmit} className="p-6 space-y-6">
            <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 px-4 py-3 rounded-xl flex items-center gap-2 text-xs font-medium">
              <ShieldCheck className="h-5 w-5 text-emerald-600 flex-shrink-0" />
              <span>We use bank-grade 256-bit encryption. All transactions are fully sandboxed & secure.</span>
            </div>

            <div className="space-y-4">
              <div className="flex border border-gray-200 rounded-xl overflow-hidden justify-between p-4 bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <div className="bg-primary/10 text-primary p-2 rounded-lg">
                    <Lock className="h-5.5 w-5.5 text-primary" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-gray-400 block uppercase">Billing Amount</span>
                    <span className="text-xl font-black text-gray-800">${totalPrice}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-gray-400 font-semibold self-center">
                  Payment for {selectedSeats.length} Bus Ticket(s)
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Cardholder Name</label>
                  <input
                    type="text"
                    required
                    value={payName}
                    onChange={(e) => setPayName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-hidden focus:ring-1 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Card Number (Mock)</label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={payCardNum}
                      onChange={(e) => setPayCardNum(e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 '))}
                      maxLength={19}
                      placeholder="4111 2222 3333 4444"
                      className="w-full bg-slate-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-sm outline-hidden focus:ring-1 focus:ring-primary focus:border-transparent"
                    />
                    <CreditCard className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-gray-400" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Expiry Date</label>
                    <input
                      type="text"
                      required
                      maxLength={5}
                      value={payExpiry}
                      onChange={(e) => setPayExpiry(e.target.value.replace(/[^0-9/]/g, ''))}
                      placeholder="MM/YY"
                      className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-hidden focus:ring-1 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">CVV</label>
                    <input
                      type="password"
                      required
                      maxLength={3}
                      value={payCvv}
                      onChange={(e) => setPayCvv(e.target.value.replace(/\D/g, ''))}
                      placeholder="***"
                      className="w-full bg-slate-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-sm outline-hidden focus:ring-1 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex gap-3">
              <button
                type="button"
                onClick={() => setStep('passengers')}
                className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-lg text-sm font-semibold hover:bg-gray-50 transition-colors cursor-pointer text-center"
              >
                Back
              </button>
              <button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary-container text-white py-3 rounded-lg text-sm font-bold shadow-md transition-all active:scale-[98] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Lock className="h-4 w-4" />
                Pay ${totalPrice} Securely
              </button>
            </div>
          </form>
        )}

        {/* Simulated verification step */}
        {step === 'authenticating' && (
          <div className="p-10 flex flex-col items-center justify-center text-center space-y-5 min-h-[340px]">
            <Loader2 className="h-12 w-12 text-primary animate-spin" />
            <div className="space-y-2">
              <span className="font-extrabold text-lg text-gray-800 flex items-center justify-center gap-1.5">
                Securing Your Ride <Sparkles className="h-5 w-5 text-amber-500 animate-pulse" />
              </span>
              <p className="text-sm text-gray-500 max-w-sm">
                Authenticating your bank-grade sandbox transaction. Please do not close or refresh this view...
              </p>
            </div>
            <div className="w-full max-w-xs bg-gray-100 h-1.5 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full animate-progress-bar w-[70%]" />
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
