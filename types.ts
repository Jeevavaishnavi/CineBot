
export interface Movie {
  id: string;
  title: string;
  poster: string;
  rating: string;
  genre: string[];
  description: string;
  duration: string;
  releaseDate: string;
}

export interface Theatre {
  id: string;
  name: string;
  address: string;
  distance?: string;
  rating?: number;
}

export interface Showtime {
  id: string;
  time: string;
  format: '2D' | '3D' | 'IMAX' | '4DX';
  price: number;
}

export interface BookingRecord {
  id: string;
  movieTitle: string;
  posterUrl?: string;
  theatreName: string;
  showDate: string;
  showtime: string;
  format: string;
  seats: string[];
  totalPrice: number;
  bookingDate: string;
}

export interface User {
  username: string;
  email: string;
  bookings: BookingRecord[];
  preferences: string[];
}

export interface BookingState {
  step: 'browsing' | 'selecting_movie' | 'selecting_theatre' | 'selecting_date' | 'selecting_seats' | 'payment' | 'confirmed';
  selectedMovie?: Movie;
  selectedTheatre?: Theatre;
  selectedDate?: string;
  selectedShowtime?: Showtime;
  selectedSeats: string[];
}

export interface GroundingLink {
  title: string;
  uri: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  intent?: 'show_movies' | 'show_theatres' | 'show_calendar' | 'show_seats' | 'confirm_booking' | 'none';
  groundingLinks?: GroundingLink[];
  suggestedDate?: string;
  data?: any;
}

export interface SeatInfo {
  id: string;
  row: string;
  number: number;
  isOccupied: boolean;
  type: 'standard' | 'premium';
  is3DRecommended?: boolean;
}
