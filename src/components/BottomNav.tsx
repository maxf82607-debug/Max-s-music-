import React from 'react';
import { Home, Search, Radio, Mic, Flame, Library, User } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'radio', label: 'Radio', icon: Radio },
    { id: 'podcasts', label: 'Podcasts', icon: Mic },
    { id: 'firemix', label: 'Fire Mix', icon: Flame },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-[#111111] px-2 py-2 sm:py-2.5">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center w-full py-1 transition-all duration-200 relative group ${
                isActive ? 'text-[#0057B8]' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                {isActive && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#0057B8] rounded-full shadow-[0_0_8px_#0057B8]" />
                )}
              </div>
              <span className={`text-[10px] mt-1 font-bold uppercase tracking-widest ${isActive ? 'text-[#0057B8]' : 'text-[#B3B3B3]'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
