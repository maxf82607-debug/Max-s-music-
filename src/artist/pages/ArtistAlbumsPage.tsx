import React, { useState } from 'react';
import { 
  Disc, 
  Plus, 
  Trash2, 
  Edit3, 
  Calendar, 
  Music, 
  CheckCircle2, 
  Clock, 
  X,
  Sparkles
} from 'lucide-react';
import { CreatorAlbum, CreatorSong, ArtistTab } from '../types';

interface ArtistAlbumsPageProps {
  albums: CreatorAlbum[];
  songs: CreatorSong[];
  onAddAlbum: (album: Omit<CreatorAlbum, 'id' | 'tracksCount'>) => void;
  onNavigate: (tab: ArtistTab) => void;
}

export const ArtistAlbumsPage: React.FC<ArtistAlbumsPageProps> = ({
  albums,
  songs,
  onAddAlbum,
  onNavigate
}) => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'Album' | 'EP' | 'Single'>('Album');
  const [genre, setGenre] = useState('Afrobeats');
  const [releaseDate, setReleaseDate] = useState('2026-08-15');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80');

  const handleCreateAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddAlbum({
      title: title.trim(),
      type,
      genre,
      releaseDate,
      status: 'published',
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
      tracks: []
    });

    setShowCreateModal(false);
    setTitle('');
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Disc className="w-5 h-5 text-[#FFC107]" /> Albums, EPs & Projects
          </h1>
          <p className="text-xs text-gray-400">Organize your single releases into full studio albums or EPs.</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-[#0057B8] hover:bg-[#00C2FF] text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Project</span>
        </button>
      </div>

      {/* Album Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {albums.map((album) => (
          <div key={album.id} className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-xl hover:border-[#00C2FF]/50 transition-all flex flex-col justify-between">
            <div className="relative h-48">
              <img src={album.coverImage} alt={album.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
              <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold rounded-full bg-[#0057B8] text-white shadow-md">
                {album.type}
              </span>
            </div>

            <div className="p-5 space-y-3 flex-1">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-base font-bold text-white line-clamp-1">{album.title}</h2>
                  <p className="text-xs text-gray-400">{album.genre} • {album.tracksCount} tracks</p>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  {album.status}
                </span>
              </div>

              <div className="text-xs text-gray-400 flex items-center gap-2 pt-2 border-t border-[#001F54]">
                <Calendar className="w-3.5 h-3.5 text-[#FFC107]" />
                <span>Released: {album.releaseDate}</span>
              </div>
            </div>

            <div className="p-4 bg-[#001F54]/20 border-t border-[#001F54] flex gap-2">
              <button 
                onClick={() => onNavigate('upload')}
                className="flex-1 py-2 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white text-xs font-bold transition-colors"
              >
                + Add Songs
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Creating New Album */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#030712] border border-[#001F54] rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex justify-between items-center border-b border-[#001F54] pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Disc className="w-5 h-5 text-[#FFC107]" /> Create New Album/EP
              </h2>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAlbum} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Project Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Afro Future Era"
                  required
                  className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Format Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as 'Album' | 'EP' | 'Single')}
                    className="w-full bg-[#030712] border border-[#001F54] rounded-xl px-3 py-2 text-xs text-white"
                  >
                    <option value="Album">Full Album</option>
                    <option value="EP">EP (Extended Play)</option>
                    <option value="Single">Single Bundle</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Genre</label>
                  <input
                    type="text"
                    value={genre}
                    onChange={(e) => setGenre(e.target.value)}
                    className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={coverImage}
                  onChange={(e) => setCoverImage(e.target.value)}
                  className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Release Date</label>
                <input
                  type="date"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0057B8] hover:bg-[#00C2FF] text-white text-xs font-bold"
                >
                  Create Album
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
