import { 
  CreatorProfile, 
  CreatorSong, 
  CreatorAlbum, 
  FanAnnouncement, 
  CreatorNotification 
} from '../types';

const DEFAULT_PROFILE: CreatorProfile = {
  id: 'art-me-101',
  stageName: 'Rising Afrobeats Star',
  realName: 'David O.',
  creatorType: 'Solo Artist',
  email: 'artist@maxfiremusic.com',
  country: 'Nigeria',
  biography: 'Pioneering futuristic Afrobeats and Afro-Fusion grooves straight from Lagos to the world.',
  genres: ['Afrobeats', 'Afro-Fusion', 'Highlife'],
  photoUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
  bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1200&auto=format&fit=crop&q=80',
  websiteUrl: 'https://risingstar.io',
  socialLinks: {
    instagram: 'https://instagram.com/risingstar',
    twitter: 'https://x.com/risingstar'
  },
  verificationStatus: 'verified',
  monthlyListeners: 425000,
  followersCount: 89400,
  totalStreams: 3420000
};

const DEFAULT_SONGS: CreatorSong[] = [
  {
    id: 'art-s-1',
    title: 'Lagos Sunset Vibration',
    albumId: 'art-alb-1',
    albumTitle: 'Afro Future Era',
    genre: 'Afrobeats',
    duration: 210,
    releaseDate: '2026-05-12',
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://stream.audius.co/stream/s-01',
    lyrics: 'Sun going down over Eko bridge,\nFeel the rhythm in your heartbeat,\nMax Fire sound taking over the night...',
    isExplicit: false,
    copyrightConfirmed: true,
    contributors: 'Produced by Max Fire Audio Studio',
    playCount: 1850000,
    likesCount: 142000
  },
  {
    id: 'art-s-2',
    title: 'Midnight Amapiano Groove',
    genre: 'Amapiano',
    duration: 195,
    releaseDate: '2026-06-20',
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    audioUrl: 'https://stream.audius.co/stream/s-02',
    isExplicit: false,
    copyrightConfirmed: true,
    contributors: 'Feat. DJ Blaze',
    playCount: 920000,
    likesCount: 68000
  }
];

const DEFAULT_ALBUMS: CreatorAlbum[] = [
  {
    id: 'art-alb-1',
    title: 'Afro Future Era',
    type: 'Album',
    genre: 'Afrobeats',
    releaseDate: '2026-05-12',
    status: 'published',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    tracksCount: 8,
    tracks: DEFAULT_SONGS
  }
];

const DEFAULT_ANNOUNCEMENTS: FanAnnouncement[] = [
  {
    id: 'ann-1',
    title: '🚀 New Single Coming Next Friday!',
    content: 'Get ready Max Fire family! My brand new high-energy track drops everywhere August 1st. Pre-save now!',
    createdAt: '2026-07-24 16:30',
    likesCount: 1240
  }
];

const DEFAULT_NOTIFICATIONS: CreatorNotification[] = [
  {
    id: 'notif-101',
    title: '🎉 Blue Verification Badge Approved',
    message: 'Congratulations! Your artist verification application has been reviewed and approved by Max Fire Admins.',
    type: 'verification',
    createdAt: '2026-07-20',
    read: false
  },
  {
    id: 'notif-102',
    title: '🔥 Added to "Max Fire Hot 50" Playlist',
    message: 'Your song "Lagos Sunset Vibration" was featured in Max Fire Official Playlist.',
    type: 'playlist_add',
    createdAt: '2026-07-25',
    read: true
  }
];

class ArtistService {
  private profile: CreatorProfile = DEFAULT_PROFILE;
  private songs: CreatorSong[] = DEFAULT_SONGS;
  private albums: CreatorAlbum[] = DEFAULT_ALBUMS;
  private announcements: FanAnnouncement[] = DEFAULT_ANNOUNCEMENTS;
  private notifications: CreatorNotification[] = DEFAULT_NOTIFICATIONS;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const savedProfile = localStorage.getItem('maxfire_artist_profile');
      const savedSongs = localStorage.getItem('maxfire_artist_songs');
      const savedAlbums = localStorage.getItem('maxfire_artist_albums');
      const savedAnn = localStorage.getItem('maxfire_artist_announcements');
      const savedNotifs = localStorage.getItem('maxfire_artist_notifications');

      if (savedProfile) this.profile = JSON.parse(savedProfile);
      if (savedSongs) this.songs = JSON.parse(savedSongs);
      if (savedAlbums) this.albums = JSON.parse(savedAlbums);
      if (savedAnn) this.announcements = JSON.parse(savedAnn);
      if (savedNotifs) this.notifications = JSON.parse(savedNotifs);
    } catch {
      // Use defaults
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('maxfire_artist_profile', JSON.stringify(this.profile));
      localStorage.setItem('maxfire_artist_songs', JSON.stringify(this.songs));
      localStorage.setItem('maxfire_artist_albums', JSON.stringify(this.albums));
      localStorage.setItem('maxfire_artist_announcements', JSON.stringify(this.announcements));
      localStorage.setItem('maxfire_artist_notifications', JSON.stringify(this.notifications));
    } catch (e) {
      console.warn('Failed to persist artist portal state', e);
    }
  }

  // Profile
  public getProfile(): CreatorProfile { return { ...this.profile }; }
  public updateProfile(updates: Partial<CreatorProfile>) {
    this.profile = { ...this.profile, ...updates };
    this.saveToStorage();
  }

  // Songs
  public getSongs(): CreatorSong[] { return [...this.songs]; }
  public addSong(song: Omit<CreatorSong, 'id' | 'playCount' | 'likesCount'>): CreatorSong {
    const newSong: CreatorSong = {
      ...song,
      id: `art-s-${Date.now()}`,
      playCount: 0,
      likesCount: 0
    };
    this.songs.unshift(newSong);
    this.saveToStorage();
    return newSong;
  }
  public deleteSong(id: string) {
    this.songs = this.songs.filter(s => s.id !== id);
    this.saveToStorage();
  }

  // Albums
  public getAlbums(): CreatorAlbum[] { return [...this.albums]; }
  public addAlbum(album: Omit<CreatorAlbum, 'id' | 'tracksCount'>): CreatorAlbum {
    const newAlbum: CreatorAlbum = {
      ...album,
      id: `art-alb-${Date.now()}`,
      tracksCount: album.tracks.length
    };
    this.albums.unshift(newAlbum);
    this.saveToStorage();
    return newAlbum;
  }

  // Verification Request
  public submitVerification(documentUrl: string) {
    this.profile.verificationStatus = 'pending';
    this.profile.verificationDocUrl = documentUrl;
    this.saveToStorage();
  }

  // Fan Announcements
  public getAnnouncements(): FanAnnouncement[] { return [...this.announcements]; }
  public postAnnouncement(title: string, content: string) {
    const newAnn: FanAnnouncement = {
      id: `ann-${Date.now()}`,
      title,
      content,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      likesCount: 0
    };
    this.announcements.unshift(newAnn);
    this.saveToStorage();
  }

  // Notifications
  public getNotifications(): CreatorNotification[] { return [...this.notifications]; }
  public markNotificationRead(id: string) {
    const n = this.notifications.find(not => not.id === id);
    if (n) {
      n.read = true;
      this.saveToStorage();
    }
  }
}

export const artistService = new ArtistService();
