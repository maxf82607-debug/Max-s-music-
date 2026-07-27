import React, { useState, useEffect, useCallback } from 'react';
import { Search, RefreshCw, Music2, Filter, X, Sparkles } from 'lucide-react';
import { Track } from '../types';
import { searchTracks } from '../services/audius';
import { TrackListItem } from '../components/TrackListItem';
import { recommendationEngine } from '../ai/recommendationEngine';

interface SearchViewProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track, queue?: Track[]) => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  initialQuery?: string;
}

export const SearchView: React.FC<SearchViewProps> = ({
  currentTrack,
  isPlaying,
  onPlayTrack,
  isLiked,
  onToggleLike,
  initialQuery = ''
}) => {
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);
  const [results, setResults] = useState<Track[]>([]);
  const [loading, setLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'tracks' | 'artists'>('all');

  // Perform debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setOffset(0);

    const timer = setTimeout(() => {
      searchTracks(query, 50, 0).then((tracks) => {
        setResults(tracks);
        setHasMore(tracks.length === 50);
        setLoading(false);
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  const handleLoadMore = async () => {
    if (loading || !hasMore || !query.trim()) return;
    const nextOffset = offset + 50;
    setLoading(true);

    const newTracks = await searchTracks(query, 50, nextOffset);
    if (newTracks.length < 50) {
      setHasMore(false);
    }
    setResults((prev) => [...prev, ...newTracks]);
    setOffset(nextOffset);
    setLoading(false);
  };

  const filteredResults = results.filter((track) => {
    if (filterType === 'artists') {
      return track.artist.toLowerCase().includes(query.toLowerCase());
    }
    if (filterType === 'tracks') {
      return track.title.toLowerCase().includes(query.toLowerCase());
    }
    return true;
  });

  return (
    <div className="pb-36 pt-4 px-4 max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-[#00C2FF] tracking-tight">Search Music</h1>
        <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Explore millions of free streaming tracks on Audius</p>
      </div>

      {/* Search Input Box */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#B3B3B3]">
          <Search className="w-5 h-5 text-[#00C2FF]" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs, artists, genres, Phonk..."
          className="w-full pl-11 pr-10 py-3 rounded-xl bg-[#0B1528] border border-[#001F54] focus:border-[#00C2FF] focus:ring-1 focus:ring-[#00C2FF] text-white text-sm outline-none placeholder-[#B3B3B3] transition-all shadow-inner"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[#B3B3B3] hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* AI Autocomplete & Smart Suggestions */}
      {query.trim().length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs text-gray-400">
          <span className="flex items-center gap-1 text-[#00C2FF] font-bold text-[10px] uppercase tracking-wider flex-shrink-0">
            <Sparkles className="w-3 h-3 text-[#FFC107]" /> AI Suggestions:
          </span>
          {recommendationEngine.getSearchSuggestions(query).map((sug) => (
            <button
              key={sug}
              onClick={() => setQuery(sug)}
              className="px-2.5 py-1 rounded-lg bg-[#001F54]/40 hover:bg-[#0057B8] text-gray-200 hover:text-white border border-[#001F54] text-xs transition-colors flex-shrink-0"
            >
              {sug}
            </button>
          ))}
        </div>
      )}

      {/* Quick Search Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {['Phonk', 'Original Hits', 'Afrobeats', 'Hip Hop', 'Amapiano', 'EDM', 'Pop', 'R&B', 'Gospel'].map((chip) => (
          <button
            key={chip}
            onClick={() => setQuery(chip)}
            className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition-all border ${
              query.toLowerCase() === chip.toLowerCase()
                ? 'bg-[#001F54] border-[#00C2FF] text-white shadow-[0_0_12px_rgba(0,194,255,0.4)]'
                : 'bg-[#0B1528] border-[#001F54] text-[#B3B3B3] hover:text-white hover:border-[#00C2FF]'
            }`}
          >
            {chip === 'Phonk' ? '🔥 Phonk' : chip}
          </button>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        <span className="text-xs text-[#B3B3B3] flex items-center gap-1 mr-1 font-medium">
          <Filter className="w-3.5 h-3.5 text-[#00C2FF]" />
          Filter:
        </span>
        {(['all', 'tracks', 'artists'] as const).map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-3 py-1 rounded-full text-xs font-semibold capitalize transition-all ${
              filterType === type
                ? 'bg-[#001F54] text-white border border-[#00C2FF]/50 shadow-[0_0_10px_rgba(0,194,255,0.3)]'
                : 'bg-[#0B1528] border border-[#001F54] text-[#B3B3B3] hover:text-white'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Loading Skeleton / Spinner */}
      {loading && results.length === 0 && (
        <div className="flex flex-col items-center justify-center h-48 gap-3 text-[#B3B3B3]">
          <RefreshCw className="w-7 h-7 animate-spin text-[#00C2FF]" />
          <p className="text-xs font-medium">Searching catalog...</p>
        </div>
      )}

      {/* Results List */}
      {!loading && query && filteredResults.length === 0 && (
        <div className="bg-[#0B1528] border border-[#001F54] rounded-2xl p-8 text-center text-[#B3B3B3] space-y-2">
          <Music2 className="w-10 h-10 mx-auto text-[#00C2FF]" />
          <p className="text-sm font-semibold text-white">No tracks found for "{query}"</p>
          <p className="text-xs">Try searching for a different song name, artist, or genre.</p>
        </div>
      )}

      {filteredResults.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-[#B3B3B3] px-1 font-mono">
            <span>Results ({filteredResults.length})</span>
            <button
              onClick={() => onPlayTrack(filteredResults[0], filteredResults)}
              className="text-[#00C2FF] hover:underline font-sans font-semibold"
            >
              Play All Results
            </button>
          </div>

          <div className="space-y-1">
            {filteredResults.map((track, idx) => {
              const isCurrent = currentTrack?.id === track.id;
              return (
                <TrackListItem
                  key={`${track.id}-${idx}`}
                  track={track}
                  index={idx}
                  isPlaying={isCurrent && isPlaying}
                  isCurrent={isCurrent}
                  onPlay={(t) => onPlayTrack(t, filteredResults)}
                  isLiked={isLiked(track.id)}
                  onToggleLike={onToggleLike}
                />
              );
            })}
          </div>

          {/* Load More Button */}
          {hasMore && (
            <div className="pt-4 flex justify-center">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="px-6 py-2.5 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white border border-[#00C2FF]/50 text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,194,255,0.3)] flex items-center gap-2 disabled:opacity-50"
              >
                {loading && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                <span>Load More Results (+50)</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
