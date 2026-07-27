import { AIPrivacySettings } from './types';

const DEFAULT_SETTINGS: AIPrivacySettings = {
  enablePersonalization: true,
  storeListeningHistory: true,
  allowVoiceSearch: true,
  allowSmartNotifications: true
};

class AIPrivacyService {
  private settings: AIPrivacySettings = DEFAULT_SETTINGS;

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const saved = localStorage.getItem('maxfire_ai_privacy');
      if (saved) {
        this.settings = JSON.parse(saved);
      }
    } catch {
      //
    }
  }

  public getSettings(): AIPrivacySettings {
    return { ...this.settings };
  }

  public updateSettings(updates: Partial<AIPrivacySettings>) {
    this.settings = { ...this.settings, ...updates };
    this.saveToStorage();
  }

  public clearListeningHistory() {
    try {
      localStorage.removeItem('maxfire_listening_history');
      localStorage.removeItem('maxfire_ai_insights');
    } catch {
      //
    }
  }

  public exportListeningData(): string {
    const data = {
      exportTimestamp: new Date().toISOString(),
      privacySettings: this.settings,
      history: localStorage.getItem('maxfire_listening_history') || '[]',
      insights: localStorage.getItem('maxfire_ai_insights') || '{}'
    };
    return JSON.stringify(data, null, 2);
  }

  private saveToStorage() {
    try {
      localStorage.setItem('maxfire_ai_privacy', JSON.stringify(this.settings));
    } catch {
      //
    }
  }
}

export const aiPrivacyService = new AIPrivacyService();
