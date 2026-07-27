import React from 'react';
import { Play, Pause, Heart, MoreVertical } from 'lucide-react';
import { Track } from '../types';
import { DEFAULT_ALBUM_ART } from '../services/audius';

interface TrackCardProps {
  track: Track;
  isPlaying: boolean;
  isCurrent: boolean;
  onPlay: (track: Track) => void;
  isLiked: boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onMoreOptions?: (track: Track, e: React.MouseEvent) => void;
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isPlaying,
  isCurrent,
  onPlay,
  isLiked,
  onToggleLike,
  onMoreOptions
}) => {
  return (
    <div
      onClick={() => onPlay(track)}
      className="card-maxfire group relative rounded-xl p-3 flex flex-col justify-between cursor-pointer select-none"
    >
      <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-[#111111] mb-2">
        <img
          src={track.artwork || DEFAULT_ALBUM_ART}
          alt={track.title}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = DEFAULT_ALBUM_ART;
          }}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Hover / Active Overlay */}
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-200 flex items-center justify-center ${
          isCurrent ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlay(track);
            }}
            className="w-11 h-11 rounded-full bg-gradient-to-r from-[#E53935] to-[#B71C1C] text-white flex items-center justify-center shadow-[0_0_15px_rgba(229,57,53,0.8)] transform transition-transform duration-200 hover:scale-110 active:scale-95 border border-[#FFC107]/30"
          >
            {isCurrent && isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current ml-0.5" />
            )}
          </button>
        </div>

        {/* Playing Equalizer Indicator */}
        {isCurrent && isPlaying && (
          <div className="absolute bottom-2 left-2 flex items-end space-x-1 bg-black/80 px-2 py-1 rounded-md backdrop-blur-sm border border-[#00C2FF]/30">
            <span className="w-1 bg-[#00C2FF] rounded-full animate-eq-1" />
            <span className="w-1 bg-[#00C2FF] rounded-full animate-eq-2" />
            <span className="w-1 bg-[#00C2FF] rounded-full animate-eq-3" />
          </div>
        )}
      </div>

      <div className="flex items-start justify-between gap-1">
        <div className="min-w-0 flex-1">
          <h3 className={`text-sm font-semibold truncate leading-snug ${isCurrent ? 'text-[#00C2FF]' : 'text-white'}`}>
            {track.title}
          </h3>
          <p className="text-xs text-[#B3B3B3] truncate mt-0.5">{track.artist}</p>
        </div>

        <div className="flex items-center gap-0.5 opacity-80 group-hover:opacity-100">
          <button
            onClick={(e) => onToggleLike(track, e)}
            className="p-1 text-[#B3B3B3] hover:text-[#E53935] transition-colors"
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
              className="p-1 text-[#B3B3B3] hover:text-white transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
