
import React from 'react';

interface CalendarProps {
  selectedDate?: string;
  onSelectDate: (date: string) => void;
  isFetching?: boolean;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, onSelectDate, isFetching }) => {
  const getDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      dates.push(d);
    }
    return dates;
  };

  const dates = getDates();

  return (
    <div className={`w-full transition-opacity duration-300 ${isFetching ? 'opacity-50 pointer-events-none' : 'opacity-100'}`}>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h3 className="text-sm uppercase tracking-[0.3em] text-zinc-500 font-bold">Select Performance Date</h3>
          <p className="text-[10px] text-zinc-600 uppercase mt-1">Live availability from partner theatres</p>
        </div>
        {isFetching && (
          <div className="flex items-center gap-2 text-amber-500">
            <div className="w-3 h-3 border-2 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Updating Schedules</span>
          </div>
        )}
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
        {dates.map((date, idx) => {
          const dateStr = date.toISOString().split('T')[0];
          const isSelected = selectedDate === dateStr;
          const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
          const dayNum = date.getDate();
          const monthName = date.toLocaleDateString('en-US', { month: 'short' });

          // Mock data for "live" feel
          const mockPrice = 12.50 + (idx % 3);
          const isHighDemand = idx === 0 || idx === 1 || date.getDay() === 0 || date.getDay() === 6;

          return (
            <button
              key={idx}
              onClick={() => onSelectDate(dateStr)}
              className={`flex-shrink-0 w-24 py-5 rounded-3xl border transition-all flex flex-col items-center justify-center gap-1 relative overflow-hidden group ${
                isSelected 
                  ? 'bg-amber-500 border-amber-500 text-black shadow-[0_0_20px_rgba(245,158,11,0.3)]' 
                  : 'bg-zinc-900 border-white/5 hover:border-white/20 text-zinc-400'
              }`}
            >
              <span className={`text-[9px] uppercase font-black tracking-widest ${isSelected ? 'text-black/60' : 'text-zinc-600'}`}>
                {dayName}
              </span>
              <span className="text-2xl font-bold font-serif mb-1">
                {dayNum}
              </span>
              <div className="flex flex-col items-center gap-1">
                 <span className={`text-[9px] font-bold uppercase ${isSelected ? 'text-black/60' : 'text-zinc-500'}`}>
                  {monthName}
                </span>
                <span className={`text-[10px] font-black ${isSelected ? 'text-black' : 'text-amber-500/80'}`}>
                  ${mockPrice.toFixed(0)}
                </span>
              </div>

              {isHighDemand && !isSelected && (
                <div className="absolute top-2 right-2 flex gap-0.5">
                  <div className="w-1 h-1 bg-amber-500 rounded-full animate-pulse" />
                </div>
              )}
              
              {isSelected && (
                <div className="absolute bottom-0 inset-x-0 h-1 bg-black/20" />
              )}
            </button>
          );
        })}
      </div>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Calendar;
