import React, { useState, useEffect } from 'react';
import { ShieldCheck, Activity, Database, Server, AlertTriangle, Cpu, HardDrive, RefreshCw, Lock, Radio } from 'lucide-react';
import { sreMonitoringService, SystemHealthMetrics } from '../../services/sreMonitoringService';
import { auditLogService, SecurityAuditLog } from '../../services/auditLogService';
import { crashlyticsService, CrashReport } from '../../services/crashlyticsService';

export const SREMonitoringPage: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemHealthMetrics>(sreMonitoringService.getMetrics());
  const [logs, setLogs] = useState<SecurityAuditLog[]>(auditLogService.getLogs(10));
  const [crashes, setCrashes] = useState<CrashReport[]>(crashlyticsService.getReports(10));

  const refreshSreData = () => {
    setMetrics(sreMonitoringService.getMetrics());
    setLogs(auditLogService.getLogs(15));
    setCrashes(crashlyticsService.getReports(15));
  };

  useEffect(() => {
    const interval = setInterval(refreshSreData, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-900/80 border border-gray-800 p-6 rounded-3xl">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-2 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-xl">
              <Activity className="w-5 h-5" />
            </span>
            <h1 className="text-xl font-bold text-white">SRE Infrastructure & Security Health</h1>
          </div>
          <p className="text-xs text-gray-400">
            Real-time telemetry, Firebase security enforcement, latency benchmarks, and Crashlytics diagnostics.
          </p>
        </div>

        <button
          onClick={refreshSreData}
          className="px-4 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-medium rounded-xl border border-gray-700 transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4 text-orange-400" /> Refresh Telemetry
        </button>
      </div>

      {/* System Status Banner */}
      <div className={`p-5 rounded-2xl border flex items-center justify-between gap-4 ${
        metrics.status === 'HEALTHY'
          ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300'
          : metrics.status === 'DEGRADED'
          ? 'bg-amber-950/20 border-amber-500/30 text-amber-300'
          : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full animate-ping ${
            metrics.status === 'HEALTHY' ? 'bg-emerald-400' : 'bg-amber-400'
          }`} />
          <div>
            <span className="font-bold text-sm block">System Status: {metrics.status}</span>
            <span className="text-xs opacity-80">
              Streaming Success Rate: {metrics.streamingSuccessRate}% | Average API Latency: {metrics.apiLatencyMs}ms
            </span>
          </div>
        </div>

        <div className="text-right text-xs font-mono opacity-80 hidden sm:block">
          Uptime: {Math.floor(metrics.uptimeSeconds / 60)}m {metrics.uptimeSeconds % 60}s
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">Streaming Success</span>
            <Radio className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.streamingSuccessRate}%</p>
          <p className="text-[11px] text-gray-500 mt-1">{metrics.activeStreamCount} active stream sessions</p>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">Firestore Operations</span>
            <Database className="w-4 h-4 text-orange-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.firestoreReadsCount + metrics.firestoreWritesCount}</p>
          <p className="text-[11px] text-gray-500 mt-1">{metrics.firestoreReadsCount} reads | {metrics.firestoreWritesCount} writes</p>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">Rate Limit Protection</span>
            <Lock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.rateLimitTriggers24h}</p>
          <p className="text-[11px] text-gray-500 mt-1">Abuse requests blocked (24h)</p>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">Storage Metadata Usage</span>
            <HardDrive className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white">{metrics.storageUsageMb} MB</p>
          <p className="text-[11px] text-gray-500 mt-1">Firebase Cloud Storage quota: 5.0 GB</p>
        </div>
      </div>

      {/* Security Audit Trail & Crashlytics Split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Audit Logs */}
        <div className="bg-gray-900/80 border border-gray-800 p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> Security Audit Events
            </h3>
            <span className="text-xs text-gray-500 font-mono">{logs.length} events logged</span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {logs.map((log) => (
              <div key={log.id} className="p-3 bg-gray-950/60 border border-gray-800 rounded-xl text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-orange-400">{log.action}</span>
                  <span className="text-[10px] text-gray-500">{new Date(log.timestamp).toLocaleTimeString()}</span>
                </div>
                <p className="text-gray-300">{log.details}</p>
                <div className="flex items-center gap-3 text-[10px] text-gray-500 pt-1 border-t border-gray-900">
                  <span>Actor: {log.actorEmail}</span>
                  <span>Target: {log.target}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Crashlytics Exception Feed */}
        <div className="bg-gray-900/80 border border-gray-800 p-5 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" /> Crashlytics & Error Feed
            </h3>
            <span className="text-xs text-gray-500 font-mono">{crashes.length} exceptions</span>
          </div>

          <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
            {crashes.length === 0 ? (
              <p className="text-xs text-gray-500 italic text-center py-8">No non-fatal exceptions recorded.</p>
            ) : (
              crashes.map((crash) => (
                <div key={crash.id} className="p-3 bg-gray-950/60 border border-gray-800 rounded-xl text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-rose-400">{crash.message}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-rose-500/20 text-rose-300 font-mono">
                      {crash.severity}
                    </span>
                  </div>
                  <p className="text-gray-400 font-mono text-[11px] truncate">{crash.stack || 'No callstack recorded'}</p>
                  <div className="text-[10px] text-gray-500 pt-1 border-t border-gray-900 flex justify-between">
                    <span>App v{crash.appVersion}</span>
                    <span>{new Date(crash.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
