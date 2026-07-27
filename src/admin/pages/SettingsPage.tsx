import React, { useState } from 'react';
import { Sliders, Save, AlertTriangle, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { PlatformSettings } from '../types';

interface SettingsPageProps {
  settings: PlatformSettings;
  onSaveSettings: (settings: Partial<PlatformSettings>) => void;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onSaveSettings
}) => {
  const [platformName, setPlatformName] = useState(settings.platformName);
  const [supportEmail, setSupportEmail] = useState(settings.supportEmail);
  const [copyrightEmail, setCopyrightEmail] = useState(settings.copyrightEmail);
  const [maintenanceMode, setMaintenanceMode] = useState(settings.maintenanceMode);
  const [defaultStreamingQuality, setDefaultStreamingQuality] = useState(settings.defaultStreamingQuality);
  const [defaultDownloadQuality, setDefaultDownloadQuality] = useState(settings.defaultDownloadQuality);
  const [termsOfService, setTermsOfService] = useState(settings.termsOfService);
  const [privacyPolicy, setPrivacyPolicy] = useState(settings.privacyPolicy);

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings({
      platformName,
      supportEmail,
      copyrightEmail,
      maintenanceMode,
      defaultStreamingQuality,
      defaultDownloadQuality,
      termsOfService,
      privacyPolicy
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#00C2FF]" />
            <span>PLATFORM CONFIGURATION & LEGAL POLICIES</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Manage system branding, default audio quality, maintenance controls, and legal documents.
          </p>
        </div>

        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs flex items-center gap-2 shadow-md transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="p-3 bg-emerald-500/20 border border-emerald-500 rounded-xl text-emerald-400 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Platform settings and legal policies successfully updated!</span>
        </div>
      )}

      {/* Settings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Branding & Contacts */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#00C2FF]" />
            <span>Platform Branding & Contact Email</span>
          </h3>

          <div className="space-y-3">
            <div>
              <label className="text-gray-400 mb-1 block">Platform Name</label>
              <input
                type="text"
                required
                value={platformName}
                onChange={(e) => setPlatformName(e.target.value)}
                className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="text-gray-400 mb-1 block">Support Contact Email</label>
              <input
                type="email"
                required
                value={supportEmail}
                onChange={(e) => setSupportEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="text-gray-400 mb-1 block">DMCA Copyright Agent Email</label>
              <input
                type="email"
                required
                value={copyrightEmail}
                onChange={(e) => setCopyrightEmail(e.target.value)}
                className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>
          </div>
        </div>

        {/* System Operations & Quality Defaults */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#FFC107]" />
            <span>Maintenance & Streaming Defaults</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#001F54]/30 rounded-xl border border-[#001F54]">
              <div>
                <div className="font-bold text-white">Maintenance Mode Switch</div>
                <div className="text-gray-400 text-[11px]">Reroute end users to maintenance screen</div>
              </div>
              <input
                type="checkbox"
                checked={maintenanceMode}
                onChange={(e) => setMaintenanceMode(e.target.checked)}
                className="w-5 h-5 rounded bg-gray-800 text-[#00C2FF] focus:ring-0 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-gray-400 mb-1 block">Default Streaming Quality</label>
                <select
                  value={defaultStreamingQuality}
                  onChange={(e) => setDefaultStreamingQuality(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none"
                >
                  <option value="low" className="bg-[#030712]">Low (64 kbps MP3)</option>
                  <option value="standard" className="bg-[#030712]">Standard (128 kbps AAC)</option>
                  <option value="high" className="bg-[#030712]">High (320 kbps MP3)</option>
                  <option value="lossless" className="bg-[#030712]">VIP Lossless FLAC</option>
                </select>
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Default Download Quality</label>
                <select
                  value={defaultDownloadQuality}
                  onChange={(e) => setDefaultDownloadQuality(e.target.value as any)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none"
                >
                  <option value="standard" className="bg-[#030712]">Standard 160 kbps</option>
                  <option value="high" className="bg-[#030712]">High 320 kbps</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Terms of Service & Privacy Policy Editor */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4 text-xs">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#00C2FF]" />
          <span>Legal Documents & Copyright Terms</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-gray-400 mb-1 block font-semibold">Terms of Service</label>
            <textarea
              rows={5}
              value={termsOfService}
              onChange={(e) => setTermsOfService(e.target.value)}
              className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div>
            <label className="text-gray-400 mb-1 block font-semibold">Privacy Policy</label>
            <textarea
              rows={5}
              value={privacyPolicy}
              onChange={(e) => setPrivacyPolicy(e.target.value)}
              className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>
        </div>
      </div>
    </form>
  );
};
