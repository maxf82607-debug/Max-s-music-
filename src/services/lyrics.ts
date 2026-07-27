import { LyricsData } from '../types';

export interface SyncedLine {
  time: number; // seconds
  text: string;
}

export function parseSyncedLyrics(syncedLyricsStr: string): SyncedLine[] {
  if (!syncedLyricsStr) return [];
  const lines = syncedLyricsStr.split('\n');
  const result: SyncedLine[] = [];

  const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

  lines.forEach((line) => {
    const match = line.match(timeRegex);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const millis = parseInt(match[3].padEnd(3, '0'), 10);
      const totalSeconds = minutes * 60 + seconds + millis / 1000;
      const text = line.replace(timeRegex, '').trim();
      if (text) {
        result.push({ time: totalSeconds, text });
      }
    }
  });

  return result.sort((a, b) => a.time - b.time);
}

export async function fetchLyrics(trackTitle: string, artistName: string): Promise<LyricsData | null> {
  if (!trackTitle) return null;

  // Clean title (remove featuring, remix info in brackets for better LRCLIB matching)
  const cleanTitle = trackTitle.replace(/\s*[\(\[].*?[\)\]]\s*/g, '').trim();
  const cleanArtist = artistName.replace(/\s*[\(\[].*?[\)\]]\s*/g, '').trim();

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4000);

    const url = `https://lrclib.net/api/get?track_name=${encodeURIComponent(cleanTitle)}&artist_name=${encodeURIComponent(cleanArtist)}`;
    const res = await fetch(url, { signal: controller.signal }).catch(() => null);
    clearTimeout(timeoutId);

    if (res && res.ok) {
      const data = await res.json().catch(() => null);
      if (data && (data.plainLyrics || data.syncedLyrics)) {
        return {
          plainLyrics: data.plainLyrics,
          syncedLyrics: data.syncedLyrics,
          trackName: data.trackName || trackTitle,
          artistName: data.artistName || artistName
        };
      }
    }

    // Fallback search
    const searchController = new AbortController();
    const searchTimeoutId = setTimeout(() => searchController.abort(), 4000);
    const searchUrl = `https://lrclib.net/api/search?q=${encodeURIComponent(cleanTitle + ' ' + cleanArtist)}`;
    const searchRes = await fetch(searchUrl, { signal: searchController.signal }).catch(() => null);
    clearTimeout(searchTimeoutId);

    if (searchRes && searchRes.ok) {
      const results = await searchRes.json().catch(() => null);
      if (Array.isArray(results) && results.length > 0) {
        const best = results[0];
        if (best.plainLyrics || best.syncedLyrics) {
          return {
            plainLyrics: best.plainLyrics,
            syncedLyrics: best.syncedLyrics,
            trackName: best.trackName || trackTitle,
            artistName: best.artistName || artistName
          };
        }
      }
    }

    return null;
  } catch (_err) {
    // Graceful fallback when LRCLIB service is unreachable
    return null;
  }
}
