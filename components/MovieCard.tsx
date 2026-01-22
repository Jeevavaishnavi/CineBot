
import React from 'react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onSelect: (movie: Movie) => void;
  isSelected: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelect, isSelected }) => {
  const formattedDate = new Date(movie.releaseDate).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  return (
    <div 
      onClick={() => onSelect(movie)}
      className={`relative group cursor-pointer transition-all duration-700 overflow-hidden rounded-[2.5rem] border-2 ${
        isSelected ? 'border-amber-500 scale-[1.03] z-10 shadow-[0_0_40px_rgba(245,158,11,0.3)]' : 'border-white/5 hover:border-white/20 hover:scale-[1.01]'
      } bg-zinc-900`}
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        
        <div className="absolute top-5 left-5 flex gap-2">
          <div className="bg-black/80 backdrop-blur-md border border-white/10 text-amber-500 text-[9px] font-black px-3 py-1.5 rounded-full flex items-center gap-1.5">
            {movie.rating} RATING
          </div>
        </div>

        {isSelected && (
          <div className="absolute top-5 right-5 bg-amber-500 text-black p-2 rounded-2xl shadow-2xl animate-fadeIn">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
          </div>
        )}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-8 space-y-4">
        <div>
          <h3 className="text-2xl font-serif text-white group-hover:text-amber-500 transition-colors leading-none mb-2">{movie.title}</h3>
          <div className="flex items-center gap-4 text-[10px] text-zinc-500 font-black uppercase tracking-widest">
            <span>{movie.duration}</span>
            <span className="w-1 h-1 bg-zinc-700 rounded-full" />
            <span>{formattedDate} Release</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
