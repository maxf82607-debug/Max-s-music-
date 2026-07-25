import React from 'react';
import { X, Trash2, Music2, Play } from 'lucide-react';
import { Track } from '../types';
import { TrackListItem } from './TrackListItem';

interface QueueModalProps {
  queue: Track[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onSelectTrack: (index: number) => void;
  onClearQueue: () => void;
  isLiked: (trackId: string) => boolean;
  onToggleLike: (track: Track, e: React.MouseEvent) => void;
}

export const QueueModal: React.FC<QueueModalProps> = ({
  queue,
  currentIndex,
  isOpen,
  onClose,
  onSelectTrack,
  onClearQueue,
  isLiked,
  onToggleLike
}) => {
  if (!isOpen) return null;

  const currentTrack = queue[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col p-4 sm:p-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#111111] pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#001F54] rounded-lg text-white">
            <Music2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Up Next</h2>
            <p className="text-xs text-[#B3B3B3]">{queue.length} songs in queue</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {queue.length > 0 && (
            <button
              onClick={onClearQueue}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-red-950/40 text-red-400 text-xs font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 text-[#B3B3B3] hover:text-white rounded-full bg-[#111111] hover:bg-[#1a1a1a] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Queue Items */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1 max-w-3xl mx-auto w-full">
        {queue.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-[#B3B3B3] gap-2">
            <p className="text-base font-semibold text-white">Your queue is empty</p>
            <p className="text-xs">Add tracks from Home, Search or Fire Mix!</p>
          </div>
        ) : (
          queue.map((track, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <TrackListItem
                key={`${track.id}-${idx}`}
                track={track}
                index={idx}
                isPlaying={isCurrent}
                isCurrent={isCurrent}
                onPlay={() => onSelectTrack(idx)}
                isLiked={isLiked(track.id)}
                onToggleLike={onToggleLike}
              />
            );
          })
        )}
      </div>
    </div>
  );
};
