import React, { useState } from 'react';
import { 
  Music, 
  Search, 
  Plus, 
  Star, 
  Trash2, 
  ShieldCheck, 
  Play, 
  AlertTriangle,
  X,
  Upload
} from 'lucide-react';
import { AdminSong } from '../types';

interface MusicManagementPageProps {
  songs: AdminSong[];
  onToggleFeature: (songId: string) => void;
  onUpdateLicense: (songId: string, status: any) => void;
  onDeleteSong: (songId: string) => void;
}

export const MusicManagementPage: React.FC<MusicManagementPageProps> = ({
  songs,
  onToggleFeature,
  onUpdateLicense,
  onDeleteSong
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newArtist, setNewArtist] = useState('');
  const [newGenre, setNewGenre] = useState('Afrobeats');
  const [newCover, setNewCover] = useState('');
  const [newStreamUrl, setNewStreamUrl] = useState('');

  const filteredSongs = songs.filter(s =>
    s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.artistName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddSongSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newArtist) return;

    alert(`Song "${newTitle}" registered to Max Fire catalog with license verification.`);
    setShowAddModal(false);
    setNewTitle('');
    setNewArtist('');
    setNewCover('');
    setNewStreamUrl('');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <Music className="w-5 h-5 text-[#00C2FF]" />
            <span>MUSIC CATALOG & CONTENT MANAGEMENT</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Manage audio streams, verify music copyright licensing, and toggle featured homepage tracks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search catalog title, artist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs flex items-center gap-2 shadow-md"
          >
            <Plus className="w-4 h-4" />
            <span>Upload Track</span>
          </button>
        </div>
      </div>

      {/* Catalog Table */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#001F54]/50 text-gray-400 font-semibold uppercase tracking-wider text-[11px] border-b border-[#001F54]">
              <tr>
                <th className="py-3.5 px-4">Track Title</th>
                <th className="py-3.5 px-4">Artist</th>
                <th className="py-3.5 px-4">Genre</th>
                <th className="py-3.5 px-4">Streams</th>
                <th className="py-3.5 px-4">License Status</th>
                <th className="py-3.5 px-4 text-center">Featured</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#001F54]">
              {filteredSongs.map((song) => (
                <tr key={song.songId} className="hover:bg-[#001F54]/20 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={song.coverImage}
                        alt={song.title}
                        className="w-10 h-10 rounded-xl object-cover border border-[#001F54]"
                      />
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          <span>{song.title}</span>
                          {song.isExplicit && (
                            <span className="px-1.5 py-0.5 rounded bg-gray-800 text-gray-400 text-[9px] font-bold">
                              E
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-gray-500 font-mono">Released: {song.releaseDate}</div>
                      </div>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-semibold text-gray-200">
                    {song.artistName}
                  </td>

                  <td className="py-3.5 px-4 font-mono text-gray-400">
                    {song.genre}
                  </td>

                  <td className="py-3.5 px-4 font-mono font-bold text-[#00C2FF]">
                    {song.playCount.toLocaleString()}
                  </td>

                  <td className="py-3.5 px-4">
                    <select
                      value={song.licenseStatus}
                      onChange={(e) => onUpdateLicense(song.songId, e.target.value)}
                      className="bg-[#001F54]/60 text-white border border-[#001F54] rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none"
                    >
                      <option value="authorized" className="bg-[#030712]">Authorized</option>
                      <option value="dmca_pending" className="bg-[#030712]">DMCA Pending</option>
                      <option value="takedown" className="bg-[#030712]">Takedown / Removed</option>
                    </select>
                  </td>

                  <td className="py-3.5 px-4 text-center">
                    <button
                      onClick={() => onToggleFeature(song.songId)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        song.isFeatured ? 'text-[#FFC107] bg-[#FFC107]/20' : 'text-gray-500 hover:text-white'
                      }`}
                      title="Toggle Home Feature"
                    >
                      <Star className="w-4 h-4 fill-current" />
                    </button>
                  </td>

                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => onDeleteSong(song.songId)}
                      className="p-1.5 rounded-lg bg-[#E53935]/20 hover:bg-[#E53935] text-[#E53935] hover:text-white transition-colors"
                      title="Delete Track"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload Song Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form
            onSubmit={handleAddSongSubmit}
            className="bg-[#030712] border border-[#001F54] rounded-2xl w-full max-w-lg p-6 space-y-4 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Upload className="w-5 h-5 text-[#00C2FF]" />
              <span>Register Authorized Song Metadata</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="text-gray-400 mb-1 block">Song Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Higher Place"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Artist Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Max Fire All-Stars"
                  value={newArtist}
                  onChange={(e) => setNewArtist(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-400 mb-1 block">Genre</label>
                  <select
                    value={newGenre}
                    onChange={(e) => setNewGenre(e.target.value)}
                    className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none"
                  >
                    <option value="Afrobeats">Afrobeats</option>
                    <option value="Amapiano">Amapiano</option>
                    <option value="Dancehall">Dancehall</option>
                    <option value="Hip-Hop">Hip-Hop</option>
                    <option value="Gospel">Gospel</option>
                    <option value="Pop">Pop</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-400 mb-1 block">Audio Stream URL</label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newStreamUrl}
                    onChange={(e) => setNewStreamUrl(e.target.value)}
                    className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-gray-400 mb-1 block">Cover Image URL</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={newCover}
                  onChange={(e) => setNewCover(e.target.value)}
                  className="w-full px-3 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="px-4 py-2 rounded-xl bg-gray-800 text-gray-300 hover:text-white text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl bg-[#0057B8] hover:bg-[#00C2FF] text-white text-xs font-bold transition-colors"
              >
                Publish Track
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
