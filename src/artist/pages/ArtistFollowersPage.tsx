import React from 'react';
import { 
  Users, 
  Heart, 
  UserCheck, 
  TrendingUp, 
  Sparkles, 
  Radio 
} from 'lucide-react';
import { CreatorProfile } from '../types';

interface ArtistFollowersPageProps {
  profile: CreatorProfile;
}

const SUPERFANS = [
  { name: 'Kemi A.', handle: '@kemi_vibes', country: 'Nigeria', streamsCount: 420, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
  { name: 'Tobi O.', handle: '@tobi_beats', country: 'United Kingdom', streamsCount: 380, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
  { name: 'Sarah M.', handle: '@sarah_music', country: 'United States', streamsCount: 290, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80' },
  { name: 'Kwame B.', handle: '@kwame_accra', country: 'Ghana', streamsCount: 240, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
];

export const ArtistFollowersPage: React.FC<ArtistFollowersPageProps> = ({ profile }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-[#00C2FF]" /> Fans & Listener Community
          </h1>
          <p className="text-xs text-gray-400">Manage your active follower growth, superfans, and listener engagement.</p>
        </div>
      </div>

      {/* Fan Growth Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#0057B8]/30 flex items-center justify-center text-[#00C2FF]">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">Total Followers</p>
            <p className="text-2xl font-black text-white">{profile.followersCount.toLocaleString()}</p>
            <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3" /> +1,840 this week
            </p>
          </div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFC107]/20 flex items-center justify-center text-[#FFC107]">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">Track Favorited</p>
            <p className="text-2xl font-black text-white">210,000+</p>
            <p className="text-[10px] text-gray-400 mt-0.5">Saved to user libraries</p>
          </div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase">Superfan Index</p>
            <p className="text-2xl font-black text-white">98.4 / 100</p>
            <p className="text-[10px] text-purple-400 font-bold mt-0.5">Top 1% viral retention</p>
          </div>
        </div>
      </div>

      {/* Superfans List */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#FFC107]" /> Top Streamer Superfans
          </h2>
          <span className="text-xs text-gray-400">Ranked by stream count this month</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUPERFANS.map((fan, idx) => (
            <div key={fan.handle} className="flex items-center justify-between p-4 rounded-xl bg-[#001F54]/20 border border-[#001F54] hover:border-[#00C2FF]/40 transition-colors">
              <div className="flex items-center gap-3">
                <span className="text-xs font-black text-[#00C2FF] w-4">#{idx + 1}</span>
                <img src={fan.avatar} alt={fan.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-bold text-white">{fan.name}</p>
                  <p className="text-[10px] text-gray-400">{fan.handle} • {fan.country}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-black text-emerald-400">{fan.streamsCount} streams</p>
                <p className="text-[10px] text-gray-500">Superfan</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
