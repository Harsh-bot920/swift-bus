import { Bus, BusType } from './types';

export const CITIES = [
  'San Francisco',
  'Los Angeles',
  'Seattle',
  'Portland',
  'New York',
  'Boston',
  'Las Vegas'
];

interface StationInfo {
  detail: string;
  defaultDuration: string;
  basePrice: number;
}

// Map key: "From -> To", Value details
export const ROUTE_DEFAULTS: Record<string, { fromDetail: string; toDetail: string; duration: string; priceMultiplier: number }> = {
  'San Francisco -> Los Angeles': {
    fromDetail: 'SF Salesforce',
    toDetail: 'LA Union Station',
    duration: '6h 30m',
    priceMultiplier: 1.0,
  },
  'Los Angeles -> San Francisco': {
    fromDetail: 'LA Union Station',
    toDetail: 'SF Salesforce',
    duration: '6h 45m',
    priceMultiplier: 1.0,
  },
  'New York -> Boston': {
    fromDetail: 'NYC Port Authority',
    toDetail: 'Boston South Station',
    duration: '4h 15m',
    priceMultiplier: 0.8,
  },
  'Boston -> New York': {
    fromDetail: 'Boston South Station',
    toDetail: 'NYC Port Authority',
    duration: '4h 30m',
    priceMultiplier: 0.8,
  },
  'Seattle -> Portland': {
    fromDetail: 'King Street Station',
    toDetail: 'Portland Union Station',
    duration: '3h 30m',
    priceMultiplier: 0.6,
  },
  'Portland -> Seattle': {
    fromDetail: 'Portland Union Station',
    toDetail: 'King Street Station',
    duration: '3h 45m',
    priceMultiplier: 0.6,
  },
  'Los Angeles -> Las Vegas': {
    fromDetail: 'LA Hollywood',
    toDetail: 'Vegas Strip Station',
    duration: '5h 15m',
    priceMultiplier: 0.9,
  },
  'Las Vegas -> Los Angeles': {
    fromDetail: 'Vegas Strip Station',
    toDetail: 'LA Hollywood',
    duration: '5h 30m',
    priceMultiplier: 0.9,
  }
};

// Seed buses
const BUS_SEEDS = [
  {
    name: 'Stellar Transit',
    type: 'AC Sleeper' as BusType,
    rating: 4.8,
    departureOffsetHour: 8,
    priceBase: 64,
    originalPrice: 85,
    amenities: ['Free WiFi', 'Power Outlets', 'Reclining Seats'],
    warning: 'Only 4 seats left!',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3, // sleeper is usually 3 columns: Left (A) | walkway | Middle (B) Right (C)
  },
  {
    name: 'SwiftExpress',
    type: 'AC Seater' as BusType,
    rating: 4.5,
    departureOffsetHour: 10,
    priceBase: 45,
    amenities: ['Reclining Seats', 'Foldable Tables', 'USB Charger'],
    warning: '',
    layoutType: 'seater' as const,
    rows: 10,
    seatsPerRow: 4, // seater is 4 columns: Left (A, B) | walkway | Right (C, D)
  },
  {
    name: 'Blue Horizon',
    type: 'AC Sleeper' as BusType, // Change to 'AC Sleeper' corresponding to screenshot/type support, but styled 'Luxury Sleeper'
    rating: 4.9,
    departureOffsetHour: 22,
    priceBase: 120,
    amenities: ['Meal Included', 'Blanket & Pillow', 'Overnight Trip', 'Reading Light'],
    warning: '',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  },
  {
    name: 'Coastline Cruiser',
    type: 'Non-AC Sleeper' as BusType,
    rating: 4.2,
    departureOffsetHour: 5,
    priceBase: 38,
    originalPrice: 50,
    amenities: ['Water Bottle', 'Blanket & Pillow'],
    warning: 'Last few tickets!',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  },
  {
    name: 'Redwood Express',
    type: 'AC Seater' as BusType,
    rating: 4.6,
    departureOffsetHour: 13,
    priceBase: 55,
    amenities: ['Free WiFi', 'Reclining Seats', 'Cup Holders'],
    warning: 'Only 3 seats left!',
    layoutType: 'seater' as const,
    rows: 10,
    seatsPerRow: 4,
  },
  {
    name: 'Horizon Elite',
    type: 'AC Sleeper' as BusType,
    rating: 4.7,
    departureOffsetHour: 16,
    priceBase: 88,
    amenities: ['Free WiFi', 'Blanket & Pillow', 'Individual AC'],
    warning: '',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  },
  {
    name: 'Sunset Seater',
    type: 'Non-AC Seater' as BusType,
    rating: 4.0,
    departureOffsetHour: 18,
    priceBase: 25,
    amenities: ['Regular schedule', 'Luggage Space'],
    warning: '',
    layoutType: 'seater' as const,
    rows: 10,
    seatsPerRow: 4,
  },
  {
    name: 'Metropolitan Direct',
    type: 'AC Seater' as BusType,
    rating: 4.4,
    departureOffsetHour: 11,
    priceBase: 49,
    amenities: ['Power Outlets', 'Reclining Seats'],
    warning: '',
    layoutType: 'seater' as const,
    rows: 10,
    seatsPerRow: 4,
  },
  {
    name: 'Silver Dart',
    type: 'AC Sleeper' as BusType,
    rating: 4.6,
    departureOffsetHour: 23,
    priceBase: 95,
    originalPrice: 110,
    amenities: ['Meal Included', 'Free WiFi', 'Power Outlets'],
    warning: 'Only 5 seats left!',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  },
  {
    name: 'Voyager Line',
    type: 'Non-AC Sleeper' as BusType,
    rating: 4.1,
    departureOffsetHour: 3,
    priceBase: 35,
    amenities: ['Blanket & Pillow'],
    warning: '',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  },
  {
    name: 'Valley Link',
    type: 'Non-AC Seater' as BusType,
    rating: 3.9,
    departureOffsetHour: 15,
    priceBase: 22,
    amenities: ['Air cooled', 'Luggage space'],
    warning: '',
    layoutType: 'seater' as const,
    rows: 10,
    seatsPerRow: 4,
  },
  {
    name: 'Pioneer Express',
    type: 'AC Sleeper' as BusType,
    rating: 4.7,
    departureOffsetHour: 7,
    priceBase: 70,
    amenities: ['Free WiFi', 'USB Charger', 'Premium Water'],
    warning: 'Selling fast!',
    layoutType: 'sleeper' as const,
    rows: 6,
    seatsPerRow: 3,
  }
];

// Seed generator to make everything dynamic yet deterministic based on route & date
export function getBuses(from: string, to: string, dateStr: string): Bus[] {
  const routeKey = `${from} -> ${to}`;
  const defaults = ROUTE_DEFAULTS[routeKey] || {
    fromDetail: `${from.substring(0, 3)} Terminal`,
    toDetail: `${to.substring(0, 3)} Intercity Bus Station`,
    duration: '5h 00m',
    priceMultiplier: 0.8,
  };

  // Create hash seed from route and date to deterministically set occupied seats and modify pricing
  const hashSeed = (from.length * 3) + (to.length * 7) + (dateStr.length * 2);

  return BUS_SEEDS.map((seed, index) => {
    // Deterministic prices based on multiplier and bus index offset
    const finalPrice = Math.round(seed.priceBase * defaults.priceMultiplier);
    const finalOriginalPrice = seed.originalPrice 
      ? Math.round(seed.originalPrice * defaults.priceMultiplier) 
      : undefined;

    // Format departure and arrival times based on offset
    const depHourNum = (seed.departureOffsetHour + (index % 3)) % 24;
    const depHourStr = depHourNum.toString().padStart(2, '0');
    // Calculate custom minutes
    const depMinStr = ((index * 15) % 60).toString().padStart(2, '0');
    const departureTime = `${depHourStr}:${depMinStr}`;

    // Calculate arrival time based on duration
    const durationParts = defaults.duration.split(' ');
    const durationHours = parseInt(durationParts[0]) || 5;
    const durationMins = parseInt(durationParts[1]) || 0;

    const arrHourNum = (depHourNum + durationHours + Math.floor((parseInt(depMinStr) + durationMins) / 60)) % 24;
    const arrMinNum = (parseInt(depMinStr) + durationMins) % 60;
    const arrivalTime = `${arrHourNum.toString().padStart(2, '0')}:${arrMinNum.toString().padStart(2, '0')}`;

    // Deterministically figure occupied seats
    const occupiedSeats: string[] = [];
    const totalPossibleSeats = seed.rows * seed.seatsPerRow;
    // Occupy about 35% - 65% of seats randomly but consistently
    const fillPercent = 0.35 + ((hashSeed + index) % 4) * 0.1; 
    const seatCols = seed.layoutType === 'seater' ? ['A', 'B', 'C', 'D'] : ['A', 'B', 'C'];
    
    for (let r = 1; r <= seed.rows; r++) {
      for (const col of seatCols) {
        // Deterministic seat occupancy selector
        const seatId = `${r}${col}`;
        const seatHash = (r * 13) + (col.charCodeAt(0) * 17) + hashSeed + index;
        if ((seatHash % 100) / 100 < fillPercent) {
          occupiedSeats.push(seatId);
        }
      }
    }

    return {
      id: `${from.substring(0,2).toLowerCase()}-${to.substring(0,2).toLowerCase()}-${index}-${seed.name.replace(/\s+/g, '-').toLowerCase()}`,
      name: seed.name,
      type: seed.type,
      rating: seed.rating,
      departureTime,
      departureDetail: defaults.fromDetail,
      arrivalTime,
      arrivalDetail: defaults.toDetail,
      duration: defaults.duration,
      price: finalPrice,
      originalPrice: finalOriginalPrice,
      amenities: seed.amenities,
      warning: seed.warning,
      occupiedSeats,
      rows: seed.rows,
      seatsPerRow: seed.seatsPerRow,
      layoutType: seed.layoutType,
    };
  });
}
