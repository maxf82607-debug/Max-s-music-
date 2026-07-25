import React, { useState, useEffect } from 'react';
import { Radio, Signal, Disc3, Play, Pause, Volume2, Sparkles, RefreshCw, Heart, Music, Flame } from 'lucide-react';
import { Track } from '../types';
import { fetchTrendingTracks, fetchGenreTracks } from '../services/audius';
import { TrackCard } from '../components/TrackCard';

interface RadioViewProps {
  currentTrack: Track | null;
  isPlaying: boolean;
  onPlayTrack: (track: Track, newQueue?: Track[]) => void;
  onTogglePlay: () => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
}

interface RadioStation {
  id: string;
  name: string;
  genre: string;
  query: string;
  frequency: string;
  dj: string;
  cover: string;
  badge: string;
}

const RADIO_STATIONS: RadioStation[] = [
  {
    id: 'global_top40',
    name: 'MAX FIRE Global Hits 24/7',
    genre: 'Top 40 & Global Trending',
    query: 'trending',
    frequency: '98.5 FM',
    dj: 'DJ Max Velocity',
    cover: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    badge: 'LIVE GLOBAL'
  },
  {
    id: 'phonk_velocity',
    name: 'Phonk & Drift Velocity',
    genre: 'Drift Phonk, Cowbell & Underground',
    query: 'Phonk',
    frequency: '96.7 FM',
    dj: 'DJ Drift Demon',
    cover: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    badge: 'HEAVY BASS'
  },
  {
    id: 'hiphop_trap',
    name: 'Hip-Hop & Trap Heavy',
    genre: 'Urban Beats, Trap & Drill',
    query: 'Hip Hop',
    frequency: '101.3 FM',
    dj: 'MC Boom',
    cover: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
    badge: 'URBAN BEATS'
  },
  {
    id: 'edm_club',
    name: 'Deep House & EDM Festival',
    genre: 'Electronic, House & Rave',
    query: 'EDM',
    frequency: '105.4 FM',
    dj: 'Electro Pulse',
    cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    badge: 'CLUB RAVE'
  },
  {
    id: 'lofi_chill',
    name: 'Lo-Fi Study & Chillhop',
    genre: 'Relaxing Beats & Focus Waves',
    query: 'Lofi',
    frequency: '88.3 FM',
    dj: 'Chill Nomad',
    cover: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    badge: 'RELAX 24/7'
  },
  {
    id: 'afro_amapiano',
    name: 'Afrobeats & Amapiano Energy',
    genre: 'African Rhythms & Amapiano Groove',
    query: 'Afrobeats',
    frequency: '102.1 FM',
    dj: 'DJ Lagos Fire',
    cover: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    badge: 'AFRO GROOVE'
  },
  {
    id: 'rock_alt',
    name: 'Rock & Alt High Voltage',
    genre: 'Alternative, Indie & Hard Rock',
    query: 'Rock',
    frequency: '94.9 FM',
    dj: 'Riff Commander',
    cover: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=500&auto=format&fit=crop&q=80',
    badge: 'VOLTAGE'
  }
];

export const RadioView: React.FC<RadioViewProps> = ({
  currentTrack,
  isPlaying,
  onPlayTrack,
  onTogglePlay,
  isLiked,
  onToggleLike
}) => {
  const [activeStation, setActiveStation] = useState<RadioStation>(RADIO_STATIONS[0]);
  const [stationTracks, setStationTracks] = useState<Track[]>([]);
  const [loadingStation, setLoadingStation] = useState<boolean>(false);

  // Load tracks for selected station
  const tuneToStation = async (station: RadioStation, autoPlay = true) => {
    setActiveStation(station);
    setLoadingStation(true);

    try {
      let tracks: Track[] = [];
      if (station.query === 'trending') {
        tracks = await fetchTrendingTracks(40);
      } else {
        tracks = await fetchGenreTracks(station.query, 40);
      }

      setStationTracks(tracks);

      if (autoPlay && tracks.length > 0) {
        onPlayTrack(tracks[0], tracks);
      }
    } catch (err) {
      console.error('Radio station load error:', err);
    } finally {
      setLoadingStation(false);
    }
  };

  useEffect(() => {
    // Initial station load on mount without forcing autoplay if user is already listening
    tuneToStation(RADIO_STATIONS[0], false);
  }, []);

  const isCurrentStationPlaying =
    isPlaying && stationTracks.some((t) => t.id === currentTrack?.id);

  return (
    <div className="pb-36 pt-4 px-4 max-w-5xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <Radio className="w-7 h-7 text-[#0057B8] animate-pulse" />
            <span>Live Radio Stations</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#B3B3B3] mt-1">
            24/7 Live Satellite & Genre Broadcast Channels
          </p>
        </div>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>BROADCASTING LIVE</span>
        </span>
      </div>

      {/* Main Active Station Broadcast Console */}
      <div className="relative overflow-hidden rounded-2xl border border-[#001F54]/60 bg-gradient-to-br from-[#001F54]/80 via-[#000a1a] to-black p-6 sm:p-8 shadow-[0_0_40px_rgba(0,31,84,0.5)]">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Station Artwork */}
          <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-2xl overflow-hidden border-2 border-[#0057B8]/40 shadow-[0_0_25px_rgba(0,87,184,0.4)] flex-shrink-0 group">
            <img
              src={activeStation.cover}
              alt={activeStation.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
              <span className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded bg-[#001F54] text-white">
                {activeStation.frequency}
              </span>
            </div>
          </div>

          {/* Station Details & Player */}
          <div className="flex-1 text-center md:text-left space-y-3 w-full">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#0057B8] text-white text-[10px] font-black uppercase tracking-wider">
                {activeStation.badge}
              </span>
              <span className="text-xs text-[#B3B3B3] font-mono flex items-center gap-1">
                <Signal className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span>Signal 100% HD</span>
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {activeStation.name}
            </h2>

            <p className="text-xs sm:text-sm text-[#B3B3B3] flex items-center justify-center md:justify-start gap-2">
              <span>{activeStation.genre}</span>
              <span>•</span>
              <span className="text-[#0057B8] font-semibold">{activeStation.dj}</span>
            </p>

            {/* Live Equalizer Visualizer */}
            <div className="flex items-center justify-center md:justify-start space-x-1.5 h-8 pt-1">
              <span className={`w-1.5 bg-[#0057B8] rounded-full h-6 ${isPlaying ? 'animate-bounce' : 'h-2'}`} />
              <span className={`w-1.5 bg-blue-400 rounded-full h-8 ${isPlaying ? 'animate-pulse' : 'h-3'}`} />
              <span className={`w-1.5 bg-[#001F54] rounded-full h-5 ${isPlaying ? 'animate-bounce' : 'h-2'}`} />
              <span className={`w-1.5 bg-emerald-400 rounded-full h-7 ${isPlaying ? 'animate-pulse' : 'h-3'}`} />
              <span className={`w-1.5 bg-[#0057B8] rounded-full h-4 ${isPlaying ? 'animate-bounce' : 'h-2'}`} />
              <span className="text-xs font-mono text-emerald-400 font-bold ml-2">LIVE STREAM</span>
            </div>

            {/* Currently Playing Track on Station */}
            {currentTrack && isCurrentStationPlaying && (
              <div className="bg-black/60 border border-[#001F54]/50 rounded-xl p-3 flex items-center gap-3">
                <Disc3 className="w-5 h-5 text-[#0057B8] animate-spin flex-shrink-0" style={{ animationDuration: '4s' }} />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-white truncate">{currentTrack.title}</p>
                  <p className="text-[11px] text-[#B3B3B3] truncate">{currentTrack.artist}</p>
                </div>
              </div>
            )}

            {/* Play Station Action Button */}
            <div className="pt-2 flex items-center justify-center md:justify-start gap-3">
              <button
                onClick={() => {
                  if (isCurrentStationPlaying) {
                    onTogglePlay();
                  } else if (stationTracks.length > 0) {
                    onPlayTrack(stationTracks[0], stationTracks);
                  } else {
                    tuneToStation(activeStation, true);
                  }
                }}
                disabled={loadingStation}
                className="px-6 py-3 rounded-xl bg-[#0057B8] hover:bg-[#001F54] text-white text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(0,87,184,0.6)] flex items-center gap-2 disabled:opacity-50"
              >
                {loadingStation ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Tuning Satellite...</span>
                  </>
                ) : isCurrentStationPlaying ? (
                  <>
                    <Pause className="w-4 h-4 fill-white" />
                    <span>Pause Live Station</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-white" />
                    <span>Tune In & Play Live</span>
                  </>
                )}
              </button>

              <button
                onClick={() => tuneToStation(activeStation, true)}
                className="p-3 rounded-xl bg-[#111111] hover:bg-[#1a1a1a] border border-[#222222] text-[#B3B3B3] hover:text-white transition-colors"
                title="Refresh Station Stream"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Radio Channels Directory */}
      <div className="space-y-4 pt-2">
        <h3 className="text-sm font-bold text-[#B3B3B3] uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#0057B8]" />
          <span>Select Live Radio Channel</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {RADIO_STATIONS.map((station) => {
            const isActive = activeStation.id === station.id;

            return (
              <div
                key={station.id}
                onClick={() => tuneToStation(station, true)}
                className={`card-maxfire rounded-xl p-4 flex items-center justify-between cursor-pointer transition-all duration-200 border ${
                  isActive
                    ? 'border-[#0057B8] bg-[#001F54]/30 shadow-[0_0_15px_rgba(0,31,84,0.6)]'
                    : 'border-[#111111] hover:border-[#001F54]/50 bg-[#0A0A0A]'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden border border-[#222] flex-shrink-0">
                    <img src={station.cover} alt={station.name} className="w-full h-full object-cover" />
                    {isActive && (
                      <div className="absolute inset-0 bg-[#001F54]/70 flex items-center justify-center">
                        <Volume2 className="w-5 h-5 text-white animate-pulse" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-white truncate">{station.name}</h4>
                    </div>
                    <p className="text-[11px] text-[#B3B3B3] truncate">{station.genre}</p>
                    <span className="text-[9px] font-mono text-[#0057B8] font-bold uppercase">{station.frequency}</span>
                  </div>
                </div>

                <button
                  className={`p-2.5 rounded-full transition-all ml-2 ${
                    isActive
                      ? 'bg-[#0057B8] text-white'
                      : 'bg-[#111111] text-[#B3B3B3] hover:text-white hover:bg-[#001F54]'
                  }`}
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Station Playlist Queue */}
      {stationTracks.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-[#111111]">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#B3B3B3] uppercase tracking-wider flex items-center gap-2">
              <Music className="w-4 h-4 text-[#0057B8]" />
              <span>{activeStation.name} Live Broadcast Queue</span>
            </h3>
            <span className="text-xs text-[#B3B3B3]">{stationTracks.length} Songs</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {stationTracks.slice(0, 15).map((track) => (
              <TrackCard
                key={track.id}
                track={track}
                isPlaying={isPlaying}
                isCurrent={currentTrack?.id === track.id}
                onPlay={(t) => onPlayTrack(t, stationTracks)}
                isLiked={isLiked(track.id)}
                onToggleLike={onToggleLike}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
