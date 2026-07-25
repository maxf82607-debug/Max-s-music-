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
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  likedCount,
  playlistsCount,
  uploadsCount,
  onLoginGoogle,
  onLogout,
  onSyncFirestore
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
        <h1 className="text-2xl sm:text-3xl font-black text-[#0057B8] tracking-tight">Account Profile</h1>
        <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Manage cloud authentication, sync preferences, and stats</p>
      </div>

      {/* Profile Info Card */}
      <div className="card-maxfire rounded-2xl p-6 border border-[#001F54]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center sm:text-left flex-col sm:flex-row">
          <div className="w-16 h-16 rounded-full bg-[#001F54] border-2 border-[#0057B8] overflow-hidden flex items-center justify-center text-white flex-shrink-0 shadow-[0_0_20px_rgba(0,31,84,0.6)]">
            {user?.photoURL ? (
              <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
            ) : (
              <User className="w-8 h-8" />
            )}
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              {user?.displayName || (user ? 'MAX FIRE Listener' : 'Guest Account')}
            </h2>
            <p className="text-xs text-[#B3B3B3]">
              {user?.email || 'Local Storage Mode'}
            </p>
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#001F54]/50 text-[#0057B8] text-[10px] font-bold mt-1">
              <ShieldCheck className="w-3 h-3 text-[#0057B8]" />
              <span>{user ? 'Firebase Cloud Verified' : 'Local Offline Mode'}</span>
            </div>
          </div>
        </div>

        <div>
          {!user ? (
            <button
              onClick={onLoginGoogle}
              className="px-5 py-2.5 rounded-xl bg-[#001F54] hover:bg-[#002d7a] text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,31,84,0.8)] flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In with Google</span>
            </button>
          ) : (
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-xl bg-[#111111] hover:bg-red-950/40 text-red-400 text-xs font-semibold transition-colors flex items-center gap-2"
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
            <Cloud className="w-5 h-5 text-[#0057B8]" />
            <div>
              <h4 className="text-xs font-bold text-white">Firestore Cloud Backup</h4>
              <p className="text-[11px] text-[#B3B3B3]">Sync playlists and liked songs across mobile & desktop browsers</p>
            </div>
          </div>

          <button
            onClick={handleSync}
            disabled={syncing}
            className="px-4 py-2 rounded-lg bg-[#001F54] hover:bg-[#002d7a] text-white text-xs font-semibold transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            {syncing ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : syncSuccess ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            ) : (
              <Cloud className="w-3.5 h-3.5" />
            )}
            <span>{syncing ? 'Syncing...' : syncSuccess ? 'Synced!' : 'Sync Now'}</span>
          </button>
        </div>
      )}

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card-maxfire rounded-xl p-4 text-center">
          <Heart className="w-5 h-5 mx-auto text-red-400 mb-1" />
          <span className="text-xl font-bold text-white block">{likedCount}</span>
          <span className="text-[10px] text-[#B3B3B3] uppercase tracking-wider font-semibold">Liked Songs</span>
        </div>

        <div className="card-maxfire rounded-xl p-4 text-center">
          <FolderPlus className="w-5 h-5 mx-auto text-amber-400 mb-1" />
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
          <Flame className="w-4 h-4 text-[#001F54]" />
          <span>MAX FIRE Web Streaming v2.0</span>
        </div>
        <p>Audius Discovery Network & LRCLIB Lyrics Integration</p>
      </div>
    </div>
  );
};
