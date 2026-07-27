import { Track } from '../types';

export interface DownloadTask {
  track: Track;
  progress: number; // 0 - 100
  status: 'pending' | 'downloading' | 'completed' | 'error';
  error?: string;
  fileBlobUrl?: string;
}

export type DownloadsListener = (tasks: Record<string, DownloadTask>) => void;

export class DownloadsManager {
  private tasks: Record<string, DownloadTask> = {};
  private listeners: Set<DownloadsListener> = new Set();
  private wifiOnly: boolean = false;

  constructor() {
    this.loadSettings();
  }

  private loadSettings() {
    try {
      const savedWifiOnly = localStorage.getItem('maxfire_download_wifi_only');
      if (savedWifiOnly !== null) {
        this.wifiOnly = savedWifiOnly === 'true';
      }
    } catch (e) {
      this.wifiOnly = false;
    }
  }

  public setWifiOnly(wifiOnly: boolean) {
    this.wifiOnly = wifiOnly;
    try {
      localStorage.setItem('maxfire_download_wifi_only', wifiOnly.toString());
    } catch (e) {
      console.warn('Failed to save wifi-only download setting', e);
    }
  }

  public getWifiOnly(): boolean {
    return this.wifiOnly;
  }

  public getTasks(): Record<string, DownloadTask> {
    return { ...this.tasks };
  }

  public subscribe(listener: DownloadsListener): () => void {
    this.listeners.add(listener);
    listener(this.getTasks());
    return () => this.listeners.delete(listener);
  }

  private notify() {
    const current = this.getTasks();
    this.listeners.forEach((listener) => listener(current));
  }

  public async downloadTrack(track: Track): Promise<boolean> {
    if (!track.streamUrl) return false;

    this.tasks[track.id] = {
      track,
      progress: 0,
      status: 'downloading'
    };
    this.notify();

    try {
      const response = await fetch(track.streamUrl);
      if (!response.ok) throw new Error(`HTTP Error ${response.status}`);

      const reader = response.body?.getReader();
      const contentLength = +(response.headers.get('Content-Length') || 0);

      let receivedLength = 0;
      const chunks: Uint8Array[] = [];

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          receivedLength += value.length;

          if (contentLength > 0) {
            const progress = Math.min(100, Math.round((receivedLength / contentLength) * 100));
            this.tasks[track.id].progress = progress;
            this.notify();
          }
        }
      }

      const blob = new Blob(chunks, { type: 'audio/mpeg' });
      const blobUrl = URL.createObjectURL(blob);

      this.tasks[track.id] = {
        track,
        progress: 100,
        status: 'completed',
        fileBlobUrl: blobUrl
      };
      this.notify();
      return true;
    } catch (e: any) {
      this.tasks[track.id] = {
        track,
        progress: 0,
        status: 'error',
        error: e.message || 'Download failed'
      };
      this.notify();
      return false;
    }
  }

  public removeDownload(trackId: string) {
    if (this.tasks[trackId]?.fileBlobUrl) {
      URL.revokeObjectURL(this.tasks[trackId].fileBlobUrl!);
    }
    delete this.tasks[trackId];
    this.notify();
  }
}

export const downloadsManager = new DownloadsManager();
