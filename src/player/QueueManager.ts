import { Track } from '../types';

export class QueueManager {
  private queue: Track[] = [];
  private originalQueue: Track[] = [];
  private currentIndex: number = -1;

  constructor() {
    this.loadQueue();
  }

  private loadQueue() {
    try {
      const savedQueue = localStorage.getItem('maxfire_queue');
      const savedIndex = localStorage.getItem('maxfire_queue_index');
      if (savedQueue) {
        this.queue = JSON.parse(savedQueue);
        this.originalQueue = [...this.queue];
      }
      if (savedIndex) {
        this.currentIndex = parseInt(savedIndex, 10);
      }
    } catch (e) {
      this.queue = [];
      this.originalQueue = [];
      this.currentIndex = -1;
    }
  }

  private saveQueue() {
    try {
      localStorage.setItem('maxfire_queue', JSON.stringify(this.queue));
      localStorage.setItem('maxfire_queue_index', this.currentIndex.toString());
    } catch (e) {
      console.warn('Failed to save queue to storage', e);
    }
  }

  public setQueue(tracks: Track[], startIndex: number = 0) {
    this.queue = [...tracks];
    this.originalQueue = [...tracks];
    this.currentIndex = Math.max(0, Math.min(startIndex, tracks.length - 1));
    this.saveQueue();
  }

  public getQueue(): Track[] {
    return [...this.queue];
  }

  public getCurrentIndex(): number {
    return this.currentIndex;
  }

  public getCurrentTrack(): Track | null {
    if (this.currentIndex >= 0 && this.currentIndex < this.queue.length) {
      return this.queue[this.currentIndex];
    }
    return null;
  }

  public addTrack(track: Track, playNext: boolean = false) {
    if (playNext && this.currentIndex >= 0) {
      this.queue.splice(this.currentIndex + 1, 0, track);
      this.originalQueue.splice(this.currentIndex + 1, 0, track);
    } else {
      this.queue.push(track);
      this.originalQueue.push(track);
      if (this.currentIndex === -1) {
        this.currentIndex = 0;
      }
    }
    this.saveQueue();
  }

  public removeTrack(index: number) {
    if (index < 0 || index >= this.queue.length) return;
    this.queue.splice(index, 1);
    this.originalQueue.splice(index, 1);
    if (index < this.currentIndex) {
      this.currentIndex--;
    } else if (this.currentIndex >= this.queue.length) {
      this.currentIndex = this.queue.length - 1;
    }
    this.saveQueue();
  }

  public reorderQueue(fromIndex: number, toIndex: number) {
    if (
      fromIndex < 0 ||
      fromIndex >= this.queue.length ||
      toIndex < 0 ||
      toIndex >= this.queue.length
    ) {
      return;
    }

    const currentTrack = this.getCurrentTrack();
    const [moved] = this.queue.splice(fromIndex, 1);
    this.queue.splice(toIndex, 0, moved);

    if (currentTrack) {
      this.currentIndex = this.queue.findIndex((t) => t.id === currentTrack.id);
    }
    this.saveQueue();
  }

  public clearQueue() {
    this.queue = [];
    this.originalQueue = [];
    this.currentIndex = -1;
    this.saveQueue();
  }

  public getNextTrack(repeatMode: 'none' | 'all' | 'one'): Track | null {
    if (this.queue.length === 0) return null;

    if (repeatMode === 'one' && this.currentIndex >= 0) {
      return this.queue[this.currentIndex];
    }

    if (this.currentIndex + 1 < this.queue.length) {
      this.currentIndex++;
      this.saveQueue();
      return this.queue[this.currentIndex];
    } else if (repeatMode === 'all') {
      this.currentIndex = 0;
      this.saveQueue();
      return this.queue[0];
    }

    return null;
  }

  public getPrevTrack(): Track | null {
    if (this.queue.length === 0) return null;

    if (this.currentIndex - 1 >= 0) {
      this.currentIndex--;
      this.saveQueue();
      return this.queue[this.currentIndex];
    } else {
      this.currentIndex = this.queue.length - 1;
      this.saveQueue();
      return this.queue[this.currentIndex];
    }
  }

  public toggleShuffle(enableShuffle: boolean) {
    if (this.queue.length <= 1) return;

    const currentTrack = this.getCurrentTrack();

    if (enableShuffle) {
      // Smart shuffle: keep current track first, shuffle remainder
      const remaining = this.queue.filter((_, idx) => idx !== this.currentIndex);
      // Fisher-Yates shuffle
      for (let i = remaining.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [remaining[i], remaining[j]] = [remaining[j], remaining[i]];
      }
      this.queue = currentTrack ? [currentTrack, ...remaining] : remaining;
      this.currentIndex = 0;
    } else {
      // Restore original queue order
      this.queue = [...this.originalQueue];
      if (currentTrack) {
        const idx = this.queue.findIndex((t) => t.id === currentTrack.id);
        this.currentIndex = idx >= 0 ? idx : 0;
      }
    }
    this.saveQueue();
  }
}

export const queueManager = new QueueManager();
