import { LyricsData } from '../types';

export interface SyncedLine {
  time: number; // in seconds
  text: string;
}

export class LyricsManager {
  public parseSyncedLyrics(syncedLyrics: string): SyncedLine[] {
    if (!syncedLyrics) return [];

    const lines = syncedLyrics.split('\n');
    const result: SyncedLine[] = [];
    const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

    lines.forEach((line) => {
      const match = timeRegex.exec(line);
      if (match) {
        const minutes = parseInt(match[1], 10);
        const seconds = parseInt(match[2], 10);
        const ms = parseInt(match[3], 10);
        const timeInSeconds = minutes * 60 + seconds + (ms > 99 ? ms / 1000 : ms / 100);
        const text = line.replace(timeRegex, '').trim();
        result.push({ time: timeInSeconds, text });
      }
    });

    return result.sort((a, b) => a.time - b.time);
  }

  public getActiveLyricIndex(syncedLines: SyncedLine[], currentTime: number): number {
    if (!syncedLines || syncedLines.length === 0) return -1;

    for (let i = syncedLines.length - 1; i >= 0; i--) {
      if (currentTime >= syncedLines[i].time) {
        return i;
      }
    }
    return 0;
  }
}

export const lyricsManager = new LyricsManager();
