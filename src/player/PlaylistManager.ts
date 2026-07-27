import { Playlist, Track } from '../types';

export class PlaylistManager {
  private playlists: Playlist[] = [];

  constructor() {
    this.loadPlaylists();
  }

  private loadPlaylists() {
    try {
      const saved = localStorage.getItem('maxfire_user_playlists');
      if (saved) {
        this.playlists = JSON.parse(saved);
      }
    } catch (e) {
      this.playlists = [];
    }
  }

  private savePlaylists() {
    try {
      localStorage.setItem('maxfire_user_playlists', JSON.stringify(this.playlists));
    } catch (e) {
      console.warn('Failed to save playlists to storage', e);
    }
  }

  public getPlaylists(): Playlist[] {
    return [...this.playlists];
  }

  public createPlaylist(name: string, description?: string): Playlist {
    const newPlaylist: Playlist = {
      id: `playlist-${Date.now()}`,
      name,
      description: description || 'Custom Max Fire Playlist',
      cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
      tracks: [],
      createdAt: Date.now()
    };
    this.playlists.push(newPlaylist);
    this.savePlaylists();
    return newPlaylist;
  }

  public deletePlaylist(playlistId: string) {
    this.playlists = this.playlists.filter((p) => p.id !== playlistId);
    this.savePlaylists();
  }

  public addTrackToPlaylist(playlistId: string, track: Track) {
    const playlist = this.playlists.find((p) => p.id === playlistId);
    if (playlist) {
      if (!playlist.tracks.some((t) => t.id === track.id)) {
        playlist.tracks.push(track);
        this.savePlaylists();
      }
    }
  }

  public removeTrackFromPlaylist(playlistId: string, trackId: string) {
    const playlist = this.playlists.find((p) => p.id === playlistId);
    if (playlist) {
      playlist.tracks = playlist.tracks.filter((t) => t.id !== trackId);
      this.savePlaylists();
    }
  }
}

export const playlistManager = new PlaylistManager();
