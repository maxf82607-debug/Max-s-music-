import React from 'react';
import { Play, Pause, SkipForward, Mic2, ListMusic, Heart, Sliders } from 'lucide-react';
import { Track } from '../types';
import { DEFAULT_ALBUM_ART } from '../services/audius';

interface PlayerBarProps {
  track: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  crossfadeDuration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onOpenFullScreen: () => void;
  onOpenLyrics: () => void;
  onOpenQueue: () => void;
  onToggleCrossfade: () => void;
  isLiked: boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({
  track,
  isPlaying,
  currentTime,
  duration,
  crossfadeDuration,
  onTogglePlay,
  onNext,
  onOpenFullScreen,
  onOpenLyrics,
  onOpenQueue,
  onToggleCrossfade,
  isLiked,
  onToggleLike
}) => {
  if (!track) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-[52px] sm:bottom-[60px] left-0 right-0 z-30 px-2 sm:px-4 max-w-4xl mx-auto pointer-events-auto">
      <div className="bg-[#0A0A0A]/95 border border-[#111111] backdrop-blur-md rounded-xl p-2 sm:p-2.5 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.8)] relative overflow-hidden group">
        {/* Progress Line */}
        <div
          className="absolute top-0 left-0 bottom-0 bg-[#001F54]/15 pointer-events-none transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-[#001F54]"
          style={{ width: `${progress}%` }}
        />

        {/* Track info - click to open full player */}
        <div
          onClick={onOpenFullScreen}
          className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer pr-2 z-10"
        >
          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-[#111111] flex-shrink-0">
            <img
              src={track.artwork || DEFAULT_ALBUM_ART}
              alt={track.title}
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_ALBUM_ART;
              }}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <h4 className="text-xs sm:text-sm font-semibold text-white truncate leading-snug">
              {track.title}
            </h4>
            <p className="text-[11px] text-[#B3B3B3] truncate">{track.artist}</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1 sm:gap-2 z-10 flex-shrink-0">
          <button
            onClick={onToggleCrossfade}
            className={`p-1.5 transition-colors hidden sm:flex items-center gap-1 text-[11px] font-bold rounded-md px-2 ${
              crossfadeDuration > 0
                ? 'bg-[#001F54] text-white border border-[#0057B8]'
                : 'text-[#B3B3B3] hover:text-white bg-[#111111]'
            }`}
            title={`Crossfade: ${crossfadeDuration > 0 ? `${crossfadeDuration}s` : 'Off'}`}
          >
            <Sliders className="w-3.5 h-3.5 text-[#0057B8]" />
            <span>{crossfadeDuration > 0 ? `${crossfadeDuration}s` : 'X-Fade'}</span>
          </button>

          <button
            onClick={(e) => onToggleLike(track, e)}
            className="p-1.5 text-[#B3B3B3] hover:text-[#001F54] transition-colors hidden sm:block"
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#001F54] text-[#001F54]' : ''}`} />
          </button>

          <button
            onClick={onOpenLyrics}
            className="p-1.5 text-[#B3B3B3] hover:text-white transition-colors"
            title="Lyrics"
          >
            <Mic2 className="w-4 h-4 text-[#0057B8]" />
          </button>

          <button
            onClick={onOpenQueue}
            className="p-1.5 text-[#B3B3B3] hover:text-white transition-colors"
            title="Queue"
          >
            <ListMusic className="w-4 h-4" />
          </button>

          <button
            onClick={onTogglePlay}
            className="w-9 h-9 rounded-full bg-[#001F54] text-white flex items-center justify-center shadow-[0_0_12px_rgba(0,31,84,0.8)] transition-transform active:scale-95"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" />
            )}
          </button>

          <button
            onClick={onNext}
            className="p-1.5 text-[#B3B3B3] hover:text-white transition-colors"
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>
    </div>
  );
};
