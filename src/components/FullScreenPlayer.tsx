import React from 'react';
import { ChevronDown, Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Mic2, ListMusic, Heart, Volume2, VolumeX, Download, Plus, FolderPlus } from 'lucide-react';
import { Track, RepeatMode } from '../types';
import { DEFAULT_ALBUM_ART, downloadTrack } from '../services/audius';

interface FullScreenPlayerProps {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  repeatMode: RepeatMode;
  crossfadeDuration: number;
  isOpen: boolean;
  onClose: () => void;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (vol: number) => void;
  onToggleMute: () => void;
  onToggleShuffle: () => void;
  onToggleRepeat: () => void;
  onToggleCrossfade: () => void;
  isLiked: boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onOpenLyrics: () => void;
  onOpenQueue: () => void;
  onAddToQueue?: (track: Track) => void;
  onAddToPlaylistPrompt?: (track: Track) => void;
}

export const FullScreenPlayer: React.FC<FullScreenPlayerProps> = ({
  track,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isShuffle,
  repeatMode,
  crossfadeDuration,
  isOpen,
  onClose,
  onTogglePlay,
  onNext,
  onPrev,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onToggleRepeat,
  onToggleCrossfade,
  isLiked,
  onToggleLike,
  onOpenLyrics,
  onOpenQueue,
  onAddToQueue,
  onAddToPlaylistPrompt
}) => {
  if (!isOpen || !track) return null;

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#001F54] via-[#050B14] to-black flex flex-col p-6 overflow-y-auto animate-in slide-in-from-bottom duration-300">
      {/* Top Bar */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={onClose}
          className="p-2 text-[#B3B3B3] hover:text-white rounded-full bg-[#111111]/80 hover:bg-[#1a1a1a] transition-colors"
        >
          <ChevronDown className="w-6 h-6" />
        </button>
        <span className="text-xs uppercase font-bold tracking-widest text-[#0057B8]">MAX FIRE Stream</span>
        <button
          onClick={onOpenQueue}
          className="p-2 text-[#B3B3B3] hover:text-white rounded-full bg-[#111111]/80 hover:bg-[#1a1a1a] transition-colors"
        >
          <ListMusic className="w-5 h-5" />
        </button>
      </div>

      {/* Album Artwork */}
      <div className="flex-1 flex items-center justify-center py-2">
        <div className="relative aspect-square w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,31,84,0.7)] border border-[#001F54]/40">
          <img
            src={track.artwork || DEFAULT_ALBUM_ART}
            alt={track.title}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_ALBUM_ART;
            }}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Track Info & Actions */}
      <div className="max-w-md mx-auto w-full space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h1 className="text-xl sm:text-2xl font-black text-white truncate">{track.title}</h1>
            <p className="text-sm text-[#B3B3B3] truncate mt-1">{track.artist}</p>
          </div>
          <button
            onClick={(e) => onToggleLike(track, e)}
            className="p-2 text-[#B3B3B3] hover:text-[#0057B8] transition-colors"
          >
            <Heart className={`w-7 h-7 ${isLiked ? 'fill-[#0057B8] text-[#0057B8]' : ''}`} />
          </button>
        </div>

        {/* Quick Buttons: Download, Add to Playlist, Add to Queue */}
        <div className="flex items-center justify-around gap-2 bg-[#111111]/90 border border-[#001F54]/30 p-2 rounded-xl text-xs font-semibold">
          <button
            onClick={() => downloadTrack(track)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#001F54] hover:bg-[#0057B8] text-white transition-colors"
            title="Download MP3 file"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>

          {onAddToPlaylistPrompt && (
            <button
              onClick={() => onAddToPlaylistPrompt(track)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-white transition-colors"
            >
              <FolderPlus className="w-4 h-4 text-[#0057B8]" />
              <span>+ Playlist</span>
            </button>
          )}

          {onAddToQueue && (
            <button
              onClick={() => onAddToQueue(track)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1a1a1a] hover:bg-[#252525] text-white transition-colors"
            >
              <Plus className="w-4 h-4 text-[#0057B8]" />
              <span>+ Queue</span>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={currentTime || 0}
            onChange={(e) => onSeek(Number(e.target.value))}
            className="w-full h-1.5 bg-[#111111] rounded-lg appearance-none cursor-pointer accent-[#001F54]"
          />
          <div className="flex items-center justify-between text-xs text-[#B3B3B3] font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between px-2">
          <button
            onClick={onToggleShuffle}
            className={`p-2 transition-colors ${isShuffle ? 'text-[#0057B8]' : 'text-[#B3B3B3] hover:text-white'}`}
            title="Shuffle"
          >
            <Shuffle className="w-5 h-5" />
          </button>

          <button
            onClick={onPrev}
            className="p-2 text-white hover:text-[#0057B8] transition-colors"
          >
            <SkipBack className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-16 h-16 rounded-full bg-[#001F54] text-white flex items-center justify-center shadow-[0_0_25px_rgba(0,31,84,0.9)] transform transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7 fill-current" />
            ) : (
              <Play className="w-7 h-7 fill-current ml-1" />
            )}
          </button>

          <button
            onClick={onNext}
            className="p-2 text-white hover:text-[#0057B8] transition-colors"
          >
            <SkipForward className="w-7 h-7 fill-current" />
          </button>

          <button
            onClick={onToggleRepeat}
            className={`p-2 transition-colors relative ${repeatMode !== 'none' ? 'text-[#0057B8]' : 'text-[#B3B3B3] hover:text-white'}`}
            title={`Repeat: ${repeatMode}`}
          >
            <Repeat className="w-5 h-5" />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 text-[9px] font-bold text-[#0057B8]">1</span>
            )}
          </button>
        </div>

        {/* Bottom Options: Lyrics, Crossfade & Volume */}
        <div className="flex flex-col gap-3 pt-3 border-t border-[#111111]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={onOpenLyrics}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111111] hover:bg-[#1a1a1a] text-xs font-medium text-white transition-colors"
              >
                <Mic2 className="w-3.5 h-3.5 text-[#0057B8]" />
                <span>Lyrics</span>
              </button>

              <button
                onClick={onToggleCrossfade}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                  crossfadeDuration > 0
                    ? 'bg-[#001F54]/40 border-[#0057B8] text-white'
                    : 'bg-[#111111] border-transparent text-[#B3B3B3] hover:text-white'
                }`}
                title="Crossfade duration"
              >
                <span className="w-2 h-2 rounded-full bg-[#0057B8] animate-pulse" />
                <span>Crossfade: {crossfadeDuration > 0 ? `${crossfadeDuration}s` : 'Off'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button onClick={onToggleMute} className="text-[#B3B3B3] hover:text-white">
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-red-400" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => onVolumeChange(Number(e.target.value))}
                className="w-20 h-1 bg-[#111111] rounded-lg appearance-none cursor-pointer accent-[#001F54]"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#0057B8] bg-[#001F54]/10 py-1.5 rounded-lg border border-[#001F54]/20">
            <span>✨ 100% Free Unlimited Stream & Playback</span>
          </div>
        </div>
      </div>
    </div>
  );
};
