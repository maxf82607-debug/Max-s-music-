import React from 'react';
import { 
  LayoutDashboard, 
  Upload, 
  Disc, 
  BarChart3, 
  Users, 
  Megaphone, 
  BadgeCheck, 
  Settings, 
  LogOut,
  Flame,
  Radio
} from 'lucide-react';
import { ArtistTab } from '../types';

interface ArtistSidebarProps {
  activeTab: ArtistTab;
  setActiveTab: (tab: ArtistTab) => void;
  verificationStatus: string;
  onExitPortal: () => void;
}

export const ArtistSidebar: React.FC<ArtistSidebarProps> = ({
  activeTab,
  setActiveTab,
  verificationStatus,
  onExitPortal
}) => {
  const menuItems: Array<{ id: ArtistTab; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'upload', label: 'Upload Track', icon: <Upload className="w-5 h-5" /> },
    { id: 'albums', label: 'Albums & EPs', icon: <Disc className="w-5 h-5" /> },
    { id: 'analytics', label: 'Stream Analytics', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'followers', label: 'Fans & Listeners', icon: <Users className="w-5 h-5" /> },
    { id: 'announcements', label: 'Fan Announcements', icon: <Megaphone className="w-5 h-5" /> },
    { 
      id: 'verification', 
      label: 'Artist Badge', 
      icon: <BadgeCheck className="w-5 h-5" />,
      badge: verificationStatus === 'verified' ? 'Verified' : verificationStatus === 'pending' ? 'Pending' : 'Apply'
    },
    { id: 'settings', label: 'Creator Profile', icon: <Settings className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-[#030712] border-r border-[#001F54] flex flex-col justify-between h-full min-h-screen p-4 select-none shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-3 py-3 mb-6 bg-gradient-to-r from-[#001F54] to-[#030712] rounded-xl border border-[#00C2FF]/30 shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0057B8] via-[#00C2FF] to-[#FFC107] flex items-center justify-center shadow-md">
            <Radio className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-wider text-white uppercase font-sans">
              Max Fire <span className="text-[#00C2FF]">Creator</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
              Artist Studio v2.0
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0057B8] text-white shadow-md shadow-[#0057B8]/30 font-semibold'
                    : 'text-gray-300 hover:bg-[#001F54]/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={isActive ? 'text-[#FFC107]' : 'text-[#00C2FF]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full uppercase ${
                    item.badge === 'Verified' ? 'bg-emerald-500/20 text-emerald-400' :
                    item.badge === 'Pending' ? 'bg-[#FFC107]/20 text-[#FFC107]' : 'bg-[#001F54] text-gray-400'
                  }`}>
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Exit Button */}
      <div className="pt-4 border-t border-[#001F54]">
        <button
          onClick={onExitPortal}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#001F54]/40 hover:bg-[#0057B8]/30 text-gray-300 hover:text-white border border-[#001F54] transition-colors text-sm font-semibold"
        >
          <LogOut className="w-4 h-4 text-[#00C2FF]" />
          <span>Back to Music Player</span>
        </button>
      </div>
    </aside>
  );
};
