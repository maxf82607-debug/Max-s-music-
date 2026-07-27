import React from 'react';
import { ShieldAlert, AlertTriangle, RefreshCw } from 'lucide-react';

interface MaintenanceModeBannerProps {
  onBypass?: () => void;
  isAdmin?: boolean;
}

export const MaintenanceModeBanner: React.FC<MaintenanceModeBannerProps> = ({ onBypass, isAdmin }) => {
  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 text-white text-center">
      <div className="max-w-md w-full bg-gray-900/90 border border-amber-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-orange-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto mb-6 text-amber-400 animate-pulse">
          <ShieldAlert className="w-8 h-8" />
        </div>

        <h2 className="text-2xl font-bold tracking-tight mb-2 text-white">System Under Maintenance</h2>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          Max Fire Music is currently undergoing scheduled infrastructure updates to improve streaming security and database reliability.
        </p>

        <div className="p-4 bg-amber-950/30 border border-amber-500/20 rounded-xl text-xs text-amber-300 text-left mb-6 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0 text-amber-400 mt-0.5" />
          <div>
            <span className="font-semibold block mb-0.5">Estimated Duration:</span>
            <span>All services will resume automatically shortly. Offline downloads remain accessible.</span>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => window.location.reload()}
            className="w-full py-3 rounded-xl font-medium bg-amber-500 hover:bg-amber-400 text-black transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Check System Status
          </button>

          {isAdmin && onBypass && (
            <button
              onClick={onBypass}
              className="w-full py-2.5 rounded-xl text-xs font-medium bg-gray-800 hover:bg-gray-700 text-gray-300 border border-gray-700 transition-colors cursor-pointer"
            >
              Bypass Maintenance (Administrator Access)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
