import { Track } from '../types';

export class BufferManager {
  private preloadAudio: HTMLAudioElement | null = null;

  public preloadNextTrack(track: Track | null) {
    if (!track || !track.streamUrl) return;

    try {
      if (!this.preloadAudio) {
        this.preloadAudio = new Audio();
      }
      this.preloadAudio.src = track.streamUrl;
      this.preloadAudio.preload = 'auto';
      this.preloadAudio.load();
    } catch (e) {
      console.warn('Failed to preload next track', e);
    }
  }

  public clearPreload() {
    if (this.preloadAudio) {
      this.preloadAudio.src = '';
      this.preloadAudio = null;
    }
  }
}

export const bufferManager = new BufferManager();
