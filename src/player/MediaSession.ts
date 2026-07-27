import { Track } from '../types';

export class MediaSession {
  public update(
    track: Track | null,
    isPlaying: boolean,
    handlers: {
      onPlay?: () => void;
      onPause?: () => void;
      onNext?: () => void;
      onPrev?: () => void;
      onSeek?: (time: number) => void;
    }
  ) {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return;
    }

    if (!track) {
      navigator.mediaSession.playbackState = 'none';
      return;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist || 'Unknown Artist',
      album: track.genre || 'Max Fire Music',
      artwork: [
        {
          src: track.artwork || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
          sizes: '512x512',
          type: 'image/jpeg'
        }
      ]
    });

    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';

    const actionMap: Array<[MediaSessionAction, (() => void) | undefined]> = [
      ['play', handlers.onPlay],
      ['pause', handlers.onPause],
      ['nexttrack', handlers.onNext],
      ['previoustrack', handlers.onPrev]
    ];

    actionMap.forEach(([action, handler]) => {
      try {
        if (handler) {
          navigator.mediaSession.setActionHandler(action, handler);
        } else {
          navigator.mediaSession.setActionHandler(action, null);
        }
      } catch (e) {
        // Action unsupported
      }
    });

    try {
      if (handlers.onSeek) {
        navigator.mediaSession.setActionHandler('seekto', (details) => {
          if (details.seekTime !== undefined && handlers.onSeek) {
            handlers.onSeek(details.seekTime);
          }
        });
      }
    } catch (e) {
      // Seek action unsupported
    }
  }
}

export const mediaSession = new MediaSession();
