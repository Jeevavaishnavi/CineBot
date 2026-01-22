
import React, { useState, useRef, useEffect } from 'react';
import { getGeminiResponse } from './services/geminiService';
import { Movie, Theatre, Showtime, BookingState, ChatMessage, User, BookingRecord } from './types';
import { MOCK_MOVIES, MOCK_THEATRES, MOCK_SHOWTIMES } from './constants';
import MovieCard from './components/MovieCard';
import SeatPicker from './components/SeatPicker';
import AuthModal from './components/AuthModal';
import PaymentForm from './components/PaymentForm';
import Calendar from './components/Calendar';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('cinebot_current_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showAuth, setShowAuth] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: `Welcome to CineBot, your premium AI concierge. How can I assist your cinematic journey today?`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCalendarFetching, setIsCalendarFetching] = useState(false);
  const [booking, setBooking] = useState<BookingState>({
    step: 'browsing',
    selectedSeats: []
  });

  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const result = await getGeminiResponse(currentInput, [
        ...messages,
        { role: 'model', text: currentUser ? `User: ${currentUser.username}` : 'Guest', timestamp: new Date() }
      ]);
      
      const botMsg: ChatMessage = {
        role: 'model',
        text: result.message,
        timestamp: new Date(),
        intent: result.intent,
        suggestedDate: result.suggestedDate
      };

      setMessages(prev => [...prev, botMsg]);

      setBooking(prev => ({
        ...prev,
        step: result.intent === 'show_movies' ? 'selecting_movie' :
              result.intent === 'show_theatres' ? 'selecting_theatre' :
              result.intent === 'show_calendar' ? 'selecting_date' : prev.step
      }));

      if (result.intent === 'show_calendar' && result.suggestedDate) {
        handleDateSelect(result.suggestedDate);
      }
    } catch (err) {
      console.error("Chat Error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMovieSelect = (movie: Movie) => {
    setBooking(prev => ({ ...prev, selectedMovie: movie, step: 'selecting_theatre' }));
    setMessages(prev => [...prev, {
      role: 'model',
      text: `Excellent choice. "${movie.title}" is currently playing at these premier locations.`,
      timestamp: new Date()
    }]);
  };

  const handleTheatreSelect = (theatre: Theatre) => {
    setBooking(prev => ({ ...prev, selectedTheatre: theatre, step: 'selecting_date' }));
    setMessages(prev => [...prev, {
      role: 'model',
      text: `Syncing with ${theatre.name}. When would you like to attend?`,
      timestamp: new Date()
    }]);
  };

  const handleDateSelect = (date: string) => {
    setIsCalendarFetching(true);
    setBooking(prev => ({ ...prev, selectedDate: date }));
    setTimeout(() => {
      setIsCalendarFetching(false);
    }, 800);
  };

  const handleShowtimeSelect = (showtime: Showtime) => {
    setBooking(prev => ({ ...prev, selectedShowtime: showtime, step: 'selecting_seats' }));
  };

  const toggleSeat = (seatId: string) => {
    setBooking(prev => {
      const isSelected = prev.selectedSeats.includes(seatId);
      return {
        ...prev,
        selectedSeats: isSelected 
          ? prev.selectedSeats.filter(id => id !== seatId)
          : [...prev.selectedSeats, seatId]
      };
    });
  };

  const handleInitiatePayment = () => {
    if (!currentUser) {
      setShowAuth(true);
      return;
    }
    setBooking(prev => ({ ...prev, step: 'payment' }));
  };

  const handlePaymentSuccess = () => {
    const newRecord: BookingRecord = {
      id: `CB-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      movieTitle: booking.selectedMovie?.title || '',
      posterUrl: booking.selectedMovie?.poster,
      theatreName: booking.selectedTheatre?.name || '',
      showDate: booking.selectedDate || '',
      showtime: booking.selectedShowtime?.time || '',
      format: booking.selectedShowtime?.format || '',
      seats: booking.selectedSeats,
      totalPrice: (booking.selectedShowtime?.price || 0) * booking.selectedSeats.length,
      bookingDate: new Date().toLocaleDateString()
    };

    if (currentUser) {
      const updatedUser = { ...currentUser, bookings: [newRecord, ...currentUser.bookings] };
      setCurrentUser(updatedUser);
      localStorage.setItem('cinebot_current_user', JSON.stringify(updatedUser));
    }

    setBooking(prev => ({ ...prev, step: 'confirmed' }));
  };

  const resetBooking = () => {
    setBooking({ step: 'browsing', selectedSeats: [] });
    setSearchTerm('');
  };

  const filteredMovies = MOCK_MOVIES.filter(m => 
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row h-screen overflow-hidden font-inter selection:bg-amber-500/30">
      {showAuth && <AuthModal onClose={() => setShowAuth(false)} onLogin={setCurrentUser} />}
      
      {booking.step === 'payment' && (
        <PaymentForm 
          amount={(booking.selectedShowtime?.price || 0) * booking.selectedSeats.length} 
          onSuccess={handlePaymentSuccess}
          onCancel={() => setBooking(prev => ({ ...prev, step: 'selecting_seats' }))}
        />
      )}

      {/* Sidebar - Chat Interface */}
      <aside className="w-full md:w-[400px] bg-[#0a0a0a] border-r border-white/5 flex flex-col h-[40vh] md:h-full z-20 shadow-2xl relative">
        <header className="p-6 border-b border-white/5 bg-zinc-900/20 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-serif text-white tracking-tight">CineBot</h1>
                <p className="text-[9px] text-zinc-500 uppercase tracking-widest font-black">AI Concierge Service</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {currentUser ? (
                <button onClick={() => setShowHistory(!showHistory)} className="w-9 h-9 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center hover:border-amber-500 transition-all">
                  <span className="text-amber-500 text-xs font-black">{currentUser.username[0].toUpperCase()}</span>
                </button>
              ) : (
                <button onClick={() => setShowAuth(true)} className="text-[9px] text-white bg-white/5 border border-white/10 px-4 py-2 rounded-full font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                  Sign In
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
          {messages.map((m, i) => (
            <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className={`max-w-[85%] p-4 rounded-2xl text-[13px] leading-relaxed shadow-xl ${
                m.role === 'user' ? 'bg-amber-500 text-black font-bold' : 'bg-zinc-900 border border-white/5 text-zinc-200'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-black uppercase tracking-widest px-2 animate-pulse">
              <div className="flex gap-1">
                <span className="w-1 h-1 bg-amber-500 rounded-full" />
                <span className="w-1 h-1 bg-amber-500 rounded-full" />
                <span className="w-1 h-1 bg-amber-500 rounded-full" />
              </div>
              Thinking...
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        <div className="p-4 border-t border-white/5 bg-zinc-900/10">
          <div className="relative group">
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="relative w-full bg-zinc-900 border border-white/10 rounded-full py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-amber-500 transition-all text-white placeholder:text-zinc-700"
            />
            <button onClick={handleSend} className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-amber-500 text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-lg disabled:opacity-50" disabled={isLoading}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-black relative overflow-y-auto p-6 md:p-12">
        {booking.step === 'confirmed' ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 animate-fadeIn">
            <div className="w-24 h-24 bg-amber-500 text-black rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.4)] animate-bounce-slow">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
            </div>
            <div className="space-y-2">
              <h2 className="text-5xl font-serif text-white">Booking Confirmed</h2>
              <p className="text-zinc-500 font-bold tracking-[0.2em] uppercase text-xs">ID: {`CB-${Math.random().toString(36).substr(2, 6).toUpperCase()}`}</p>
            </div>
            <div className="bg-zinc-900/80 backdrop-blur-3xl p-10 rounded-[2.5rem] border border-white/10 w-full max-w-md shadow-2xl relative overflow-hidden">
               <div className="space-y-5 text-left relative z-10">
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-zinc-600 text-[10px] uppercase font-black tracking-widest">Venue</span>
                    <span className="text-white font-black text-sm">{booking.selectedTheatre?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-3">
                    <span className="text-zinc-600 text-[10px] uppercase font-black tracking-widest">Time</span>
                    <span className="text-white font-black text-sm">{booking.selectedDate} • {booking.selectedShowtime?.time}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-600 text-[10px] uppercase font-black tracking-widest">Seats</span>
                    <span className="text-amber-500 font-black text-sm tracking-tighter">{booking.selectedSeats.join(', ')}</span>
                  </div>
               </div>
            </div>
            <button onClick={resetBooking} className="px-10 py-4 bg-zinc-800 text-white font-black rounded-full hover:bg-zinc-700 transition-all uppercase tracking-widest text-xs">
              Back to Home
            </button>
          </div>
        ) : (
          <div className="max-w-6xl mx-auto w-full space-y-12 pb-32">
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 animate-fadeIn">
              <div className="flex items-center gap-6">
                {booking.step !== 'browsing' && (
                  <button onClick={() => {
                    if (booking.step === 'selecting_movie') setBooking(prev => ({...prev, step: 'browsing'}));
                    else if (booking.step === 'selecting_theatre') setBooking(prev => ({...prev, step: 'selecting_movie'}));
                    else if (booking.step === 'selecting_date') setBooking(prev => ({...prev, step: 'selecting_theatre'}));
                    else if (booking.step === 'selecting_seats') setBooking(prev => ({...prev, step: 'selecting_date'}));
                  }} className="p-4 bg-zinc-900 border border-white/10 rounded-2xl text-zinc-500 hover:text-amber-500 transition-all shadow-xl">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
                  </button>
                )}
                <div>
                  <h2 className="text-5xl font-serif text-white">
                    {booking.step === 'browsing' || booking.step === 'selecting_movie' ? "Now Showing" : 
                    booking.step === 'selecting_theatre' ? "Select Cinema" :
                    booking.step === 'selecting_date' ? "Availability" : "Seat Matrix"}
                  </h2>
                </div>
              </div>

              {(booking.step === 'browsing' || booking.step === 'selecting_movie') && (
                <div className="relative w-full md:w-80">
                  <input 
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search movies..."
                    className="w-full bg-zinc-900 border border-white/5 rounded-2xl py-4 px-12 text-sm focus:outline-none focus:border-amber-500 transition-all text-white"
                  />
                  <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
              )}
            </div>

            {/* Step Content */}
            {booking.step === 'browsing' || booking.step === 'selecting_movie' ? (
              <section className="animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                  {filteredMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} onSelect={handleMovieSelect} isSelected={booking.selectedMovie?.id === movie.id} />
                  ))}
                </div>
              </section>
            ) : booking.step === 'selecting_theatre' ? (
              <section className="animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {MOCK_THEATRES.map(theatre => (
                    <div key={theatre.id} onClick={() => handleTheatreSelect(theatre)} className={`p-10 rounded-[2rem] border-2 transition-all cursor-pointer shadow-2xl relative overflow-hidden group ${
                      booking.selectedTheatre?.id === theatre.id ? 'bg-amber-500/10 border-amber-500 shadow-amber-500/20' : 'bg-zinc-900 border-white/5 hover:border-white/20'
                    }`}>
                      <div className="flex justify-between items-start mb-6">
                        <h4 className="text-3xl font-bold text-white group-hover:text-amber-500 transition-colors leading-tight">{theatre.name}</h4>
                      </div>
                      <p className="text-zinc-500 text-sm mb-8">{theatre.address}</p>
                      <div className="flex items-center gap-4">
                         <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/5 text-[10px] text-zinc-400 font-black tracking-widest uppercase">{theatre.distance}</div>
                         <div className="text-amber-500 text-xs font-black">★ {theatre.rating}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : booking.step === 'selecting_date' ? (
              <section className="space-y-12 animate-fadeIn max-w-4xl mx-auto">
                <Calendar selectedDate={booking.selectedDate} onSelectDate={handleDateSelect} isFetching={isCalendarFetching} />
                {booking.selectedDate && !isCalendarFetching && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 animate-fadeIn">
                    {MOCK_SHOWTIMES.map(st => (
                      <button key={st.id} onClick={() => handleShowtimeSelect(st)} className={`p-8 rounded-[2.5rem] border transition-all text-center group ${
                        booking.selectedShowtime?.id === st.id ? 'bg-amber-500 border-amber-500 shadow-2xl shadow-amber-500/20' : 'bg-zinc-900 border-white/5 hover:border-amber-500/40'
                      }`}>
                        <div className={`text-2xl font-black ${booking.selectedShowtime?.id === st.id ? 'text-black' : 'text-white'}`}>{st.time}</div>
                        <div className={`text-[9px] uppercase font-black mt-2 tracking-[0.2em] ${booking.selectedShowtime?.id === st.id ? 'text-black/60' : 'text-zinc-600'}`}>{st.format}</div>
                      </button>
                    ))}
                  </div>
                )}
              </section>
            ) : booking.step === 'selecting_seats' ? (
              <section className="animate-fadeIn max-w-4xl mx-auto">
                <SeatPicker selectedSeats={booking.selectedSeats} onToggleSeat={toggleSeat} selectedShowtime={booking.selectedShowtime} />
                {booking.selectedSeats.length > 0 && (
                  <div className="flex flex-col items-center mt-12 space-y-4">
                    <button onClick={handleInitiatePayment} className="px-24 py-6 bg-amber-500 text-black font-black rounded-full hover:scale-105 transition-all shadow-[0_0_50px_rgba(245,158,11,0.5)] uppercase tracking-[0.2em] text-sm">
                      Secure Seat Selection • ${((booking.selectedShowtime?.price || 0) * booking.selectedSeats.length).toFixed(2)}
                    </button>
                  </div>
                )}
              </section>
            ) : null}
          </div>
        )}
      </main>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounce-slow { 0%, 100% { transform: translateY(-5%); } 50% { transform: translateY(0); } }
        .animate-fadeIn { animation: fadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-bounce-slow { animation: bounce-slow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default App;
