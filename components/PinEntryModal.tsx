
import React, { useState } from 'react';

interface PinEntryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (pin: string) => boolean;
  albumName: string;
}

const PinEntryModal: React.FC<PinEntryModalProps> = ({ isOpen, onClose, onSubmit, albumName }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = onSubmit(pin);
    if (success) {
      setPin('');
      setError(false);
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-xs overflow-hidden animate-in zoom-in-95 duration-200 border border-white/20">
        <div className="p-8 flex flex-col items-center">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 shadow-inner">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
            </svg>
          </div>
          
          <h3 className="text-xl font-bold text-slate-800 mb-1">Locked Album</h3>
          <p className="text-sm text-slate-500 mb-8 text-center">Please enter the PIN for <span className="font-semibold text-slate-700">"{albumName}"</span></p>

          <form onSubmit={handleSubmit} className="w-full space-y-6">
            <div className="flex flex-col items-center gap-4">
              <input 
                autoFocus
                type="password" 
                maxLength={4}
                className={`w-40 text-center text-3xl tracking-[1em] font-bold py-3 border-b-2 focus:outline-none transition-all ${
                  error ? 'border-red-500 text-red-500 animate-shake' : 'border-slate-300 focus:border-blue-500 text-slate-800'
                }`}
                value={pin}
                onChange={(e) => {
                  setError(false);
                  setPin(e.target.value.replace(/\D/g, ''));
                }}
              />
              {error && <p className="text-red-500 text-xs font-medium">Incorrect PIN code</p>}
            </div>

            <div className="flex gap-3">
              <button 
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 bg-slate-50 hover:bg-slate-100 text-slate-600 font-bold rounded-2xl transition-all"
              >
                Cancel
              </button>
              <button 
                type="submit"
                disabled={pin.length < 1}
                className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 transition-all"
              >
                Unlock
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        .animate-shake {
          animation: shake 0.2s cubic-bezier(.36,.07,.19,.97) both;
        }
      `}</style>
    </div>
  );
};

export default PinEntryModal;
