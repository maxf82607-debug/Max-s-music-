import React, { useState, useEffect } from 'react';
import { Mic, Play, Pause, Search, Clock, Download, Plus, Sparkles, RefreshCw, Radio, Check } from 'lucide-react';
import { Track } from '../types';
import { searchTracks, downloadTrack } from '../services/audius';
import { TrackCard } from '../components/TrackCard';

interface PodcastsViewProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track, newQueue?: Track[]) => void;
  onTogglePlay: () => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
}

interface PodcastShow {
  id: string;
  title: string;
  host: string;
  category: string;
  cover: string;
  description: string;
  episodesQuery: string;
}

const FEATURED_PODCASTS: PodcastShow[] = [
  {
    id: 'tech_ai',
    title: 'The AI & Future Tech Podcast',
    host: 'Alex Vance',
    category: 'Technology & AI',
    cover: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=80',
    description: 'Exploring artificial intelligence, futuristic coding, neural audio synthesis, and software breakthroughs.',
    episodesQuery: 'podcast tech interview'
  },
  {
    id: 'music_producers',
    title: 'Music Producer & Beatmaker Lab',
    host: 'Marcus Beatz',
    category: 'Music Production',
    cover: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=500&auto=format&fit=crop&q=80',
    description: 'Inside the studio with world-class producers, mixing engineers, phonk sound designers, and vocal arrangers.',
    episodesQuery: 'podcast music producer'
  },
  {
    id: 'daily_mindset',
    title: 'Daily Mindset & Hustle Secrets',
    host: 'Sophia Carter',
    category: 'Business & Focus',
    cover: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=80',
    description: 'Daily motivation, high performance habits, financial growth strategies, and creative mastery.',
    episodesQuery: 'podcast mindset motivation'
  },
  {
    id: 'underground_culture',
    title: 'Underground Sound & Scene Stories',
    host: 'DJ Ghost',
    category: 'Music Culture',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    description: 'Uncovering underground phonk, drift culture, rave subcultures, and indie music revolutionaries.',
    episodesQuery: 'podcast DJ interview'
  },
  {
    id: 'edm_masterclass',
    title: 'Rave & EDM Masterclass Talks',
    host: 'Kira Volt',
    category: 'Electronic Music',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    description: 'Deep conversations with festival headliners, synth programmers, and electronic music pioneers.',
    episodesQuery: 'podcast edm electronic'
  }
];

export const PodcastsView: React.FC<PodcastsViewProps> = ({
  currentTrack,
  isPlaying,
  onPlayTrack,
  onTogglePlay,
  isLiked,
  onToggleLike
}) => {
  const [selectedPodcast, setSelectedPodcast] = useState<PodcastShow>(FEATURED_PODCASTS[0]);
  const [episodes, setEpisodes] = useState<Track[]>([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<Track[]>([]);
  const [searching, setSearching] = useState<boolean>(false);

  // Fetch episodes for selected podcast
  const loadPodcastEpisodes = async (podcast: PodcastShow) => {
    setSelectedPodcast(podcast);
    setLoadingEpisodes(true);
    try {
      const results = await searchTracks(podcast.episodesQuery, 25);
      setEpisodes(results);
    } catch (err) {
      console.error('Error loading podcast episodes:', err);
    } finally {
      setLoadingEpisodes(false);
    }
  };

  useEffect(() => {
    loadPodcastEpisodes(FEATURED_PODCASTS[0]);
  }, []);

  const handleSearchPodcasts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearching(true);
    try {
      const results = await searchTracks(`podcast ${searchQuery.trim()}`, 30);
      setSearchResults(results);
    } catch (err) {
      console.error('Podcast search error:', err);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="pb-36 pt-4 px-4 max-w-5xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <Mic className="w-7 h-7 text-[#0057B8]" />
            <span>Podcasts & Talk Shows</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">
            Stream popular podcasts, tech interviews, music production labs & mindset talks
          </p>
        </div>

        {/* Podcast Search Input */}
        <form onSubmit={handleSearchPodcasts} className="relative w-full sm:w-72">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search podcasts & episodes..."
            className="w-full bg-[#0A0A0A] border border-[#222222] rounded-full py-2 pl-9 pr-4 text-xs text-white placeholder-[#B3B3B3] focus:outline-none focus:border-[#0057B8]"
          />
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#B3B3B3]" />
        </form>
      </div>

      {/* Featured Podcast Showcase */}
      <div className="card-maxfire rounded-2xl p-6 sm:p-8 bg-gradient-to-r from-[#001F54]/70 via-[#000a1a] to-black border border-[#001F54]/40 flex flex-col md:flex-row items-center gap-6">
        <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border border-[#0057B8]/40 shadow-[0_0_30px_rgba(0,87,184,0.4)] flex-shrink-0">
          <img src={selectedPodcast.cover} alt={selectedPodcast.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex-1 space-y-3 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#001F54] text-[#0057B8] text-xs font-black uppercase tracking-wider border border-[#0057B8]/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>FEATURED SHOW</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white">{selectedPodcast.title}</h2>
          <p className="text-xs text-[#0057B8] font-bold">Hosted by {selectedPodcast.host} • {selectedPodcast.category}</p>
          <p className="text-xs sm:text-sm text-[#B3B3B3] max-w-xl leading-relaxed">{selectedPodcast.description}</p>

          {episodes.length > 0 && (
            <div className="pt-2 flex items-center justify-center md:justify-start gap-3">
              <button
                onClick={() => onPlayTrack(episodes[0], episodes)}
                className="px-6 py-2.5 rounded-xl bg-[#0057B8] hover:bg-[#001F54] text-white text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(0,87,184,0.5)] flex items-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Play Latest Episode</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Podcast Shows Directory */}
      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-bold text-[#B3B3B3] uppercase tracking-wider">Top Podcast Shows</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {FEATURED_PODCASTS.map((podcast) => {
            const isSelected = selectedPodcast.id === podcast.id;

            return (
              <div
                key={podcast.id}
                onClick={() => loadPodcastEpisodes(podcast)}
                className={`card-maxfire rounded-xl p-3 cursor-pointer transition-all border ${
                  isSelected
                    ? 'border-[#0057B8] bg-[#001F54]/30 shadow-[0_0_15px_rgba(0,31,84,0.6)]'
                    : 'border-[#111111] hover:border-[#001F54]/50 bg-[#0A0A0A]'
                }`}
              >
                <div className="aspect-square w-full rounded-lg overflow-hidden mb-2">
                  <img src={podcast.cover} alt={podcast.title} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-xs font-bold text-white truncate">{podcast.title}</h4>
                <p className="text-[10px] text-[#B3B3B3] truncate mt-0.5">{podcast.category}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Podcast Search Results */}
      {searchResults.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-[#111111]">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Search className="w-4 h-4 text-[#0057B8]" />
            <span>Search Results for "{searchQuery}"</span>
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {searchResults.map((track) => (
              <TrackCard
                key={track.id}
                track={track}
                isPlaying={isPlaying}
                isCurrent={currentTrack?.id === track.id}
                onPlay={(t) => onPlayTrack(t, searchResults)}
                isLiked={isLiked(track.id)}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        </div>
      )}

      {/* Podcast Episodes Directory */}
      <div className="space-y-4 pt-4 border-t border-[#111111]">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#B3B3B3] uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#0057B8]" />
            <span>Episodes for {selectedPodcast.title}</span>
          </h3>
          <span className="text-xs text-[#B3B3B3]">{episodes.length} Episodes</span>
        </div>

        {loadingEpisodes ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="bg-[#0A0A0A] border border-[#111111] rounded-xl p-3 h-44 animate-pulse" />
            ))}
          </div>
        ) : episodes.length === 0 ? (
          <p className="text-xs text-[#B3B3B3]">No podcast episodes found for this show.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {episodes.map((track) => (
              <TrackCard
                key={track.id}
                track={track}
                isPlaying={isPlaying}
                isCurrent={currentTrack?.id === track.id}
                onPlay={(t) => onPlayTrack(t, episodes)}
                isLiked={isLiked(track.id)}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
