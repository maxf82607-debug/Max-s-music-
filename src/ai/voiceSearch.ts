import { VoiceSearchResult } from './types';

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

  public checkSupport(): boolean {
    if (typeof window === 'undefined') return false;
    return !!(window.SpeechRecognition || window.webkitSpeechRecognition);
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

  public listen(
    onResult: (result: VoiceSearchResult) => void,
    onError: (errorMsg: string) => void
  ): void {
    this.stopListening();

    const SpeechRec = typeof window !== 'undefined'
      ? (window.SpeechRecognition || window.webkitSpeechRecognition)
      : null;

    if (!SpeechRec) {
      onError('Voice recognition is not supported in this browser environment.');
      return;
    }

    try {
      const recognition = new SpeechRec();
      this.activeRecognition = recognition;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: SpeechRecognitionEvent) => {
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
          onError('Microphone access is turned off or restricted.');
        } else if (errType === 'no-speech') {
          onError('No speech detected. Speak clearly or tap a command below.');
        } else if (errType === 'audio-capture') {
          onError('No microphone found on your device.');
        } else {
          onError('Microphone input is currently unavailable.');
        }
      };

      recognition.onend = () => {
        this.activeRecognition = null;
      };

      recognition.start();
    } catch (err) {
      this.activeRecognition = null;
      onError('Microphone access is currently unavailable.');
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
