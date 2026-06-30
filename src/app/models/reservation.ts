export interface Reservation {
  id: string;
  checkInDate: string;
  checkOutDate: string;
  guestName: string;
  guestEmail: string;
  guestPhone?: string;
  roomNumber: number;
  roomType?: string;
  adultNumber: number;
  childNumber: number;
  totalPrice?: number;
  status: 'pending' | 'confirmed' | 'checked_in' | 'checked_out' | 'cancelled';
  notes?: string;
  createdAt?: string;
}

export interface RoomType {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  weekendPrice?: number;
  maxAdults: number;
  maxChildren: number;
  amenities: string[];
  images: string[];
  sqft?: number;
  status: 'available' | 'occupied' | 'maintenance';
}

export interface Amenity {
  id: string;
  name: string;
  icon: string;
  category: 'room' | 'property' | 'service';
}

export interface SeasonalPricing {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  multiplier: number;
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: 'client' | 'admin' | 'staff';
  phone?: string;
  avatarUrl?: string;
}
