/**
 * Audit Logging Service for Max Fire Music v2.0
 * Records authentication events, role changes, song uploads/removals, and admin/moderator actions.
 */

export interface SecurityAuditLog {
  id: string;
  timestamp: string;
  actorUid: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  category: 'AUTH' | 'ROLE_CHANGE' | 'CONTENT_MODERATION' | 'ARTIST_UPLOAD' | 'SETTINGS' | 'SECURITY_EVENT';
  target: string;
  ipAddress?: string;
  details: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
}

class AuditLogService {
  private readonly STORAGE_KEY = 'maxfire_audit_logs_v2';
  private logs: SecurityAuditLog[] = [];

  constructor() {
    this.loadLogs();
  }

  private loadLogs(): void {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY);
      if (stored) {
        this.logs = JSON.parse(stored);
      } else {
        this.seedInitialLogs();
      }
    } catch {
      this.seedInitialLogs();
    }
  }

  private saveLogs(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.logs.slice(0, 500)));
    } catch {
      // Ignore storage errors
    }
  }

  private seedInitialLogs(): void {
    this.logs = [
      {
        id: 'log-001',
        timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
        actorUid: 'admin-1',
        actorEmail: 'admin@maxfiremusic.com',
        actorRole: 'Owner',
        action: 'PLATFORM_INITIALIZED',
        category: 'SETTINGS',
        target: 'System Settings',
        ipAddress: '192.168.1.1',
        details: 'Max Fire Music v2.0 Security Subsystem Online',
        severity: 'INFO'
      },
      {
        id: 'log-002',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        actorUid: 'artist-audius',
        actorEmail: 'artist@audius.co',
        actorRole: 'Verified Artist',
        action: 'CATALOG_SYNC',
        category: 'ARTIST_UPLOAD',
        target: 'Audius Portal',
        ipAddress: '10.0.0.12',
        details: 'Synchronized 24 trending tracks into local cache',
        severity: 'INFO'
      }
    ];
    this.saveLogs();
  }

  public logEvent(
    actorEmail: string,
    actorRole: string,
    action: string,
    category: SecurityAuditLog['category'],
    target: string,
    details: string,
    severity: SecurityAuditLog['severity'] = 'INFO',
    actorUid: string = 'user-current'
  ): SecurityAuditLog {
    const newLog: SecurityAuditLog = {
      id: `log-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      timestamp: new Date().toISOString(),
      actorUid,
      actorEmail: actorEmail || 'system@maxfiremusic.com',
      actorRole: actorRole || 'System',
      action,
      category,
      target,
      ipAddress: '127.0.0.1',
      details,
      severity
    };

    this.logs.unshift(newLog);
    this.saveLogs();
    return newLog;
  }

  public getLogs(limit: number = 100, categoryFilter?: string): SecurityAuditLog[] {
    let result = [...this.logs];
    if (categoryFilter && categoryFilter !== 'ALL') {
      result = result.filter(l => l.category === categoryFilter);
    }
    return result.slice(0, limit);
  }

  public clearLogs(): void {
    this.logs = [];
    this.saveLogs();
  }
}

export const auditLogService = new AuditLogService();
