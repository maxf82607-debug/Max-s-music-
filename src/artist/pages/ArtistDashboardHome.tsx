import React from 'react';
import { 
  Users, 
  Headphones, 
  PlayCircle, 
  Disc, 
  Music, 
  ListMusic, 
  TrendingUp, 
  Flame, 
  BadgeCheck,
  Plus
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { CreatorProfile, CreatorSong, CreatorAlbum, ArtistTab } from '../types';

interface ArtistDashboardHomeProps {
  profile: CreatorProfile;
  songs: CreatorSong[];
  albums: CreatorAlbum[];
  onNavigate: (tab: ArtistTab) => void;
}

const STREAM_DATA = [
  { day: 'Mon', streams: 14200 },
  { day: 'Tue', streams: 18500 },
  { day: 'Wed', streams: 16900 },
  { day: 'Thu', streams: 24100 },
  { day: 'Fri', streams: 38200 },
  { day: 'Sat', streams: 45000 },
  { day: 'Sun', streams: 41200 },
];

export const ArtistDashboardHome: React.FC<ArtistDashboardHomeProps> = ({
  profile,
  songs,
  albums,
  onNavigate
}) => {
  const publishedSongs = songs.filter(s => s.status === 'published');

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Banner Card */}
      <div 
        className="relative h-48 rounded-2xl overflow-hidden bg-cover bg-center border border-[#001F54] flex items-end p-6 shadow-2xl"
        style={{ backgroundImage: `linear-gradient(to top, rgba(3,7,18,0.95), rgba(3,7,18,0.2)), url(${profile.bannerUrl})` }}
      >
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between w-full gap-4">
          <div className="flex items-center gap-4">
            <img
              src={profile.photoUrl}
              alt={profile.stageName}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-[#00C2FF] shadow-lg"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white">{profile.stageName}</h1>
                {profile.verificationStatus === 'verified' && (
                  <BadgeCheck className="w-5 h-5 text-[#00C2FF]" />
                )}
              </div>
              <p className="text-xs text-gray-300 font-mono mt-0.5">
                {profile.genres.join(' • ')}
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onNavigate('upload')}
              className="flex items-center gap-2 px-4 py-2 bg-[#0057B8] hover:bg-[#00C2FF] text-white font-bold rounded-xl text-sm transition-colors shadow-md"
            >
              <Plus className="w-4 h-4" />
              Upload Song
            </button>
            <button
              onClick={() => onNavigate('albums')}
              className="flex items-center gap-2 px-4 py-2 bg-[#001F54]/80 hover:bg-[#001F54] text-white font-bold rounded-xl text-sm border border-[#0057B8]/40 transition-colors"
            >
              <Disc className="w-4 h-4 text-[#FFC107]" />
              New Album
            </button>
          </div>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Followers</span>
            <Users className="w-4 h-4 text-[#00C2FF]" />
          </div>
          <div className="text-xl font-black text-white">{profile.followersCount.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-400 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12% this week
          </div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Listeners</span>
            <Headphones className="w-4 h-4 text-[#FFC107]" />
          </div>
          <div className="text-xl font-black text-white">{profile.monthlyListeners.toLocaleString()}</div>
          <div className="text-[10px] text-gray-400 mt-1">Monthly Active</div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Streams</span>
            <PlayCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-xl font-black text-white">{profile.totalStreams.toLocaleString()}</div>
          <div className="text-[10px] text-emerald-400 font-bold mt-1">+42.8k today</div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Albums</span>
            <Disc className="w-4 h-4 text-[#00C2FF]" />
          </div>
          <div className="text-xl font-black text-white">{albums.length}</div>
          <div className="text-[10px] text-gray-400 mt-1">LPs & EPs</div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Singles</span>
            <Music className="w-4 h-4 text-[#FFC107]" />
          </div>
          <div className="text-xl font-black text-white">{songs.length}</div>
          <div className="text-[10px] text-gray-400 mt-1">Released Tracks</div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg hover:border-[#00C2FF]/40 transition-all">
          <div className="flex justify-between items-center text-gray-400 mb-2">
            <span className="text-xs font-semibold uppercase tracking-wider">Playlists</span>
            <ListMusic className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-black text-white">18</div>
          <div className="text-[10px] text-gray-400 mt-1">Editorial Features</div>
        </div>
      </div>

      {/* Stream Performance Chart & Recent Tracks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stream Chart */}
        <div className="lg:col-span-2 bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Flame className="w-5 h-5 text-[#FFC107]" /> Stream Velocity (7 Days)
              </h2>
              <p className="text-xs text-gray-400">Daily plays across all releases</p>
            </div>
            <button 
              onClick={() => onNavigate('analytics')}
              className="text-xs text-[#00C2FF] font-bold hover:underline"
            >
              Full Report →
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={STREAM_DATA}>
                <defs>
                  <linearGradient id="streamGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C2FF" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#0057B8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" stroke="#6b7280" fontSize={12} tickLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#030712', borderColor: '#001F54', borderRadius: '12px' }}
                  itemStyle={{ color: '#00C2FF', fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="streams" stroke="#00C2FF" strokeWidth={3} fillOpacity={1} fill="url(#streamGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Published Tracks */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Music className="w-5 h-5 text-[#00C2FF]" /> Top Tracks
              </h2>
              <button 
                onClick={() => onNavigate('upload')}
                className="text-xs text-[#00C2FF] font-bold hover:underline"
              >
                Manage
              </button>
            </div>

            <div className="space-y-3">
              {publishedSongs.slice(0, 3).map((song) => (
                <div key={song.id} className="flex items-center justify-between p-3 rounded-xl bg-[#001F54]/30 border border-[#001F54]">
                  <div className="flex items-center gap-3">
                    <img src={song.coverImage} alt={song.title} className="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <p className="text-xs font-bold text-white line-clamp-1">{song.title}</p>
                      <p className="text-[10px] text-gray-400">{song.genre} • {song.playCount.toLocaleString()} plays</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 text-[10px] font-bold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    Live
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#001F54]">
            <div className="flex justify-between text-xs text-gray-400 mb-1">
              <span>Next Scheduled Drop</span>
              <span className="text-[#FFC107] font-bold">Aug 1, 2026</span>
            </div>
            <p className="text-[10px] text-gray-500">Scheduled releases publish automatically at midnight UTC.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
