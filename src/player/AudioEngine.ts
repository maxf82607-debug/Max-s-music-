import { Track, RepeatMode } from '../types';
import { playbackStateManager, PlaybackState } from './PlaybackState';
import { queueManager } from './QueueManager';
import { equalizer } from './Equalizer';
import { mediaSession } from './MediaSession';
import { bufferManager } from './BufferManager';
import { sleepTimer } from './SleepTimer';

export class AudioEngine {
  private audioElement: HTMLAudioElement;

  constructor() {
    this.audioElement = new Audio();
    this.setupAudioListeners();
    this.setupSleepTimerListeners();
  }

  private setupAudioListeners() {
    const audio = this.audioElement;

    audio.addEventListener('play', () => {
      playbackStateManager.setState({ isPlaying: true, error: null });
      this.updateMediaSession();
    });

    audio.addEventListener('pause', () => {
      playbackStateManager.setState({ isPlaying: false });
      this.updateMediaSession();
    });

    audio.addEventListener('waiting', () => {
      playbackStateManager.setState({ isBuffering: true });
    });

    audio.addEventListener('playing', () => {
      playbackStateManager.setState({ isBuffering: false, isPlaying: true });
    });

    audio.addEventListener('timeupdate', () => {
      playbackStateManager.setState({
        currentTime: audio.currentTime,
        duration: audio.duration || 0
      });
    });

    audio.addEventListener('ended', () => {
      this.handleTrackEnded();
    });

    audio.addEventListener('error', (e) => {
      console.warn('Audio playback error:', e);
      playbackStateManager.setState({
        isPlaying: false,
        isBuffering: false,
        error: 'Failed to load or play audio track'
      });
    });
  }

  private setupSleepTimerListeners() {
    sleepTimer.onExpire(() => {
      this.pause();
    });
  }

  public attachWebAudio() {
    equalizer.attachToAudioElement(this.audioElement);
  }

  public async playTrack(track: Track) {
    playbackStateManager.setState({ currentTrack: track, error: null, isBuffering: true });
    this.audioElement.src = track.streamUrl;
    this.attachWebAudio();

    try {
      await this.audioElement.play();
      this.updateMediaSession();

      // Preload next track
      const nextTrack = queueManager.getNextTrack('none');
      if (nextTrack) {
        bufferManager.preloadNextTrack(nextTrack);
      }
    } catch (e: any) {
      console.warn('Playback error:', e);
      playbackStateManager.setState({
        isPlaying: false,
        isBuffering: false,
        error: 'Cannot stream selected track'
      });
    }
  }

  public async play() {
    try {
      equalizer.resumeAudioContext();
      await this.audioElement.play();
      playbackStateManager.setState({ isPlaying: true });
    } catch (e) {
      console.warn('Play trigger failed', e);
    }
  }

  public pause() {
    this.audioElement.pause();
    playbackStateManager.setState({ isPlaying: false });
  }

  public togglePlay() {
    if (this.audioElement.paused) {
      this.play();
    } else {
      this.pause();
    }
  }

  public seek(seconds: number) {
    if (isFinite(seconds)) {
      this.audioElement.currentTime = seconds;
      playbackStateManager.setState({ currentTime: seconds });
    }
  }

  public setVolume(volume: number) {
    const clamped = Math.max(0, Math.min(1, volume));
    this.audioElement.volume = clamped;
    playbackStateManager.setState({ volume: clamped });
  }

  public setPlaybackSpeed(speed: number) {
    this.audioElement.playbackRate = speed;
    playbackStateManager.setState({ playbackSpeed: speed });
  }

  public async next() {
    const state = playbackStateManager.getState();
    const nextTrack = queueManager.getNextTrack(state.repeatMode);
    if (nextTrack) {
      await this.playTrack(nextTrack);
    } else {
      this.pause();
    }
  }

  public async prev() {
    const prevTrack = queueManager.getPrevTrack();
    if (prevTrack) {
      await this.playTrack(prevTrack);
    }
  }

  private handleTrackEnded() {
    sleepTimer.handleTrackEnd();
    const state = playbackStateManager.getState();

    if (state.repeatMode === 'one' && state.currentTrack) {
      this.seek(0);
      this.play();
    } else {
      this.next();
    }
  }

  private updateMediaSession() {
    const state = playbackStateManager.getState();
    mediaSession.update(state.currentTrack, state.isPlaying, {
      onPlay: () => this.play(),
      onPause: () => this.pause(),
      onNext: () => this.next(),
      onPrev: () => this.prev(),
      onSeek: (time) => this.seek(time)
    });
  }
}

export const audioEngineInstance = new AudioEngine();
