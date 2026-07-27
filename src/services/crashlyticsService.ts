/**
 * Crashlytics & Exception Reporting Service for Max Fire Music v2.0
 * Captures non-fatal exceptions, unhandled rejections, and device diagnostic logs.
 */

export interface CrashReport {
  id: string;
  timestamp: string;
  message: string;
  stack?: string;
  componentStack?: string;
  severity: 'FATAL' | 'NON_FATAL' | 'WARNING';
  appVersion: string;
  deviceInfo: {
    userAgent: string;
    platform: string;
    viewport: string;
    onlineStatus: boolean;
  };
  customKeys?: Record<string, string | number | boolean>;
}

class CrashlyticsService {
  private readonly STORAGE_KEY = 'maxfire_crash_reports_v2';
  private reports: CrashReport[] = [];
  private isInitialized = false;

  public init(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;
    this.loadReports();

    // Global uncaught error listener
    window.addEventListener('error', (event) => {
      this.recordError(event.error || new Error(event.message), 'FATAL', {
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno
      });
    });

    // Global unhandled promise rejection listener
    window.addEventListener('unhandledrejection', (event) => {
      const reason = event.reason instanceof Error ? event.reason : new Error(String(event.reason));
      this.recordError(reason, 'NON_FATAL', { type: 'unhandled_promise_rejection' });
    });
  }

  private loadReports(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.reports = JSON.parse(stored);
      }
    } catch {
      this.reports = [];
    }
  }

  private saveReports(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.reports.slice(0, 100)));
    } catch {
      // Ignore
    }
  }

  public recordError(
    error: Error | string,
    severity: CrashReport['severity'] = 'NON_FATAL',
    customKeys?: Record<string, string | number | boolean>
  ): CrashReport {
    const message = typeof error === 'string' ? error : error.message || 'Unknown exception';
    const stack = typeof error === 'object' && error.stack ? error.stack : undefined;

    const report: CrashReport = {
      id: `crash-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      message,
      stack,
      severity,
      appVersion: '2.0.0',
      deviceInfo: {
        userAgent: navigator.userAgent,
        platform: navigator.platform,
        viewport: `${window.innerWidth}x${window.innerHeight}`,
        onlineStatus: navigator.onLine
      },
      customKeys
    };

    this.reports.unshift(report);
    this.saveReports();

    // Console logging in dev mode
    if (process.env.NODE_ENV !== 'production') {
      console.error(`[Crashlytics] Recorded ${severity} exception:`, message);
    }

    return report;
  }

  public getReports(limit = 50): CrashReport[] {
    return this.reports.slice(0, limit);
  }

  public clearReports(): void {
    this.reports = [];
    this.saveReports();
  }
}

export const crashlyticsService = new CrashlyticsService();
crashlyticsService.init();
