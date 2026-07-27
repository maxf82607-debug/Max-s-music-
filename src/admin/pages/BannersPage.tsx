import React, { useState } from 'react';
import { Image as ImageIcon, Plus, CheckCircle, Eye, Trash2, Calendar, Link, X } from 'lucide-react';
import { AdminBanner } from '../types';

interface BannersPageProps {
  banners: AdminBanner[];
  onToggleBanner: (id: string) => void;
  onAddBanner: (banner: Omit<AdminBanner, 'id' | 'clickCount'>) => void;
}

export const BannersPage: React.FC<BannersPageProps> = ({
  banners,
  onToggleBanner,
  onAddBanner
}) => {
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [actionUrl, setActionUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !imageUrl) return;

    onAddBanner({
      title,
      subtitle,
      imageUrl,
      actionUrl: actionUrl || '/firemix',
      active: true,
      startDate: new Date().toISOString().substring(0, 10),
      endDate: '2027-01-01'
    });

    setShowModal(false);
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setActionUrl('');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-[#00C2FF]" />
            <span>HOME BANNER CAROUSEL MANAGER</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Design, schedule, and preview promotional hero banners featured on the main app screen.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs flex items-center gap-2 shadow-md shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Home Banner</span>
        </button>
      </div>

      {/* Banners Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {banners.map((ban) => (
          <div
            key={ban.id}
            className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-lg space-y-3"
          >
            {/* Image Preview Banner */}
            <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: `url(${ban.imageUrl})` }}>
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-black/40 to-transparent p-4 flex flex-col justify-end">
                <span className={`self-start px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase mb-1 ${
                  ban.active ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400'
                }`}>
                  {ban.active ? 'Active on Home' : 'Disabled'}
                </span>
                <h3 className="text-lg font-black text-white drop-shadow-md">{ban.title}</h3>
                <p className="text-xs text-gray-200 line-clamp-1">{ban.subtitle}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 pt-1 flex items-center justify-between text-xs">
              <div className="space-y-0.5 font-mono text-[11px] text-gray-400">
                <div>Clicks: <span className="font-bold text-[#FFC107]">{ban.clickCount.toLocaleString()}</span></div>
                <div>Action: <span className="text-[#00C2FF]">{ban.actionUrl}</span></div>
              </div>

              <button
                onClick={() => onToggleBanner(ban.id)}
                className={`px-4 py-1.5 rounded-xl font-bold transition-all ${
                  ban.active
                    ? 'bg-[#E53935]/20 text-[#E53935] hover:bg-[#E53935] hover:text-white'
                    : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white'
                }`}
              >
                {ban.active ? 'Deactivate' : 'Activate'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* New Banner Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleSubmit}
            className="bg-[#030712] border border-[#001F54] rounded-2xl w-full max-w-lg p-6 space-y-4 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[#00C2FF]" />
              <span>Create Homepage Feature Banner</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 mb-1 block">Banner Main Headline</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 🔥 Max Fire Summer Jam"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Subtitle Description</label>
                <input
                  type="text"
                  placeholder="e.g. Stream the hottest Afrobeats hits live!"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Banner Image URL</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Action Link / Route</label>
                <input
                  type="text"
                  placeholder="e.g. /firemix or /radio"
                  value={actionUrl}
                  onChange={(e) => setActionUrl(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 text-gray-300 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0057B8] hover:bg-[#00C2FF] text-white text-xs font-bold transition-colors"
              >
                Publish Banner
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
