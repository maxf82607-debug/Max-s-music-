export interface EqualizerSettings {
  enabled: boolean;
  preset: string;
  bassBoost: number; // 0 to 100
  volumeBoost: number; // 100 to 200 (%)
  trebleBoost: number; // 0 to 100
  spatial3D: boolean;
  bands: number[]; // 10 band values in dB (-12 to +12)
}

export const FREQUENCY_BANDS = [
  '32Hz', '64Hz', '125Hz', '250Hz', '500Hz',
  '1kHz', '2kHz', '4kHz', '8kHz', '16kHz'
];

export const PRESETS: Record<string, number[]> = {
  Flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  'Bass Booster': [8, 6, 5, 3, 1, 0, 0, 0, 0, 0],
  'Super Bass': [12, 10, 8, 4, 1, -1, 0, 1, 2, 2],
  'Treble Booster': [0, 0, 0, 0, 0, 2, 4, 7, 9, 11],
  'Vocal Boost': [-2, -1, 1, 3, 6, 6, 4, 2, 0, -1],
  Rock: [5, 4, 2, -1, -2, 1, 3, 5, 6, 6],
  Pop: [2, 4, 7, 5, 1, -1, 2, 4, 5, 4],
  'Hip-Hop / Afrobeats': [7, 6, 3, 0, -2, 1, 3, 2, 4, 5],
  Electronic: [6, 5, 1, -2, 2, 4, 3, 5, 7, 6],
  Jazz: [3, 2, 0, 2, 2, 2, 3, 4, 5, 5],
  Classical: [4, 3, 2, 2, -1, -1, 0, 2, 4, 4]
};

export const DEFAULT_EQ_SETTINGS: EqualizerSettings = {
  enabled: true,
  preset: 'Bass Booster',
  bassBoost: 60,
  volumeBoost: 120,
  trebleBoost: 30,
  spatial3D: true,
  bands: PRESETS['Bass Booster']
};

class AudioEngine {
  private audioCtx: AudioContext | null = null;
  private sourceNodeMap = new WeakMap<HTMLAudioElement, MediaElementAudioSourceNode>();
  private gainNode: GainNode | null = null;
  private bassFilter: BiquadFilterNode | null = null;
  private trebleFilter: BiquadFilterNode | null = null;
  private bandFilters: BiquadFilterNode[] = [];
  private settings: EqualizerSettings = DEFAULT_EQ_SETTINGS;

  constructor() {
    this.loadSettings();
  }

  public loadSettings(): EqualizerSettings {
    try {
      const saved = localStorage.getItem('maxfire_eq_settings');
      if (saved) {
        this.settings = { ...DEFAULT_EQ_SETTINGS, ...JSON.parse(saved) };
      }
    } catch {
      this.settings = DEFAULT_EQ_SETTINGS;
    }
    return this.settings;
  }

  public saveSettings(newSettings: EqualizerSettings) {
    this.settings = newSettings;
    try {
      localStorage.setItem('maxfire_eq_settings', JSON.stringify(newSettings));
    } catch (e) {
      console.warn('Could not save EQ settings to localStorage', e);
    }
    this.applyNodeSettings();
  }

  public getSettings(): EqualizerSettings {
    return { ...this.settings };
  }

  public resumeAudioContext() {
    try {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume();
      }
    } catch (e) {
      // Ignored
    }
  }

  public attachToAudioElement(audioElement: HTMLAudioElement) {
    if (!audioElement) return;

    try {
      if (!this.audioCtx) {
        const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtxClass) return;
        this.audioCtx = new AudioCtxClass();
      }

      this.resumeAudioContext();

      // Check if source node is already attached
      let source = this.sourceNodeMap.get(audioElement);
      if (!source) {
        try {
          source = this.audioCtx.createMediaElementSource(audioElement);
          this.sourceNodeMap.set(audioElement, source);

          // Build processing pipeline
          this.gainNode = this.audioCtx.createGain();

          this.bassFilter = this.audioCtx.createBiquadFilter();
          this.bassFilter.type = 'lowshelf';
          this.bassFilter.frequency.value = 150;

          this.trebleFilter = this.audioCtx.createBiquadFilter();
          this.trebleFilter.type = 'highshelf';
          this.trebleFilter.frequency.value = 6000;

          const freqs = [32, 64, 125, 250, 500, 1000, 2000, 4000, 8000, 16000];
          this.bandFilters = freqs.map((f) => {
            const filter = this.audioCtx!.createBiquadFilter();
            filter.type = 'peaking';
            filter.frequency.value = f;
            filter.Q.value = 1.4;
            return filter;
          });

          // Connect chain: source -> bass -> treble -> bandFilters... -> gain -> destination
          let prevNode: AudioNode = source;
          prevNode.connect(this.bassFilter);
          prevNode = this.bassFilter;

          prevNode.connect(this.trebleFilter);
          prevNode = this.trebleFilter;

          for (const bandFilter of this.bandFilters) {
            prevNode.connect(bandFilter);
            prevNode = bandFilter;
          }

          prevNode.connect(this.gainNode);
          this.gainNode.connect(this.audioCtx.destination);
        } catch (mediaElementSourceErr) {
          console.info('Direct native audio output active (CORS / Media element source bypass):', mediaElementSourceErr);
        }
      }

      this.applyNodeSettings();
    } catch (err) {
      console.info('Audio Engine Web Audio API initialization fallback:', err);
    }
  }

  private applyNodeSettings() {
    if (!this.settings.enabled) {
      if (this.gainNode) this.gainNode.gain.value = 1.0;
      if (this.bassFilter) this.bassFilter.gain.value = 0;
      if (this.trebleFilter) this.trebleFilter.gain.value = 0;
      this.bandFilters.forEach((f) => (f.gain.value = 0));
      return;
    }

    if (this.gainNode) {
      // Volume Booster: 100% = 1.0, 200% = 2.0 gain factor
      this.gainNode.gain.value = (this.settings.volumeBoost / 100);
    }

    if (this.bassFilter) {
      // Bass booster: 0 to 100 -> 0dB to +12dB boost
      this.bassFilter.gain.value = (this.settings.bassBoost / 100) * 12;
    }

    if (this.trebleFilter) {
      // Treble booster: 0 to 100 -> 0dB to +10dB boost
      this.trebleFilter.gain.value = (this.settings.trebleBoost / 100) * 10;
    }

    if (this.bandFilters && this.bandFilters.length === 10) {
      this.settings.bands.forEach((val, idx) => {
        if (this.bandFilters[idx]) {
          this.bandFilters[idx].gain.value = val;
        }
      });
    }
  }
}

export const audioEngine = new AudioEngine();
