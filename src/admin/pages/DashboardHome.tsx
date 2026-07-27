import React from 'react';
import { 
  Users, 
  Music, 
  Mic2, 
  Disc, 
  Play, 
  Heart, 
  Download, 
  ShieldAlert, 
  Activity, 
  Clock, 
  CheckCircle,
  TrendingUp,
  Server,
  Zap
} from 'lucide-react';
import { AdminUser, AdminArtist, AdminSong, AdminReport, AuditLog } from '../types';

interface DashboardHomeProps {
  users: AdminUser[];
  artists: AdminArtist[];
  songs: AdminSong[];
  reports: AdminReport[];
  logs: AuditLog[];
  onNavigate: (tab: any) => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({
  users,
  artists,
  songs,
  reports,
  logs,
  onNavigate
}) => {
  const totalStreams = songs.reduce((acc, curr) => acc + curr.playCount, 0);
  const totalLikes = songs.reduce((acc, curr) => acc + curr.likesCount, 0);
  const pendingReports = reports.filter(r => r.status === 'pending');
  const pendingArtists = artists.filter(a => a.status === 'pending');

  const summaryCards = [
    { label: 'Total Users', value: users.length.toLocaleString(), icon: <Users className="w-5 h-5 text-[#00C2FF]" />, tab: 'users', change: '+18% this month' },
    { label: 'Active Songs', value: songs.length.toLocaleString(), icon: <Music className="w-5 h-5 text-[#FFC107]" />, tab: 'music', change: '+12 new tracks' },
    { label: 'Artists', value: artists.length.toLocaleString(), icon: <Mic2 className="w-5 h-5 text-emerald-400" />, tab: 'artists', change: `${pendingArtists.length} pending review` },
    { label: 'Albums', value: '14', icon: <Disc className="w-5 h-5 text-purple-400" />, tab: 'music', change: '8 verified' },
    { label: 'Streams', value: totalStreams.toLocaleString(), icon: <Play className="w-5 h-5 text-cyan-400" />, tab: 'analytics', change: '1.2M daily avg' },
    { label: 'Likes', value: totalLikes.toLocaleString(), icon: <Heart className="w-5 h-5 text-pink-500" />, tab: 'analytics', change: '89K favorites' },
    { label: 'Downloads', value: '124,500', icon: <Download className="w-5 h-5 text-[#FFC107]" />, tab: 'analytics', change: 'Wi-Fi authorized' },
    { label: 'Reports', value: reports.length.toString(), icon: <ShieldAlert className="w-5 h-5 text-[#E53935]" />, tab: 'reports', change: `${pendingReports.length} urgent claims` }
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-white uppercase tracking-wide font-sans">
            🔥 MAX FIRE ADMIN DASHBOARD
          </h2>
          <p className="text-xs text-gray-400 mt-1">
            Real-time platform telemetry, user metrics, and content management overview.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-[#001F54]/40 border border-[#001F54] px-3.5 py-1.5 rounded-xl text-xs font-semibold text-gray-300">
          <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
          <span>System Load: 14% | Firebase Firestore: Healthy</span>
        </div>
      </div>

      {/* Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <button
            key={idx}
            onClick={() => onNavigate(card.tab)}
            className="bg-[#030712] border border-[#001F54] hover:border-[#00C2FF]/60 p-4 rounded-2xl text-left transition-all duration-200 group relative overflow-hidden shadow-md hover:shadow-lg hover:shadow-[#00C2FF]/10"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{card.label}</span>
              <div className="p-2 rounded-xl bg-[#001F54]/50 group-hover:scale-110 transition-transform">
                {card.icon}
              </div>
            </div>
            <div className="text-2xl font-black text-white font-mono">{card.value}</div>
            <div className="text-[11px] text-[#00C2FF] font-medium mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>{card.change}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Main Split Grid: Pending Reviews & Audit Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Reviews Queue */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-[#E53935]" />
              <span>Pending Reviews & Takedown Queue</span>
            </h3>
            <button
              onClick={() => onNavigate('reports')}
              className="text-xs text-[#00C2FF] hover:underline font-semibold"
            >
              View All ({reports.length})
            </button>
          </div>

          {pendingReports.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-xs flex flex-col items-center gap-2">
              <CheckCircle className="w-8 h-8 text-emerald-400" />
              <span>No pending copyright or abuse reports!</span>
            </div>
          ) : (
            <div className="space-y-3">
              {pendingReports.map((report) => (
                <div
                  key={report.reportId}
                  className="bg-[#001F54]/30 border border-[#001F54] hover:border-[#E53935]/50 p-3.5 rounded-xl flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-[#E53935]/20 text-[#E53935] font-bold text-[10px] uppercase">
                        {report.targetType}
                      </span>
                      <span className="font-bold text-white">{report.targetTitle}</span>
                    </div>
                    <p className="text-gray-400 line-clamp-1">{report.reason}</p>
                    <p className="text-[10px] text-gray-500">Reported by: {report.reporterEmail} • {report.createdAt}</p>
                  </div>
                  <button
                    onClick={() => onNavigate('reports')}
                    className="px-3 py-1.5 rounded-lg bg-[#E53935] hover:bg-[#B71C1C] text-white font-bold transition-colors shrink-0"
                  >
                    Review
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Audit Log Activity Feed */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#FFC107]" />
              <span>Recent Admin Audit Trail</span>
            </h3>
            <button
              onClick={() => onNavigate('logs')}
              className="text-xs text-[#00C2FF] hover:underline font-semibold"
            >
              Full Log
            </button>
          </div>

          <div className="space-y-3">
            {logs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="bg-[#001F54]/20 border border-[#001F54] p-3 rounded-xl text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-mono text-[11px]">
                  <span className="text-[#00C2FF] font-bold">{log.action}</span>
                  <span className="text-gray-500">{log.timestamp}</span>
                </div>
                <div className="text-white font-medium">{log.target}</div>
                <div className="text-gray-400 text-[10px]">{log.details} • By {log.actorEmail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* System Infrastructure Telemetry */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="flex items-center gap-3 p-3 bg-[#001F54]/30 rounded-xl border border-[#001F54]">
          <Server className="w-8 h-8 text-[#00C2FF]" />
          <div>
            <div className="font-bold text-white">Firebase Storage</div>
            <div className="text-gray-400 text-[11px]">2.4 TB Audio Assets Cached</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-[#001F54]/30 rounded-xl border border-[#001F54]">
          <Zap className="w-8 h-8 text-[#FFC107]" />
          <div>
            <div className="font-bold text-white">Cloud Functions Latency</div>
            <div className="text-gray-400 text-[11px]">Avg Response Time 42ms</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-[#001F54]/30 rounded-xl border border-[#001F54]">
          <CheckCircle className="w-8 h-8 text-emerald-400" />
          <div>
            <div className="font-bold text-white">Firebase App Check</div>
            <div className="text-gray-400 text-[11px]">Protected & Verified Enforced</div>
          </div>
        </div>
      </div>
    </div>
  );
};
