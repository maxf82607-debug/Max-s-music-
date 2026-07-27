import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Globe, 
  CheckCircle2, 
  ShieldCheck, 
  Lock, 
  Save 
} from 'lucide-react';
import { CreatorProfile, CreatorType } from '../types';

interface ArtistSettingsPageProps {
  profile: CreatorProfile;
  onSaveProfile: (updates: Partial<CreatorProfile>) => void;
}

export const ArtistSettingsPage: React.FC<ArtistSettingsPageProps> = ({
  profile,
  onSaveProfile
}) => {
  const [stageName, setStageName] = useState(profile.stageName);
  const [realName, setRealName] = useState(profile.realName);
  const [creatorType, setCreatorType] = useState<CreatorType>(profile.creatorType);
  const [email, setEmail] = useState(profile.email);
  const [country, setCountry] = useState(profile.country);
  const [biography, setBiography] = useState(profile.biography);
  const [photoUrl, setPhotoUrl] = useState(profile.photoUrl);
  const [bannerUrl, setBannerUrl] = useState(profile.bannerUrl);
  const [websiteUrl, setWebsiteUrl] = useState(profile.websiteUrl || '');
  const [instagram, setInstagram] = useState(profile.socialLinks.instagram || '');
  const [twitter, setTwitter] = useState(profile.socialLinks.twitter || '');

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      stageName,
      realName,
      creatorType,
      email,
      country,
      biography,
      photoUrl,
      bannerUrl,
      websiteUrl,
      socialLinks: { instagram, twitter }
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-[#00C2FF]" /> Creator Profile & Settings
          </h1>
          <p className="text-xs text-gray-400">Manage public artist branding, contact email, and security details.</p>
        </div>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Profile changes saved successfully!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Core Profile info */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#00C2FF] uppercase tracking-wider">Branding & Identity</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Stage / Artist Name *</label>
              <input
                type="text"
                value={stageName}
                onChange={(e) => setStageName(e.target.value)}
                required
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Legal Real Name</label>
              <input
                type="text"
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Creator Classification</label>
              <select
                value={creatorType}
                onChange={(e) => setCreatorType(e.target.value as CreatorType)}
                className="w-full bg-[#030712] border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              >
                <option value="Solo Artist">Solo Artist</option>
                <option value="Band">Band / Group</option>
                <option value="Producer">Record Producer</option>
                <option value="DJ">DJ / Electronic</option>
                <option value="Record Label">Record Label</option>
                <option value="Podcaster">Podcaster</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Base Country</label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Artist Biography</label>
            <textarea
              value={biography}
              onChange={(e) => setBiography(e.target.value)}
              rows={4}
              className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Profile Photo URL</label>
              <input
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Banner Image URL</label>
              <input
                type="text"
                value={bannerUrl}
                onChange={(e) => setBannerUrl(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#FFC107] uppercase tracking-wider">Social Links & Web</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Official Website</label>
              <input
                type="text"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Instagram URL</label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">X / Twitter URL</label>
              <input
                type="text"
                value={twitter}
                onChange={(e) => setTwitter(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white text-xs font-bold rounded-xl shadow-lg shadow-[#0057B8]/40 hover:opacity-90"
          >
            <Save className="w-4 h-4" />
            <span>Save Profile Settings</span>
          </button>
        </div>
      </form>
    </div>
  );
};
