import { Track } from '../types';

const AUDIUS_DISCOVERY_NODES = [
  'https://api.audius.co',
  'https://discoveryprovider.audius.co',
  'https://audius-discovery-1.cultur3.com',
  'https://audius-dp.roslyn.cloud',
  'https://discoveryprovider2.audius.co',
  'https://audius-discovery-3.cultur3.com',
  'https://dn1.audius.co',
  'https://dn2.audius.co'
];

const APP_NAME = 'MAXFIRE';
export const DEFAULT_ALBUM_ART = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80';

export const PRELOADED_DATABASE: Record<string, Track[]> = {
  phonk2025: [
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      title: 'PASSO BEM SOLTO',
      artist: 'ATLXS',
      artwork: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      duration: 145,
      genre: 'Phonk'
    },
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      title: 'MONTAGEM XONADA',
      artist: 'MXZI',
      artwork: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      duration: 132,
      genre: 'Phonk'
    },
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      title: 'ANDROMEDA',
      artist: 'MONTAGEM COMA',
      artwork: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
      duration: 160,
      genre: 'Phonk'
    },
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      title: 'MONTAGEM SONIC',
      artist: 'DJ Shiruba',
      artwork: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
      duration: 150,
      genre: 'Phonk'
    }
  ],
  bestAllTime: [
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
      title: 'Murder In My Mind',
      artist: 'Kordhell',
      artwork: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3',
      duration: 145,
      genre: 'Phonk'
    },
    {
      id: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
      title: 'METAMORPHOSIS',
      artist: 'INTERWORLD',
      artwork: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
      streamUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3',
      duration: 142,
      genre: 'Phonk'
    }
  ]
};

export async function downloadTrack(track: Track) {
  try {
    const res = await fetch(track.streamUrl);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${track.artist} - ${track.title}.mp3`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  } catch {
    const a = document.createElement('a');
    a.href = track.streamUrl;
    a.download = `${track.artist} - ${track.title}.mp3`;
    a.target = '_blank';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}

// Simple in-memory cache to prevent 429 rate limit errors
const apiCache = new Map<string, { data: any; timestamp: number }>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function audiusFetch(endpointPath: string): Promise<any> {
  const cacheKey = endpointPath;
  const cached = apiCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return cached.data;
  }

  let lastError: any = null;

  for (const node of AUDIUS_DISCOVERY_NODES) {
    try {
      const url = `${node}${endpointPath}${endpointPath.includes('?') ? '&' : '?'}app_name=${APP_NAME}`;
      const res = await fetch(url);
      if (res.status === 429) {
        // Rate limited on this node, try next node
        continue;
      }
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      apiCache.set(cacheKey, { data: json, timestamp: Date.now() });
      return json;
    } catch (err) {
      lastError = err;
      continue;
    }
  }

  if (lastError) {
    console.warn(`All Audius nodes failed for path: ${endpointPath}`, lastError);
  }
  return null;
}

export function isTrackPlayable(raw: any): boolean {
  if (!raw) return false;
  if (raw.is_delete === true) return false;
  if (raw.is_unlisted === true) return false;
  if (raw.is_streamable === false) return false;
  if (raw.is_gated === true && raw.stream_conditions && Object.keys(raw.stream_conditions).length > 0) return false;
  return true;
}

export function getStreamUrlsForTrack(trackId: string): string[] {
  if (trackId.startsWith('http://') || trackId.startsWith('https://') || trackId.startsWith('blob:') || trackId.startsWith('data:')) {
    return [trackId];
  }
  return [
    `https://api.audius.co/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`,
    `https://discoveryprovider.audius.co/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`,
    `https://dn1.audius.co/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`
  ];
}

export function normalizeAudiusTrack(raw: any, nodeIndex = 0): Track {
  let artworkUrl = DEFAULT_ALBUM_ART;
  if (raw.artwork) {
    artworkUrl = raw.artwork['480x480'] || raw.artwork['150x150'] || raw.artwork['1000x1000'] || DEFAULT_ALBUM_ART;
  }

  const artistName = raw.user?.name || raw.user?.handle || 'Unknown Artist';
  const trackId = String(raw.id || Math.random());
  // Always prefer api.audius.co primary auto-redirect load-balanced stream
  const primaryStreamUrl = `https://api.audius.co/v1/tracks/${trackId}/stream?app_name=${APP_NAME}`;

  return {
    id: trackId,
    title: raw.title || 'Untitled Track',
    artist: artistName,
    artwork: artworkUrl,
    streamUrl: primaryStreamUrl,
    duration: raw.duration || 180,
    genre: raw.genre || 'General',
    userHandle: raw.user?.handle || ''
  };
}

export function prioritizeOriginals(tracks: Track[]): Track[] {
  if (!tracks || tracks.length === 0) return [];
  
  // Separate into original/main tracks and remixes/edits
  const originals: Track[] = [];
  const remixes: Track[] = [];

  const remixKeywords = ['remix', 'bootleg', 'flip', 'mashup', 'edit', 'type beat', 'rework', 'slowed', 'reverb'];

  for (const t of tracks) {
    const titleLower = t.title.toLowerCase();
    const isRemix = remixKeywords.some(kw => titleLower.includes(kw));
    if (isRemix) {
      remixes.push(t);
    } else {
      originals.push(t);
    }
  }

  // Interleave originals and remixes so users get real original tracks first while preserving quality remixes
  const result: Track[] = [];
  let origIdx = 0;
  let remixIdx = 0;

  // First place a solid block of originals
  while (origIdx < originals.length && origIdx < 3) {
    result.push(originals[origIdx++]);
  }

  // Then interleave
  while (origIdx < originals.length || remixIdx < remixes.length) {
    if (origIdx < originals.length) {
      result.push(originals[origIdx++]);
    }
    if (origIdx < originals.length) {
      result.push(originals[origIdx++]);
    }
    if (remixIdx < remixes.length) {
      result.push(remixes[remixIdx++]);
    }
  }

  return result;
}

export async function fetchHomeFeaturedTracks(limit = 50): Promise<Track[]> {
  try {
    const [phonks, globalTrending] = await Promise.all([
      fetchGenreTracks('Phonk', 20),
      fetchTrendingTracks(40)
    ]);

    const combined: Track[] = [];
    const seen = new Set<string>();

    // Lead with Phonk tracks upfront
    for (const track of phonks) {
      if (!seen.has(track.id)) {
        seen.add(track.id);
        combined.push(track);
      }
    }

    // Follow with global trending tracks
    for (const track of globalTrending) {
      if (!seen.has(track.id)) {
        seen.add(track.id);
        combined.push(track);
      }
    }

    return combined.slice(0, limit);
  } catch (err) {
    console.error('Error fetching home featured tracks:', err);
    return fetchTrendingTracks(limit);
  }
}

export async function fetchTrendingTracks(limit = 50, offset = 0): Promise<Track[]> {
  try {
    const data = await audiusFetch(`/v1/tracks/trending?limit=${limit}&offset=${offset}`);
    if (data && Array.isArray(data.data)) {
      const playable = data.data.filter(isTrackPlayable);
      const normalized = playable.map((item: any, idx: number) => normalizeAudiusTrack(item, idx));
      return prioritizeOriginals(normalized);
    }
    return [];
  } catch (err) {
    console.error('Error fetching trending tracks:', err);
    return [];
  }
}

export async function fetchGenreTracks(genreQuery: string, limit = 50, offset = 0): Promise<Track[]> {
  try {
    // Try both search and trending parameter for maximum original song discovery
    let endpoint = `/v1/tracks/search?query=${encodeURIComponent(genreQuery)}&limit=${limit}&offset=${offset}`;
    if (genreQuery.toLowerCase() === 'phonk') {
      endpoint = `/v1/tracks/search?query=${encodeURIComponent('phonk drift cowbell')}&limit=${limit}&offset=${offset}`;
    }

    const data = await audiusFetch(endpoint);
    if (data && Array.isArray(data.data)) {
      const playable = data.data.filter(isTrackPlayable);
      const normalized = playable.map((item: any, idx: number) => normalizeAudiusTrack(item, idx));
      return prioritizeOriginals(normalized);
    }
    return [];
  } catch (err) {
    console.error(`Error fetching genre tracks for ${genreQuery}:`, err);
    return [];
  }
}

export async function searchTracks(query: string, limit = 50, offset = 0): Promise<Track[]> {
  if (!query || !query.trim()) return [];
  try {
    const data = await audiusFetch(`/v1/tracks/search?query=${encodeURIComponent(query.trim())}&limit=${limit}&offset=${offset}`);
    if (data && Array.isArray(data.data)) {
      const playable = data.data.filter(isTrackPlayable);
      const normalized = playable.map((item: any, idx: number) => normalizeAudiusTrack(item, idx));
      return prioritizeOriginals(normalized);
    }
    return [];
  } catch (err) {
    console.error(`Error searching tracks for "${query}":`, err);
    return [];
  }
}

export async function fetchFireMix200(): Promise<Track[]> {
  try {
    const [page1, page2, page3, page4, phonkTracks] = await Promise.all([
      fetchTrendingTracks(50, 0),
      fetchTrendingTracks(50, 50),
      searchTracks('popular original', 50, 0),
      searchTracks('phonk drift', 50, 0),
      fetchGenreTracks('Phonk', 50, 0)
    ]);

    const combined = [...page1, ...page2, ...page3, ...page4, ...phonkTracks];
    const uniqueMap = new Map<string, Track>();
    combined.forEach(t => {
      if (!uniqueMap.has(t.id)) {
        uniqueMap.set(t.id, t);
      }
    });

    return prioritizeOriginals(Array.from(uniqueMap.values()));
  } catch (err) {
    console.error('Error fetching Fire Mix tracks:', err);
    return [];
  }
}
