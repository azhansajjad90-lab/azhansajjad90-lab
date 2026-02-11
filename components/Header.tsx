
import React, { useState } from 'react';
import { User } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, user, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'Courses', id: 'courses' },
    { name: 'My Learning', id: 'mylearning' },
    { name: 'Insights', id: 'insights' },
    { name: 'Contact', id: 'contact' },
  ];

  if (activeTab === 'dashboard') return null;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-slate-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          <div className="flex items-center">
            <button 
              onClick={() => setActiveTab('home')}
              className="flex-shrink-0 flex items-center gap-3 group"
            >
              <div className="w-12 h-12 bg-blue-900 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-blue-900/20 group-hover:rotate-6 transition-transform">H</div>
              <div className="flex flex-col items-start leading-none">
                <span className="text-2xl font-black text-slate-900 tracking-tighter hidden sm:block">HCA <span className="text-blue-600">UK</span></span>
                <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase hidden sm:block">Healthcare Training</span>
              </div>
            </button>
          </div>

          <nav className="hidden lg:flex items-center space-x-12">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-[12px] font-black uppercase tracking-[0.2em] transition-all relative py-2 group ${
                  activeTab === item.id ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {item.name}
                <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 transition-transform duration-300 ${activeTab === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            {user ? (
              <div className="flex items-center gap-4">
                <div className="hidden md:flex flex-col items-end">
                  <span className="text-xs font-black text-slate-900 leading-none">{user.name}</span>
                  <button onClick={onLogout} className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-red-500 transition-colors">Logout</button>
                </div>
                <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 font-bold">
                  {user.name.charAt(0)}
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setActiveTab('contact')}
                className="hidden sm:block bg-slate-900 text-white px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-blue-600 transition-all shadow-xl active:scale-95"
              >
                Support
              </button>
            )}
            <button 
              className="lg:hidden p-3 rounded-xl text-slate-600 bg-slate-50 hover:bg-slate-100 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 p-8 space-y-4 shadow-2xl animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-8 py-4 text-sm font-bold uppercase tracking-widest rounded-2xl transition-colors ${activeTab === item.id ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'}`}
            >
              {item.name}
            </button>
          ))}
          {user && (
             <button 
              onClick={() => {
                onLogout();
                setIsMobileMenuOpen(false);
              }}
              className="block w-full text-left px-8 py-4 text-sm font-bold uppercase tracking-widest rounded-2xl text-red-500 hover:bg-red-50"
             >
               Logout
             </button>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
