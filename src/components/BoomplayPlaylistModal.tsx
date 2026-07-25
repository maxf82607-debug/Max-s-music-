import React from 'react';
import { X, Play, Shuffle, Download, Heart, Plus, Music, Disc3 } from 'lucide-react';
import { Track } from '../types';
import { DEFAULT_ALBUM_ART, downloadTrack } from '../services/audius';

interface BoomplayPlaylistModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  coverImage?: string;
  tracks: Track[];
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track, newQueue?: Track[]) => void;
  onPlayCollection: (tracks: Track[], startIndex?: number) => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onAddToQueue?: (track: Track) => void;
}

export const BoomplayPlaylistModal: React.FC<BoomplayPlaylistModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  coverImage,
  tracks,
  currentTrack,
  isPlaying,
  onPlayTrack,
  onPlayCollection,
  isLiked,
  onToggleLike,
  onAddToQueue
}) => {
  if (!isOpen) return null;

  const totalDurationSeconds = tracks.reduce((sum, t) => sum + (t.duration || 180), 0);
  const totalMinutes = Math.floor(totalDurationSeconds / 60);

  const handleShufflePlay = () => {
    if (tracks.length === 0) return;
    const shuffled = [...tracks].sort(() => Math.random() - 0.5);
    onPlayCollection(shuffled, 0);
  };

  const handleDownloadAll = () => {
    if (tracks.length === 0) return;
    const confirmDL = window.confirm(`Download all ${tracks.length} MP3 files in "${title}"?`);
    if (confirmDL) {
      tracks.forEach((track, idx) => {
        setTimeout(() => downloadTrack(track), idx * 800);
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-gradient-to-b from-[#001F54] via-[#050B14] to-black rounded-3xl border border-[#001F54]/60 shadow-[0_0_50px_rgba(0,31,84,0.7)] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        {/* Header Bar */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#001F54]/40 bg-[#000a1a]/60">
          <div className="flex items-center gap-2">
            <Disc3 className="w-6 h-6 text-[#0057B8] animate-spin" style={{ animationDuration: '6s' }} />
            <span className="text-xs uppercase font-black tracking-widest text-[#0057B8]">BOOMPLAY PLAYLIST</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#B3B3B3] hover:text-white rounded-full bg-[#111111] hover:bg-[#222222] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Playlist Banner */}
        <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-end gap-6 border-b border-[#001F54]/30 bg-gradient-to-r from-[#001F54]/60 via-transparent to-transparent">
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#0057B8]/40 shadow-[0_0_30px_rgba(0,87,184,0.4)] flex-shrink-0">
            <img
              src={coverImage || (tracks[0]?.artwork || DEFAULT_ALBUM_ART)}
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded bg-[#001F54] text-[#0057B8] border border-[#0057B8]/40">
              BOOMPLAY CURATED
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white">{title}</h1>
            {description && <p className="text-xs sm:text-sm text-[#B3B3B3]">{description}</p>}
            <p className="text-xs text-[#B3B3B3] font-mono">
              {tracks.length} Tracks • ~{totalMinutes} mins total
            </p>

            {/* Actions Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <button
                onClick={() => onPlayCollection(tracks, 0)}
                disabled={tracks.length === 0}
                className="px-6 py-2.5 rounded-xl bg-[#0057B8] hover:bg-[#001F54] text-white text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(0,87,184,0.6)] flex items-center gap-2 disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play All</span>
              </button>

              <button
                onClick={handleShufflePlay}
                disabled={tracks.length === 0}
                className="px-4 py-2.5 rounded-xl bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                <Shuffle className="w-4 h-4 text-[#0057B8]" />
                <span>Shuffle</span>
              </button>

              <button
                onClick={handleDownloadAll}
                disabled={tracks.length === 0}
                className="px-4 py-2.5 rounded-xl bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-[#B3B3B3] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 disabled:opacity-50"
                title="Download all tracks in MP3 format"
              >
                <Download className="w-4 h-4 text-[#0057B8]" />
                <span>Download All</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tracks List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 divide-y divide-[#111111]">
          {tracks.length === 0 ? (
            <div className="py-12 text-center text-[#B3B3B3]">
              <Music className="w-8 h-8 text-[#001F54] mx-auto mb-2" />
              <p className="text-xs">No tracks in this playlist yet.</p>
            </div>
          ) : (
            tracks.map((track, index) => {
              const isCurrent = currentTrack?.id === track.id;
              const trackLiked = isLiked(track.id);

              return (
                <div
                  key={`${track.id}_${index}`}
                  className={`group flex items-center justify-between py-3 px-3 rounded-xl hover:bg-[#121212] transition-colors border border-transparent hover:border-[#001F54]/30 ${
                    isCurrent ? 'bg-[#001F54]/20 border-[#0057B8]/40' : ''
                  }`}
                >
                  {/* Left: Number & Cover & Info */}
                  <div
                    onClick={() => onPlayTrack(track, tracks)}
                    className="flex items-center gap-3.5 min-w-0 flex-1 cursor-pointer"
                  >
                    <span className="w-6 text-center text-xs font-mono font-bold text-[#B3B3B3] group-hover:text-[#0057B8]">
                      {isCurrent && isPlaying ? (
                        <span className="text-[#0057B8] font-black">▶</span>
                      ) : (
                        String(index + 1).padStart(2, '0')
                      )}
                    </span>

                    <div className="relative w-11 h-11 rounded-lg overflow-hidden border border-[#222] flex-shrink-0">
                      <img src={track.artwork || DEFAULT_ALBUM_ART} alt={track.title} className="w-full h-full object-cover" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className={`text-xs sm:text-sm font-bold truncate ${isCurrent ? 'text-[#0057B8]' : 'text-white'}`}>
                        {track.title}
                      </h4>
                      <p className="text-[11px] text-[#B3B3B3] truncate">{track.artist}</p>
                    </div>
                  </div>

                  {/* Right Actions */}
                  <div className="flex items-center gap-2 sm:gap-3 ml-2">
                    <button
                      onClick={(e) => onToggleLike(track, e)}
                      className="p-2 text-[#B3B3B3] hover:text-[#0057B8] transition-colors"
                      title={trackLiked ? 'Unlike' : 'Like'}
                    >
                      <Heart className={`w-4 h-4 ${trackLiked ? 'fill-[#0057B8] text-[#0057B8]' : ''}`} />
                    </button>

                    <button
                      onClick={() => downloadTrack(track)}
                      className="p-2 text-[#B3B3B3] hover:text-white transition-colors"
                      title="Download MP3"
                    >
                      <Download className="w-4 h-4" />
                    </button>

                    {onAddToQueue && (
                      <button
                        onClick={() => onAddToQueue(track)}
                        className="p-2 text-[#B3B3B3] hover:text-[#0057B8] transition-colors"
                        title="Add to Queue"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
