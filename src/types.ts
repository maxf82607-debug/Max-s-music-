export interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  streamUrl: string;
  duration?: number; // in seconds
  genre?: string;
  isLocal?: boolean;
  isDownloaded?: boolean;
  isPhoneTrack?: boolean;
  fileBlobUrl?: string;
  userHandle?: string;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  cover?: string;
  tracks: Track[];
  createdAt: number;
  userId?: string;
}

export interface LyricsData {
  plainLyrics?: string;
  syncedLyrics?: string;
  trackName?: string;
  artistName?: string;
}

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export type ActiveTab = 'home' | 'search' | 'radio' | 'podcasts' | 'firemix' | 'library' | 'profile' | 'admin' | 'artist' | 'ai';

export interface PodcastEpisode {
  id: string;
  title: string;
  showTitle: string;
  host: string;
  artwork: string;
  streamUrl: string;
  duration: number;
  publishedDate: string;
  description: string;
  genre: string;
}

export type RepeatMode = 'none' | 'all' | 'one';
