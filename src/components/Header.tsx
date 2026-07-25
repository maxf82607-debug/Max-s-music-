import React from 'react';
import { Search, Flame, User } from 'lucide-react';
import { ActiveTab, UserProfile } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: UserProfile | null;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  setActiveTab,
  user,
  searchQuery = '',
  onSearchChange
}) => {
  return (
    <header className="h-16 flex items-center justify-between px-4 sm:px-8 bg-black border-b border-[#111111] sticky top-0 z-30 w-full">
      {/* Brand Logo */}
      <div
        onClick={() => setActiveTab('home')}
        className="flex items-center gap-2.5 cursor-pointer select-none group"
      >
        <div className="w-8 h-8 bg-[#001F54] rounded-sm flex items-center justify-center shadow-[0_0_12px_rgba(0,31,84,0.8)] transition-transform group-hover:scale-105">
          <div className="w-4 h-4 bg-white transform rotate-45" />
        </div>
        <div className="flex flex-col">
          <span className="text-[#0057B8] font-black text-xl sm:text-2xl tracking-tighter uppercase italic group-hover:text-blue-400 transition-colors leading-none">
            MAX FIRE
          </span>
          <span className="text-[9px] font-bold tracking-widest text-emerald-400 uppercase">
            100% Free Music
          </span>
        </div>
      </div>

      {/* Center Search Input (Desktop & Tablet) */}
      <div className="hidden md:flex flex-1 max-w-md mx-6">
        <div className="relative w-full">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              if (onSearchChange) onSearchChange(e.target.value);
              setActiveTab('search');
            }}
            placeholder="Search artists, tracks, or albums..."
            className="w-full bg-[#0A0A0A] border border-[#222222] rounded-full py-2 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-[#B3B3B3] focus:outline-none focus:border-[#001F54] focus:ring-1 focus:ring-[#001F54] transition-colors"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B3B3B3]" />
        </div>
      </div>

      {/* Right Actions: Fire Mix & Profile Avatar */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={() => setActiveTab('firemix')}
          className="px-3 py-1.5 sm:px-4 sm:py-2 bg-[#001F54] hover:bg-[#0057B8] text-white text-[11px] sm:text-xs font-bold uppercase tracking-widest rounded transition-all shadow-[0_0_12px_rgba(0,31,84,0.5)] flex items-center gap-1.5"
        >
          <Flame className="w-3.5 h-3.5 text-amber-400" />
          <span className="hidden sm:inline">Fire Mix</span>
        </button>

        <div
          onClick={() => setActiveTab('profile')}
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#111111] bg-gradient-to-br from-[#001F54] to-[#0A0A0A] cursor-pointer hover:border-[#0057B8] transition-all overflow-hidden flex items-center justify-center flex-shrink-0"
          title={user?.displayName || 'Profile'}
        >
          {user?.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || 'Profile'} className="w-full h-full object-cover" />
          ) : (
            <User className="w-5 h-5 text-white" />
          )}
        </div>
      </div>
    </header>
  );
};
