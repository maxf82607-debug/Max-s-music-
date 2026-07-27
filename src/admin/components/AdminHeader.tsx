import React from 'react';
import { Search, Shield, AlertTriangle, CheckCircle2, User } from 'lucide-react';
import { PlatformSettings } from '../types';

interface AdminHeaderProps {
  adminEmail?: string;
  adminRole?: string;
  settings: PlatformSettings;
  onToggleMaintenance: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  adminEmail = 'admin@maxfire.com',
  adminRole = 'Administrator',
  settings,
  onToggleMaintenance,
  searchTerm,
  setSearchTerm
}) => {
  return (
    <header className="bg-[#030712] border-b border-[#001F54] px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-30">
      {/* Global Admin Search Bar */}
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search users, artists, songs, reports..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#00C2FF] transition-colors"
        />
      </div>

      {/* Admin Controls & User Badge */}
      <div className="flex items-center gap-4">
        {/* Maintenance Mode Toggle Switch */}
        <button
          onClick={onToggleMaintenance}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-semibold transition-all ${
            settings.maintenanceMode
              ? 'bg-[#E53935]/20 border-[#E53935] text-[#E53935] animate-pulse'
              : 'bg-[#001F54]/40 border-[#001F54] text-gray-300 hover:border-[#00C2FF]'
          }`}
          title="Toggle Maintenance Mode for end users"
        >
          {settings.maintenanceMode ? (
            <>
              <AlertTriangle className="w-4 h-4 text-[#E53935]" />
              <span>MAINTENANCE MODE ACTIVE</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Platform Online</span>
            </>
          )}
        </button>

        {/* Administrator Profile Pill */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#001F54]/40 border border-[#001F54]">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0057B8] to-[#00C2FF] flex items-center justify-center text-white font-bold text-xs shadow-sm">
            <User className="w-4 h-4" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-bold text-white flex items-center gap-1">
              <span>{adminEmail}</span>
              <Shield className="w-3 h-3 text-[#FFC107]" />
            </div>
            <p className="text-[10px] text-[#00C2FF] font-medium">{adminRole}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
