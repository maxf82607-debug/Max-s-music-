import { Track } from '../types';
import { SmartDailyMix } from './types';

export const SMART_DAILY_MIXES: SmartDailyMix[] = [
  {
    id: 'dm-1',
    title: 'Daily Mix 1',
    subtitle: 'Afrobeats, Amapiano & Lagos Grooves',
    primaryGenre: 'Afrobeats',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    trackQuery: 'Afrobeats'
  },
  {
    id: 'dm-2',
    title: 'Daily Mix 2',
    subtitle: 'Drift Phonk, Cowbell Beats & Bass Slappers',
    primaryGenre: 'Phonk',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&auto=format&fit=crop&q=80',
    trackQuery: 'Phonk'
  },
  {
    id: 'dm-3',
    title: 'Daily Mix 3',
    subtitle: 'Lo-Fi Chill, Acoustic Beats & Night Focus',
    primaryGenre: 'Lofi',
    coverImage: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    trackQuery: 'Lofi'
  },
  {
    id: 'release-radar',
    title: 'Release Radar',
    subtitle: 'Fresh weekly drops from artists you follow',
    primaryGenre: 'New Releases',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    trackQuery: 'trending'
  },
  {
    id: 'throwback-mix',
    title: 'Throwback Mix',
    subtitle: 'Timeless classics, old-school jams & nostalgia',
    primaryGenre: 'Classics',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    trackQuery: 'Hip Hop'
  }
];

export class RecommendationEngine {
  /**
   * Generates a personalized endless radio queue seeded by a single track or artist.
   */
  public generateAIRadioQueue(seedTrack: Track, candidatePool: Track[]): Track[] {
    if (!candidatePool || candidatePool.length === 0) return [seedTrack];

    // Filter out seed track first
    const pool = candidatePool.filter(t => t.id !== seedTrack.id);

    // Score candidates based on genre matching, artist match, or tags
    const scored = pool.map(t => {
      let score = Math.random() * 0.3; // baseline jitter
      if (t.genre && seedTrack.genre && t.genre.toLowerCase() === seedTrack.genre.toLowerCase()) {
        score += 0.5;
      }
      if (t.artist && seedTrack.artist && t.artist.toLowerCase() === seedTrack.artist.toLowerCase()) {
        score += 0.4;
      }
      return { track: t, score };
    });

    // Sort by score descending
    scored.sort((a, b) => b.score - a.score);

    // Seed track first, followed by top 15 recommendations
    return [seedTrack, ...scored.map(s => s.track).slice(0, 15)];
  }

  /**
   * Provides autocomplete and spelling correction suggestions for search.
   */
  public getSearchSuggestions(query: string): string[] {
    const q = query.toLowerCase().trim();
    if (!q) return ['Afrobeats', 'Phonk 2025', 'Amapiano Beats', 'Lo-Fi Study', 'Gospel Praise', 'Drill 808'];

    const dictionary = [
      'Afrobeats', 'Amapiano', 'Phonk', 'Drift Phonk', 'Gospel', 'Praise', 'Hip Hop', 'Trap',
      'Lo-Fi Beats', 'Deep House', 'Electronic', 'Synthwave', 'Reggae', 'Dancehall', 'R&B Jams',
      'Lagos Sunset', 'Amapiano Groove', 'Workout Gym Bass'
    ];

    return dictionary.filter(item => item.toLowerCase().includes(q) || q.includes(item.toLowerCase())).slice(0, 5);
  }
}

export const recommendationEngine = new RecommendationEngine();
