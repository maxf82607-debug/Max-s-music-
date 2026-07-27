import { AdminUser, AdminArtist, AdminSong, AdminReport, AdminBanner, NotificationCampaign, AuditLog, PlatformSettings } from '../types';

// Initial Mock Datasets
const MOCK_USERS: AdminUser[] = [
  {
    uid: 'usr-101',
    displayName: 'Max Fire Listener 1',
    email: 'listener@maxfire.com',
    role: 'Standard User',
    status: 'active',
    country: 'NG',
    subscription: 'free',
    favoritesCount: 24,
    createdAt: '2025-01-15',
    lastLogin: '2026-07-25',
    streamsCount: 342
  },
  {
    uid: 'usr-102',
    displayName: 'Burna Boy Fan Club',
    email: 'burnafan@gmail.com',
    role: 'Premium User',
    status: 'active',
    country: 'UK',
    subscription: 'premium',
    favoritesCount: 180,
    createdAt: '2025-03-20',
    lastLogin: '2026-07-26',
    streamsCount: 1450
  },
  {
    uid: 'usr-103',
    displayName: 'Dj Max Fire',
    email: 'admin@maxfire.com',
    role: 'Administrator',
    status: 'active',
    country: 'US',
    subscription: 'premium',
    favoritesCount: 520,
    createdAt: '2024-11-01',
    lastLogin: '2026-07-26',
    streamsCount: 2890
  },
  {
    uid: 'usr-104',
    displayName: 'Rising Star Afrobeats',
    email: 'star@music.io',
    role: 'Artist',
    status: 'pending_verification',
    country: 'GH',
    subscription: 'artist_tier',
    favoritesCount: 45,
    createdAt: '2026-06-10',
    lastLogin: '2026-07-24',
    streamsCount: 890
  }
];

const MOCK_ARTISTS: AdminArtist[] = [
  {
    artistId: 'art-01',
    name: 'Burna Boy',
    biography: 'Grammy award winning Afrobeats giant.',
    verified: true,
    photo: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    genres: ['Afrobeats', 'Reggae', 'Dancehall'],
    monthlyListeners: 14500000,
    followers: 3200000,
    songsCount: 84,
    albumsCount: 6,
    status: 'approved',
    createdAt: '2024-08-12'
  },
  {
    artistId: 'art-02',
    name: 'Wizkid',
    biography: 'Starboy Music pioneer.',
    verified: true,
    photo: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    genres: ['Afrobeats', 'Pop'],
    monthlyListeners: 12800000,
    followers: 2900000,
    songsCount: 92,
    albumsCount: 5,
    status: 'approved',
    createdAt: '2024-09-01'
  },
  {
    artistId: 'art-03',
    name: 'Tems',
    biography: 'Global R&B and Afrobeats sensation.',
    verified: false,
    photo: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    genres: ['R&B', 'Afrobeats'],
    monthlyListeners: 8900000,
    followers: 1800000,
    songsCount: 28,
    albumsCount: 2,
    status: 'pending',
    createdAt: '2026-07-01'
  }
];

const MOCK_SONGS: AdminSong[] = [
  {
    songId: 's-01',
    title: 'Last Last',
    artistId: 'art-01',
    artistName: 'Burna Boy',
    albumTitle: 'Love, Damini',
    duration: 172,
    genre: 'Afrobeats',
    coverImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
    audioURL: 'https://stream.audius.co/stream/s-01',
    releaseDate: '2022-05-13',
    playCount: 4280000,
    likesCount: 390000,
    isExplicit: false,
    isFeatured: true,
    isPublished: true,
    licenseStatus: 'authorized'
  },
  {
    songId: 's-02',
    title: 'Essence (feat. Tems)',
    artistId: 'art-02',
    artistName: 'Wizkid',
    albumTitle: 'Made in Lagos',
    duration: 248,
    genre: 'Afrobeats',
    coverImage: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500&auto=format&fit=crop&q=80',
    audioURL: 'https://stream.audius.co/stream/s-02',
    releaseDate: '2020-10-30',
    playCount: 6500000,
    likesCount: 520000,
    isExplicit: false,
    isFeatured: true,
    isPublished: true,
    licenseStatus: 'authorized'
  },
  {
    songId: 's-03',
    title: 'Unreleased Leak Single',
    artistId: 'art-03',
    artistName: 'Unknown Remix',
    duration: 210,
    genre: 'Dancehall',
    coverImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
    audioURL: 'https://stream.audius.co/stream/s-03',
    releaseDate: '2026-07-20',
    playCount: 12000,
    likesCount: 400,
    isExplicit: true,
    isFeatured: false,
    isPublished: false,
    licenseStatus: 'dmca_pending'
  }
];

const MOCK_REPORTS: AdminReport[] = [
  {
    reportId: 'rep-901',
    reporterEmail: 'copyright@label.com',
    targetType: 'song',
    targetId: 's-03',
    targetTitle: 'Unreleased Leak Single',
    reason: 'Unauthorized re-upload of copyrighted master audio file.',
    status: 'pending',
    createdAt: '2026-07-25 14:22'
  },
  {
    reportId: 'rep-902',
    reporterEmail: 'listener2@gmail.com',
    targetType: 'artist',
    targetId: 'art-03',
    targetTitle: 'Fake Impersonator Account',
    reason: 'Impersonating official artist without authorization.',
    status: 'pending',
    createdAt: '2026-07-26 09:10'
  }
];

const MOCK_BANNERS: AdminBanner[] = [
  {
    id: 'ban-1',
    title: '🔥 Max Fire Summer Jam 2026',
    subtitle: 'Stream the hottest Afrobeats, Amapiano & Global Hits live!',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=1000&auto=format&fit=crop&q=80',
    actionUrl: '/firemix',
    active: true,
    startDate: '2026-06-01',
    endDate: '2026-09-01',
    clickCount: 14200
  },
  {
    id: 'ban-2',
    title: '🎧 Lossless Audio Is Here',
    subtitle: 'Upgrade to Max Fire VIP for 24-bit 96kHz Hi-Fi audio quality.',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1000&auto=format&fit=crop&q=80',
    actionUrl: '/profile',
    active: true,
    startDate: '2026-07-01',
    endDate: '2026-12-31',
    clickCount: 8900
  }
];

const MOCK_NOTIFICATIONS: NotificationCampaign[] = [
  {
    id: 'notif-1',
    title: '🎉 Welcome to Max Fire Music v2.0!',
    body: 'Enjoy offline mode, high fidelity equalizer, and seamless streaming.',
    targetAudience: 'Everyone',
    sentAt: '2026-07-26 08:00',
    status: 'sent',
    deliveryCount: 45000
  }
];

const MOCK_LOGS: AuditLog[] = [
  {
    id: 'log-101',
    timestamp: '2026-07-26 08:15:22',
    actorEmail: 'admin@maxfire.com',
    actorRole: 'Administrator',
    action: 'TOGGLE_MAINTENANCE_MODE',
    target: 'System Settings',
    ipAddress: '192.168.1.1',
    details: 'Set Maintenance Mode = False'
  },
  {
    id: 'log-102',
    timestamp: '2026-07-26 08:10:05',
    actorEmail: 'admin@maxfire.com',
    actorRole: 'Administrator',
    action: 'APPROVE_ARTIST',
    target: 'Burna Boy (art-01)',
    ipAddress: '192.168.1.1',
    details: 'Verified artist account approved'
  }
];

const DEFAULT_SETTINGS: PlatformSettings = {
  platformName: 'Max Fire Music',
  supportEmail: 'support@maxfiremusic.com',
  maintenanceMode: false,
  defaultStreamingQuality: 'high',
  defaultDownloadQuality: 'high',
  enableArtistSelfUploads: true,
  copyrightEmail: 'dmca@maxfiremusic.com',
  termsOfService: 'Max Fire Music Terms of Service: Authorized music streaming platform only.',
  privacyPolicy: 'Max Fire Music Privacy Policy: We respect user privacy and secure data.'
};

class AdminService {
  private users: AdminUser[] = MOCK_USERS;
  private artists: AdminArtist[] = MOCK_ARTISTS;
  private songs: AdminSong[] = MOCK_SONGS;
  private reports: AdminReport[] = MOCK_REPORTS;
  private banners: AdminBanner[] = MOCK_BANNERS;
  private notifications: NotificationCampaign[] = MOCK_NOTIFICATIONS;
  private logs: AuditLog[] = MOCK_LOGS;
  private settings: PlatformSettings = DEFAULT_SETTINGS;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const savedUsers = localStorage.getItem('maxfire_admin_users');
      const savedArtists = localStorage.getItem('maxfire_admin_artists');
      const savedSongs = localStorage.getItem('maxfire_admin_songs');
      const savedReports = localStorage.getItem('maxfire_admin_reports');
      const savedBanners = localStorage.getItem('maxfire_admin_banners');
      const savedLogs = localStorage.getItem('maxfire_admin_logs');
      const savedSettings = localStorage.getItem('maxfire_admin_settings');

      if (savedUsers) this.users = JSON.parse(savedUsers);
      if (savedArtists) this.artists = JSON.parse(savedArtists);
      if (savedSongs) this.songs = JSON.parse(savedSongs);
      if (savedReports) this.reports = JSON.parse(savedReports);
      if (savedBanners) this.banners = JSON.parse(savedBanners);
      if (savedLogs) this.logs = JSON.parse(savedLogs);
      if (savedSettings) this.settings = JSON.parse(savedSettings);
    } catch {
      // Use defaults
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('maxfire_admin_users', JSON.stringify(this.users));
      localStorage.setItem('maxfire_admin_artists', JSON.stringify(this.artists));
      localStorage.setItem('maxfire_admin_songs', JSON.stringify(this.songs));
      localStorage.setItem('maxfire_admin_reports', JSON.stringify(this.reports));
      localStorage.setItem('maxfire_admin_banners', JSON.stringify(this.banners));
      localStorage.setItem('maxfire_admin_logs', JSON.stringify(this.logs));
      localStorage.setItem('maxfire_admin_settings', JSON.stringify(this.settings));
    } catch (e) {
      console.warn('Failed to save admin state to storage', e);
    }
  }

  public logAction(actorEmail: string, action: string, target: string, details: string) {
    const newLog: AuditLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      actorEmail,
      actorRole: 'Administrator',
      action,
      target,
      ipAddress: '127.0.0.1',
      details
    };
    this.logs.unshift(newLog);
    this.saveToStorage();
  }

  // User Actions
  public getUsers(): AdminUser[] { return [...this.users]; }
  public updateUserStatus(uid: string, status: 'active' | 'suspended') {
    const u = this.users.find(usr => usr.uid === uid);
    if (u) {
      u.status = status;
      this.logAction('admin@maxfire.com', 'UPDATE_USER_STATUS', u.email, `Status changed to ${status}`);
      this.saveToStorage();
    }
  }
  public updateUserRole(uid: string, newRole: any) {
    const u = this.users.find(usr => usr.uid === uid);
    if (u) {
      u.role = newRole;
      this.logAction('admin@maxfire.com', 'UPDATE_USER_ROLE', u.email, `Role assigned: ${newRole}`);
      this.saveToStorage();
    }
  }

  // Artist Actions
  public getArtists(): AdminArtist[] { return [...this.artists]; }
  public updateArtistStatus(artistId: string, status: 'approved' | 'rejected' | 'suspended', verified = true) {
    const a = this.artists.find(art => art.artistId === artistId);
    if (a) {
      a.status = status;
      a.verified = verified;
      this.logAction('admin@maxfire.com', 'UPDATE_ARTIST_STATUS', a.name, `Artist status = ${status}, verified = ${verified}`);
      this.saveToStorage();
    }
  }

  // Song Actions
  public getSongs(): AdminSong[] { return [...this.songs]; }
  public toggleSongFeature(songId: string) {
    const s = this.songs.find(song => song.songId === songId);
    if (s) {
      s.isFeatured = !s.isFeatured;
      this.logAction('admin@maxfire.com', 'TOGGLE_FEATURE_SONG', s.title, `Featured set to ${s.isFeatured}`);
      this.saveToStorage();
    }
  }
  public updateSongLicense(songId: string, licenseStatus: any) {
    const s = this.songs.find(song => song.songId === songId);
    if (s) {
      s.licenseStatus = licenseStatus;
      s.isPublished = licenseStatus === 'authorized';
      this.logAction('admin@maxfire.com', 'UPDATE_SONG_LICENSE', s.title, `License = ${licenseStatus}`);
      this.saveToStorage();
    }
  }
  public deleteSong(songId: string) {
    const s = this.songs.find(song => song.songId === songId);
    this.songs = this.songs.filter(song => song.songId !== songId);
    this.logAction('admin@maxfire.com', 'DELETE_SONG', s?.title || songId, 'Song removed from catalog');
    this.saveToStorage();
  }

  // Reports Actions
  public getReports(): AdminReport[] { return [...this.reports]; }
  public updateReportStatus(reportId: string, status: 'pending' | 'reviewed' | 'resolved' | 'dismissed', notes?: string) {
    const r = this.reports.find(rep => rep.reportId === reportId);
    if (r) {
      r.status = status;
      if (notes) r.resolutionNotes = notes;
      this.logAction('admin@maxfire.com', 'MODERATE_REPORT', r.reportId, `Report status = ${status}. Notes: ${notes || 'None'}`);
      this.saveToStorage();
    }
  }

  // Banners Actions
  public getBanners(): AdminBanner[] { return [...this.banners]; }
  public toggleBanner(id: string) {
    const b = this.banners.find(ban => ban.id === id);
    if (b) {
      b.active = !b.active;
      this.logAction('admin@maxfire.com', 'TOGGLE_BANNER', b.title, `Active = ${b.active}`);
      this.saveToStorage();
    }
  }
  public addBanner(banner: Omit<AdminBanner, 'id' | 'clickCount'>) {
    const newBanner: AdminBanner = {
      ...banner,
      id: `ban-${Date.now()}`,
      clickCount: 0
    };
    this.banners.push(newBanner);
    this.logAction('admin@maxfire.com', 'ADD_BANNER', newBanner.title, 'New home banner published');
    this.saveToStorage();
  }

  // Notifications
  public getNotifications(): NotificationCampaign[] { return [...this.notifications]; }
  public sendNotification(campaign: Omit<NotificationCampaign, 'id' | 'sentAt' | 'status' | 'deliveryCount'>) {
    const newCampaign: NotificationCampaign = {
      ...campaign,
      id: `notif-${Date.now()}`,
      sentAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'sent',
      deliveryCount: Math.floor(Math.random() * 20000) + 10000
    };
    this.notifications.unshift(newCampaign);
    this.logAction('admin@maxfire.com', 'SEND_FCM_NOTIFICATION', newCampaign.title, `Broadcasted to ${newCampaign.targetAudience}`);
    this.saveToStorage();
  }

  // Logs & Settings
  public getAuditLogs(): AuditLog[] { return [...this.logs]; }
  public getSettings(): PlatformSettings { return { ...this.settings }; }
  public updateSettings(partial: Partial<PlatformSettings>) {
    this.settings = { ...this.settings, ...partial };
    this.logAction('admin@maxfire.com', 'UPDATE_PLATFORM_SETTINGS', 'Settings', JSON.stringify(partial));
    this.saveToStorage();
  }
}

export const adminService = new AdminService();
