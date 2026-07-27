import React, { useState } from 'react';
import { 
  Sparkles, 
  Smile, 
  Flame, 
  Radio, 
  BarChart2, 
  ShieldCheck, 
  Play, 
  Heart, 
  Mic, 
  Disc, 
  Zap, 
  Headphones, 
  Clock, 
  ListMusic, 
  CheckCircle2, 
  Trash2, 
  Download,
  X 
} from 'lucide-react';
import { Track } from '../types';
import { MoodType, MoodPlaylist } from '../ai/types';
import { getAllMoods, getMoodPlaylist } from '../ai/moodEngine';
import { SMART_DAILY_MIXES } from '../ai/recommendationEngine';
import { listeningInsightsService } from '../ai/listeningInsights';
import { aiPrivacyService } from '../ai/privacyAI';

interface AIRecommendationHubProps {
  onPlayQueryTracks: (query: string, title?: string) => void;
  onPlayTrack: (track: Track, queue?: Track[]) => void;
  onOpenVoiceSearch: () => void;
}

export const AIRecommendationHub: React.FC<AIRecommendationHubProps> = ({
  onPlayQueryTracks,
  onPlayTrack,
  onOpenVoiceSearch
}) => {
  const [activeTab, setActiveTab] = useState<'moods' | 'mixes' | 'insights' | 'privacy'>('moods');
  const [insights, setInsights] = useState(listeningInsightsService.getInsights());
  const [privacySettings, setPrivacySettings] = useState(aiPrivacyService.getSettings());

  const moods = getAllMoods();

  const handleTogglePrivacy = (key: keyof typeof privacySettings) => {
    const updated = { [key]: !privacySettings[key] };
    aiPrivacyService.updateSettings(updated);
    setPrivacySettings(aiPrivacyService.getSettings());
  };

  const handleClearHistory = () => {
    if (confirm('Clear all AI listening history and reset insights?')) {
      aiPrivacyService.clearListeningHistory();
      listeningInsightsService.resetInsights();
      setInsights(listeningInsightsService.getInsights());
    }
  };

  const handleExportData = () => {
    const jsonStr = aiPrivacyService.exportListeningData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'maxfire_listening_data.json';
    a.click();
  };

  return (
    <section className="bg-gradient-to-br from-[#030712] via-[#001F54]/30 to-[#030712] border border-[#00C2FF]/30 rounded-3xl p-6 shadow-2xl space-y-6 my-6">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#001F54] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#0057B8] via-[#00C2FF] to-[#FFC107] flex items-center justify-center text-[#030712] shadow-lg shadow-[#00C2FF]/20">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-black text-white uppercase tracking-wider">
                Max Fire <span className="text-[#00C2FF]">AI Studio</span>
              </h2>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-[#00C2FF]/20 text-[#00C2FF] border border-[#00C2FF]/40">
                v2.0 Smart Flow
              </span>
            </div>
            <p className="text-xs text-gray-400">Personalized mood engines, daily mixes, voice search, and listening insights.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenVoiceSearch}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white text-xs font-bold rounded-xl shadow-md shadow-[#0057B8]/30 hover:opacity-90 active:scale-95 transition-all"
          >
            <Mic className="w-4 h-4" />
            <span>Voice Search</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#001F54] pb-3 overflow-x-auto">
        <button
          onClick={() => setActiveTab('moods')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'moods'
              ? 'bg-[#0057B8] text-white shadow-md shadow-[#0057B8]/30'
              : 'text-gray-400 hover:text-white hover:bg-[#001F54]/40'
          }`}
        >
          <Smile className="w-4 h-4 text-[#FFC107]" /> Mood Playlists
        </button>

        <button
          onClick={() => setActiveTab('mixes')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'mixes'
              ? 'bg-[#0057B8] text-white shadow-md shadow-[#0057B8]/30'
              : 'text-gray-400 hover:text-white hover:bg-[#001F54]/40'
          }`}
        >
          <Radio className="w-4 h-4 text-[#00C2FF]" /> Daily Mixes
        </button>

        <button
          onClick={() => setActiveTab('insights')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'insights'
              ? 'bg-[#0057B8] text-white shadow-md shadow-[#0057B8]/30'
              : 'text-gray-400 hover:text-white hover:bg-[#001F54]/40'
          }`}
        >
          <BarChart2 className="w-4 h-4 text-emerald-400" /> Listening Insights
        </button>

        <button
          onClick={() => setActiveTab('privacy')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'privacy'
              ? 'bg-[#0057B8] text-white shadow-md shadow-[#0057B8]/30'
              : 'text-gray-400 hover:text-white hover:bg-[#001F54]/40'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-purple-400" /> AI Privacy & Data
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'moods' && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {moods.map((mood) => (
            <div
              key={mood.id}
              onClick={() => onPlayQueryTracks(mood.trackQuery, mood.title)}
              className="group bg-[#030712] border border-[#001F54] hover:border-[#00C2FF]/60 rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.02] shadow-lg flex flex-col justify-between"
            >
              <div className="relative h-28 rounded-xl overflow-hidden mb-3">
                <img src={mood.coverImage} alt={mood.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#00C2FF] text-[#030712] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all shadow-lg">
                    <Play className="w-5 h-5 fill-[#030712] ml-0.5" />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-white line-clamp-1">{mood.title}</h3>
                <p className="text-[10px] text-gray-400 line-clamp-2 mt-0.5">{mood.description}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-[#001F54] flex justify-between items-center text-[10px] text-[#00C2FF] font-bold">
                <span>{mood.genres[0]}</span>
                <span className="text-gray-500">AI Mix</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'mixes' && (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SMART_DAILY_MIXES.map((mix) => (
            <div
              key={mix.id}
              onClick={() => onPlayQueryTracks(mix.trackQuery, mix.title)}
              className="bg-[#030712] border border-[#001F54] hover:border-[#00C2FF]/60 rounded-2xl p-4 cursor-pointer transition-all hover:scale-[1.02] shadow-lg flex flex-col justify-between"
            >
              <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                <img src={mix.coverImage} alt={mix.title} className="w-full h-full object-cover" />
                <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] font-black rounded bg-[#0057B8] text-white shadow">
                  {mix.primaryGenre}
                </span>
              </div>

              <div>
                <h3 className="text-sm font-bold text-white">{mix.title}</h3>
                <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{mix.subtitle}</p>
              </div>

              <button
                className="mt-4 w-full py-2 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-white" /> Play Mix
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'insights' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg">
              <span className="text-xs text-gray-400 font-semibold uppercase">Total Minutes</span>
              <p className="text-2xl font-black text-white mt-1">{insights.totalMinutesListened} mins</p>
              <p className="text-[10px] text-emerald-400 font-bold mt-1">~{Math.round(insights.totalMinutesListened / 60)} hours streamed</p>
            </div>

            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg">
              <span className="text-xs text-gray-400 font-semibold uppercase">Tracks Played</span>
              <p className="text-2xl font-black text-white mt-1">{insights.totalTracksPlayed}</p>
              <p className="text-[10px] text-gray-400 mt-1">Full audio listening history</p>
            </div>

            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg">
              <span className="text-xs text-gray-400 font-semibold uppercase">Daily Streak</span>
              <p className="text-2xl font-black text-[#FFC107] mt-1">{insights.listeningStreakDays} Days 🔥</p>
              <p className="text-[10px] text-gray-400 mt-1">Active listener streak</p>
            </div>

            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-4 shadow-lg">
              <span className="text-xs text-gray-400 font-semibold uppercase">Peak Hours</span>
              <p className="text-xs font-bold text-[#00C2FF] mt-2 line-clamp-1">{insights.favoriteTimeOfDay}</p>
              <p className="text-[10px] text-gray-400 mt-1">Preferred vibe window</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 shadow-lg space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider text-[#00C2FF]">Top Genres Breakdown</h3>
              {insights.topGenres.map((g) => (
                <div key={g.genre} className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-300 font-semibold">
                    <span>{g.genre}</span>
                    <span className="text-[#00C2FF]">{g.percentage}%</span>
                  </div>
                  <div className="w-full bg-[#001F54]/40 h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#0057B8] to-[#00C2FF] rounded-full" style={{ width: `${g.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 shadow-lg space-y-3">
              <h3 className="text-xs font-bold text-white uppercase tracking-wider text-[#FFC107]">Top Streamed Artists</h3>
              {insights.topArtists.map((a, idx) => (
                <div key={a.name} className="flex justify-between items-center p-2.5 rounded-xl bg-[#001F54]/20 border border-[#001F54]">
                  <span className="text-xs font-bold text-white">#{idx + 1} {a.name}</span>
                  <span className="text-xs text-gray-400 font-mono">{a.playsCount} plays</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'privacy' && (
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#00C2FF]" /> Personal Privacy & AI Data Controls
            </h3>
            <p className="text-xs text-gray-400">Manage how AI recommendations use your listening history. All data remains encrypted on your device.</p>
          </div>

          <div className="space-y-4 border-t border-[#001F54] pt-4">
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#001F54]/20 border border-[#001F54]">
              <div>
                <p className="text-xs font-bold text-white">Enable AI Personalization</p>
                <p className="text-[10px] text-gray-400">Tailor recommended tracks and mood mixes to your taste</p>
              </div>
              <input
                type="checkbox"
                checked={privacySettings.enablePersonalization}
                onChange={() => handleTogglePrivacy('enablePersonalization')}
                className="w-5 h-5 rounded accent-[#00C2FF] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#001F54]/20 border border-[#001F54]">
              <div>
                <p className="text-xs font-bold text-white">Store Listening History</p>
                <p className="text-[10px] text-gray-400">Save track play records to generate Monthly Recaps</p>
              </div>
              <input
                type="checkbox"
                checked={privacySettings.storeListeningHistory}
                onChange={() => handleTogglePrivacy('storeListeningHistory')}
                className="w-5 h-5 rounded accent-[#00C2FF] cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#001F54]/20 border border-[#001F54]">
              <div>
                <p className="text-xs font-bold text-white">Allow Voice Speech Search</p>
                <p className="text-[10px] text-gray-400">Enable microphone speech commands for hands-free music play</p>
              </div>
              <input
                type="checkbox"
                checked={privacySettings.allowVoiceSearch}
                onChange={() => handleTogglePrivacy('allowVoiceSearch')}
                className="w-5 h-5 rounded accent-[#00C2FF] cursor-pointer"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handleClearHistory}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 hover:bg-red-500/30 text-xs font-bold transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Reset AI Profile & Clear History
            </button>

            <button
              onClick={handleExportData}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#001F54] border border-[#0057B8]/40 text-white hover:bg-[#0057B8] text-xs font-bold transition-colors"
            >
              <Download className="w-4 h-4 text-[#00C2FF]" /> Export My Listening Data (JSON)
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
