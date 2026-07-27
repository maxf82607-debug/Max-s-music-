import { ListeningInsights } from './types';

const DEFAULT_INSIGHTS: ListeningInsights = {
  totalMinutesListened: 1420,
  totalTracksPlayed: 382,
  listeningStreakDays: 14,
  topGenres: [
    { genre: 'Afrobeats', percentage: 42 },
    { genre: 'Phonk', percentage: 28 },
    { genre: 'Lo-Fi', percentage: 18 },
    { genre: 'Amapiano', percentage: 12 }
  ],
  topArtists: [
    { name: 'Burna Boy', playsCount: 84 },
    { name: 'Asake', playsCount: 62 },
    { name: 'Kordhell', playsCount: 45 },
    { name: 'Lofi Girl', playsCount: 38 }
  ],
  favoriteTimeOfDay: 'Night Owl (10 PM - 2 AM)',
  monthlyRecap: {
    monthName: 'July 2026',
    topTrackTitle: 'Lagos Sunset Vibration',
    topArtistName: 'Burner Beats',
    minutesListened: 1420
  }
};

class ListeningInsightsService {
  private insights: ListeningInsights = DEFAULT_INSIGHTS;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem('maxfire_ai_insights');
      if (saved) {
        this.insights = JSON.parse(saved);
      }
    } catch {
      // fallback
    }
  }

  public getInsights(): ListeningInsights {
    return { ...this.insights };
  }

  public recordTrackPlay(trackDurationSec: number = 180) {
    const minutesAdded = Math.round(trackDurationSec / 60);
    this.insights.totalMinutesListened += minutesAdded;
    this.insights.totalTracksPlayed += 1;
    this.saveToStorage();
  }

  public resetInsights() {
    this.insights = {
      totalMinutesListened: 0,
      totalTracksPlayed: 0,
      listeningStreakDays: 1,
      topGenres: [],
      topArtists: [],
      favoriteTimeOfDay: 'Daytime',
      monthlyRecap: {
        monthName: 'Current Month',
        topTrackTitle: 'None Yet',
        topArtistName: 'None Yet',
        minutesListened: 0
      }
    };
    this.saveToStorage();
  }

  private saveToStorage() {
    try {
      localStorage.setItem('maxfire_ai_insights', JSON.stringify(this.insights));
    } catch {
      //
    }
  }
}

export const listeningInsightsService = new ListeningInsightsService();
