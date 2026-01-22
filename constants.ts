
import { Movie, Showtime, SeatInfo, Theatre } from './types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: 'm7',
    title: 'Jananayagan',
    poster: 'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '9.2',
    genre: ['Political', 'Action', 'Drama', 'Tamil'],
    description: 'Thalapathy Vijay leads a massive political revolution in this intense thriller. A common man takes on the corrupt establishment to restore power to the people.',
    duration: '2h 52m',
    releaseDate: '2025-01-14'
  },
  {
    id: 'm4',
    title: 'Leo',
    poster: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '8.2',
    genre: ['Action', 'Thriller', 'Tamil'],
    description: 'Parthiban (Vijay) is a mild-mannered cafe owner in Himachal whose past catches up with him. A high-octane entry in the Lokesh Cinematic Universe.',
    duration: '2h 44m',
    releaseDate: '2023-10-19'
  },
  {
    id: 'm2',
    title: 'Dune: Part Two',
    poster: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '8.9',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    duration: '2h 46m',
    releaseDate: '2024-03-01'
  },
  {
    id: 'm6',
    title: 'Jailer',
    poster: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '8.1',
    genre: ['Action', 'Crime', 'Tamil'],
    description: 'Muthuvel Pandian (Rajinikanth), a retired jailer, sets out on a quest to hunt down a powerful idol smuggler who harmed his family.',
    duration: '2h 48m',
    releaseDate: '2023-08-10'
  },
  {
    id: 'm5',
    title: 'Ponniyin Selvan: II',
    poster: 'https://images.unsplash.com/photo-1533107862482-0e6974b06ec4?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '8.5',
    genre: ['Epic', 'Drama', 'History', 'Tamil'],
    description: 'The spectacular conclusion to the Chola saga. Arulmozhi Varman faces his final trials before ascending as the Great Rajaraja Chola.',
    duration: '2h 44m',
    releaseDate: '2023-04-28'
  },
  {
    id: 'm1',
    title: 'Interstellar',
    poster: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&h=600&auto=format&fit=crop',
    rating: '8.7',
    genre: ['Sci-Fi', 'Drama'],
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival across the stars.',
    duration: '2h 49m',
    releaseDate: '2014-11-07'
  }
];

export const MOCK_THEATRES: Theatre[] = [
  { id: 't1', name: 'Grand Cineplex', address: '123 Movie Lane, Downtown', distance: '1.2 miles', rating: 4.8 },
  { id: 't2', name: 'Star Cinema IMAX', address: '456 Galaxy St, Uptown', distance: '2.5 miles', rating: 4.5 },
  { id: 't3', name: 'Heritage Film House', address: '789 Classic Ave, Old Town', distance: '0.8 miles', rating: 4.9 },
  { id: 't4', name: 'Neon Lights Theatre', address: '101 Cyber Dr, Tech District', distance: '3.1 miles', rating: 4.2 }
];

export const MOCK_SHOWTIMES: Showtime[] = [
  { id: 's1', time: '10:30 AM', format: '2D', price: 12.5 },
  { id: 's2', time: '01:45 PM', format: 'IMAX', price: 18.0 },
  { id: 's3', time: '05:00 PM', format: '3D', price: 15.5 },
  { id: 's4', time: '08:30 PM', format: '4DX', price: 22.0 },
  { id: 's5', time: '11:15 PM', format: '2D', price: 10.0 }
];

export const generateSeats = (): SeatInfo[] => {
  const seats: SeatInfo[] = [];
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  rows.forEach(row => {
    for (let i = 1; i <= 10; i++) {
      const is3DRecommended = ['C', 'D', 'E'].includes(row) && i >= 4 && i <= 7;
      
      seats.push({
        id: `${row}${i}`,
        row,
        number: i,
        isOccupied: Math.random() < 0.3,
        type: row === 'A' || row === 'B' ? 'premium' : 'standard',
        is3DRecommended
      });
    }
  });
  return seats;
};
