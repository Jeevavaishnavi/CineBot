
import React, { useMemo } from 'react';
import { generateSeats } from '../constants';
import { SeatInfo, Showtime } from '../types';

interface SeatPickerProps {
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  selectedShowtime?: Showtime;
}

const SeatPicker: React.FC<SeatPickerProps> = ({ selectedSeats, onToggleSeat, selectedShowtime }) => {
  const seats = useMemo(() => generateSeats(), []);
  
  const rows = Array.from(new Set(seats.map(s => s.row))).sort();
  const is3DMovie = selectedShowtime?.format === '3D';

  return (
    <div className="flex flex-col items-center p-6 bg-zinc-900/50 rounded-2xl border border-white/5 backdrop-blur-sm">
      <div className="w-full h-2 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent rounded-full mb-8 relative shadow-[0_0_20px_rgba(245,158,11,0.3)]">
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-zinc-500">Screen</span>
      </div>

      <div className="grid gap-4">
        {rows.map(row => (
          <div key={row} className="flex gap-2 items-center">
            <span className="w-4 text-[10px] font-bold text-zinc-600 mr-2">{row}</span>
            <div className="flex gap-2">
              {seats.filter(s => s.row === row).map(seat => {
                const isSelected = selectedSeats.includes(seat.id);
                const show3DIndicator = is3DMovie && seat.is3DRecommended;
                
                return (
                  <button
                    key={seat.id}
                    disabled={seat.isOccupied}
                    onClick={() => onToggleSeat(seat.id)}
                    className={`w-6 h-6 rounded-t-lg transition-all duration-300 flex items-center justify-center text-[8px] relative ${
                      seat.isOccupied 
                        ? 'bg-zinc-800 cursor-not-allowed opacity-30' 
                        : isSelected
                          ? 'bg-amber-500 text-black scale-110 shadow-[0_0_10px_rgba(245,158,11,0.5)]'
                          : show3DIndicator
                            ? 'bg-zinc-700 border border-cyan-500/50 shadow-[0_0_8px_rgba(6,182,212,0.3)] text-transparent hover:text-white/50'
                            : 'bg-zinc-700 hover:bg-zinc-600 text-transparent hover:text-white/50'
                    }`}
                    title={`${seat.id} (${seat.type})${seat.is3DRecommended ? ' - Optimal for 3D' : ''}`}
                  >
                    {seat.number}
                    {show3DIndicator && !isSelected && !seat.isOccupied && (
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-cyan-400 rounded-full animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-wider text-zinc-400">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-zinc-700 rounded-sm" /> Available
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-zinc-800 opacity-30 rounded-sm" /> Occupied
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-amber-500 rounded-sm" /> Selected
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-zinc-700 border border-cyan-500/50 rounded-sm" /> 
          <span className="flex items-center gap-1">
            3D Optimal
            <div className="w-1 h-1 bg-cyan-400 rounded-full" />
          </span>
        </div>
      </div>
      
      {is3DMovie && (
        <p className="mt-4 text-[10px] text-cyan-500/80 font-medium italic">
          Tip: Cyan-highlighted seats offer the most immersive 3D depth perception.
        </p>
      )}
    </div>
  );
};

export default SeatPicker;
