import React, { useState } from 'react';
import { 
  Upload, 
  Music, 
  ShieldCheck, 
  Calendar, 
  Clock, 
  AlertCircle, 
  CheckCircle2, 
  Image as ImageIcon,
  FileAudio
} from 'lucide-react';
import { CreatorSong, CreatorAlbum, ArtistTab } from '../types';

interface ArtistUploadPageProps {
  albums: CreatorAlbum[];
  onAddSong: (song: Omit<CreatorSong, 'id' | 'playCount' | 'likesCount'>) => void;
  onNavigate: (tab: ArtistTab) => void;
}

export const ArtistUploadPage: React.FC<ArtistUploadPageProps> = ({
  albums,
  onAddSong,
  onNavigate
}) => {
  const [title, setTitle] = useState('');
  const [albumId, setAlbumId] = useState('');
  const [genre, setGenre] = useState('Afrobeats');
  const [durationSec, setDurationSec] = useState('210');
  const [releaseMode, setReleaseMode] = useState<'published' | 'scheduled' | 'draft'>('published');
  const [scheduledDate, setScheduledDate] = useState('2026-08-01');
  const [coverImage, setCoverImage] = useState('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  const [audioUrl, setAudioUrl] = useState('https://stream.audius.co/stream/demo-track');
  const [lyrics, setLyrics] = useState('');
  const [isExplicit, setIsExplicit] = useState(false);
  const [contributors, setContributors] = useState('');
  const [copyrightConfirmed, setCopyrightConfirmed] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Song title is required.');
      return;
    }

    if (!copyrightConfirmed) {
      setErrorMsg('You MUST confirm that you own or are authorized to distribute this music.');
      return;
    }

    const selectedAlbum = albums.find(a => a.id === albumId);

    onAddSong({
      title: title.trim(),
      albumId: selectedAlbum?.id,
      albumTitle: selectedAlbum?.title,
      genre,
      duration: parseInt(durationSec, 10) || 180,
      releaseDate: releaseMode === 'scheduled' ? scheduledDate : new Date().toISOString().substring(0, 10),
      status: releaseMode,
      scheduledTime: releaseMode === 'scheduled' ? `${scheduledDate} 00:00 UTC` : undefined,
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
      audioUrl: audioUrl || 'https://stream.audius.co/stream/demo-track',
      lyrics: lyrics.trim() || undefined,
      isExplicit,
      copyrightConfirmed: true,
      contributors: contributors.trim() || undefined
    });

    setSuccessMsg(true);
    setTimeout(() => {
      onNavigate('overview');
    }, 1500);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between border-b border-[#001F54] pb-4">
        <div>
          <h1 className="text-xl font-bold text-white flex items-center gap-2">
            <Upload className="w-5 h-5 text-[#00C2FF]" /> Upload Authorized Track
          </h1>
          <p className="text-xs text-gray-400">Publish high-quality audio directly to Max Fire Music listeners.</p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          <span>Song successfully saved! Redirecting to dashboard...</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-sm flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Audio File Selection */}
        <div className="p-6 rounded-2xl bg-[#030712] border-2 border-dashed border-[#0057B8]/50 hover:border-[#00C2FF] transition-colors text-center cursor-pointer">
          <FileAudio className="w-10 h-10 text-[#00C2FF] mx-auto mb-2 animate-bounce" />
          <p className="text-sm font-bold text-white">Drag & drop your WAV / MP3 track here</p>
          <p className="text-xs text-gray-400 mt-1">24-bit 48kHz WAV recommended for optimal streaming audio</p>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                setAudioFile(e.target.files[0]);
                setAudioUrl(URL.createObjectURL(e.target.files[0]));
              }
            }}
            className="hidden"
            id="audio-file-input"
          />
          <label htmlFor="audio-file-input" className="mt-3 inline-block px-4 py-2 bg-[#001F54] hover:bg-[#0057B8] text-white text-xs font-bold rounded-xl cursor-pointer">
            {audioFile ? audioFile.name : 'Select Audio File'}
          </label>
        </div>

        {/* Track Metadata */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#00C2FF] uppercase tracking-wider">Track Metadata</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Song Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Lagos Sunset Vibration"
                required
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Primary Genre</label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full bg-[#030712] border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              >
                <option value="Afrobeats">Afrobeats</option>
                <option value="Afro-Fusion">Afro-Fusion</option>
                <option value="Amapiano">Amapiano</option>
                <option value="Highlife">Highlife</option>
                <option value="Reggae/Dancehall">Reggae / Dancehall</option>
                <option value="Hip Hop">Hip Hop</option>
                <option value="R&B">R&B</option>
                <option value="Electronic/DJ">Electronic / DJ</option>
                <option value="Podcast">Podcast</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Album / EP (Optional)</label>
              <select
                value={albumId}
                onChange={(e) => setAlbumId(e.target.value)}
                className="w-full bg-[#030712] border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              >
                <option value="">Standalone Single</option>
                {albums.map(a => (
                  <option key={a.id} value={a.id}>{a.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Duration (Seconds)</label>
              <input
                type="number"
                value={durationSec}
                onChange={(e) => setDurationSec(e.target.value)}
                className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Cover Art Image URL</label>
            <input
              type="text"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Featured Artists & Producers</label>
            <input
              type="text"
              value={contributors}
              onChange={(e) => setContributors(e.target.value)}
              placeholder="e.g. Feat. DJ Blaze, Prod. Max Fire Beats"
              className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Song Lyrics (Optional)</label>
            <textarea
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              rows={3}
              placeholder="Paste song lyrics here..."
              className="w-full bg-[#001F54]/30 border border-[#001F54] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              type="checkbox"
              id="explicit-check"
              checked={isExplicit}
              onChange={(e) => setIsExplicit(e.target.checked)}
              className="w-4 h-4 rounded accent-[#00C2FF]"
            />
            <label htmlFor="explicit-check" className="text-xs font-semibold text-gray-300">
              Contains Explicit Content ([E] Badge)
            </label>
          </div>
        </div>

        {/* Release Scheduler Mode */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-6 space-y-4">
          <h2 className="text-sm font-bold text-[#FFC107] uppercase tracking-wider">Release Scheduler</h2>

          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setReleaseMode('published')}
              className={`p-3 rounded-xl border text-center transition-all ${
                releaseMode === 'published'
                  ? 'bg-[#0057B8] border-[#00C2FF] text-white font-bold'
                  : 'bg-[#001F54]/20 border-[#001F54] text-gray-400'
              }`}
            >
              <Clock className="w-5 h-5 mx-auto mb-1 text-[#00C2FF]" />
              <span className="text-xs block">Immediate Drop</span>
            </button>

            <button
              type="button"
              onClick={() => setReleaseMode('scheduled')}
              className={`p-3 rounded-xl border text-center transition-all ${
                releaseMode === 'scheduled'
                  ? 'bg-[#0057B8] border-[#00C2FF] text-white font-bold'
                  : 'bg-[#001F54]/20 border-[#001F54] text-gray-400'
              }`}
            >
              <Calendar className="w-5 h-5 mx-auto mb-1 text-[#FFC107]" />
              <span className="text-xs block">Schedule Release</span>
            </button>

            <button
              type="button"
              onClick={() => setReleaseMode('draft')}
              className={`p-3 rounded-xl border text-center transition-all ${
                releaseMode === 'draft'
                  ? 'bg-[#0057B8] border-[#00C2FF] text-white font-bold'
                  : 'bg-[#001F54]/20 border-[#001F54] text-gray-400'
              }`}
            >
              <Music className="w-5 h-5 mx-auto mb-1 text-gray-400" />
              <span className="text-xs block">Draft Mode</span>
            </button>
          </div>

          {releaseMode === 'scheduled' && (
            <div className="pt-2">
              <label className="block text-xs font-semibold text-gray-300 mb-1">Target Release Date</label>
              <input
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="bg-[#001F54]/30 border border-[#001F54] rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-[#00C2FF]"
              />
            </div>
          )}
        </div>

        {/* Mandatory Copyright Protection Checkbox */}
        <div className="bg-gradient-to-r from-[#001F54] to-[#030712] border border-[#00C2FF]/40 rounded-2xl p-6 space-y-3 shadow-lg">
          <div className="flex items-center gap-2 text-[#00C2FF] font-bold text-sm">
            <ShieldCheck className="w-5 h-5" /> Copyright & Rights Authorization
          </div>
          <p className="text-xs text-gray-300">
            Max Fire Music maintains strict digital rights protection. Only upload music that you created, own, or hold authorized distribution rights for.
          </p>

          <div className="flex items-start gap-3 pt-2">
            <input
              type="checkbox"
              id="copyright-check"
              checked={copyrightConfirmed}
              onChange={(e) => setCopyrightConfirmed(e.target.checked)}
              className="w-5 h-5 mt-0.5 rounded accent-[#00C2FF] cursor-pointer"
            />
            <label htmlFor="copyright-check" className="text-xs text-gray-200 font-semibold cursor-pointer select-none">
              I certify under penalty of account termination that I hold all necessary rights and copyrights to distribute this audio recording on Max Fire Music.
            </label>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="px-5 py-2.5 rounded-xl border border-[#001F54] text-gray-300 text-xs font-bold hover:bg-[#001F54]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] text-white text-xs font-bold shadow-lg shadow-[#0057B8]/40 hover:opacity-90"
          >
            Publish Track
          </button>
        </div>
      </form>
    </div>
  );
};
