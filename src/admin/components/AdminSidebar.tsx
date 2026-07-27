import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Mic2, 
  Music, 
  ShieldAlert, 
  Image as ImageIcon, 
  Bell, 
  BarChart3, 
  Sliders, 
  ShieldCheck, 
  FileText, 
  LogOut,
  Flame,
  Activity,
  FileCheck
} from 'lucide-react';
import { AdminTab } from '../types';

interface AdminSidebarProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  pendingReportsCount: number;
  pendingArtistsCount: number;
  onExitAdmin: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingReportsCount,
  pendingArtistsCount,
  onExitAdmin
}) => {
  const menuItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode; badge?: number }> = [
    { id: 'overview', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'users', label: 'Users', icon: <Users className="w-5 h-5" /> },
    { id: 'artists', label: 'Artists', icon: <Mic2 className="w-5 h-5" />, badge: pendingArtistsCount },
    { id: 'music', label: 'Music & Songs', icon: <Music className="w-5 h-5" /> },
    { id: 'reports', label: 'Reports & DMCA', icon: <ShieldAlert className="w-5 h-5" />, badge: pendingReportsCount },
    { id: 'banners', label: 'Home Banners', icon: <ImageIcon className="w-5 h-5" /> },
    { id: 'notifications', label: 'Push Notifications', icon: <Bell className="w-5 h-5" /> },
    { id: 'analytics', label: 'Analytics & Growth', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'sre', label: 'SRE & Infrastructure', icon: <Activity className="w-5 h-5" /> },
    { id: 'tests', label: 'Automated Test Suite', icon: <FileCheck className="w-5 h-5" /> },
    { id: 'settings', label: 'Settings & Policy', icon: <Sliders className="w-5 h-5" /> },
    { id: 'roles', label: 'Roles & Security', icon: <ShieldCheck className="w-5 h-5" /> },
    { id: 'logs', label: 'Activity Audit Logs', icon: <FileText className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-64 bg-[#030712] border-r border-[#001F54] flex flex-col justify-between h-full min-h-screen p-4 select-none shrink-0">
      <div>
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-3 py-3 mb-6 bg-gradient-to-r from-[#001F54] to-[#0A1128] rounded-xl border border-[#00C2FF]/30 shadow-lg">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#E53935] via-[#FFC107] to-[#00C2FF] flex items-center justify-center shadow-md">
            <Flame className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-base font-black tracking-wider text-white uppercase font-sans">
              Max Fire <span className="text-[#FFC107]">Admin</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">
              v2.0 Console
            </p>
          </div>
        </div>

        {/* Navigation Items */}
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
                {item.badge && item.badge > 0 ? (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-[#E53935] text-white">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Exit Console Button */}
      <div className="pt-4 border-t border-[#001F54]">
        <button
          onClick={onExitAdmin}
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#001F54]/40 hover:bg-[#E53935]/20 text-gray-300 hover:text-[#E53935] border border-[#001F54] transition-colors text-sm font-semibold"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Admin Portal</span>
        </button>
      </div>
    </aside>
  );
};
