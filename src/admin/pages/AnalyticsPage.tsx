import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Play, 
  Download, 
  Heart,
  Globe
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar, 
  CartesianGrid 
} from 'recharts';

const STREAM_TRENDS_DATA = [
  { day: 'Mon', streams: 840000, listeners: 42000 },
  { day: 'Tue', streams: 920000, listeners: 48000 },
  { day: 'Wed', streams: 1100000, listeners: 56000 },
  { day: 'Thu', streams: 1050000, listeners: 53000 },
  { day: 'Fri', streams: 1450000, listeners: 72000 },
  { day: 'Sat', streams: 1800000, listeners: 89000 },
  { day: 'Sun', streams: 1620000, listeners: 81000 },
];

const GENRE_DISTRIBUTION = [
  { genre: 'Afrobeats', percentage: 48 },
  { genre: 'Amapiano', percentage: 22 },
  { genre: 'Dancehall', percentage: 12 },
  { genre: 'Hip-Hop', percentage: 10 },
  { genre: 'Gospel & R&B', percentage: 8 },
];

export const AnalyticsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#00C2FF]" />
          <span>PLATFORM ANALYTICS & GROWTH TELEMETRY</span>
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Real-time metrics on streaming volume, user retention, geographical distribution, and genre popularities.
        </p>
      </div>

      {/* Top Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#030712] border border-[#001F54] p-4 rounded-2xl">
          <div className="text-xs text-gray-400 uppercase font-semibold">Daily Active Users (DAU)</div>
          <div className="text-2xl font-black text-white font-mono mt-1">89,200</div>
          <div className="text-[11px] text-emerald-400 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.2% vs last week
          </div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] p-4 rounded-2xl">
          <div className="text-xs text-gray-400 uppercase font-semibold">Monthly Active Users (MAU)</div>
          <div className="text-2xl font-black text-[#00C2FF] font-mono mt-1">1,420,000</div>
          <div className="text-[11px] text-emerald-400 font-bold mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +22.8% growth rate
          </div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] p-4 rounded-2xl">
          <div className="text-xs text-gray-400 uppercase font-semibold">Weekly Streams</div>
          <div className="text-2xl font-black text-[#FFC107] font-mono mt-1">8,780,000</div>
          <div className="text-[11px] text-[#FFC107] font-bold mt-1">Avg 4.8 songs/session</div>
        </div>

        <div className="bg-[#030712] border border-[#001F54] p-4 rounded-2xl">
          <div className="text-xs text-gray-400 uppercase font-semibold">Offline Downloads</div>
          <div className="text-2xl font-black text-pink-500 font-mono mt-1">340,500</div>
          <div className="text-[11px] text-gray-400 font-bold mt-1">320 GB Storage Cached</div>
        </div>
      </div>

      {/* Recharts Area Chart for Streams & Active Listeners */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4 shadow-lg">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Play className="w-4 h-4 text-[#00C2FF]" />
          <span>7-Day Streaming & Concurrent Listener Telemetry</span>
        </h3>

        <div className="h-72 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={STREAM_TRENDS_DATA}>
              <defs>
                <linearGradient id="colorStreams" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00C2FF" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#00C2FF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorListeners" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#FFC107" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#FFC107" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#001F54" />
              <XAxis dataKey="day" stroke="#9CA3AF" fontSize={11} />
              <YAxis stroke="#9CA3AF" fontSize={11} tickFormatter={(v) => `${(v/1000).toFixed(0)}k`} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#030712', borderColor: '#001F54', borderRadius: '12px', fontSize: '12px' }} 
              />
              <Area type="monotone" dataKey="streams" stroke="#00C2FF" fillOpacity={1} fill="url(#colorStreams)" name="Streams" />
              <Area type="monotone" dataKey="listeners" stroke="#FFC107" fillOpacity={1} fill="url(#colorListeners)" name="Unique Listeners" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Genre Breakdown Bar Chart */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4 shadow-lg">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#FFC107]" />
          <span>Genre Playtime Distribution (%)</span>
        </h3>

        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={GENRE_DISTRIBUTION}>
              <CartesianGrid strokeDasharray="3 3" stroke="#001F54" />
              <XAxis dataKey="genre" stroke="#9CA3AF" fontSize={11} />
              <YAxis stroke="#9CA3AF" fontSize={11} />
              <Tooltip contentStyle={{ backgroundColor: '#030712', borderColor: '#001F54', borderRadius: '12px', fontSize: '12px' }} />
              <Bar dataKey="percentage" fill="#0057B8" radius={[8, 8, 0, 0]} name="Market Share %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
