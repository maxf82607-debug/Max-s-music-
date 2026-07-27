export type MoodType = 
  | 'Happy' 
  | 'Chill' 
  | 'Workout' 
  | 'Worship' 
  | 'Party' 
  | 'Romance' 
  | 'Sleep' 
  | 'Focus' 
  | 'Driving' 
  | 'Relaxation';

export interface MoodPlaylist {
  id: string;
  mood: MoodType;
  title: string;
  description: string;
  coverImage: string;
  genres: string[];
  trackQuery: string;
}

export interface SmartDailyMix {
  id: string;
  title: string;
  subtitle: string;
  primaryGenre: string;
  coverImage: string;
  trackQuery: string;
}

export interface ListeningInsights {
  totalMinutesListened: number;
  totalTracksPlayed: number;
  listeningStreakDays: number;
  topGenres: Array<{ genre: string; percentage: number }>;
  topArtists: Array<{ name: string; playsCount: number }>;
  favoriteTimeOfDay: string; // e.g. "Late Night (11 PM - 2 AM)"
  monthlyRecap: {
    monthName: string;
    topTrackTitle: string;
    topArtistName: string;
    minutesListened: number;
  };
}

export interface AIPrivacySettings {
  enablePersonalization: boolean;
  storeListeningHistory: boolean;
  allowVoiceSearch: boolean;
  allowSmartNotifications: boolean;
}

export interface VoiceSearchResult {
  transcript: string;
  actionTaken: 'play_genre' | 'play_liked' | 'search' | 'play_mood' | 'unknown';
  queryTerm?: string;
  message: string;
}
