import React from 'react';
import { ShieldCheck, Check, X, Shield, Lock } from 'lucide-react';
import { AdminRole } from '../types';

export const RolesPage: React.FC = () => {
  const roles: AdminRole[] = [
    'Owner',
    'Administrator',
    'Moderator',
    'Verified Artist',
    'Artist',
    'Premium User',
    'Standard User',
    'Guest'
  ];

  const permissionsMatrix = [
    { name: 'Access Admin Console', roles: ['Owner', 'Administrator', 'Moderator'] },
    { name: 'Manage Users & Roles', roles: ['Owner', 'Administrator'] },
    { name: 'Approve Verified Artists', roles: ['Owner', 'Administrator', 'Moderator'] },
    { name: 'Upload & Edit Catalog Songs', roles: ['Owner', 'Administrator', 'Moderator', 'Verified Artist', 'Artist'] },
    { name: 'DMCA Takedown Execution', roles: ['Owner', 'Administrator'] },
    { name: 'Publish Home Banner Ads', roles: ['Owner', 'Administrator'] },
    { name: 'Broadcast Push Notifications', roles: ['Owner', 'Administrator'] },
    { name: 'View Platform Growth Analytics', roles: ['Owner', 'Administrator', 'Moderator'] },
    { name: 'Download Offline Songs', roles: ['Owner', 'Administrator', 'Verified Artist', 'Artist', 'Premium User'] },
    { name: 'Stream Lossless Hi-Fi Audio', roles: ['Owner', 'Administrator', 'Premium User'] },
  ];

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[#00C2FF]" />
          <span>ROLE-BASED ACCESS CONTROL (RBAC) PERMISSIONS MATRIX</span>
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          System role definitions and enforceability rules across platform features and security tiers.
        </p>
      </div>

      {/* Permissions Matrix Table */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#001F54]/50 text-gray-400 font-semibold uppercase tracking-wider text-[11px] border-b border-[#001F54]">
              <tr>
                <th className="py-3.5 px-4 min-w-[200px]">Permission Capability</th>
                {roles.map((role) => (
                  <th key={role} className="py-3.5 px-3 text-center min-w-[100px]">
                    <span className="text-white font-bold">{role}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#001F54]">
              {permissionsMatrix.map((perm, idx) => (
                <tr key={idx} className="hover:bg-[#001F54]/20 transition-colors">
                  <td className="py-3.5 px-4 font-semibold text-white flex items-center gap-2">
                    <Lock className="w-3.5 h-3.5 text-[#00C2FF]" />
                    <span>{perm.name}</span>
                  </td>

                  {roles.map((role) => {
                    const hasPerm = perm.roles.includes(role);
                    return (
                      <td key={role} className="py-3.5 px-3 text-center">
                        {hasPerm ? (
                          <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-gray-800 text-gray-600 flex items-center justify-center mx-auto">
                            <X className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
