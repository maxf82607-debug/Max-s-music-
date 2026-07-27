import React from 'react';
import { 
  BarChart3, 
  Globe2, 
  MapPin, 
  PlayCircle, 
  ListMusic, 
  TrendingUp, 
  Award,
  Download
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { CreatorProfile, CreatorSong } from '../types';

interface ArtistAnalyticsPageProps {
  profile: CreatorProfile;
  songs: CreatorSong[];
}

const DAILY_STREAMS = [
  { date: 'Jul 20', streams: 12500 },
  { date: 'Jul 21', streams: 18900 },
  { date: 'Jul 22', streams: 16400 },
  { date: 'Jul 23', streams: 22100 },
  { date: 'Jul 24', streams: 31000 },
  { date: 'Jul 25', streams: 42800 },
  { date: 'Jul 26', streams: 39500 },
];

const TOP_COUNTRIES = [
  { country: 'Nigeria 🇳🇬', percentage: 42, count: 1436000 },
  { country: 'United Kingdom 🇬🇧', percentage: 22, count: 752000 },
  { country: 'United States 🇺🇸', percentage: 18, count: 615000 },
  { country: 'Ghana 🇬🇭', percentage: 10, count: 342000 },
  { country: 'South Africa 🇿🇦', percentage: 8, count: 273000 },
];

const TOP_CITIES = [
  { city: 'Lagos', country: 'NG', listeners: 420000 },
  { city: 'London', country: 'UK', listeners: 280000 },
  { city: 'Atlanta', country: 'US', listeners: 195000 },
  { city: 'Accra', country: 'GH', listeners: 140000 },
  { city: 'Johannesburg', country: 'ZA', listeners: 110000 },
];

const COLORS = ['#0057B8', '#00C2FF', '#FFC107', '#10B981', '#8B5CF6'];

export const ArtistAnalyticsPage: React.FC<ArtistAnalyticsPageProps> = ({
  profile,
  songs
}) => {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#00C2FF]" /> Stream Analytics & Audience Intelligence
          </h1>
          <p className="text-xs text-gray-400">Track real-time global streams, listener demographics, and playlist features.</p>
        </div>
        <button 
          onClick={() => alert('Exporting CSV analytics statement...')}
          className="flex items-center gap-2 px-3.5 py-2 bg-[#001F54] hover:bg-[#0057B8] text-white rounded-xl text-xs font-bold border border-[#0057B8]/40 transition-colors"
        >
          <Download className="w-4 h-4 text-[#00C2FF]" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Main Stream Chart */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="text-base font-bold text-white">Weekly Stream Velocity</h2>
            <p className="text-xs text-gray-400">Total plays recorded across all published singles and albums</p>
          </div>
          <span className="text-emerald-400 font-bold text-xs bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            +38.4% growth vs last week
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={DAILY_STREAMS}>
              <defs>
                <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0057B8" stopOpacity={0.6}/>
                  <stop offset="95%" stopColor="#00C2FF" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="date" stroke="#6b7280" fontSize={12} tickLine={false} />
              <YAxis stroke="#6b7280" fontSize={12} tickLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#030712', borderColor: '#001F54', borderRadius: '12px' }}
                itemStyle={{ color: '#00C2FF', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="streams" stroke="#00C2FF" strokeWidth={3} fillOpacity={1} fill="url(#analyticsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Demographics & Geographic Reach */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Top Countries */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
            <Globe2 className="w-5 h-5 text-[#00C2FF]" /> Top Listener Countries
          </h2>

          <div className="space-y-3">
            {TOP_COUNTRIES.map((c, idx) => (
              <div key={c.country} className="space-y-1">
                <div className="flex justify-between text-xs text-gray-300 font-semibold">
                  <span>{c.country}</span>
                  <span className="text-[#00C2FF]">{c.count.toLocaleString()} plays ({c.percentage}%)</span>
                </div>
                <div className="w-full bg-[#001F54]/40 h-2 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#0057B8] to-[#00C2FF] rounded-full"
                    style={{ width: `${c.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Cities */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl">
          <h2 className="text-base font-bold text-white flex items-center gap-2 mb-4">
            <MapPin className="w-5 h-5 text-[#FFC107]" /> Top Listener Cities
          </h2>

          <div className="space-y-3">
            {TOP_CITIES.map((city) => (
              <div key={city.city} className="flex justify-between items-center p-3 rounded-xl bg-[#001F54]/30 border border-[#001F54]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#0057B8]/30 flex items-center justify-center font-bold text-xs text-[#00C2FF]">
                    {city.country}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">{city.city}</p>
                    <p className="text-[10px] text-gray-400">Metropolitan Area</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-white">{city.listeners.toLocaleString()} listeners</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Playlist Appearances */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-xl space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <ListMusic className="w-5 h-5 text-purple-400" /> Featured Editorial Playlists
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-[#001F54]/30 border border-[#001F54] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">Max Fire Hot 50</p>
              <p className="text-[10px] text-gray-400">2.4M Followers • #4 Spot</p>
            </div>
            <span className="text-xs font-black text-emerald-400">+182k plays</span>
          </div>

          <div className="p-4 rounded-xl bg-[#001F54]/30 border border-[#001F54] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">Afro Heat Wave</p>
              <p className="text-[10px] text-gray-400">890k Followers • #1 Spot</p>
            </div>
            <span className="text-xs font-black text-emerald-400">+94k plays</span>
          </div>

          <div className="p-4 rounded-xl bg-[#001F54]/30 border border-[#001F54] flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-white">Lagos Night Grooves</p>
              <p className="text-[10px] text-gray-400">450k Followers • #2 Spot</p>
            </div>
            <span className="text-xs font-black text-emerald-400">+48k plays</span>
          </div>
        </div>
      </div>
    </div>
  );
};
