
import React, { useState } from 'react';
import { User } from '../types';

interface LoginModalProps {
  onLogin: (user: User) => void;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ onLogin, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      onLogin({ name, email });
    }
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
      <div className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl animate-in zoom-in duration-300">
        <div className="p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl font-black mx-auto mb-4 shadow-lg shadow-blue-600/20">H</div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">Student Login</h2>
            <p className="text-slate-500 mt-2">Required for enrollment and certification</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Full Legal Name</label>
              <input 
                required 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="As it should appear on your certificate"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Email Address</label>
              <input 
                required 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full bg-slate-50 border border-slate-100 rounded-xl px-6 py-4 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all" 
              />
            </div>
            <div className="pt-4 space-y-4">
              <button 
                type="submit" 
                className="w-full bg-blue-600 text-white font-black py-5 rounded-2xl hover:bg-slate-900 transition-all shadow-xl shadow-blue-600/20 active:scale-95"
              >
                Sign In & Continue
              </button>
              <button 
                type="button"
                onClick={onClose}
                className="w-full text-slate-400 font-bold text-sm hover:text-slate-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
