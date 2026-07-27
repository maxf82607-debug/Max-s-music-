import React, { useState } from 'react';
import { FileText, Search, Clock, Shield, Filter } from 'lucide-react';
import { AuditLog } from '../types';

interface ActivityLogsPageProps {
  logs: AuditLog[];
}

export const ActivityLogsPage: React.FC<ActivityLogsPageProps> = ({ logs }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredLogs = logs.filter((log) => 
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.actorEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.details.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#00C2FF]" />
            <span>ADMINISTRATIVE AUDIT LOG & SECURITY TRAIL</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Immutable log trail recording security policy updates, user suspensions, and catalog changes.
          </p>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search action, actor, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 pr-4 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#00C2FF]"
          />
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#001F54]/50 text-gray-400 font-semibold uppercase tracking-wider text-[11px] border-b border-[#001F54]">
              <tr>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Action Type</th>
                <th className="py-3.5 px-4">Actor Email</th>
                <th className="py-3.5 px-4">Target Entity</th>
                <th className="py-3.5 px-4">Details</th>
                <th className="py-3.5 px-4 text-right">IP Address</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#001F54]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500">
                    No matching audit log records found.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#001F54]/20 transition-colors font-mono">
                    <td className="py-3.5 px-4 text-gray-400 text-[11px]">
                      {log.timestamp}
                    </td>

                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded bg-[#00C2FF]/20 text-[#00C2FF] font-bold text-[10px]">
                        {log.action}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-white font-sans font-semibold">
                      {log.actorEmail}
                    </td>

                    <td className="py-3.5 px-4 text-gray-200 font-sans">
                      {log.target}
                    </td>

                    <td className="py-3.5 px-4 text-gray-400 font-sans text-[11px]">
                      {log.details}
                    </td>

                    <td className="py-3.5 px-4 text-right text-gray-500 text-[10px]">
                      {log.ipAddress}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
