import React from 'react';
import { ShieldAlert, CheckCircle, XCircle, AlertTriangle, EyeOff, Check, RotateCcw } from 'lucide-react';
import { AdminReport } from '../types';

interface ReportsPageProps {
  reports: AdminReport[];
  onUpdateReportStatus: (reportId: string, status: 'pending' | 'reviewed' | 'resolved' | 'dismissed', notes?: string) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({
  reports,
  onUpdateReportStatus
}) => {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#E53935]" />
          <span>COPYRIGHT CLAIMS & DMCA MODERATION QUEUE</span>
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Review content abuse flags, infringement takedown requests, and track moderation actions.
        </p>
      </div>

      {/* Queue Grid */}
      <div className="grid grid-cols-1 gap-4">
        {reports.length === 0 ? (
          <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-12 text-center text-gray-400 space-y-2">
            <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
            <h3 className="text-base font-bold text-white">All Reports Cleared</h3>
            <p className="text-xs">No pending copyright or DMCA notices in queue.</p>
          </div>
        ) : (
          reports.map((report) => (
            <div
              key={report.reportId}
              className="bg-[#030712] border border-[#001F54] hover:border-[#E53935]/40 rounded-2xl p-5 space-y-3 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#001F54] pb-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                    report.status === 'pending'
                      ? 'bg-[#E53935]/20 text-[#E53935] border border-[#E53935]/30 animate-pulse'
                      : report.status === 'resolved'
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-gray-800 text-gray-400'
                  }`}>
                    {report.status}
                  </span>
                  <span className="font-bold text-white text-sm">{report.targetTitle}</span>
                  <span className="text-gray-500 text-xs">({report.targetType})</span>
                </div>

                <div className="text-[11px] font-mono text-gray-400">
                  Reported: {report.createdAt}
                </div>
              </div>

              <div className="bg-[#001F54]/30 p-3 rounded-xl border border-[#001F54] text-xs space-y-1">
                <div className="font-semibold text-gray-300">Infringement / Complaint Details:</div>
                <p className="text-gray-200">{report.reason}</p>
                <div className="text-[10px] text-[#00C2FF] font-mono">Claimant Contact: {report.reporterEmail}</div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  onClick={() => onUpdateReportStatus(report.reportId, 'resolved', 'Content taken down per DMCA workflow')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#E53935] hover:bg-[#B71C1C] text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Execute Takedown & Resolve</span>
                </button>

                <button
                  onClick={() => onUpdateReportStatus(report.reportId, 'dismissed', 'Claim rejected after investigation')}
                  className="px-3.5 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Dismiss Claim</span>
                </button>

                <button
                  onClick={() => onUpdateReportStatus(report.reportId, 'reviewed', 'Marked under active legal review')}
                  className="px-3.5 py-1.5 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Mark Under Review</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
