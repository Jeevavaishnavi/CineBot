
import React, { useState } from 'react';

interface PaymentFormProps {
  amount: number;
  onSuccess: () => void;
  onCancel: () => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ amount, onSuccess, onCancel }) => {
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate API delay
    setTimeout(() => {
      setIsProcessing(false);
      onSuccess();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
      <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl relative overflow-hidden">
        {isProcessing && (
          <div className="absolute inset-0 bg-black/60 z-50 flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-white font-medium">Securing Transaction...</p>
          </div>
        )}
        
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.040 12.02 12.02 0 00-3.822 8.134 12.02 12.02 0 003.822 8.134 11.955 11.955 0 018.618 3.04 11.955 11.955 0 018.618-3.04 12.02 12.02 0 003.822-8.134 12.02 12.02 0 00-3.822-8.134z" />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight">Checkout</h2>
          </div>
          <button onClick={onCancel} className="text-zinc-500 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="bg-black/50 p-4 rounded-2xl border border-white/5 mb-8">
          <div className="flex justify-between items-center">
            <span className="text-zinc-500 text-sm">Total Payable</span>
            <span className="text-2xl font-bold text-white">${amount.toFixed(2)}</span>
          </div>
        </div>

        <form onSubmit={handlePayment} className="space-y-4">
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-black">Card Number</label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="0000 0000 0000 0000"
                className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 outline-none focus:border-amber-500 transition-all"
                required
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1">
                <div className="w-6 h-4 bg-zinc-800 rounded-sm" />
                <div className="w-6 h-4 bg-zinc-800 rounded-sm" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-black">Expiry Date</label>
              <input 
                type="text" 
                placeholder="MM/YY"
                className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 outline-none focus:border-amber-500 transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-zinc-500 mb-2 font-black">CVC</label>
              <input 
                type="text" 
                placeholder="123"
                className="w-full bg-black border border-white/5 rounded-xl py-3 px-4 text-white placeholder:text-zinc-700 outline-none focus:border-amber-500 transition-all"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-amber-500 text-black font-extrabold py-4 rounded-xl mt-4 hover:bg-amber-400 transition-all shadow-xl flex items-center justify-center gap-2 group"
          >
            <span>Pay Now</span>
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </form>

        <div className="mt-8 flex justify-center gap-4 opacity-30 grayscale">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4" alt="Visa" />
          <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-4" alt="Mastercard" />
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;
