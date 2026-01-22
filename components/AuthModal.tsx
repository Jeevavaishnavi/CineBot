
import React, { useState } from 'react';
import { User } from '../types';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate auth logic with localStorage
    const user: User = {
      username: formData.username || 'CineLover',
      email: formData.email,
      bookings: [],
      preferences: []
    };
    
    // In a real app, we'd check passwords and hit an API
    const storedUsers = JSON.parse(localStorage.getItem('cinebot_users') || '[]');
    if (!storedUsers.find((u: User) => u.email === user.email)) {
      storedUsers.push(user);
      localStorage.setItem('cinebot_users', JSON.stringify(storedUsers));
    }
    
    localStorage.setItem('cinebot_current_user', JSON.stringify(user));
    onLogin(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-serif text-white">{isLogin ? 'Welcome Back' : 'Join CineLuxe'}</h2>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-bold">Username</label>
              <input 
                type="text" 
                required
                className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white focus:border-amber-500 outline-none transition-colors"
                value={formData.username}
                onChange={e => setFormData({...formData, username: e.target.value})}
              />
            </div>
          )}
          <div>
            <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-bold">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white focus:border-amber-500 outline-none transition-colors"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-zinc-500 mb-2 font-bold">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white focus:border-amber-500 outline-none transition-colors"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-amber-500 text-black font-bold py-4 rounded-xl mt-6 hover:bg-amber-400 transition-all shadow-lg"
          >
            {isLogin ? 'Login to Concierge' : 'Create Account'}
          </button>
        </form>

        <p className="text-center mt-6 text-zinc-500 text-sm">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="ml-2 text-amber-500 font-bold hover:underline"
          >
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
