import React from 'react';
import { Home, Search, Flame, Library, User, Sparkles } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'ai', label: 'AI Studio', icon: Sparkles },
    { id: 'firemix', label: 'Fire Mix', icon: Flame },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#060D1B]/95 backdrop-blur-md border-t border-[#001F54]/50 px-2 py-1.5 sm:py-2">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full py-1 transition-all duration-200 relative group ${
                isActive ? 'text-[#00C2FF]' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-[#00C2FF]' : 'group-hover:scale-105'}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#E53935] rounded-full shadow-[0_0_8px_#E53935]" />
                )}
              </div>
              <span className={`text-[10px] mt-1 font-bold uppercase tracking-wider ${isActive ? 'text-[#00C2FF]' : 'text-[#B3B3B3]'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

