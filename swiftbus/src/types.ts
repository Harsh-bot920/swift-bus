export type BusType = 'AC Sleeper' | 'AC Seater' | 'Non-AC Sleeper' | 'Non-AC Seater';

export type DepartureTimeSlot = 'before_6_am' | '6_am_12_pm' | '12_pm_6_pm' | 'after_6_pm';

export interface TripDetails {
  fromCity: string;
  toCity: string;
  date: string;
  travelers: number;
}

export interface FilterState {
  departureTimeSlots: DepartureTimeSlot[];
  busTypes: BusType[];
  maxPrice: number;
}

export interface Bus {
  id: string;
  name: string;
  type: BusType;
  rating: number;
  departureTime: string; // "08:00"
  departureDetail: string; // "SF Salesforce"
  arrivalTime: string; // "14:30"
  arrivalDetail: string; // "LA Union Station"
  duration: string; // "6h 30m"
  price: number;
  originalPrice?: number;
  amenities: string[];
  warning?: string;
  occupiedSeats: string[];
  rows: number;
  seatsPerRow: number; // usually 4 for seating, or sleeper configuration
  layoutType: 'seater' | 'sleeper';
}

export interface Passenger {
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
}

export interface Booking {
  id: string;
  busId: string;
  busName: string;
  busType: BusType;
  fromCity: string;
  toCity: string;
  departureDetail: string;
  arrivalDetail: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  seats: string[];
  totalPrice: number;
  passengers: Passenger[];
  bookingTime: string;
  ticketNumber: string;
}
