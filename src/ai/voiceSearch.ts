import { VoiceSearchResult } from './types';

export type VoiceEngineStatus = 
  | 'Ready'
  | 'Listening'
  | 'Processing'
  | 'Permission Required'
  | 'Unsupported Browser'
  | 'Preview Restricted'
  | 'Offline';

// Web Speech API interface definitions
interface SpeechRecognitionEvent {
  resultIndex: number;
  results: {
    [key: number]: {
      [key: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionInstance {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onstart?: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionInstance;
    webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
  }
}

export class VoiceSearchEngine {
  private activeRecognition: SpeechRecognitionInstance | null = null;
  private isRetryingAfterPermission: boolean = false;

  public checkSupport(): boolean {
    if (typeof window === 'undefined') return false;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  public isInIframePreview(): boolean {
    if (typeof window === 'undefined') return false;
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  }

  public isOnline(): boolean {
    if (typeof window === 'undefined') return true;
    return navigator.onLine !== false;
  }

  public stopListening(): void {
    if (this.activeRecognition) {
      try {
        this.activeRecognition.stop();
      } catch {
        // Ignore stop errors
      }
      this.activeRecognition = null;
    }
  }

  public async requestMicrophonePermission(): Promise<boolean> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      return false;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      return true;
    } catch {
      return false;
    }
  }

  public async listen(
    onResult: (result: VoiceSearchResult) => void,
    onError: (errorMsg: string, status: VoiceEngineStatus) => void,
    onStatusChange?: (status: VoiceEngineStatus) => void
  ): Promise<void> {
    this.stopListening();

    if (!this.isOnline()) {
      onError('Device is offline. Voice recognition requires an active network connection.', 'Offline');
      return;
    }

    const SpeechRec = typeof window !== 'undefined'
      ? (window.SpeechRecognition || window.webkitSpeechRecognition)
      : null;

    if (!SpeechRec) {
      onError('Voice recognition is not supported in this browser. Tap or type a command below.', 'Unsupported Browser');
      return;
    }

    onStatusChange?.('Permission Required');
    const micGranted = await this.requestMicrophonePermission();

    if (!micGranted && this.isInIframePreview()) {
      onError('Voice recognition is not available in this preview. Use the deployed app or tap the command buttons.', 'Preview Restricted');
      return;
    }

    try {
      const recognition = new SpeechRec();
      this.activeRecognition = recognition;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        onStatusChange?.('Listening');
      };

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        onStatusChange?.('Processing');
        this.activeRecognition = null;
        if (event.results && event.results[0] && event.results[0][0]) {
          const transcript = event.results[0][0].transcript.toLowerCase().trim();
          const parsed = this.parseVoiceCommand(transcript);
          onResult(parsed);
        }
      };

      recognition.onerror = (err) => {
        this.activeRecognition = null;
        const errType = err?.error || '';

        if (errType === 'not-allowed' || errType === 'service-not-allowed' || errType === 'permission-denied') {
          if (!this.isRetryingAfterPermission && micGranted) {
            this.isRetryingAfterPermission = true;
            setTimeout(() => {
              this.listen(onResult, onError, onStatusChange);
            }, 300);
            return;
          }
          this.isRetryingAfterPermission = false;
          if (this.isInIframePreview()) {
            onError('Voice recognition is not available in this preview. Use the deployed app or tap the command buttons.', 'Preview Restricted');
          } else {
            onError('Microphone access was denied or restricted. Please grant microphone permission.', 'Permission Required');
          }
        } else if (errType === 'no-speech') {
          onError('No speech detected. Speak clearly or tap a command below.', 'Ready');
        } else if (errType === 'audio-capture') {
          onError('No microphone was found on your device.', 'Unsupported Browser');
        } else if (errType === 'network') {
          onError('Network connection error while connecting to voice service.', 'Offline');
        } else if (errType === 'aborted') {
          onStatusChange?.('Ready');
        } else {
          onError('Microphone input is currently unavailable. Tap or type a command below.', 'Ready');
        }
      };

      recognition.onend = () => {
        this.activeRecognition = null;
      };

      recognition.start();
    } catch {
      this.activeRecognition = null;
      if (this.isInIframePreview()) {
        onError('Voice recognition is not available in this preview. Use the deployed app or tap the command buttons.', 'Preview Restricted');
      } else {
        onError('Voice input is unavailable. Tap or type a command below.', 'Ready');
      }
    }
  }

  public parseVoiceCommand(transcript: string): VoiceSearchResult {
    const text = transcript.toLowerCase();

    if (text.includes('liked') || text.includes('favorites') || text.includes('my songs')) {
      return {
        transcript,
        actionTaken: 'play_liked',
        message: 'Opening your Liked Songs library...'
      };
    }

    if (text.includes('play afrobeats') || text.includes('afro')) {
      return {
        transcript,
        actionTaken: 'play_genre',
        queryTerm: 'Afrobeats',
        message: 'Queuing fresh Afrobeats hits...'
      };
    }

    if (text.includes('play phonk') || text.includes('drift')) {
      return {
        transcript,
        actionTaken: 'play_genre',
        queryTerm: 'Phonk',
        message: 'Launching Phonk drift bass beats...'
      };
    }

    if (text.includes('workout') || text.includes('gym')) {
      return {
        transcript,
        actionTaken: 'play_mood',
        queryTerm: 'Workout',
        message: 'Loading High-Octane Workout playlist...'
      };
    }

    if (text.includes('gospel') || text.includes('worship')) {
      return {
        transcript,
        actionTaken: 'play_genre',
        queryTerm: 'Gospel',
        message: 'Playing Gospel & Praise selections...'
      };
    }

    if (text.includes('lofi') || text.includes('study') || text.includes('chill')) {
      return {
        transcript,
        actionTaken: 'play_genre',
        queryTerm: 'Lofi',
        message: 'Playing Lo-Fi Chill & Study waves...'
      };
    }

    // Default search fallback
    const cleaned = text.replace('play', '').replace('search for', '').replace('find', '').trim();
    return {
      transcript,
      actionTaken: 'search',
      queryTerm: cleaned || text,
      message: `Searching Max Fire Music for "${cleaned || text}"...`
    };
  }
}

export const voiceSearchEngine = new VoiceSearchEngine();

