import React, { useState } from 'react';
import { 
  BadgeCheck, 
  Bell, 
  Upload, 
  Radio, 
  CheckCircle2, 
  X,
  ExternalLink
} from 'lucide-react';
import { CreatorProfile, CreatorNotification } from '../types';

interface ArtistHeaderProps {
  profile: CreatorProfile;
  notifications: CreatorNotification[];
  onMarkRead: (id: string) => void;
  onQuickUpload: () => void;
}

export const ArtistHeader: React.FC<ArtistHeaderProps> = ({
  profile,
  notifications,
  onMarkRead,
  onQuickUpload
}) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="h-16 bg-[#030712]/90 backdrop-blur-md border-b border-[#001F54] px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={profile.photoUrl}
            alt={profile.stageName}
            className="w-10 h-10 rounded-full object-cover border-2 border-[#00C2FF]"
          />
          {profile.verificationStatus === 'verified' && (
            <span className="absolute -bottom-1 -right-1 bg-[#00C2FF] text-[#030712] rounded-full p-0.5">
              <BadgeCheck className="w-3.5 h-3.5 fill-[#00C2FF] text-[#030712]" />
            </span>
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-white font-bold text-base">{profile.stageName}</h2>
            {profile.verificationStatus === 'verified' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-bold uppercase rounded-full bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/30">
                <BadgeCheck className="w-3 h-3 text-[#00C2FF]" />
                Verified Artist
              </span>
            )}
          </div>
          <p className="text-xs text-gray-400 font-mono">
            {profile.creatorType} • {profile.country}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Upload Button */}
        <button
          onClick={onQuickUpload}
          className="flex items-center gap-2 bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-[#0057B8]/30 hover:opacity-90 transition-all active:scale-95"
        >
          <Upload className="w-4 h-4" />
          <span>Upload Music</span>
        </button>

        {/* Notifications Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-2 rounded-xl bg-[#001F54]/50 border border-[#001F54] text-gray-300 hover:text-white hover:bg-[#001F54] transition-colors relative"
          >
            <Bell className="w-5 h-5 text-[#00C2FF]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FFC107] text-[#030712] text-[10px] font-black flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifs && (
            <div className="absolute right-0 mt-2 w-80 bg-[#030712] border border-[#001F54] rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
              <div className="flex items-center justify-between pb-3 border-b border-[#001F54]">
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <Bell className="w-4 h-4 text-[#00C2FF]" /> Notifications
                </h3>
                <button
                  onClick={() => setShowNotifs(false)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-3 space-y-2 max-h-64 overflow-y-auto pr-1">
                {notifications.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-4">No notifications yet.</p>
                ) : (
                  notifications.map(notif => (
                    <div
                      key={notif.id}
                      onClick={() => onMarkRead(notif.id)}
                      className={`p-3 rounded-xl border transition-colors cursor-pointer ${
                        notif.read
                          ? 'bg-[#001F54]/20 border-transparent text-gray-400'
                          : 'bg-[#0057B8]/20 border-[#0057B8]/40 text-white font-medium'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-xs font-bold text-[#00C2FF]">{notif.title}</span>
                        <span className="text-[10px] text-gray-500">{notif.createdAt}</span>
                      </div>
                      <p className="text-xs mt-1 text-gray-300 line-clamp-2">{notif.message}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
