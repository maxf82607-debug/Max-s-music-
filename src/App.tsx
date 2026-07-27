/**
 * MAX FIRE - Premium Global Music Streaming Application
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ActiveTab, Track, Playlist, UserProfile, RepeatMode } from './types';
import { onAuthStateChanged, loginWithGoogle, logoutUser, saveLikedSongsToFirestore, getUserLikedSongsFromFirestore, savePlaylistToFirestore, getUserPlaylistsFromFirestore } from './services/firebase';
import { getStreamUrlsForTrack } from './services/audius';
import { BottomNav } from './components/BottomNav';
import { Header } from './components/Header';
import { PlayerBar } from './components/PlayerBar';
import { FullScreenPlayer } from './components/FullScreenPlayer';
import { LyricsModal } from './components/LyricsModal';
import { QueueModal } from './components/QueueModal';
import { EqualizerModal } from './components/EqualizerModal';
import { APKDownloadModal } from './components/APKDownloadModal';
import { audioEngine } from './services/audioEngine';
import { getAllOfflineTracks, saveTrackOffline } from './services/offlineStorage';
import { nativeService } from './services/nativeService';

import { HomeView } from './views/HomeView';
import { SearchView } from './views/SearchView';
import { RadioView } from './views/RadioView';
import { PodcastsView } from './views/PodcastsView';
import { FireMixView } from './views/FireMixView';
import { LibraryView } from './views/LibraryView';
import { ProfileView } from './views/ProfileView';
import { AdminDashboard } from './admin/AdminDashboard';
import { ArtistPortal } from './artist/ArtistPortal';
import { fetchHomeFeaturedTracks, searchTracks } from './services/audius';

import { AIVoiceModal } from './components/AIVoiceModal';
import { AIRecommendationHub } from './components/AIRecommendationHub';
import { VoiceSearchResult } from './ai/types';
import { listeningInsightsService } from './ai/listeningInsights';

import { appUpdateService, VersionInfo } from './services/appUpdateService';
import { InAppUpdateModal } from './components/InAppUpdateModal';
import { MaintenanceModeBanner } from './components/MaintenanceModeBanner';
import { adminService } from './admin/services/adminService';

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  // Firebase User Auth
  const [user, setUser] = useState<UserProfile | null>(null);

  // Music Player Core State
  const [queue, setQueue] = useState<Track[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolumeState] = useState<number>(0.9);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatMode, setRepeatMode] = useState<RepeatMode>('none');

  // Modals & Search Query
  const [showFullScreenPlayer, setShowFullScreenPlayer] = useState<boolean>(false);
  const [showLyrics, setShowLyrics] = useState<boolean>(false);
  const [showQueue, setShowQueue] = useState<boolean>(false);
  const [showEqualizer, setShowEqualizer] = useState<boolean>(false);
  const [showAPKModal, setShowAPKModal] = useState<boolean>(false);
  const [showVoiceModal, setShowVoiceModal] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Version & Maintenance State
  const [versionInfo, setVersionInfo] = useState<VersionInfo>(() => appUpdateService.checkVersion());
  const [showUpdateModal, setShowUpdateModal] = useState<boolean>(versionInfo.updateAvailable);
  const [isMaintenanceMode, setIsMaintenanceMode] = useState<boolean>(() => adminService.getSettings().maintenanceMode);
  const [bypassMaintenance, setBypassMaintenance] = useState<boolean>(false);

  // Offline Mode & Phone Library State
  const [isOfflineMode, setIsOfflineMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('maxfire_offline_mode') === 'true';
    } catch {
      return false;
    }
  });

  const [phoneTracks, setPhoneTracks] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem('maxfire_phone_tracks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [offlineTracks, setOfflineTracks] = useState<Track[]>([]);

  // Saved Data State
  const [likedSongs, setLikedSongs] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem('maxfire_liked_songs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [recentlyPlayed, setRecentlyPlayed] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem('maxfire_recently_played');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [myUploads, setMyUploads] = useState<Track[]>(() => {
    try {
      const saved = localStorage.getItem('maxfire_my_uploads');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [playlists, setPlaylists] = useState<Playlist[]>(() => {
    try {
      const saved = localStorage.getItem('maxfire_playlists');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [crossfadeDuration, setCrossfadeDuration] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('maxfire_crossfade');
      return saved !== null ? Number(saved) : 5; // Default 5s crossfade
    } catch {
      return 5;
    }
  });

  // Audio HTML5 Element References
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadingAudioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<any>(null);
  const playPromiseRef = useRef<Promise<void> | null>(null);
  const crossfadeTriggeredRef = useRef<boolean>(false);

  // Current Playing Track Object
  const currentTrack = currentIndex >= 0 && currentIndex < queue.length ? queue[currentIndex] : null;

  const handleToggleCrossfade = () => {
    setCrossfadeDuration((prev) => {
      if (prev === 0) return 3;
      if (prev === 3) return 5;
      if (prev === 5) return 8;
      if (prev === 8) return 12;
      return 0; // Off
    });
  };

  useEffect(() => {
    localStorage.setItem('maxfire_crossfade', String(crossfadeDuration));
  }, [crossfadeDuration]);

  // Sync Offline Mode State & Phone Tracks
  useEffect(() => {
    localStorage.setItem('maxfire_offline_mode', String(isOfflineMode));
  }, [isOfflineMode]);

  useEffect(() => {
    localStorage.setItem('maxfire_phone_tracks', JSON.stringify(phoneTracks));
  }, [phoneTracks]);

  useEffect(() => {
    getAllOfflineTracks().then((tracks) => {
      setOfflineTracks(tracks);
    });
  }, [myUploads, phoneTracks]);

  const handleToggleOfflineMode = () => {
    setIsOfflineMode((prev) => !prev);
  };

  const handleImportPhoneTracks = (newPhoneTracks: Track[]) => {
    setPhoneTracks((prev) => [...newPhoneTracks, ...prev]);
  };

  // Firebase Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(async (u) => {
      setUser(u);
      if (u) {
        // Sync user data from Firestore
        const cloudLiked = await getUserLikedSongsFromFirestore(u.uid);
        if (cloudLiked && cloudLiked.length > 0) {
          setLikedSongs(cloudLiked);
        }
        const cloudPlaylists = await getUserPlaylistsFromFirestore(u.uid);
        if (cloudPlaylists && cloudPlaylists.length > 0) {
          setPlaylists(cloudPlaylists);
        }
      }
    });
    return () => unsubscribe();
  }, []);

  // Initialize Capacitor Native Features & Deep Links
  useEffect(() => {
    nativeService.initNativeFeatures((url) => {
      if (url.includes('song/') || url.includes('track/')) {
        setActiveTab('search');
      } else if (url.includes('playlist/')) {
        setActiveTab('library');
      }
    });
  }, []);

  // Update Native & Browser MediaSession lockscreen/notification controls
  useEffect(() => {
    nativeService.updateMediaSession(currentTrack, isPlaying, {
      onPlay: () => handleTogglePlay(),
      onPause: () => handleTogglePlay(),
      onNext: () => handleNext(),
      onPrev: () => handlePrev(),
      onSeek: (time) => handleSeek(time)
    });
    if (currentTrack) {
      nativeService.schedulePlaybackNotification(currentTrack);
    }
  }, [currentTrack, isPlaying]);

  // Preload Global Most Popular Music in Background on App Mount
  useEffect(() => {
    let isMounted = true;
    fetchHomeFeaturedTracks(40).then((tracks) => {
      if (isMounted && tracks.length > 0) {
        setQueue((prev) => {
          if (prev.length === 0) {
            return tracks;
          }
          return prev;
        });
        setCurrentIndex((prev) => (prev === -1 ? 0 : prev));
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  // Sync state changes to localStorage
  useEffect(() => {
    localStorage.setItem('maxfire_liked_songs', JSON.stringify(likedSongs));
    if (user) {
      saveLikedSongsToFirestore(user.uid, likedSongs);
    }
  }, [likedSongs, user]);

  useEffect(() => {
    localStorage.setItem('maxfire_recently_played', JSON.stringify(recentlyPlayed));
  }, [recentlyPlayed]);

  useEffect(() => {
    localStorage.setItem('maxfire_my_uploads', JSON.stringify(myUploads));
  }, [myUploads]);

  useEffect(() => {
    localStorage.setItem('maxfire_playlists', JSON.stringify(playlists));
  }, [playlists]);

  // Audio Playback Handler with Seamless Dual Audio Crossfade
  useEffect(() => {
    if (!currentTrack || !currentTrack.streamUrl) {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
      }
      setIsPlaying(false);
      return;
    }

    const oldAudio = activeAudioRef.current;
    const targetVol = isMuted ? 0 : volume;
    const isOldPlaying = oldAudio && !oldAudio.paused && oldAudio.currentTime > 0;
    const canCrossfade = isOldPlaying && crossfadeDuration > 0;

    const streamUrls = getStreamUrlsForTrack(currentTrack.id);
    let currentUrlIndex = streamUrls.indexOf(currentTrack.streamUrl);
    if (currentUrlIndex === -1) currentUrlIndex = 0;

    const newAudio = new Audio();
    newAudio.crossOrigin = 'anonymous';
    newAudio.preload = 'auto';
    newAudio.src = streamUrls[currentUrlIndex] || currentTrack.streamUrl;
    
    // Attach to Audio Engine and resume Web Audio Context
    audioEngine.resumeAudioContext();
    audioEngine.attachToAudioElement(newAudio);

    activeAudioRef.current = newAudio;
    crossfadeTriggeredRef.current = false;

    let bufferTimeoutId: any = null;

    const resetBufferTimeout = () => {
      if (bufferTimeoutId) clearTimeout(bufferTimeoutId);
      // If audio hasn't started playing within 3 seconds, fast-fail to next stream URL to avoid wasting time
      bufferTimeoutId = setTimeout(() => {
        if (activeAudioRef.current === newAudio && newAudio.paused && newAudio.currentTime === 0) {
          console.warn(`Stream node timed out for track "${currentTrack.title}", fast-switching node...`);
          tryNextStreamUrl();
        }
      }, 3000);
    };

    const handleTimeUpdate = () => {
      if (bufferTimeoutId) {
        clearTimeout(bufferTimeoutId);
        bufferTimeoutId = null;
      }
      if (activeAudioRef.current === newAudio) {
        setCurrentTime(newAudio.currentTime);
        if (!isNaN(newAudio.duration)) setDuration(newAudio.duration);

        // Auto-trigger crossfade near end of track
        if (
          crossfadeDuration > 0 &&
          newAudio.duration > 0 &&
          newAudio.duration - newAudio.currentTime <= crossfadeDuration &&
          !crossfadeTriggeredRef.current
        ) {
          crossfadeTriggeredRef.current = true;
          handleAutoNext();
        }
      }
    };

    const handleEnded = () => {
      if (activeAudioRef.current === newAudio && !crossfadeTriggeredRef.current) {
        handleAutoNext();
      }
    };

    const playNativeFallback = () => {
      if (activeAudioRef.current && activeAudioRef.current !== newAudio) return;
      console.warn(`Playing "${currentTrack.title}" in Native Direct Output mode for 100% sound guarantee...`);
      const nativeAudio = new Audio();
      nativeAudio.preload = 'auto';
      nativeAudio.src = streamUrls[0] || currentTrack.streamUrl;
      nativeAudio.volume = targetVol;
      activeAudioRef.current = nativeAudio;

      nativeAudio.addEventListener('timeupdate', () => {
        if (activeAudioRef.current === nativeAudio) {
          setCurrentTime(nativeAudio.currentTime);
          if (!isNaN(nativeAudio.duration)) setDuration(nativeAudio.duration);
        }
      });
      nativeAudio.addEventListener('ended', () => {
        if (activeAudioRef.current === nativeAudio) handleAutoNext();
      });
      nativeAudio.addEventListener('error', () => {
        console.warn(`Native fallback failed for "${currentTrack.title}", auto-skipping...`);
        setIsPlaying(false);
        setTimeout(() => handleAutoNext(), 400);
      });

      nativeAudio
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn('Native fallback play error:', err);
          setIsPlaying(false);
        });
    };

    const tryNextStreamUrl = () => {
      if (activeAudioRef.current !== newAudio) return;
      currentUrlIndex++;
      if (currentUrlIndex < streamUrls.length) {
        console.warn(`Stream node failed for track "${currentTrack.title}", trying node ${currentUrlIndex + 1}/${streamUrls.length}...`);
        newAudio.src = streamUrls[currentUrlIndex];
        resetBufferTimeout();
        newAudio
          .play()
          .then(() => setIsPlaying(true))
          .catch((err) => {
            if (err.name !== 'AbortError') {
              tryNextStreamUrl();
            }
          });
      } else {
        // Fallback to Native Direct Playback mode
        playNativeFallback();
      }
    };

    const handleError = () => {
      if (activeAudioRef.current === newAudio) {
        tryNextStreamUrl();
      }
    };

    resetBufferTimeout();

    newAudio.addEventListener('timeupdate', handleTimeUpdate);
    newAudio.addEventListener('ended', handleEnded);
    newAudio.addEventListener('error', handleError);

    if (canCrossfade) {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      if (fadingAudioRef.current) {
        fadingAudioRef.current.pause();
        fadingAudioRef.current = null;
      }

      fadingAudioRef.current = oldAudio;
      newAudio.volume = 0;

      const playPromise = newAudio.play();
      playPromiseRef.current = playPromise;
      playPromise
        .then(() => setIsPlaying(true))
        .catch((err) => {
          if (err.name !== 'AbortError') {
            console.warn('Crossfade play err:', err);
            handleError();
          }
        });

      const fadeMs = Math.min(crossfadeDuration, 5) * 1000;
      const stepMs = 50;
      const totalSteps = Math.max(1, fadeMs / stepMs);
      let step = 0;

      fadeIntervalRef.current = setInterval(() => {
        step++;
        const progress = Math.min(1, step / totalSteps);

        if (oldAudio) {
          oldAudio.volume = Math.max(0, targetVol * (1 - progress));
        }
        if (newAudio) {
          newAudio.volume = Math.min(targetVol, targetVol * progress);
        }

        if (step >= totalSteps) {
          clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
          if (oldAudio) {
            oldAudio.pause();
            fadingAudioRef.current = null;
          }
          if (newAudio) {
            newAudio.volume = targetVol;
          }
        }
      }, stepMs);
    } else {
      if (fadeIntervalRef.current) clearInterval(fadeIntervalRef.current);
      if (fadingAudioRef.current) {
        fadingAudioRef.current.pause();
        fadingAudioRef.current = null;
      }
      if (oldAudio) {
        oldAudio.pause();
      }

      newAudio.volume = targetVol;
      const playPromise = newAudio.play();
      playPromiseRef.current = playPromise;
      playPromise
        .then(() => setIsPlaying(true))
        .catch((err) => {
          if (err.name !== 'AbortError') {
            console.warn('Play error:', err);
            handleError();
          }
        });
    }

    // Add to Recently Played
    setRecentlyPlayed((prev) => {
      const filtered = prev.filter((t) => t.id !== currentTrack.id);
      return [currentTrack, ...filtered].slice(0, 50);
    });

    return () => {
      if (bufferTimeoutId) clearTimeout(bufferTimeoutId);
      newAudio.removeEventListener('timeupdate', handleTimeUpdate);
      newAudio.removeEventListener('ended', handleEnded);
      newAudio.removeEventListener('error', handleError);
    };
  }, [currentIndex, queue]);

  // Toggle Play / Pause
  const handleTogglePlay = async () => {
    nativeService.triggerHaptic('medium');
    const audio = activeAudioRef.current;
    if (!audio || !currentTrack) return;

    audioEngine.resumeAudioContext();

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        if (playPromiseRef.current) {
          await playPromiseRef.current.catch(() => {});
        }
        const playPromise = audio.play();
        playPromiseRef.current = playPromise;
        await playPromise;
        setIsPlaying(true);
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          console.warn("Toggle play error:", err.message || err);
        }
        setIsPlaying(false);
      } finally {
        playPromiseRef.current = null;
      }
    }
  };

  // Play explicit track
  const handlePlayTrack = (track: Track, newQueue?: Track[]) => {
    audioEngine.resumeAudioContext();
    listeningInsightsService.recordTrackPlay(track.duration || 180);
    let targetQueue = queue;
    if (newQueue && newQueue.length > 0) {
      targetQueue = newQueue;
      setQueue(newQueue);
    } else if (queue.length === 0) {
      targetQueue = [track];
      setQueue([track]);
    }

    const idx = targetQueue.findIndex((t) => t.id === track.id);
    if (idx !== -1) {
      setCurrentIndex(idx);
    } else {
      setQueue([track, ...targetQueue]);
      setCurrentIndex(0);
    }
  };

  // AI & Voice Search Handlers
  const handlePlayQueryTracks = async (query: string, title?: string) => {
    setSearchQuery(query);
    setActiveTab('search');
    try {
      const tracks = await searchTracks(query, 0, 15);
      if (tracks && tracks.length > 0) {
        handlePlayTrack(tracks[0], tracks);
      }
    } catch {
      // fallback handled in search view
    }
  };

  const handleVoiceCommand = (result: VoiceSearchResult) => {
    if (result.actionTaken === 'play_liked') {
      if (likedSongs.length > 0) {
        handlePlayTrack(likedSongs[0], likedSongs);
      } else {
        setActiveTab('library');
      }
    } else if (result.queryTerm) {
      handlePlayQueryTracks(result.queryTerm);
    } else {
      setActiveTab('search');
    }
  };

  // Next Track
  const handleNext = () => {
    nativeService.triggerHaptic('light');
    audioEngine.resumeAudioContext();
    if (queue.length === 0) return;

    if (isShuffle) {
      const randomIdx = Math.floor(Math.random() * queue.length);
      setCurrentIndex(randomIdx);
      return;
    }

    if (currentIndex < queue.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else if (repeatMode === 'all') {
      setCurrentIndex(0);
    }
  };

  // Previous Track
  const handlePrev = () => {
    nativeService.triggerHaptic('light');
    audioEngine.resumeAudioContext();
    if (queue.length === 0) return;

    if (currentTime > 3 && activeAudioRef.current) {
      activeAudioRef.current.currentTime = 0;
      return;
    }

    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex(queue.length - 1);
    }
  };

  // Auto next on song finish
  const handleAutoNext = () => {
    if (repeatMode === 'one' && activeAudioRef.current) {
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current.play();
      return;
    }
    handleNext();
  };

  // Seek
  const handleSeek = (time: number) => {
    if (activeAudioRef.current) {
      activeAudioRef.current.currentTime = time;
      setCurrentTime(time);
      crossfadeTriggeredRef.current = false;
    }
  };

  // Volume Change
  const handleVolumeChange = (vol: number) => {
    setVolumeState(vol);
    setIsMuted(false);
    if (activeAudioRef.current) {
      activeAudioRef.current.volume = vol;
    }
  };

  const handleToggleMute = () => {
    const newMute = !isMuted;
    setIsMuted(newMute);
    if (activeAudioRef.current) {
      activeAudioRef.current.volume = newMute ? 0 : volume;
    }
  };

  const handleToggleShuffle = () => {
    setIsShuffle((prev) => !prev);
  };

  const handleToggleRepeat = () => {
    setRepeatMode((prev) => {
      if (prev === 'none') return 'all';
      if (prev === 'all') return 'one';
      return 'none';
    });
  };

  // Fire Mix 200+ Generation Trigger
  const handleStartFireMix = (tracks: Track[]) => {
    // Shuffle 200 tracks by default
    const shuffled = [...tracks].sort(() => Math.random() - 0.5);
    setQueue(shuffled);
    setCurrentIndex(0);
    setIsShuffle(true);
  };

  // Liked Songs Toggle
  const isLiked = (trackId: string) => {
    return likedSongs.some((t) => t.id === trackId);
  };

  const handleToggleLike = (track: Track, e: React.MouseEvent) => {
    e.stopPropagation();
    nativeService.triggerHaptic('medium');
    setLikedSongs((prev) => {
      const exists = prev.some((t) => t.id === track.id);
      if (exists) {
        return prev.filter((t) => t.id !== track.id);
      } else {
        return [track, ...prev];
      }
    });
  };

  // Playlist Management
  const handleCreatePlaylist = (name: string) => {
    const newPl: Playlist = {
      id: `playlist_${Date.now()}`,
      name,
      tracks: [],
      createdAt: Date.now(),
      userId: user?.uid
    };
    setPlaylists((prev) => [newPl, ...prev]);

    if (user) {
      savePlaylistToFirestore(user.uid, newPl);
    }
  };

  const handleDeletePlaylist = (playlistId: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== playlistId));
  };

  // MP3 Uploads
  const handleUploadMP3s = (newTracks: Track[]) => {
    setMyUploads((prev) => [...newTracks, ...prev]);
  };

  // Sync Cloud Firestore
  const handleSyncFirestore = async () => {
    if (!user) return;
    await saveLikedSongsToFirestore(user.uid, likedSongs);
    for (const pl of playlists) {
      await savePlaylistToFirestore(user.uid, pl);
    }
  };

  // Add to Queue / Playlist Handlers
  const handleAddToQueue = (track: Track) => {
    setQueue((prev) => {
      if (prev.length >= 500) {
        return [...prev.slice(1), track];
      }
      return [...prev, track];
    });
  };

  const handleAddToPlaylistPrompt = (track: Track) => {
    if (playlists.length === 0) {
      const name = prompt('Enter a new playlist name:');
      if (name && name.trim()) {
        const newPl: Playlist = {
          id: `playlist_${Date.now()}`,
          name: name.trim(),
          tracks: [track],
          createdAt: Date.now(),
          userId: user?.uid
        };
        setPlaylists((prev) => [newPl, ...prev]);
        if (user) savePlaylistToFirestore(user.uid, newPl);
      }
      return;
    }

    const playlistOptions = playlists.map((p, i) => `${i + 1}. ${p.name}`).join('\n');
    const choice = prompt(`Add "${track.title}" to which playlist?\n\n${playlistOptions}\n\nEnter playlist number (1-${playlists.length}):`);
    if (choice) {
      const num = parseInt(choice.trim(), 10);
      if (!isNaN(num) && num >= 1 && num <= playlists.length) {
        const target = playlists[num - 1];
        setPlaylists((prev) =>
          prev.map((p) => {
            if (p.id === target.id) {
              const exists = p.tracks.some((t) => t.id === track.id);
              if (exists) return p;
              const updated = { ...p, tracks: [...p.tracks, track] };
              if (user) savePlaylistToFirestore(user.uid, updated);
              return updated;
            }
            return p;
          })
        );
      }
    }
  };

  const handleLoginGoogle = async () => {
    const res = await loginWithGoogle();
    if (res) {
      setUser(res);
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#001F54] selection:text-white font-sans flex flex-col">
      {/* Top Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenEqualizer={() => setShowEqualizer(true)}
        isOfflineMode={isOfflineMode}
        onToggleOfflineMode={handleToggleOfflineMode}
        onOpenAPKModal={() => setShowAPKModal(true)}
        onOpenVoiceSearch={() => setShowVoiceModal(true)}
      />

      {/* Active Tab View Rendering */}
      <main className="w-full flex-1 pb-24">
        {activeTab === 'home' && (
          <HomeView
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
            onOpenAIStudio={() => setActiveTab('ai')}
          />
        )}

        {activeTab === 'search' && (
          <SearchView
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
            initialQuery={searchQuery}
          />
        )}

        {activeTab === 'ai' && (
          <div className="max-w-7xl mx-auto px-4 py-4">
            <AIRecommendationHub
              onPlayQueryTracks={handlePlayQueryTracks}
              onPlayTrack={handlePlayTrack}
              onOpenVoiceSearch={() => setShowVoiceModal(true)}
            />
          </div>
        )}

        {activeTab === 'radio' && (
          <RadioView
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            onTogglePlay={handleTogglePlay}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
          />
        )}

        {activeTab === 'podcasts' && (
          <PodcastsView
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayTrack={handlePlayTrack}
            onTogglePlay={handleTogglePlay}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
          />
        )}

        {activeTab === 'firemix' && (
          <FireMixView
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onStartFireMix={handleStartFireMix}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            user={user}
            likedSongs={likedSongs}
            recentlyPlayed={recentlyPlayed}
            myUploads={myUploads}
            playlists={playlists}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            isOfflineMode={isOfflineMode}
            onToggleOfflineMode={handleToggleOfflineMode}
            offlineTracks={offlineTracks}
            phoneTracks={phoneTracks}
            onImportPhoneTracks={handleImportPhoneTracks}
            onOpenAPKModal={() => setShowAPKModal(true)}
            onPlayTrack={handlePlayTrack}
            isLiked={isLiked}
            onToggleLike={handleToggleLike}
            onCreatePlaylist={handleCreatePlaylist}
            onDeletePlaylist={handleDeletePlaylist}
            onUploadMP3s={handleUploadMP3s}
            onLoginGoogle={handleLoginGoogle}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            likedCount={likedSongs.length}
            playlistsCount={playlists.length}
            uploadsCount={myUploads.length}
            onLoginGoogle={handleLoginGoogle}
            onLogout={handleLogout}
            onSyncFirestore={handleSyncFirestore}
            onOpenAdmin={() => setActiveTab('admin')}
            onOpenArtistPortal={() => setActiveTab('artist')}
          />
        )}

        {activeTab === 'admin' && (
          <div className="fixed inset-0 z-50 bg-[#030712] overflow-y-auto">
            <AdminDashboard onExitAdmin={() => setActiveTab('home')} />
          </div>
        )}

        {activeTab === 'artist' && (
          <div className="fixed inset-0 z-50 bg-[#030712] overflow-y-auto">
            <ArtistPortal onExitPortal={() => setActiveTab('home')} />
          </div>
        )}
      </main>

      {/* Floating Bottom Player Bar */}
      <PlayerBar
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        crossfadeDuration={crossfadeDuration}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onOpenFullScreen={() => setShowFullScreenPlayer(true)}
        onOpenLyrics={() => setShowLyrics(true)}
        onOpenQueue={() => setShowQueue(true)}
        onOpenEqualizer={() => setShowEqualizer(true)}
        onToggleCrossfade={handleToggleCrossfade}
        isLiked={currentTrack ? isLiked(currentTrack.id) : false}
        onToggleLike={handleToggleLike}
      />

      {/* Fixed Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Fullscreen Player Modal */}
      <FullScreenPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        duration={duration}
        volume={volume}
        isMuted={isMuted}
        isShuffle={isShuffle}
        repeatMode={repeatMode}
        crossfadeDuration={crossfadeDuration}
        isOpen={showFullScreenPlayer}
        onClose={() => setShowFullScreenPlayer(false)}
        onTogglePlay={handleTogglePlay}
        onNext={handleNext}
        onPrev={handlePrev}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
        onToggleShuffle={handleToggleShuffle}
        onToggleRepeat={handleToggleRepeat}
        onToggleCrossfade={handleToggleCrossfade}
        isLiked={currentTrack ? isLiked(currentTrack.id) : false}
        onToggleLike={handleToggleLike}
        onOpenLyrics={() => setShowLyrics(true)}
        onOpenQueue={() => setShowQueue(true)}
        onOpenEqualizer={() => setShowEqualizer(true)}
        onAddToQueue={handleAddToQueue}
        onAddToPlaylistPrompt={handleAddToPlaylistPrompt}
      />

      {/* Lyrics Drawer Modal */}
      <LyricsModal
        track={currentTrack}
        currentTime={currentTime}
        isOpen={showLyrics}
        onClose={() => setShowLyrics(false)}
      />

      {/* Sound Booster & Equalizer Modal */}
      <EqualizerModal
        isOpen={showEqualizer}
        onClose={() => setShowEqualizer(false)}
      />

      {/* Queue Drawer Modal */}
      <QueueModal
        queue={queue}
        currentIndex={currentIndex}
        isOpen={showQueue}
        onClose={() => setShowQueue(false)}
        onSelectTrack={(index) => setCurrentIndex(index)}
        onClearQueue={() => {
          setQueue([]);
          setCurrentIndex(-1);
          setIsPlaying(false);
          if (activeAudioRef.current) activeAudioRef.current.pause();
        }}
        isLiked={isLiked}
        onToggleLike={handleToggleLike}
      />
      {/* APK Download Modal */}
      <APKDownloadModal
        isOpen={showAPKModal}
        onClose={() => setShowAPKModal(false)}
      />

      {/* Max Fire AI Voice Modal */}
      <AIVoiceModal
        isOpen={showVoiceModal}
        onClose={() => setShowVoiceModal(false)}
        onVoiceCommand={handleVoiceCommand}
      />

      {/* In-App Release Update Modal */}
      <InAppUpdateModal
        versionInfo={versionInfo}
        isOpen={showUpdateModal}
        onClose={() => setShowUpdateModal(false)}
      />

      {/* Maintenance Mode Overlay */}
      {isMaintenanceMode && !bypassMaintenance && (
        <MaintenanceModeBanner
          isAdmin={user?.email === 'admin@maxfiremusic.com'}
          onBypass={() => setBypassMaintenance(true)}
        />
      )}
    </div>
  );
}
