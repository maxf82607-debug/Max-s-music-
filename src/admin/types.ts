export type AdminRole = 'Owner' | 'Administrator' | 'Moderator' | 'Verified Artist' | 'Artist' | 'Premium User' | 'Standard User' | 'Guest';

export type UserStatus = 'active' | 'suspended' | 'pending_verification';

export interface AdminUser {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: AdminRole;
  status: UserStatus;
  country: string;
  subscription: 'free' | 'premium' | 'artist_tier';
  favoritesCount: number;
  createdAt: string;
  lastLogin: string;
  streamsCount?: number;
}

export interface AdminArtist {
  artistId: string;
  name: string;
  biography: string;
  verified: boolean;
  photo: string;
  headerImage?: string;
  genres: string[];
  monthlyListeners: number;
  followers: number;
  songsCount: number;
  albumsCount: number;
  status: 'approved' | 'pending' | 'rejected' | 'suspended';
  socialLinks?: Record<string, string>;
  createdAt: string;
}

export interface AdminSong {
  songId: string;
  title: string;
  artistId: string;
  artistName: string;
  albumTitle?: string;
  duration: number;
  genre: string;
  coverImage: string;
  audioURL: string;
  releaseDate: string;
  playCount: number;
  likesCount: number;
  isExplicit: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  licenseStatus: 'authorized' | 'dmca_pending' | 'takedown' | 'public_domain';
}

export interface AdminReport {
  reportId: string;
  reporterEmail: string;
  targetType: 'song' | 'album' | 'artist' | 'playlist' | 'comment';
  targetId: string;
  targetTitle: string;
  reason: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: string;
  assignedTo?: string;
  resolutionNotes?: string;
}

export interface AdminBanner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  actionUrl: string;
  active: boolean;
  startDate: string;
  endDate: string;
  clickCount: number;
}

export interface NotificationCampaign {
  id: string;
  title: string;
  body: string;
  targetAudience: 'Everyone' | 'Premium Users' | 'Artists' | 'Administrators';
  sentAt?: string;
  status: 'draft' | 'scheduled' | 'sent';
  deliveryCount?: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  actorEmail: string;
  actorRole: AdminRole;
  action: string;
  target: string;
  ipAddress: string;
  details: string;
}

export interface PlatformSettings {
  platformName: string;
  supportEmail: string;
  maintenanceMode: boolean;
  defaultStreamingQuality: 'low' | 'standard' | 'high' | 'lossless';
  defaultDownloadQuality: 'standard' | 'high';
  enableArtistSelfUploads: boolean;
  copyrightEmail: string;
  termsOfService: string;
  privacyPolicy: string;
}

export type AdminTab = 
  | 'overview' 
  | 'users' 
  | 'artists' 
  | 'music' 
  | 'reports' 
  | 'banners' 
  | 'notifications' 
  | 'analytics' 
  | 'sre'
  | 'tests'
  | 'settings' 
  | 'roles' 
  | 'logs';
