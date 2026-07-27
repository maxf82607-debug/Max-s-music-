/**
 * In-App Release & Version Update Management Service for Max Fire Music v2.0
 */

export interface VersionInfo {
  currentVersion: string;
  latestVersion: string;
  minRequiredVersion: string;
  updateAvailable: boolean;
  forceUpdate: boolean;
  releaseNotes: string[];
  releaseDate: string;
  downloadUrl?: string;
}

class AppUpdateService {
  private readonly CURRENT_VERSION = '2.0.0';

  public checkVersion(): VersionInfo {
    // Simulated remote version config
    const remoteConfig = {
      latestVersion: '2.0.0',
      minRequiredVersion: '1.5.0',
      releaseNotes: [
        'Added Max Fire AI Voice Search & Assistant',
        'Added AI Recommendation Hub with genre mood boards',
        'Improved offline playback stability & audio equalizer presets',
        'Enhanced SRE Security monitoring and Firestore rules hardening'
      ],
      releaseDate: '2026-07-27',
      downloadUrl: 'https://play.google.com/store/apps/details?id=com.maxfiremusic.app'
    };

    const isOutdated = this.compareVersions(this.CURRENT_VERSION, remoteConfig.latestVersion) < 0;
    const isForceUpdate = this.compareVersions(this.CURRENT_VERSION, remoteConfig.minRequiredVersion) < 0;

    return {
      currentVersion: this.CURRENT_VERSION,
      latestVersion: remoteConfig.latestVersion,
      minRequiredVersion: remoteConfig.minRequiredVersion,
      updateAvailable: isOutdated,
      forceUpdate: isForceUpdate,
      releaseNotes: remoteConfig.releaseNotes,
      releaseDate: remoteConfig.releaseDate,
      downloadUrl: remoteConfig.downloadUrl
    };
  }

  /**
   * Compare semver strings (e.g. "2.0.0" vs "1.5.0")
   * Returns negative if v1 < v2, positive if v1 > v2, 0 if equal
   */
  public compareVersions(v1: string, v2: string): number {
    const parts1 = v1.split('.').map(Number);
    const parts2 = v2.split('.').map(Number);
    const len = Math.max(parts1.length, parts2.length);

    for (let i = 0; i < len; i++) {
      const p1 = parts1[i] || 0;
      const p2 = parts2[i] || 0;
      if (p1 < p2) return -1;
      if (p1 > p2) return 1;
    }
    return 0;
  }
}

export const appUpdateService = new AppUpdateService();
