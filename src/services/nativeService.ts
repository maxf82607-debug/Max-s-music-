import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { App } from '@capacitor/app';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Track } from '../types';

export class NativeService {
  private static instance: NativeService;
  private isCapacitorNative = false;

  private constructor() {
    this.checkPlatform();
  }

  public static getInstance(): NativeService {
    if (!NativeService.instance) {
      NativeService.instance = new NativeService();
    }
    return NativeService.instance;
  }

  private checkPlatform() {
    this.isCapacitorNative = typeof (window as any)?.Capacitor !== 'undefined' && (window as any)?.Capacitor?.isNativePlatform();
  }

  public async initNativeFeatures(onDeepLink?: (url: string) => void) {
    if (this.isCapacitorNative) {
      try {
        await StatusBar.setStyle({ style: Style.Dark });
        await StatusBar.setBackgroundColor({ color: '#030712' });
      } catch (e) {
        console.warn('StatusBar init error:', e);
      }

      try {
        await SplashScreen.hide();
      } catch (e) {
        console.warn('SplashScreen hide error:', e);
      }

      try {
        App.addListener('appUrlOpen', (data) => {
          console.log('App opened with URL:', data.url);
          if (onDeepLink) {
            onDeepLink(data.url);
          }
        });
      } catch (e) {
        console.warn('Deep link listener error:', e);
      }

      try {
        await LocalNotifications.requestPermissions();
      } catch (e) {
        console.warn('LocalNotifications permission request error:', e);
      }
    }
  }

  public triggerHaptic(type: 'light' | 'medium' | 'heavy' | 'selection' = 'light') {
    try {
      if (this.isCapacitorNative) {
        if (type === 'selection') {
          Haptics.selectionStart();
        } else {
          const styleMap = {
            light: ImpactStyle.Light,
            medium: ImpactStyle.Medium,
            heavy: ImpactStyle.Heavy
          };
          Haptics.impact({ style: styleMap[type] });
        }
      } else if (typeof navigator !== 'undefined' && navigator.vibrate) {
        const durationMap = { light: 10, medium: 25, heavy: 40, selection: 15 };
        navigator.vibrate(durationMap[type]);
      }
    } catch (e) {
      // Ignore haptic errors on unsupported hardware
    }
  }

  public async shareTrack(track: Track) {
    const title = track.title;
    const text = `Listen to "${track.title}" by ${track.artist} on Max Fire Music! 🎧🔥`;
    const url = window.location.origin;

    try {
      if (this.isCapacitorNative) {
        await Share.share({
          title,
          text,
          url,
          dialogTitle: 'Share Song with Friends'
        });
      } else if (navigator.share) {
        await navigator.share({ title, text, url });
      } else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        alert('Song link copied to clipboard!');
      }
    } catch (e) {
      console.warn('Share error:', e);
    }
  }

  public updateMediaSession(
    track: Track | null,
    isPlaying: boolean,
    handlers: {
      onPlay?: () => void;
      onPause?: () => void;
      onNext?: () => void;
      onPrev?: () => void;
      onSeek?: (time: number) => void;
    }
  ) {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) {
      return;
    }

    if (!track) {
      navigator.mediaSession.playbackState = 'none';
      return;
    }

    navigator.mediaSession.metadata = new MediaMetadata({
      title: track.title,
      artist: track.artist || 'Unknown Artist',
      album: track.genre || 'Max Fire Music Stream',
      artwork: [
        {
          src: track.artwork || 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=80',
          sizes: '512x512',
          type: 'image/jpeg'
        }
      ]
    });

    navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';

    const actionMap: Array<[MediaSessionAction, (() => void) | undefined]> = [
      ['play', handlers.onPlay],
      ['pause', handlers.onPause],
      ['nexttrack', handlers.onNext],
      ['previoustrack', handlers.onPrev]
    ];

    actionMap.forEach(([action, handler]) => {
      try {
        if (handler) {
          navigator.mediaSession.setActionHandler(action, handler);
        } else {
          navigator.mediaSession.setActionHandler(action, null);
        }
      } catch (e) {
        // Action might not be supported on browser
      }
    });

    try {
      if (handlers.onSeek) {
        navigator.mediaSession.setActionHandler('seekto', (details) => {
          if (details.seekTime !== undefined && handlers.onSeek) {
            handlers.onSeek(details.seekTime);
          }
        });
      }
    } catch (e) {
      // Seek action handler fallback
    }
  }

  public async schedulePlaybackNotification(track: Track) {
    try {
      if (this.isCapacitorNative) {
        await LocalNotifications.schedule({
          notifications: [
            {
              title: `Playing: ${track.title}`,
              body: `${track.artist} - Max Fire Music Streaming`,
              id: 1001,
              schedule: { at: new Date(Date.now() + 100) },
              smallIcon: 'ic_stat_icon_config_sample',
              actionTypeId: 'MEDIA_CONTROLS',
              extra: { trackId: track.id }
            }
          ]
        });
      }
    } catch (e) {
      console.warn('Playback notification error:', e);
    }
  }
}

export const nativeService = NativeService.getInstance();
