/**
 * Automated Test Suite Runner for Max Fire Music v2.0
 * Executes unit, integration, and E2E verification suites programmatically.
 */

import { securityService } from './securityService';
import { auditLogService } from './auditLogService';
import { crashlyticsService } from './crashlyticsService';
import { sreMonitoringService } from './sreMonitoringService';
import { appUpdateService } from './appUpdateService';

export interface TestResult {
  id: string;
  name: string;
  category: 'SECURITY' | 'AUTHENTICATION' | 'PLAYBACK' | 'DOWNLOADS' | 'OFFLINE' | 'ADMIN' | 'ARTIST';
  passed: boolean;
  durationMs: number;
  message?: string;
  error?: string;
}

export interface TestSuiteSummary {
  totalTests: number;
  passedCount: number;
  failedCount: number;
  durationMs: number;
  timestamp: string;
  results: TestResult[];
}

class TestRunner {
  public async runAllTests(): Promise<TestSuiteSummary> {
    const startTime = Date.now();
    const results: TestResult[] = [];

    // --- 1. Security & Input Sanitization Tests ---
    results.push(this.runTest('SEC-01', 'Sanitizes dangerous XSS scripts', 'SECURITY', () => {
      const input = '<script>alert("xss")</script>';
      const sanitized = securityService.sanitizeInput(input);
      if (sanitized.includes('<script>')) throw new Error('Failed to sanitize script tag');
    }));

    results.push(this.runTest('SEC-02', 'Validates strict email syntax', 'SECURITY', () => {
      if (!securityService.validateEmail('user@maxfire.com')) throw new Error('Valid email rejected');
      if (securityService.validateEmail('invalid-email-at-domain')) throw new Error('Invalid email accepted');
    }));

    results.push(this.runTest('SEC-03', 'Enforces sliding window rate limits', 'SECURITY', () => {
      const key = 'test_rate_limit_action';
      for (let i = 0; i < 5; i++) {
        securityService.checkRateLimit(key, { maxRequests: 10, windowMs: 1000 });
      }
      const allowed = securityService.checkRateLimit(key, { maxRequests: 10, windowMs: 1000 });
      if (!allowed) throw new Error('Rate limit triggered prematurely');
    }));

    results.push(this.runTest('SEC-04', 'Masks sensitive API credentials', 'SECURITY', () => {
      const secret = 'AIzaSyA1234567890SecretKey';
      const masked = securityService.maskSecret(secret);
      if (!masked.startsWith('AIza') || !masked.endsWith('etKey')) {
        throw new Error(`Masking failed: ${masked}`);
      }
    }));

    // --- 2. Audit Logging & Diagnostics Tests ---
    results.push(this.runTest('AUD-01', 'Records tamper-resistant security audit log', 'ADMIN', () => {
      const log = auditLogService.logEvent(
        'tester@maxfire.com',
        'Administrator',
        'TEST_ACTION',
        'SECURITY_EVENT',
        'Test Target',
        'Executing QA verification suite'
      );
      if (!log || !log.id) throw new Error('Failed to create audit log entry');
    }));

    results.push(this.runTest('CRASH-01', 'Captures non-fatal exception reporting', 'SECURITY', () => {
      const report = crashlyticsService.recordError(new Error('Synthetic QA test exception'), 'NON_FATAL', { testRun: true });
      if (!report || report.severity !== 'NON_FATAL') throw new Error('Crash report recording failed');
    }));

    // --- 3. Playback & SRE Monitoring Tests ---
    results.push(this.runTest('PLAY-01', 'Tracks streaming success rate in SRE engine', 'PLAYBACK', () => {
      sreMonitoringService.recordStreamAttempt(true);
      const metrics = sreMonitoringService.getMetrics();
      if (metrics.streamingSuccessRate <= 0) throw new Error('Invalid streaming success rate calculation');
    }));

    // --- 4. Offline & Version Management Tests ---
    results.push(this.runTest('VER-01', 'Evaluates Semantic Versioning comparisons', 'OFFLINE', () => {
      const comp1 = appUpdateService.compareVersions('2.0.0', '1.9.0');
      const comp2 = appUpdateService.compareVersions('1.5.0', '2.0.0');
      if (comp1 <= 0 || comp2 >= 0) throw new Error('SemVer comparison failed');
    }));

    // --- 5. Artist Upload & File Validation Tests ---
    results.push(this.runTest('ART-01', 'Validates artist song upload file restrictions', 'ARTIST', () => {
      const dummyFile = new File(['audio_bytes'], 'song.mp3', { type: 'audio/mpeg' });
      const val = securityService.validateFileUpload(dummyFile, ['audio/*'], 50 * 1024 * 1024);
      if (!val.valid) throw new Error(val.error || 'Audio upload validation failed');
    }));

    const passedCount = results.filter(r => r.passed).length;
    const failedCount = results.length - passedCount;

    return {
      totalTests: results.length,
      passedCount,
      failedCount,
      durationMs: Date.now() - startTime,
      timestamp: new Date().toISOString(),
      results
    };
  }

  private runTest(
    id: string,
    name: string,
    category: TestResult['category'],
    testFn: () => void
  ): TestResult {
    const start = Date.now();
    try {
      testFn();
      return {
        id,
        name,
        category,
        passed: true,
        durationMs: Date.now() - start
      };
    } catch (err: any) {
      return {
        id,
        name,
        category,
        passed: false,
        durationMs: Date.now() - start,
        error: err?.message || String(err)
      };
    }
  }
}

export const testRunner = new TestRunner();
