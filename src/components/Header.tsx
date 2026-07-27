import React from 'react';
import { Search, Flame, User, Zap, WifiOff, Smartphone, Download, Sparkles } from 'lucide-react';
import { ActiveTab, UserProfile } from '../types';

interface HeaderProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  user: UserProfile | null;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  onOpenEqualizer?: () => void;
  isOfflineMode?: boolean;
  onToggleOfflineMode?: () => void;
  onOpenAPKModal?: () => void;
  onOpenVoiceSearch?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  setActiveTab,
  user,
  searchQuery = '',
  onSearchChange,
  onOpenEqualizer,
  isOfflineMode,
  onToggleOfflineMode,
  onOpenAPKModal,
  onOpenVoiceSearch
}) => {
  return (
    <header className="h-16 flex items-center justify-between px-3 sm:px-8 bg-[#060D1B] border-b border-[#001F54]/60 sticky top-0 z-30 w-full shadow-md">
      {/* Brand Logo */}
      <div
        onClick={() => setActiveTab('home')}
        className="flex items-center gap-2.5 cursor-pointer select-none group flex-shrink-0"
      >
        <div className="w-8 h-8 bg-gradient-to-br from-[#0057B8] via-[#001F54] to-[#E53935] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,194,255,0.4)] transition-transform group-hover:scale-105 border border-[#00C2FF]/40">
          <Flame className="w-5 h-5 text-[#FFC107] fill-[#FFC107]" />
        </div>
        <div className="flex flex-col">
          <span className="text-[#00C2FF] font-black text-lg sm:text-2xl tracking-tighter uppercase italic group-hover:text-white transition-colors leading-none">
            MAX FIRE <span className="text-[#E53935] not-italic font-light">MUSIC</span>
          </span>
          <span className="text-[8px] sm:text-[9px] font-bold tracking-widest text-[#FFC107] uppercase">
            100% Free Streaming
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
            placeholder="Search songs, artists, albums, playlists..."
            className="w-full bg-[#0B1528] border border-[#001F54] rounded-full py-2 pl-10 pr-4 text-xs sm:text-sm text-white placeholder-[#B3B3B3] focus:outline-none focus:border-[#00C2FF] focus:ring-1 focus:ring-[#00C2FF] transition-colors"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B3B3B3]" />
        </div>
      </div>

      {/* Right Actions: Offline Toggle, Equalizer, APK & Profile Avatar */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {onToggleOfflineMode && (
          <button
            onClick={onToggleOfflineMode}
            className={`px-2 py-1 sm:px-2.5 sm:py-1.5 rounded text-[10px] sm:text-xs font-bold transition-all flex items-center gap-1 border ${
              isOfflineMode
                ? 'bg-amber-500/20 text-[#FFC107] border-amber-500/50'
                : 'bg-[#0B1528] text-[#B3B3B3] border-[#001F54] hover:text-white'
            }`}
            title="Toggle Offline Mode (Only play downloaded & local phone files)"
          >
            <WifiOff className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{isOfflineMode ? 'Offline ON' : 'Offline'}</span>
          </button>
        )}

        {onOpenEqualizer && (
          <button
            onClick={onOpenEqualizer}
            className="p-1.5 sm:px-2.5 sm:py-1.5 bg-[#001F54] hover:bg-[#0057B8] border border-[#00C2FF]/40 text-white rounded transition-all flex items-center gap-1 shadow-sm text-[10px] sm:text-xs font-bold"
            title="Sound Booster & Equalizer"
          >
            <Zap className="w-3.5 h-3.5 text-[#FFC107] animate-pulse" />
            <span className="hidden sm:inline">10-Band EQ</span>
          </button>
        )}

        {onOpenAPKModal && (
          <button
            onClick={onOpenAPKModal}
            className="p-1.5 sm:px-2.5 sm:py-1.5 bg-gradient-to-r from-[#E53935] to-[#B71C1C] hover:opacity-90 text-white rounded transition-all flex items-center gap-1 text-[10px] sm:text-xs font-bold shadow-[0_0_12px_rgba(229,57,53,0.4)]"
            title="Download Mobile App / APK"
          >
            <Download className="w-3.5 h-3.5 text-[#FFC107]" />
            <span className="hidden md:inline">App</span>
          </button>
        )}

        {onOpenVoiceSearch && (
          <button
            onClick={onOpenVoiceSearch}
            className="p-1.5 sm:px-2.5 sm:py-1.5 bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white rounded transition-all flex items-center gap-1.5 text-[10px] sm:text-xs font-bold shadow-[0_0_12px_rgba(0,194,255,0.4)]"
            title="Max Fire AI & Voice Control"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FFC107] animate-spin" />
            <span className="hidden sm:inline">AI Studio</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('ai')}
          className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-[#001F54] hover:bg-[#0057B8] border border-[#00C2FF]/40 text-[#00C2FF] text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded transition-all shadow-sm flex items-center gap-1"
          title="AI Mood & Smart Recommendations"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#00C2FF]" />
          <span className="hidden sm:inline">AI Mixes</span>
        </button>

        <button
          onClick={() => setActiveTab('firemix')}
          className="px-2.5 py-1.5 sm:px-3 sm:py-1.5 bg-[#001F54] hover:bg-[#0057B8] border border-[#0057B8] text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest rounded transition-all shadow-sm flex items-center gap-1"
        >
          <Flame className="w-3.5 h-3.5 text-[#FFC107]" />
          <span className="hidden sm:inline">Fire Mix</span>
        </button>

        <div
          onClick={() => setActiveTab('profile')}
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border-2 border-[#001F54] bg-gradient-to-br from-[#001F54] to-[#030712] cursor-pointer hover:border-[#00C2FF] transition-all overflow-hidden flex items-center justify-center flex-shrink-0"
          title={user?.displayName || 'Profile'}
        >
          {user?.photoURL ? (
            <img src={user.photoURL} alt={user.displayName || 'Profile'} className="w-full h-full object-cover" />
          ) : (
            <User className="w-4 h-4 text-white" />
          )}
        </div>
      </div>
    </header>
  );
};
