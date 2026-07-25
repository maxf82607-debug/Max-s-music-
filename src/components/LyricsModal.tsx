import React, { useEffect, useState, useRef } from 'react';
import { X, Mic2, RefreshCw } from 'lucide-react';
import { Track } from '../types';
import { fetchLyrics, parseSyncedLyrics, SyncedLine } from '../services/lyrics';

interface LyricsModalProps {
  track: Track | null;
  currentTime: number;
  isOpen: boolean;
  onClose: () => void;
}

export const LyricsModal: React.FC<LyricsModalProps> = ({
  track,
  currentTime,
  isOpen,
  onClose,
}) => {
  const [loading, setLoading] = useState(false);
  const [plainLyrics, setPlainLyrics] = useState<string | null>(null);
  const [syncedLines, setSyncedLines] = useState<SyncedLine[]>([]);
  const [activeLineIndex, setActiveLineIndex] = useState<number>(-1);
  const activeRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    if (!track || !isOpen) return;

    let mounted = true;
    setLoading(true);
    setPlainLyrics(null);
    setSyncedLines([]);

    fetchLyrics(track.title, track.artist).then((data) => {
      if (!mounted) return;
      setLoading(false);
      if (data) {
        if (data.syncedLyrics) {
          const parsed = parseSyncedLyrics(data.syncedLyrics);
          setSyncedLines(parsed);
        }
        setPlainLyrics(data.plainLyrics || null);
      }
    }).catch(() => {
      if (mounted) setLoading(false);
    });

    return () => {
      mounted = false;
    };
  }, [track?.id, isOpen]);

  // Sync active line index
  useEffect(() => {
    if (syncedLines.length === 0) return;
    let index = -1;
    for (let i = 0; i < syncedLines.length; i++) {
      if (currentTime >= syncedLines[i].time) {
        index = i;
      } else {
        break;
      }
    }
    setActiveLineIndex(index);
  }, [currentTime, syncedLines]);

  // Auto scroll to active synced line
  useEffect(() => {
    if (activeRef.current) {
      activeRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeLineIndex]);

  if (!isOpen || !track) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#111111] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#001F54] rounded-lg text-white">
            <Mic2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white leading-tight">{track.title}</h2>
            <p className="text-xs text-[#B3B3B3]">{track.artist}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 text-[#B3B3B3] hover:text-white rounded-full bg-[#111111] hover:bg-[#1a1a1a] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-2 py-4 space-y-4 hide-scrollbar max-w-2xl mx-auto w-full text-center">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 gap-3 text-[#B3B3B3]">
            <RefreshCw className="w-8 h-8 animate-spin text-[#001F54]" />
            <p className="text-sm">Fetching lyrics from LRCLIB...</p>
          </div>
        ) : syncedLines.length > 0 ? (
          <div className="space-y-6 py-12">
            {syncedLines.map((line, idx) => {
              const isActive = idx === activeLineIndex;
              return (
                <p
                  key={idx}
                  ref={isActive ? activeRef : null}
                  className={`transition-all duration-300 font-medium ${
                    isActive
                      ? 'text-2xl sm:text-3xl text-white font-bold scale-105 drop-shadow-[0_0_12px_rgba(0,87,184,0.8)]'
                      : 'text-lg sm:text-xl text-[#B3B3B3]/40 hover:text-[#B3B3B3]'
                  }`}
                >
                  {line.text}
                </p>
              );
            })}
          </div>
        ) : plainLyrics ? (
          <div className="whitespace-pre-line text-base sm:text-lg text-[#B3B3B3] leading-relaxed py-6 font-sans">
            {plainLyrics}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-64 text-[#B3B3B3] gap-2">
            <p className="text-base font-semibold text-white">No lyrics found for this track</p>
            <p className="text-xs">Lyrics provided by LRCLIB catalog</p>
          </div>
        )}
      </div>
    </div>
  );
};
