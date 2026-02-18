
import React from 'react';
import { Search, ShieldAlert, User, Globe, Languages, Crown } from 'lucide-react';

interface HeaderProps {
  onAdminClick: () => void;
  onProfileClick: () => void;
  onNavigate: (view: 'home' | 'movies' | 'categories' | 'latest' | 'arabic' | 'foreign') => void;
  currentView: string;
  currentUser: { name: string; avatar: string } | null;
}

export const Header: React.FC<HeaderProps> = ({ onAdminClick, onProfileClick, onNavigate, currentView, currentUser }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black via-black/95 to-transparent px-4 md:px-12 py-3 flex items-center justify-between backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-4 md:gap-8">
        <h1 
          onClick={() => onNavigate('home')}
          className="text-2xl md:text-3xl font-black text-red-600 tracking-tighter cursor-pointer hover:scale-105 transition-transform drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]"
        >
          TERBOX
        </h1>
        <nav className="hidden lg:flex items-center gap-6 text-sm font-bold text-zinc-300">
          <button onClick={() => onNavigate('home')} className={`hover:text-red-500 transition-colors ${currentView === 'home' ? 'text-red-500' : ''}`}>الرئيسية</button>
          <button onClick={() => onNavigate('arabic')} className={`hover:text-red-500 transition-colors flex items-center gap-1.5 ${currentView === 'arabic' ? 'text-red-500' : ''}`}><Languages className="w-4 h-4" /> عربي</button>
          <button onClick={() => onNavigate('foreign')} className={`hover:text-red-500 transition-colors flex items-center gap-1.5 ${currentView === 'foreign' ? 'text-red-500' : ''}`}><Globe className="w-4 h-4" /> أجنبي</button>
          <button onClick={() => onNavigate('latest')} className={`hover:text-red-500 transition-colors ${currentView === 'latest' ? 'text-red-500' : ''}`}>الأحدث</button>
        </nav>
      </div>

      <div className="flex items-center gap-3 md:gap-4">
        {/* Compact Glowing Search Bar */}
        <div className="relative flex items-center group">
          <input 
            type="text" 
            placeholder="بحث..." 
            className="bg-red-950/10 border border-red-600/30 rounded-full px-3 py-1.5 pr-8 text-[11px] md:text-xs focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent w-28 md:w-40 text-right backdrop-blur-md transition-all duration-300 shadow-[0_0_10px_rgba(220,38,38,0.2)] group-hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] placeholder:text-zinc-500" 
          />
          <Search className="absolute right-2.5 top-2 w-3.5 h-3.5 text-red-500/70 group-hover:text-red-500 transition-colors" />
        </div>

        <button onClick={onAdminClick} className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-zinc-300 hover:text-red-500">
          <ShieldAlert className="w-4 h-4 md:w-5 md:h-5" />
        </button>
        
        <button 
          onClick={onProfileClick}
          className={`relative group p-0.5 rounded-full transition-all active:scale-90 ${currentUser ? 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.4)]' : 'bg-red-600 shadow-[0_0_15px_rgba(239,68,68,0.4)]'}`}
        >
          {currentUser ? (
            <img src={currentUser.avatar} alt="PFP" className="w-7 h-7 md:w-9 md:h-9 rounded-full border-2 border-zinc-900 object-cover" />
          ) : (
            <div className="p-1 md:p-1.5"><User className="w-4 h-4 md:w-5 md:h-5 text-white" /></div>
          )}
          {currentUser && (
            <div className="absolute -top-1 -right-1 bg-zinc-900 rounded-full p-0.5 border border-yellow-500">
              <Crown className="w-2 h-2 md:w-2.5 md:h-2.5 text-yellow-500" />
            </div>
          )}
        </button>
      </div>
    </header>
  );
};
