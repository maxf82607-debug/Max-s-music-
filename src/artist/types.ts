export type ArtistTab = 
  | 'overview' 
  | 'upload' 
  | 'albums' 
  | 'analytics' 
  | 'followers' 
  | 'announcements' 
  | 'verification' 
  | 'settings';

export type CreatorType = 'Solo Artist' | 'Band' | 'Producer' | 'DJ' | 'Record Label' | 'Podcaster';

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export interface CreatorProfile {
  id: string;
  stageName: string;
  realName: string;
  creatorType: CreatorType;
  email: string;
  country: string;
  biography: string;
  genres: string[];
  photoUrl: string;
  bannerUrl: string;
  websiteUrl?: string;
  socialLinks: {
    instagram?: string;
    twitter?: string;
    youtube?: string;
    spotify?: string;
  };
  verificationStatus: VerificationStatus;
  verificationDocUrl?: string;
  monthlyListeners: number;
  followersCount: number;
  totalStreams: number;
}

export interface CreatorSong {
  id: string;
  title: string;
  albumId?: string;
  albumTitle?: string;
  genre: string;
  duration: number; // in seconds
  releaseDate: string;
  status: 'published' | 'scheduled' | 'draft';
  scheduledTime?: string;
  coverImage: string;
  audioUrl: string;
  lyrics?: string;
  isExplicit: boolean;
  copyrightConfirmed: boolean;
  contributors?: string;
  playCount: number;
  likesCount: number;
}

export interface CreatorAlbum {
  id: string;
  title: string;
  type: 'Album' | 'EP' | 'Single';
  genre: string;
  releaseDate: string;
  status: 'published' | 'scheduled' | 'draft';
  coverImage: string;
  tracksCount: number;
  tracks: CreatorSong[];
}

export interface FanAnnouncement {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  likesCount: number;
}

export interface CreatorNotification {
  id: string;
  title: string;
  message: string;
  type: 'verification' | 'playlist_add' | 'milestone' | 'announcement';
  createdAt: string;
  read: boolean;
}
