import React, { useState } from 'react';
import { 
  BadgeCheck, 
  ShieldAlert, 
  FileCheck, 
  Upload, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { CreatorProfile } from '../types';

interface ArtistVerificationPageProps {
  profile: CreatorProfile;
  onSubmitVerification: (docUrl: string) => void;
}

export const ArtistVerificationPage: React.FC<ArtistVerificationPageProps> = ({
  profile,
  onSubmitVerification
}) => {
  const [docUrl, setDocUrl] = useState('https://storage.googleapis.com/maxfire-docs/artist_id_proof.pdf');
  const [docFile, setDocFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitVerification(docUrl);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <BadgeCheck className="w-5 h-5 text-[#00C2FF]" /> Artist Identity Verification
          </h1>
          <p className="text-xs text-gray-400">Earn the official Max Fire Blue Checkmark badge to boost search visibility and listener trust.</p>
        </div>
      </div>

      {/* Verification Status Card */}
      {profile.verificationStatus === 'verified' && (
        <div className="bg-gradient-to-r from-emerald-950/60 to-[#030712] border border-emerald-500/40 rounded-2xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <BadgeCheck className="w-8 h-8 fill-emerald-500 text-[#030712]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">Verification Status: Verified</h2>
              <span className="px-2.5 py-0.5 text-[10px] font-black uppercase rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Active
              </span>
            </div>
            <p className="text-xs text-gray-300 mt-1">
              Your artist profile is officially verified on Max Fire Music. You enjoy priority search indexing and editorial playlist eligibility.
            </p>
          </div>
        </div>
      )}

      {profile.verificationStatus === 'pending' && (
        <div className="bg-gradient-to-r from-[#FFC107]/20 to-[#030712] border border-[#FFC107]/40 rounded-2xl p-6 shadow-xl flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FFC107]/20 flex items-center justify-center text-[#FFC107]">
            <Clock className="w-8 h-8 animate-spin" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Verification Status: Pending Review</h2>
            <p className="text-xs text-gray-300 mt-1">
              Your identity document has been submitted and is currently being audited by Max Fire Trust & Safety team. Reviews take up to 24 hours.
            </p>
          </div>
        </div>
      )}

      {profile.verificationStatus === 'unverified' && (
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-6 shadow-xl">
          <div className="space-y-2">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-[#00C2FF]" /> Request Verification Badge
            </h2>
            <p className="text-xs text-gray-300">
              Please upload a secure copy of your official Government ID, Passport, or Music Distribution Contract to prove ownership of <b>{profile.stageName}</b>.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="p-6 rounded-2xl bg-[#001F54]/20 border-2 border-dashed border-[#0057B8] text-center">
              <Upload className="w-8 h-8 text-[#00C2FF] mx-auto mb-2" />
              <p className="text-xs font-bold text-white">Upload Passport, National ID, or Distribution Contract</p>
              <p className="text-[10px] text-gray-400 mt-1">Uploaded files are encrypted and visible ONLY to authorized reviewers.</p>
              <input
                type="file"
                accept="image/*,application/pdf"
                id="doc-upload"
                onChange={(e) => {
                  if (e.target.files?.[0]) setDocFile(e.target.files[0]);
                }}
                className="hidden"
              />
              <label htmlFor="doc-upload" className="mt-3 inline-block px-4 py-2 bg-[#0057B8] text-white text-xs font-bold rounded-xl cursor-pointer">
                {docFile ? docFile.name : 'Choose File'}
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Official Social Media / Spotify Link for Verification</label>
              <input
                type="text"
                value={docUrl}
                onChange={(e) => setDocUrl(e.target.value)}
                placeholder="https://instagram.com/your_official_artist_page"
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white text-xs font-bold shadow-lg shadow-[#0057B8]/40 hover:opacity-90"
            >
              Submit Verification Application
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
