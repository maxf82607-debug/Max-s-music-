import React, { useState, useRef } from 'react';
import { Plus, Upload, Heart, Clock, FolderPlus, Trash2, LogIn, Cloud, UserCheck, Play, WifiOff, Smartphone, Download, HardDrive, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import { Track, Playlist, UserProfile } from '../types';
import { TrackListItem } from '../components/TrackListItem';
import { uploadAudioToStorage } from '../services/firebase';
import { saveTrackOffline } from '../services/offlineStorage';

interface LibraryViewProps {
  user: UserProfile | null;
  likedSongs: Track[];
  recentlyPlayed: Track[];
  myUploads: Track[];
  playlists: Playlist[];
  currentTrack: Track | null;
  isPlaying: boolean;
  isOfflineMode: boolean;
  onToggleOfflineMode: () => void;
  offlineTracks: Track[];
  phoneTracks: Track[];
  onImportPhoneTracks: (tracks: Track[]) => void;
  onOpenAPKModal: () => void;
  onPlayTrack: (track: Track, queue?: Track[]) => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onCreatePlaylist: (name: string) => void;
  onDeletePlaylist: (playlistId: string) => void;
  onUploadMP3s: (tracks: Track[]) => void;
  onLoginGoogle: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  user,
  likedSongs,
  recentlyPlayed,
  myUploads,
  playlists,
  currentTrack,
  isPlaying,
  isOfflineMode,
  onToggleOfflineMode,
  offlineTracks,
  phoneTracks,
  onImportPhoneTracks,
  onOpenAPKModal,
  onPlayTrack,
  isLiked,
  onToggleLike,
  onCreatePlaylist,
  onDeletePlaylist,
  onUploadMP3s,
  onLoginGoogle
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'liked' | 'recent' | 'uploads' | 'playlists' | 'phone' | 'offline'>('liked');
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPlaylist, setSelectedPlaylist] = useState<Playlist | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isLinkingPhone, setIsLinkingPhone] = useState(false);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const phoneLibraryInputRef = useRef<HTMLInputElement | null>(null);

  // Link Phone Library File Import Handler
  const handlePhoneLibraryImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsLinkingPhone(true);
    const importedPhoneTracks: Track[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('audio/')) continue;

      const blobUrl = URL.createObjectURL(file);
      const titleName = file.name.replace(/\.[^/.]+$/, '');

      const phoneTrack: Track = {
        id: `phone_${Date.now()}_${i}`,
        title: titleName,
        artist: 'Phone Audio Library',
        artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
        streamUrl: blobUrl,
        isLocal: true,
        isDownloaded: true,
        isPhoneTrack: true,
        fileBlobUrl: blobUrl
      };

      // Save to IndexedDB offline cache
      try {
        await saveTrackOffline(phoneTrack);
      } catch (err) {
        console.warn('Saved phone track blob fallback:', err);
      }

      importedPhoneTracks.push(phoneTrack);
    }

    if (importedPhoneTracks.length > 0) {
      onImportPhoneTracks(importedPhoneTracks);
      setActiveSubTab('phone');
    }

    setIsLinkingPhone(false);
    if (phoneLibraryInputRef.current) phoneLibraryInputRef.current.value = '';
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const uploadedTracks: Track[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('audio/')) continue;

      const blobUrl = URL.createObjectURL(file);
      let storageUrl = blobUrl;

      if (user) {
        const cloudUrl = await uploadAudioToStorage(user.uid, file);
        if (cloudUrl) storageUrl = cloudUrl;
      }

      const titleName = file.name.replace(/\.[^/.]+$/, '');

      uploadedTracks.push({
        id: `upload_${Date.now()}_${i}`,
        title: titleName,
        artist: user?.displayName || 'Local Upload',
        artwork: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
        streamUrl: storageUrl,
        isLocal: true,
        isDownloaded: true,
        fileBlobUrl: blobUrl
      });
    }

    if (uploadedTracks.length > 0) {
      onUploadMP3s(uploadedTracks);
      setActiveSubTab('uploads');
    }

    setIsUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCreatePlaylistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPlaylistName.trim()) return;
    onCreatePlaylist(newPlaylistName.trim());
    setNewPlaylistName('');
    setShowCreateModal(false);
  };

  const getRawList = () => {
    if (selectedPlaylist) return selectedPlaylist.tracks;
    switch (activeSubTab) {
      case 'liked':
        return likedSongs;
      case 'recent':
        return recentlyPlayed;
      case 'uploads':
        return myUploads;
      case 'phone':
        return phoneTracks;
      case 'offline':
        return offlineTracks;
      default:
        return [];
    }
  };

  // Filter list when Offline Mode is active
  const rawList = getRawList();
  const listTracks = isOfflineMode
    ? rawList.filter((t) => t.isDownloaded || t.isLocal || t.isPhoneTrack || t.fileBlobUrl)
    : rawList;

  return (
    <div className="pb-36 pt-4 px-4 max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#00C2FF] tracking-tight flex items-center gap-2">
            <span>Your Music Library</span>
            {isOfflineMode && (
              <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/40 font-bold uppercase tracking-wider flex items-center gap-1">
                <WifiOff className="w-3.5 h-3.5" /> Offline Mode
              </span>
            )}
          </h1>
          <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Playlists, phone audio files, and offline downloads</p>
        </div>

        {/* Top Actions: Phone Link, MP3 Upload & APK Download */}
        <div className="flex items-center gap-2 flex-wrap">
          <input
            type="file"
            ref={phoneLibraryInputRef}
            onChange={handlePhoneLibraryImport}
            accept="audio/*"
            multiple
            className="hidden"
          />
          <button
            onClick={() => phoneLibraryInputRef.current?.click()}
            disabled={isLinkingPhone}
            className="px-3.5 py-2 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-[#00C2FF] border border-[#00C2FF]/50 text-xs font-bold transition-all shadow-md flex items-center gap-2"
            title="Import songs directly from phone local storage"
          >
            <Smartphone className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>{isLinkingPhone ? 'Linking Phone...' : 'Link Phone Library'}</span>
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept="audio/*"
            multiple
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="px-3.5 py-2 rounded-xl bg-[#0B1528] hover:bg-[#001F54] text-white border border-[#001F54] text-xs font-bold transition-all flex items-center gap-2"
          >
            <Upload className="w-4 h-4 text-[#FFC107]" />
            <span>{isUploading ? 'Uploading...' : 'Upload MP3'}</span>
          </button>

          <button
            onClick={onOpenAPKModal}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#E53935] to-[#B71C1C] text-white text-xs font-bold hover:opacity-95 transition-all shadow-[0_0_15px_rgba(229,57,53,0.5)] border border-[#FFC107]/40 flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-[#FFC107]" />
            <span>Download APK</span>
          </button>
        </div>
      </div>

      {/* Offline Mode Switch Banner */}
      <div className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
        isOfflineMode
          ? 'bg-amber-950/30 border-amber-500/50 text-amber-200'
          : 'bg-[#0B1528] border-[#001F54] text-white'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${isOfflineMode ? 'bg-amber-500/20 text-amber-400' : 'bg-[#001F54] text-[#00C2FF]'}`}>
            <WifiOff className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <p className="text-xs font-bold">
                {isOfflineMode ? 'Offline Mode Active' : 'Offline Mode Disabled'}
              </p>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#030712] border border-[#001F54]">
                {isOfflineMode ? 'No Internet Needed' : 'Online Stream'}
              </span>
            </div>
            <p className="text-[11px] text-[#B3B3B3] mt-0.5">
              {isOfflineMode
                ? 'Only downloaded tracks and local phone storage songs are shown & playable.'
                : 'Toggle ON to prevent network requests and play only offline cached songs.'}
            </p>
          </div>
        </div>

        <button
          onClick={onToggleOfflineMode}
          className={`w-12 h-6 rounded-full transition-colors p-1 relative flex-shrink-0 ${
            isOfflineMode ? 'bg-amber-500' : 'bg-[#001F54]'
          }`}
        >
          <div
            className={`w-4 h-4 rounded-full bg-white transition-transform ${
              isOfflineMode ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Cloud Sync Auth Banner */}
      {!user ? (
        <div className="card-maxfire rounded-xl p-4 flex items-center justify-between border-dashed border-[#001F54]">
          <div className="flex items-center gap-3">
            <Cloud className="w-5 h-5 text-[#00C2FF]" />
            <div>
              <p className="text-xs font-semibold text-white">Guest Account (Local Storage Mode)</p>
              <p className="text-[11px] text-[#B3B3B3]">Sign in with Google to backup library to cloud</p>
            </div>
          </div>
          <button
            onClick={onLoginGoogle}
            className="px-3.5 py-1.5 rounded-lg bg-[#001F54] text-white text-xs font-semibold hover:bg-[#0057B8] border border-[#00C2FF]/30 transition-colors flex items-center gap-1.5"
          >
            <LogIn className="w-3.5 h-3.5 text-[#00C2FF]" />
            <span>Sign In</span>
          </button>
        </div>
      ) : (
        <div className="card-maxfire rounded-xl p-3 flex items-center justify-between border-[#001F54]">
          <div className="flex items-center gap-2.5">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-medium text-white">Cloud Sync Active ({user.email})</span>
          </div>
        </div>
      )}

      {/* Library Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('liked');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'liked'
              ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Heart className="w-3.5 h-3.5 text-[#E53935] fill-current" />
          <span>Liked ({likedSongs.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('phone');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'phone'
              ? 'bg-[#001F54] text-[#00C2FF] border-[#00C2FF] shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
          <span>Phone Library ({phoneTracks.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('offline');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'offline'
              ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <HardDrive className="w-3.5 h-3.5 text-[#FFC107]" />
          <span>Downloaded ({offlineTracks.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('recent');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'recent'
              ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Clock className="w-3.5 h-3.5 text-[#00C2FF]" />
          <span>Recent ({recentlyPlayed.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('uploads');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'uploads'
              ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <Upload className="w-3.5 h-3.5 text-emerald-400" />
          <span>Uploads ({myUploads.length})</span>
        </button>

        <button
          onClick={() => {
            setSelectedPlaylist(null);
            setActiveSubTab('playlists');
          }}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
            !selectedPlaylist && activeSubTab === 'playlists'
              ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          <FolderPlus className="w-3.5 h-3.5 text-[#FFC107]" />
          <span>Playlists ({playlists.length})</span>
        </button>
      </div>

      {/* Playlist Grid Tab View */}
      {activeSubTab === 'playlists' && !selectedPlaylist ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Custom Playlists</h3>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#001F54] border border-[#00C2FF]/50 text-white text-xs font-semibold hover:bg-[#0057B8] transition-colors"
            >
              <Plus className="w-4 h-4 text-[#00C2FF]" />
              <span>New Playlist</span>
            </button>
          </div>

          {playlists.length === 0 ? (
            <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl p-8 text-center text-[#B3B3B3] space-y-2">
              <FolderPlus className="w-10 h-10 mx-auto text-[#00C2FF]" />
              <p className="text-sm font-semibold text-white">No playlists created yet</p>
              <p className="text-xs">Create custom collections and save them directly to your account.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {playlists.map((pl) => (
                <div
                  key={pl.id}
                  onClick={() => setSelectedPlaylist(pl)}
                  className="card-maxfire rounded-xl p-3 cursor-pointer group flex flex-col justify-between hover:border-[#00C2FF]/50 transition-colors"
                >
                  <div className="w-full aspect-square rounded-lg bg-[#001F54]/50 border border-[#00C2FF]/30 flex items-center justify-center text-[#00C2FF] mb-2 group-hover:scale-105 transition-transform">
                    <FolderPlus className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white truncate">{pl.name}</h4>
                    <p className="text-xs text-[#B3B3B3]">{pl.tracks.length} tracks</p>
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#001F54] flex justify-end">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePlaylist(pl.id);
                      }}
                      className="p-1 text-[#B3B3B3] hover:text-[#E53935] transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        /* Track List View */
        <div className="space-y-3">
          {selectedPlaylist && (
            <div className="flex items-center justify-between bg-[#0B1528] p-3 rounded-xl border border-[#001F54] mb-3">
              <div>
                <span className="text-[10px] text-[#00C2FF] font-bold uppercase tracking-wider">Playlist</span>
                <h3 className="text-lg font-bold text-white">{selectedPlaylist.name}</h3>
              </div>
              <button
                onClick={() => setSelectedPlaylist(null)}
                className="text-xs text-[#B3B3B3] hover:text-white"
              >
                Back to Library
              </button>
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[#B3B3B3] px-1 font-mono">
            <span>{listTracks.length} tracks {isOfflineMode && '(Offline Filtered)'}</span>
            {listTracks.length > 0 && (
              <button
                onClick={() => onPlayTrack(listTracks[0], listTracks)}
                className="text-[#00C2FF] hover:underline font-sans font-semibold flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Play All</span>
              </button>
            )}
          </div>

          {listTracks.length === 0 ? (
            <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl p-8 text-center text-[#B3B3B3] space-y-3">
              {activeSubTab === 'phone' ? (
                <>
                  <Smartphone className="w-10 h-10 mx-auto text-[#00C2FF]" />
                  <p className="text-sm font-semibold text-white">No phone tracks linked yet</p>
                  <p className="text-xs max-w-sm mx-auto">
                    Click "Link Phone Library" at the top to select audio files directly from your Android / iPhone local storage.
                  </p>
                  <button
                    onClick={() => phoneLibraryInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-[#001F54] text-[#00C2FF] border border-[#00C2FF]/50 font-bold text-xs hover:bg-[#0057B8]"
                  >
                    Select Audio Files from Phone
                  </button>
                </>
              ) : isOfflineMode ? (
                <>
                  <WifiOff className="w-10 h-10 mx-auto text-[#FFC107]" />
                  <p className="text-sm font-semibold text-white">No offline songs available in this tab</p>
                  <p className="text-xs">Switch to "Phone Library" tab or upload MP3s to play songs without internet.</p>
                </>
              ) : (
                <p className="text-sm font-semibold text-white">No tracks found in this collection</p>
              )}
            </div>
          ) : (
            <div className="space-y-1">
              {listTracks.map((track, idx) => {
                const isCurrent = currentTrack?.id === track.id;
                return (
                  <TrackListItem
                    key={`${track.id}-${idx}`}
                    track={track}
                    index={idx}
                    isPlaying={isCurrent && isPlaying}
                    isCurrent={isCurrent}
                    onPlay={(t) => onPlayTrack(t, listTracks)}
                    isLiked={isLiked(track.id)}
                    onToggleLike={onToggleLike}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* New Playlist Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl">
            <h3 className="text-lg font-bold text-white">Create New Playlist</h3>
            <form onSubmit={handleCreatePlaylistSubmit} className="space-y-4">
              <input
                type="text"
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                placeholder="Playlist name..."
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl bg-[#030712] border border-[#001F54] focus:border-[#00C2FF] text-white text-sm outline-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs text-[#B3B3B3] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#001F54] text-white text-xs font-bold hover:bg-[#0057B8] border border-[#00C2FF]/50"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
