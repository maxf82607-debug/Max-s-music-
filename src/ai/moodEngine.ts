import { MoodType, MoodPlaylist } from './types';

export const MOOD_PRESETS: Record<MoodType, MoodPlaylist> = {
  Happy: {
    id: 'mood-happy',
    mood: 'Happy',
    title: '😊 High Vibration Sunshine Hits',
    description: 'Uplifting Afrobeats, optimistic pop, and feel-good tropical melodies.',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    genres: ['Afrobeats', 'Pop', 'Dance'],
    trackQuery: 'Happy'
  },
  Chill: {
    id: 'mood-chill',
    mood: 'Chill',
    title: '😌 Acoustic Sunset Lounge',
    description: 'Laid-back acoustic strings, ambient soul, and smooth R&B waves.',
    coverImage: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    genres: ['Chillout', 'Acoustic', 'Ambient'],
    trackQuery: 'Chill'
  },
  Workout: {
    id: 'mood-workout',
    mood: 'Workout',
    title: '💪 High-Octane Gym & Drill Boost',
    description: 'Heavy basslines, fast BPM Amapiano, Phonk, and aggressive gym slappers.',
    coverImage: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=500&auto=format&fit=crop&q=80',
    genres: ['Phonk', 'Amapiano', 'Hip Hop'],
    trackQuery: 'Phonk'
  },
  Worship: {
    id: 'mood-worship',
    mood: 'Worship',
    title: '🙏 Heavenly Praise & Gospel Glory',
    description: 'Inspiring contemporary worship, soul-stirring gospel, and spiritual praise.',
    coverImage: 'https://images.unsplash.com/photo-1438232992991-995b7058bbb3?w=500&auto=format&fit=crop&q=80',
    genres: ['Gospel', 'Worship', 'Spiritual'],
    trackQuery: 'Gospel'
  },
  Party: {
    id: 'mood-party',
    mood: 'Party',
    title: '🎉 Midnight Club & Festival Fire',
    description: 'Non-stop club bangers, tech house, electronic synth drops, and viral dance tracks.',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    genres: ['Electronic', 'EDM', 'Afrobeats'],
    trackQuery: 'Dance'
  },
  Romance: {
    id: 'mood-romance',
    mood: 'Romance',
    title: '💘 Candlelight Slow Jams & R&B',
    description: 'Sensual slow jams, intimate vocal harmonies, and romantic Afrobeats ballads.',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    genres: ['R&B', 'Soul', 'Slow Jams'],
    trackQuery: 'Soul'
  },
  Sleep: {
    id: 'mood-sleep',
    mood: 'Sleep',
    title: '🌙 Deep Sleep & Delta Waves',
    description: 'Ultra-soothing sleep drones, soft piano lullabies, and ambient rain frequencies.',
    coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&auto=format&fit=crop&q=80',
    genres: ['Ambient', 'Sleep', 'Meditation'],
    trackQuery: 'Ambient'
  },
  Focus: {
    id: 'mood-focus',
    mood: 'Focus',
    title: '📚 Deep Coding & Study Beats',
    description: 'No-vocal lo-fi hip hop, synthwave focus loops, and productive flow state tracks.',
    coverImage: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=500&auto=format&fit=crop&q=80',
    genres: ['Lofi', 'Study', 'Instrumental'],
    trackQuery: 'Lofi'
  },
  Driving: {
    id: 'mood-driving',
    mood: 'Driving',
    title: '🚗 Midnight Highway Cruise',
    description: 'Synthwave, deep bass drift tracks, and rhythmic road trip classics.',
    coverImage: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500&auto=format&fit=crop&q=80',
    genres: ['Synthwave', 'Electronic', 'Rock'],
    trackQuery: 'Synthwave'
  },
  Relaxation: {
    id: 'mood-relaxation',
    mood: 'Relaxation',
    title: '🌧 Zen Garden & Spa Harmony',
    description: 'Calming harp, ocean acoustic breezes, and peaceful mindfulness melodies.',
    coverImage: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=500&auto=format&fit=crop&q=80',
    genres: ['Zen', 'Acoustic', 'Chill'],
    trackQuery: 'Acoustic'
  }
};

export function getMoodPlaylist(mood: MoodType): MoodPlaylist {
  return MOOD_PRESETS[mood] || MOOD_PRESETS.Chill;
}

export function getAllMoods(): MoodPlaylist[] {
  return Object.values(MOOD_PRESETS);
}
