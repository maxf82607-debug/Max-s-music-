import React, { useEffect, useState } from 'react';
import { Flame, RefreshCw, ChevronRight, Music, Disc3, Sparkles } from 'lucide-react';
import { Track } from '../types';
import { fetchTrendingTracks, fetchGenreTracks, fetchHomeFeaturedTracks } from '../services/audius';
import { TrackCard } from '../components/TrackCard';
import { BoomplayPlaylistModal } from '../components/BoomplayPlaylistModal';

interface HomeViewProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track, newQueue?: Track[]) => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
  onAddToQueue?: (track: Track) => void;
  onOpenAIStudio?: () => void;
}

interface CuratedPlaylist {
  id: string;
  title: string;
  description: string;
  query: string;
  cover: string;
  badge: string;
}

const MAXFIRE_CHARTS: CuratedPlaylist[] = [
  {
    id: 'top100_global',
    title: 'MAX FIRE Top 100 Global',
    description: 'The most streamed tracks across the world right now.',
    query: 'trending',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    badge: 'TOP CHART'
  },
  {
    id: 'phonk_fire',
    title: 'Phonk Fire 2025',
    description: 'Drift phonk, cowbell beats, and underground bass slappers.',
    query: 'Phonk',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    badge: 'BASS HEAVY'
  },
  {
    id: 'afro_energy',
    title: 'Afrobeats & Amapiano Vibe',
    description: 'Fresh rhythms from Lagos, Johannesburg, Accra & London.',
    query: 'Afrobeats',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    badge: 'AFRO VIBES'
  },
  {
    id: 'trap_drill',
    title: 'Urban Hip-Hop & Drill',
    description: 'Hard-hitting 808s, street anthems, and rap heavyweights.',
    query: 'Hip Hop',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
    badge: 'URBAN'
  },
  {
    id: 'edm_festival',
    title: 'Deep House & Rave Hits',
    description: 'Mainstage festival bangers, techno & electric house.',
    query: 'EDM',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    badge: 'FESTIVAL'
  },
  {
    id: 'lofi_lounge',
    title: 'Lo-Fi Chill & Focus Waves',
    description: 'Smooth lo-fi beats for late-night coding, study, and relaxing.',
    query: 'Lofi',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    badge: 'LO-FI'
  }
];

const GENRES = [
  { id: 'phonks', name: 'Phonks', query: 'Phonk' },
  { id: 'afrobeats', name: 'Afrobeats', query: 'Afrobeats' },
  { id: 'amapiano', name: 'Amapiano', query: 'Amapiano' },
  { id: 'hiphop', name: 'Hip Hop', query: 'Hip Hop' },
  { id: 'pop', name: 'Pop', query: 'Pop' },
  { id: 'rnb', name: 'R&B', query: 'R&B' },
  { id: 'gospel', name: 'Gospel', query: 'Gospel' },
  { id: 'dancehall', name: 'Dancehall', query: 'Dancehall' },
  { id: 'rock', name: 'Rock', query: 'Rock' },
  { id: 'kpop', name: 'K-Pop', query: 'K-Pop' },
  { id: 'edm', name: 'EDM', query: 'EDM' },
  { id: 'jazz', name: 'Jazz', query: 'Jazz' },
  { id: 'country', name: 'Country', query: 'Country' },
  { id: 'alternative', name: 'Alternative', query: 'Alternative' },
];

export const HomeView: React.FC<HomeViewProps> = ({
  currentTrack,
  isPlaying,
  onPlayTrack,
  isLiked,
  onToggleLike,
  onAddToQueue
}) => {
  const [trendingTracks, setTrendingTracks] = useState<Track[]>([]);
  const [loadingTrending, setLoadingTrending] = useState(true);

  // Genre states store track list & pagination limits per genre
  const [genreData, setGenreData] = useState<{ [key: string]: { tracks: Track[]; limit: number; loading: boolean } }>({});

  // Active genre tab filter for quick jumping
  const [selectedGenreId, setSelectedGenreId] = useState<string>('all');

  // Boomplay Playlist Modal State
  const [selectedPlaylistModal, setSelectedPlaylistModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    cover: string;
    tracks: Track[];
  }>({
    isOpen: false,
    title: '',
    description: '',
    cover: '',
    tracks: []
  });

  useEffect(() => {
    let isMounted = true;
    setLoadingTrending(true);

    fetchHomeFeaturedTracks(50).then((tracks) => {
      if (isMounted) {
        setTrendingTracks(tracks);
        setLoadingTrending(false);
      }
    });

    // Initialize initial 8 tracks for each genre with staggering
    const loadGenresSequentially = async () => {
      for (const g of GENRES) {
        if (!isMounted) break;
        const tracks = await fetchGenreTracks(g.query, 8);
        if (isMounted) {
          setGenreData((prev) => ({
            ...prev,
            [g.id]: { tracks, limit: 8, loading: false }
          }));
        }
        // Small delay to respect API rate limits
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
    };

    loadGenresSequentially();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleOpenCuratedPlaylist = async (playlist: CuratedPlaylist) => {
    let tracks: Track[] = [];
    if (playlist.query === 'trending') {
      tracks = trendingTracks.length > 0 ? trendingTracks : await fetchTrendingTracks(40);
    } else {
      tracks = await fetchGenreTracks(playlist.query, 40);
    }

    setSelectedPlaylistModal({
      isOpen: true,
      title: playlist.title,
      description: playlist.description,
      cover: playlist.cover,
      tracks
    });
  };

  const handleLoadMoreGenre = async (genreId: string, genreQuery: string) => {
    const current = genreData[genreId];
    if (!current) return;

    setGenreData((prev) => ({
      ...prev,
      [genreId]: { ...prev[genreId], loading: true }
    }));

    const newTracks = await fetchGenreTracks(genreQuery, 50, 0);

    setGenreData((prev) => ({
      ...prev,
      [genreId]: {
        tracks: newTracks,
        limit: newTracks.length,
        loading: false
      }
    }));
  };

  const handlePlayCollection = (tracks: Track[], startIndex = 0) => {
    if (tracks.length > 0) {
      onPlayTrack(tracks[startIndex], tracks);
    }
  };

  const visibleGenres = selectedGenreId === 'all'
    ? GENRES
    : GENRES.filter((g) => g.id === selectedGenreId);

  return (
    <div className="pb-36 pt-4 px-4 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-200">
      {/* Hero Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <span>MAX FIRE</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#001F54] border border-[#00C2FF]/40 text-[#00C2FF] font-bold uppercase tracking-wider">
              Global
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">Discover trending tracks, genre charts & curated mixes</p>
        </div>
      </div>

      {/* Genre Pills Filter */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar">
        <button
          onClick={() => setSelectedGenreId('all')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
            selectedGenreId === 'all'
              ? 'bg-[#001F54] text-white border border-[#00C2FF]/60 shadow-[0_0_12px_rgba(0,194,255,0.4)]'
              : 'bg-[#0B1528] border border-[#001F54] text-[#B3B3B3] hover:text-white'
          }`}
        >
          All Genres
        </button>
        {GENRES.map((g) => (
          <button
            key={g.id}
            onClick={() => setSelectedGenreId(g.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
              selectedGenreId === g.id
                ? 'bg-[#001F54] text-white border border-[#00C2FF]/60 shadow-[0_0_12px_rgba(0,194,255,0.4)]'
                : 'bg-[#0B1528] border border-[#001F54] text-[#B3B3B3] hover:text-white'
            }`}
          >
            {g.name}
          </button>
        ))}
      </div>

      {/* MAX FIRE Curated Playlists & Charts Section */}
      {selectedGenreId === 'all' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-[#00C2FF] text-xl font-bold uppercase tracking-wide flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFC107]" />
              <span>MAX FIRE Playlists & Charts</span>
            </h2>
            <span className="text-xs text-[#B3B3B3]">Curated Daily</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {MAXFIRE_CHARTS.map((chart) => (
              <div
                key={chart.id}
                onClick={() => handleOpenCuratedPlaylist(chart)}
                className="card-maxfire rounded-xl p-3 bg-[#0B1528] border border-[#001F54] hover:border-[#00C2FF] cursor-pointer transition-all hover:scale-[1.02] space-y-2 group"
              >
                <div className="relative aspect-square w-full rounded-lg overflow-hidden border border-[#001F54]">
                  <img src={chart.cover} alt={chart.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-[#001F54] text-white text-[9px] font-black uppercase border border-[#0057B8]">
                    {chart.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white truncate">{chart.title}</h3>
                  <p className="text-[10px] text-[#B3B3B3] truncate">{chart.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 1. Trending Now Section */}
      {selectedGenreId === 'all' && (
        <section className="space-y-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Flame className="w-5 h-5 text-[#E53935]" />
              <h2 className="text-white text-xl font-bold uppercase tracking-wide">Trending Now</h2>
              <span className="text-xs text-[#00C2FF] font-mono">({trendingTracks.length})</span>
            </div>
            {trendingTracks.length > 0 && (
              <button
                onClick={() => handlePlayCollection(trendingTracks)}
                className="text-xs font-semibold text-[#00C2FF] hover:text-white uppercase tracking-wider flex items-center gap-1 transition-colors"
              >
                <span>Play All</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {loadingTrending ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="bg-[#0B1528] border border-[#001F54] rounded-xl p-3 animate-pulse h-48" />
              ))}
            </div>
          ) : trendingTracks.length === 0 ? (
            <div className="bg-[#0B1528] border border-[#001F54] rounded-xl p-6 text-center text-[#B3B3B3]">
              Unable to load trending tracks right now.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {trendingTracks.map((track) => (
                <TrackCard
                  key={track.id}
                  track={track}
                  isPlaying={isPlaying}
                  isCurrent={currentTrack?.id === track.id}
                  onPlay={(t) => onPlayTrack(t, trendingTracks)}
                  isLiked={isLiked(track.id)}
                  onToggleLike={onToggleLike}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 2. Featured Moods & Genres Quick Cards */}
      {selectedGenreId === 'all' && (
        <section className="space-y-4">
          <h2 className="text-[#00C2FF] text-xl font-bold uppercase tracking-wide">Featured Moods & Genres</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            <div
              onClick={() => setSelectedGenreId('phonks')}
              className="h-20 sm:h-24 rounded-xl bg-gradient-to-br from-[#E53935] via-[#001F54] to-[#030712] border border-[#001F54] flex items-center justify-center cursor-pointer hover:border-[#00C2FF] transition-all hover:scale-[1.02] shadow-sm"
            >
              <span className="font-black uppercase tracking-tighter text-base sm:text-lg text-white">Phonks</span>
            </div>
            <div
              onClick={() => setSelectedGenreId('afrobeats')}
              className="h-20 sm:h-24 rounded-xl bg-gradient-to-br from-[#0057B8] via-[#001F54] to-[#030712] border border-[#001F54] flex items-center justify-center cursor-pointer hover:border-[#00C2FF] transition-all hover:scale-[1.02] shadow-sm"
            >
              <span className="font-black uppercase tracking-tighter text-base sm:text-lg text-white">Afrobeats</span>
            </div>
            <div
              onClick={() => setSelectedGenreId('hiphop')}
              className="h-20 sm:h-24 rounded-xl bg-gradient-to-br from-[#001F54] via-[#060D1B] to-[#030712] border border-[#001F54] flex items-center justify-center cursor-pointer hover:border-[#00C2FF] transition-all hover:scale-[1.02] shadow-sm"
            >
              <span className="font-black uppercase tracking-tighter text-base sm:text-lg text-white">Hip Hop</span>
            </div>
            <div
              onClick={() => setSelectedGenreId('edm')}
              className="h-20 sm:h-24 rounded-xl bg-gradient-to-br from-[#00C2FF]/30 via-[#001F54] to-[#030712] border border-[#001F54] flex items-center justify-center cursor-pointer hover:border-[#00C2FF] transition-all hover:scale-[1.02] shadow-sm"
            >
              <span className="font-black uppercase tracking-tighter text-base sm:text-lg text-white">EDM</span>
            </div>
          </div>
        </section>
      )}

      {/* 3. Mood & Genre Playlists */}
      <section className="space-y-8">
        {visibleGenres.map((genre) => {
          const data = genreData[genre.id] || { tracks: [], limit: 8, loading: false };
          const tracksToShow = data.tracks.slice(0, data.limit);

          return (
            <div key={genre.id} className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#001F54] pb-2">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-[#00C2FF]" />
                  <h2 className="text-base sm:text-lg font-bold text-white">{genre.name}</h2>
                </div>
                {tracksToShow.length > 0 && (
                  <button
                    onClick={() => handlePlayCollection(data.tracks)}
                    className="text-xs font-semibold text-[#00C2FF] hover:text-white transition-colors"
                  >
                    Play Playlist
                  </button>
                )}
              </div>

              {data.tracks.length === 0 && !data.loading ? (
                <p className="text-xs text-[#B3B3B3]">No tracks available in {genre.name}</p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-3 sm:gap-4">
                  {tracksToShow.map((track) => (
                    <TrackCard
                      key={track.id}
                      track={track}
                      isPlaying={isPlaying}
                      isCurrent={currentTrack?.id === track.id}
                      onPlay={(t) => onPlayTrack(t, data.tracks)}
                      isLiked={isLiked(track.id)}
                      onToggleLike={onToggleLike}
                    />
                  ))}
                </div>
              )}

              {/* Load More Button per genre */}
              {data.limit < 50 && (
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={() => handleLoadMoreGenre(genre.id, genre.query)}
                    disabled={data.loading}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B1528] hover:bg-[#001F54] border border-[#001F54] hover:border-[#00C2FF] text-xs font-semibold text-white transition-all group shadow-sm disabled:opacity-50"
                  >
                    {data.loading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#00C2FF]" />
                        <span>Loading more {genre.name}...</span>
                      </>
                    ) : (
                      <>
                        <span>Load More {genre.name} (+50)</span>
                        <ChevronRight className="w-3.5 h-3.5 text-[#00C2FF] group-hover:translate-x-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Boomplay Playlist Modal */}
      <BoomplayPlaylistModal
        isOpen={selectedPlaylistModal.isOpen}
        onClose={() => setSelectedPlaylistModal((prev) => ({ ...prev, isOpen: false }))}
        title={selectedPlaylistModal.title}
        description={selectedPlaylistModal.description}
        coverImage={selectedPlaylistModal.cover}
        tracks={selectedPlaylistModal.tracks}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayTrack={onPlayTrack}
        onPlayCollection={handlePlayCollection}
        isLiked={isLiked}
        onToggleLike={onToggleLike}
        onAddToQueue={onAddToQueue}
      />
    </div>
  );
};
