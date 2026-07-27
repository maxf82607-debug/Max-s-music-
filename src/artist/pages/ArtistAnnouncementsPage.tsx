import React, { useState } from 'react';
import { 
  Megaphone, 
  Send, 
  Heart, 
  Clock, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { FanAnnouncement } from '../types';

interface ArtistAnnouncementsPageProps {
  announcements: FanAnnouncement[];
  onPostAnnouncement: (title: string, content: string) => void;
}

export const ArtistAnnouncementsPage: React.FC<ArtistAnnouncementsPageProps> = ({
  announcements,
  onPostAnnouncement
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [postedSuccess, setPostedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    onPostAnnouncement(title.trim(), content.trim());
    setTitle('');
    setContent('');
    setPostedSuccess(true);
    setTimeout(() => setPostedSuccess(false), 3000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#00C2FF]" /> Fan Announcements & Broadcasts
          </h1>
          <p className="text-xs text-gray-400">Send direct updates, pre-saves, tour alerts, and release notices to all your followers.</p>
        </div>
      </div>

      {postedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Announcement broadcasted to your followers!</span>
        </div>
      )}

      {/* Post Form */}
      <form onSubmit={handleSubmit} className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-4 shadow-xl">
        <h2 className="text-sm font-bold text-[#00C2FF] uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4" /> Broadcast New Post
        </h2>

        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-1">Headline Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. 🚀 New Album Dropping August 15th!"
            required
            className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-300 mb-1">Message Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
            placeholder="Write your announcement details here..."
            required
            className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#00C2FF]"
          />
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#0057B8]/40 hover:opacity-90"
          >
            <Send className="w-4 h-4" />
            <span>Broadcast Announcement</span>
          </button>
        </div>
      </form>

      {/* Announcements Feed */}
      <div className="space-y-4">
        <h2 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Broadcast History</h2>

        <div className="space-y-4">
          {announcements.map((ann) => (
            <div key={ann.id} className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 shadow-lg space-y-3">
              <div className="flex justify-between items-start">
                <h3 className="text-base font-bold text-white">{ann.title}</h3>
                <span className="text-[10px] text-gray-500 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" /> {ann.createdAt}
                </span>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">{ann.content}</p>
              <div className="pt-3 border-t border-[#001F54] flex items-center gap-2 text-xs text-gray-400">
                <Heart className="w-4 h-4 text-[#FFC107] fill-[#FFC107]" />
                <span className="font-bold text-white">{ann.likesCount.toLocaleString()}</span> likes from fans
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
