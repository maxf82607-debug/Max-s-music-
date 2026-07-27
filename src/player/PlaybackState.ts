import { Track, RepeatMode } from '../types';

export type AudioQuality = 'low' | 'standard' | 'high' | 'lossless';

export interface PlaybackState {
  currentTrack: Track | null;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  playbackSpeed: number; // 0.5, 0.75, 1, 1.25, 1.5, 2
  repeatMode: RepeatMode;
  isShuffle: boolean;
  audioQuality: AudioQuality;
  crossfadeSeconds: number; // 0, 2, 5, 10
  gaplessEnabled: boolean;
  error: string | null;
}

export type PlaybackListener = (state: PlaybackState) => void;

class PlaybackStateManager {
  private state: PlaybackState = {
    currentTrack: null,
    isPlaying: false,
    isBuffering: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    playbackSpeed: 1,
    repeatMode: 'none',
    isShuffle: false,
    audioQuality: 'high',
    crossfadeSeconds: 0,
    gaplessEnabled: true,
    error: null,
  };

  private listeners: Set<PlaybackListener> = new Set();

  constructor() {
    this.loadState();
  }

  private loadState() {
    try {
      const savedVolume = localStorage.getItem('maxfire_volume');
      const savedRepeat = localStorage.getItem('maxfire_repeat_mode');
      const savedShuffle = localStorage.getItem('maxfire_shuffle');
      const savedSpeed = localStorage.getItem('maxfire_speed');
      const savedQuality = localStorage.getItem('maxfire_quality');
      const savedCrossfade = localStorage.getItem('maxfire_crossfade');

      if (savedVolume !== null) this.state.volume = parseFloat(savedVolume);
      if (savedRepeat !== null) this.state.repeatMode = savedRepeat as RepeatMode;
      if (savedShuffle !== null) this.state.isShuffle = savedShuffle === 'true';
      if (savedSpeed !== null) this.state.playbackSpeed = parseFloat(savedSpeed);
      if (savedQuality !== null) this.state.audioQuality = savedQuality as AudioQuality;
      if (savedCrossfade !== null) this.state.crossfadeSeconds = parseInt(savedCrossfade, 10);
    } catch (e) {
      console.warn('Failed to load playback state from storage', e);
    }
  }

  public getState(): PlaybackState {
    return { ...this.state };
  }

  public setState(partial: Partial<PlaybackState>) {
    this.state = { ...this.state, ...partial };
    this.notify();

    // Persist settings
    try {
      if (partial.volume !== undefined) localStorage.setItem('maxfire_volume', this.state.volume.toString());
      if (partial.repeatMode !== undefined) localStorage.setItem('maxfire_repeat_mode', this.state.repeatMode);
      if (partial.isShuffle !== undefined) localStorage.setItem('maxfire_shuffle', this.state.isShuffle.toString());
      if (partial.playbackSpeed !== undefined) localStorage.setItem('maxfire_speed', this.state.playbackSpeed.toString());
      if (partial.audioQuality !== undefined) localStorage.setItem('maxfire_quality', this.state.audioQuality);
      if (partial.crossfadeSeconds !== undefined) localStorage.setItem('maxfire_crossfade', this.state.crossfadeSeconds.toString());
    } catch (e) {
      console.warn('Failed to persist playback state', e);
    }
  }

  public subscribe(listener: PlaybackListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    const currentState = this.getState();
    this.listeners.forEach((listener) => listener(currentState));
  }
}

export const playbackStateManager = new PlaybackStateManager();
