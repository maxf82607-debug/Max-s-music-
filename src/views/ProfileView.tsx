import React, { useState } from 'react';
import { User, LogIn, LogOut, Cloud, Heart, FolderPlus, Upload, RefreshCw, CheckCircle2, ShieldCheck, Flame } from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  user: UserProfile | null;
  likedCount: number;
  playlistsCount: number;
  uploadsCount: number;
  onLoginGoogle: () => void;
  onLogout: () => void;
  onSyncFirestore: () => Promise<void>;
  onOpenAdmin?: () => void;
  onOpenArtistPortal?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  likedCount,
  playlistsCount,
  uploadsCount,
  onLoginGoogle,
  onLogout,
  onSyncFirestore,
  onOpenAdmin,
  onOpenArtistPortal
}) => {
  const [syncing, setSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);

  const handleSync = async () => {
    setSyncing(true);
    setSyncSuccess(false);
    await onSyncFirestore();
    setSyncing(false);
    setSyncSuccess(true);
    setTimeout(() => setSyncSuccess(false), 3000);
  };

  return (
    <div className="pb-36 pt-4 px-4 max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#00C2FF] tracking-tight">Account Profile</h1>
        <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Manage cloud authentication, sync preferences, and stats</p>
      </div>

      {/* Artist Creator Studio Launcher */}
      {onOpenArtistPortal && (
        <div className="bg-gradient-to-r from-[#0057B8] via-[#030712] to-[#001F54] border border-[#00C2FF]/50 rounded-2xl p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C2FF] to-[#FFC107] flex items-center justify-center text-[#030712] shadow-md">
              <Flame className="w-6 h-6 font-black" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Artist & Creator Portal</h3>
              <p className="text-xs text-gray-300">Upload authorized music, schedule releases, track stream analytics, and verify your badge.</p>
            </div>
          </div>
          <button
            onClick={onOpenArtistPortal}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs shadow-md shrink-0"
          >
            Open Creator Studio
          </button>
        </div>
      )}

      {/* Admin Portal Launcher */}
      {onOpenAdmin && (
        <div className="bg-gradient-to-r from-[#001F54] via-[#030712] to-[#0057B8] border border-[#00C2FF]/40 rounded-2xl p-4 flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#E53935] flex items-center justify-center text-white shadow-md">
              <Flame className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Platform Administration Portal</h3>
              <p className="text-xs text-gray-300">Access RBAC user management, DMCA reports, and platform telemetry.</p>
            </div>
          </div>
          <button
            onClick={onOpenAdmin}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs shadow-md shrink-0"
          >
            Open Admin Console
          </button>
        </div>
      )}

      {/* Profile Info Card */}
      <div className="card-maxfire rounded-2xl p-6 border border-[#001F54] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-full bg-[#001F54] border-2 border-[#00C2FF] overflow-hidden flex items-center justify-center text-white flex-shrink-0 shadow-[0_0_20px_rgba(0,194,255,0.4)]">
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8 text-[#00C2FF]" />
            )}
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              {user?.displayName || (user?.email ? user.email.split('@')[0] : (user ? 'MAX FIRE Member' : 'Guest Account'))}
            </h2>
            <p className="text-xs text-[#B3B3B3]">
              {user?.email || 'Local Storage Mode'}
            </p>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#001F54] text-[#00C2FF] border border-[#00C2FF]/30 text-[10px] font-bold mt-1">
              <ShieldCheck className="w-3 h-3 text-[#00C2FF]" />
              <span>{user ? 'Firebase Cloud Verified' : 'Local Offline Mode'}</span>
            </div>
          </div>
        </div>

        <div>
          {!user ? (
            <button
              onClick={onLoginGoogle}
              className="px-5 py-2.5 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white border border-[#00C2FF]/50 text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,194,255,0.3)] flex items-center gap-2"
            >
              <LogIn className="w-4 h-4 text-[#00C2FF]" />
              <span>Sign In with Google</span>
            </button>
          ) : (
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-xl bg-[#030712] hover:bg-[#E53935]/20 text-[#E53935] border border-[#E53935]/40 text-xs font-semibold transition-colors flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          )}
        </div>
      </div>

      {/* Cloud Sync Status */}
      {user && (
        <div className="card-maxfire rounded-xl p-4 flex items-center justify-between border-[#001F54]">
          <div className="flex items-center gap-3">
            <Cloud className="w-5 h-5 text-[#00C2FF]" />
            <div>
              <h4 className="text-xs font-bold text-white">Firestore Cloud Backup</h4>
              <p className="text-[11px] text-[#B3B3B3]">Sync playlists and liked songs across mobile & desktop browsers</p>
            </div>
          </div>

          <button
            onClick={handleSync}
            disabled={syncing}
            className="px-4 py-2 rounded-lg bg-[#001F54] hover:bg-[#0057B8] text-white border border-[#00C2FF]/40 text-xs font-semibold transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            {syncing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#00C2FF]" />
            ) : syncSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Cloud className="w-3.5 h-3.5 text-[#00C2FF]" />
            )}
            <span>{syncing ? 'Syncing...' : syncSuccess ? 'Synced!' : 'Sync Now'}</span>
          </button>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card-maxfire rounded-xl p-4 text-center">
          <Heart className="w-5 h-5 mx-auto text-[#E53935] mb-1" />
          <span className="text-xl font-bold text-white block">{likedCount}</span>
          <span className="text-[10px] text-[#B3B3B3] uppercase tracking-wider font-semibold">Liked Songs</span>
        </div>

        <div className="card-maxfire rounded-xl p-4 text-center">
          <FolderPlus className="w-5 h-5 mx-auto text-[#FFC107] mb-1" />
          <span className="text-xl font-bold text-white block">{playlistsCount}</span>
          <span className="text-[10px] text-[#B3B3B3] uppercase tracking-wider font-semibold">Playlists</span>
        </div>

        <div className="card-maxfire rounded-xl p-4 text-center">
          <Upload className="w-5 h-5 mx-auto text-emerald-400 mb-1" />
          <span className="text-xl font-bold text-white block">{uploadsCount}</span>
          <span className="text-[10px] text-[#B3B3B3] uppercase tracking-wider font-semibold">MP3 Uploads</span>
        </div>
      </div>

      {/* App Branding Info */}
      <div className="card-maxfire rounded-xl p-4 text-center text-xs text-[#B3B3B3] space-y-1">
        <div className="flex items-center justify-center gap-1.5 text-white font-bold">
          <Flame className="w-4 h-4 text-[#E53935]" />
          <span>MAX FIRE Web Streaming v2.0</span>
        </div>
        <p>Audius Discovery Network & LRCLIB Lyrics Integration</p>
      </div>
    </div>
  );
};
