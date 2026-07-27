import React from 'react';
import { Play, Pause, Heart, MoreVertical, Music } from 'lucide-react';
import { Track } from '../types';
import { DEFAULT_ALBUM_ART } from '../services/audius';

interface TrackListItemProps {
  track: Track;
  index?: number;
  isPlaying: boolean;
  isCurrent: boolean;
  onPlay: (track: Track) => void;
  isLiked: boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onMoreOptions?: (track: Track, e: React.MouseEvent) => void;
}

export const TrackListItem: React.FC<TrackListItemProps> = ({
  track,
  index,
  isPlaying,
  isCurrent,
  onPlay,
  isLiked,
  onToggleLike,
  onMoreOptions
}) => {
  const formatDuration = (seconds?: number) => {
    if (!seconds) return '--:--';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div
      onClick={() => onPlay(track)}
      className={`group flex items-center justify-between p-2 sm:p-2.5 rounded-xl cursor-pointer transition-all duration-200 border ${
        isCurrent
          ? 'bg-[#001F54]/40 border-[#00C2FF]/50 shadow-[0_0_12px_rgba(0,194,255,0.2)]'
          : 'border-transparent hover:bg-[#0B1528] hover:border-[#001F54]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {index !== undefined && (
          <span className={`text-xs font-mono w-5 text-center flex-shrink-0 ${isCurrent ? 'text-[#00C2FF] font-bold' : 'text-[#B3B3B3]'}`}>
            {isCurrent && isPlaying ? (
              <span className="flex items-end justify-center space-x-0.5 h-3">
                <span className="w-0.5 bg-[#00C2FF] h-2 animate-eq-1" />
                <span className="w-0.5 bg-[#00C2FF] h-3 animate-eq-2" />
                <span className="w-0.5 bg-[#00C2FF] h-1 animate-eq-3" />
              </span>
            ) : (
              index + 1
            )}
          </span>
        )}

        <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-lg overflow-hidden bg-[#030712] flex-shrink-0 border border-[#001F54]">
          <img
            src={track.artwork || DEFAULT_ALBUM_ART}
            alt={track.title}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_ALBUM_ART;
            }}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${
            isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}>
            {isCurrent && isPlaying ? (
              <Pause className="w-4 h-4 text-white fill-current" />
            ) : (
              <Play className="w-4 h-4 text-white fill-current ml-0.5" />
            )}
          </div>
        </div>

        <div className="min-w-0 flex-1 pr-2">
          <h4 className={`text-sm font-medium truncate ${isCurrent ? 'text-[#00C2FF] font-semibold' : 'text-white'}`}>
            {track.title}
          </h4>
          <div className="flex items-center gap-2 text-xs text-[#B3B3B3] truncate mt-0.5">
            <span>{track.artist}</span>
            {track.isLocal && (
              <span className="px-1.5 py-0.2 bg-[#001F54] text-[#00C2FF] border border-[#00C2FF]/30 rounded text-[10px] font-sans">MP3</span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <span className="text-xs text-[#B3B3B3] hidden sm:inline font-mono">
          {formatDuration(track.duration)}
        </span>

        <button
          onClick={(e) => onToggleLike(track, e)}
          className="p-1.5 text-[#B3B3B3] hover:text-[#E53935] transition-colors"
          title={isLiked ? "Unlike" : "Like"}
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-[#E53935] text-[#E53935]' : ''}`} />
        </button>

        {onMoreOptions && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMoreOptions(track, e);
            }}
            className="p-1.5 text-[#B3B3B3] hover:text-white transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
