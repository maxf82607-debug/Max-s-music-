import React, { useState } from 'react';
import { Flame, RefreshCw, Shuffle, Play, Music } from 'lucide-react';
import { Track } from '../types';
import { fetchFireMix200 } from '../services/audius';
import { TrackListItem } from '../components/TrackListItem';

interface FireMixViewProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onStartFireMix: (tracks: Track[]) => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
}

export const FireMixView: React.FC<FireMixViewProps> = ({
  currentTrack,
  isPlaying,
  onStartFireMix,
  isLiked,
  onToggleLike
}) => {
  const [mixTracks, setMixTracks] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const tracks = await fetchFireMix200();
    setMixTracks(tracks);
    setHasGenerated(true);
    setLoading(false);

    if (tracks.length > 0) {
      onStartFireMix(tracks);
    }
  };

  return (
    <div className="pb-36 pt-4 px-4 max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#00C2FF] tracking-tight flex items-center gap-2">
          <Flame className="w-8 h-8 text-[#E53935] fill-[#E53935]" />
          <span>Fire Mix Generator</span>
        </h1>
        <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Instant 200+ song continuous queue with smart shuffle</p>
      </div>

      {/* Hero Banner with Generation Trigger */}
      <div className="card-maxfire rounded-2xl p-6 sm:p-8 relative overflow-hidden border border-[#001F54] bg-gradient-to-r from-[#0B1528] via-[#060D1B] to-[#001F54] flex flex-col items-center text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#E53935] to-[#B71C1C] text-white flex items-center justify-center shadow-[0_0_30px_rgba(229,57,53,0.8)] border border-[#FFC107]/30">
          <Flame className="w-9 h-9 fill-current" />
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">Endless Music Stream</h2>
          <p className="text-xs sm:text-sm text-[#B3B3B3] max-w-md mx-auto mt-1">
            Build an auto-shuffled 200+ song mega-queue instantly compiled from global Audius charts.
          </p>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-8 py-3.5 rounded-full bg-[#001F54] hover:bg-[#0057B8] text-white border border-[#00C2FF]/50 text-sm font-bold shadow-[0_0_25px_rgba(0,194,255,0.4)] transform transition-all hover:scale-105 active:scale-95 flex items-center gap-3 disabled:opacity-50"
        >
          {loading ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin text-[#00C2FF]" />
              <span>Compiling 200+ Tracks...</span>
            </>
          ) : (
            <>
              <Shuffle className="w-5 h-5 text-[#00C2FF]" />
              <span>Generate 200+ Songs</span>
            </>
          )}
        </button>
      </div>

      {/* Generated Track List */}
      {hasGenerated && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs text-[#B3B3B3] px-1 font-mono">
            <span>Fire Mix Queue ({mixTracks.length} tracks loaded)</span>
            {mixTracks.length > 0 && (
              <button
                onClick={() => onStartFireMix(mixTracks)}
                className="text-[#00C2FF] hover:underline font-sans font-semibold flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Restart Fire Mix</span>
              </button>
            )}
          </div>

          <div className="space-y-1">
            {mixTracks.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <TrackListItem
                  key={`${track.id}-${idx}`}
                  track={track}
                  index={idx}
                  isPlaying={isCurrent && isPlaying}
                  isCurrent={isCurrent}
                  onPlay={(t) => onStartFireMix(mixTracks)}
                  isLiked={isLiked(track.id)}
                  onToggleLike={onToggleLike}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
