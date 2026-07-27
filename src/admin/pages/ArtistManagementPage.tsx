import React, { useState } from 'react';
import { Mic2, CheckCircle2, XCircle, AlertCircle, Search, Radio, Music } from 'lucide-react';
import { AdminArtist } from '../types';

interface ArtistManagementPageProps {
  artists: AdminArtist[];
  onUpdateStatus: (artistId: string, status: 'approved' | 'rejected' | 'suspended', verified?: boolean) => void;
}

export const ArtistManagementPage: React.FC<ArtistManagementPageProps> = ({
  artists,
  onUpdateStatus
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const pendingArtists = artists.filter(a => a.status === 'pending');

  const filteredArtists = artists.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.genres.some(g => g.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <Mic2 className="w-5 h-5 text-[#FFC107]" />
            <span>ARTIST DIRECTORY & VERIFICATION QUEUE</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Approve artist badge applications, manage artist profiles, and monitor monthly streams.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search artists or genres..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#00C2FF]"
          />
        </div>
      </div>

      {/* Verification Queue Section if any pending */}
      {pendingArtists.length > 0 && (
        <div className="bg-[#030712] border border-[#FFC107]/40 rounded-2xl p-5 space-y-4">
          <h3 className="text-sm font-bold text-[#FFC107] uppercase tracking-wider flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            <span>Pending Artist Verification Requests ({pendingArtists.length})</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingArtists.map((artist) => (
              <div
                key={artist.artistId}
                className="bg-[#001F54]/30 border border-[#001F54] p-4 rounded-xl flex items-center justify-between gap-4 text-xs"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={artist.photo}
                    alt={artist.name}
                    className="w-12 h-12 rounded-xl object-cover border border-[#001F54]"
                  />
                  <div>
                    <h4 className="font-bold text-white text-sm">{artist.name}</h4>
                    <p className="text-gray-400 text-[11px]">{artist.genres.join(', ')}</p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Applied: {artist.createdAt}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onUpdateStatus(artist.artistId, 'approved', true)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition-colors flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    onClick={() => onUpdateStatus(artist.artistId, 'rejected', false)}
                    className="px-3 py-1.5 rounded-lg bg-[#E53935] hover:bg-[#B71C1C] text-white font-bold transition-colors flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Verified & Registered Artists List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredArtists.map((art) => (
          <div
            key={art.artistId}
            className="bg-[#030712] border border-[#001F54] hover:border-[#00C2FF]/40 rounded-2xl p-4 space-y-3 relative transition-all"
          >
            <div className="flex items-center gap-3">
              <img
                src={art.photo}
                alt={art.name}
                className="w-14 h-14 rounded-2xl object-cover border border-[#001F54] shadow-md"
              />
              <div>
                <div className="flex items-center gap-1">
                  <h3 className="font-bold text-white text-base">{art.name}</h3>
                  {art.verified && <CheckCircle2 className="w-4 h-4 text-[#00C2FF] fill-[#00C2FF]/20" />}
                </div>
                <p className="text-xs text-gray-400 font-mono">{art.genres.join(' • ')}</p>
                <span className={`inline-block mt-1 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase ${
                  art.status === 'approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-[#FFC107]/20 text-[#FFC107]'
                }`}>
                  {art.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px] bg-[#001F54]/30 p-2.5 rounded-xl border border-[#001F54]">
              <div>
                <span className="text-gray-400">Monthly Listeners</span>
                <div className="font-bold text-white font-mono">{art.monthlyListeners.toLocaleString()}</div>
              </div>
              <div>
                <span className="text-gray-400">Followers</span>
                <div className="font-bold text-[#FFC107] font-mono">{art.followers.toLocaleString()}</div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1 border-t border-[#001F54]">
              <span className="text-gray-400 flex items-center gap-1">
                <Music className="w-3.5 h-3.5 text-[#00C2FF]" />
                {art.songsCount} songs
              </span>

              <div className="flex items-center gap-2">
                {art.status === 'approved' ? (
                  <button
                    onClick={() => onUpdateStatus(art.artistId, 'suspended', false)}
                    className="px-2.5 py-1 rounded-lg bg-[#E53935]/20 hover:bg-[#E53935] text-[#E53935] hover:text-white font-semibold transition-colors"
                  >
                    Suspend
                  </button>
                ) : (
                  <button
                    onClick={() => onUpdateStatus(art.artistId, 'approved', true)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-semibold transition-colors"
                  >
                    Approve
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
