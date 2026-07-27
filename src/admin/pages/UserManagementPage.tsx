import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  ShieldCheck, 
  UserX, 
  UserCheck, 
  Key, 
  Globe, 
  Calendar,
  X
} from 'lucide-react';
import { AdminUser, AdminRole } from '../types';

interface UserManagementPageProps {
  users: AdminUser[];
  onUpdateStatus: (uid: string, status: 'active' | 'suspended') => void;
  onUpdateRole: (uid: string, role: AdminRole) => void;
}

export const UserManagementPage: React.FC<UserManagementPageProps> = ({
  users,
  onUpdateStatus,
  onUpdateRole
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  const rolesList: AdminRole[] = [
    'Owner',
    'Administrator',
    'Moderator',
    'Verified Artist',
    'Artist',
    'Premium User',
    'Standard User',
    'Guest'
  ];

  const filteredUsers = users.filter((u) => {
    const matchesSearch = 
      u.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.uid.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
            <Users className="w-5 h-5 text-[#00C2FF]" />
            <span>USER MANAGEMENT & RBAC</span>
          </h2>
          <p className="text-xs text-gray-400 mt-0.5">
            Manage user permissions, account statuses, subscription tiers, and role assignments.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search user email, name or UID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 bg-[#001F54]/30 border border-[#001F54] rounded-xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#00C2FF]"
            />
          </div>

          <div className="flex items-center gap-1.5 bg-[#001F54]/30 border border-[#001F54] px-3 py-1.5 rounded-xl text-xs">
            <Filter className="w-3.5 h-3.5 text-[#00C2FF]" />
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="bg-transparent text-white focus:outline-none"
            >
              <option value="all" className="bg-[#030712] text-white">All Roles</option>
              {rolesList.map((r) => (
                <option key={r} value={r} className="bg-[#030712] text-white">{r}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[#030712] border border-[#001F54] rounded-2xl overflow-hidden shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-[#001F54]/50 text-gray-400 font-semibold uppercase tracking-wider text-[11px] border-b border-[#001F54]">
              <tr>
                <th className="py-3.5 px-4">User</th>
                <th className="py-3.5 px-4">Role & Tier</th>
                <th className="py-3.5 px-4">Country</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Joined Date</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#001F54]">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500">
                    No matching users found.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((usr) => (
                  <tr key={usr.uid} className="hover:bg-[#001F54]/20 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0057B8] to-[#00C2FF] flex items-center justify-center font-bold text-white text-xs shrink-0">
                          {usr.displayName.substring(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="font-bold text-white hover:text-[#00C2FF] cursor-pointer" onClick={() => setSelectedUser(usr)}>
                            {usr.displayName}
                          </div>
                          <div className="text-[10px] text-gray-400 font-mono">{usr.email}</div>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <select
                        value={usr.role}
                        onChange={(e) => onUpdateRole(usr.uid, e.target.value as AdminRole)}
                        className="bg-[#001F54]/60 text-white border border-[#001F54] rounded-lg px-2 py-1 text-xs font-semibold focus:outline-none focus:border-[#00C2FF]"
                      >
                        {rolesList.map((r) => (
                          <option key={r} value={r} className="bg-[#030712] text-white">
                            {r}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="py-3.5 px-4 font-mono font-bold text-gray-300">
                      <span className="flex items-center gap-1">
                        <Globe className="w-3 h-3 text-[#00C2FF]" />
                        {usr.country}
                      </span>
                    </td>

                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                        usr.status === 'active' 
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                          : 'bg-[#E53935]/20 text-[#E53935] border border-[#E53935]/30'
                      }`}>
                        {usr.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 font-mono text-gray-400">
                      {usr.createdAt}
                    </td>

                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {usr.status === 'active' ? (
                          <button
                            onClick={() => onUpdateStatus(usr.uid, 'suspended')}
                            className="p-1.5 rounded-lg bg-[#E53935]/20 hover:bg-[#E53935] text-[#E53935] hover:text-white transition-colors"
                            title="Suspend Account"
                          >
                            <UserX className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            onClick={() => onUpdateStatus(usr.uid, 'active')}
                            className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 text-emerald-400 hover:text-white transition-colors"
                            title="Reactivate Account"
                          >
                            <UserCheck className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#030712] border border-[#001F54] rounded-2xl w-full max-w-md p-6 space-y-4 relative shadow-2xl">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0057B8] to-[#00C2FF] flex items-center justify-center font-bold text-white text-lg">
                {selectedUser.displayName.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{selectedUser.displayName}</h3>
                <p className="text-xs text-gray-400 font-mono">{selectedUser.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs bg-[#001F54]/30 p-3 rounded-xl border border-[#001F54]">
              <div>
                <div className="text-gray-400">UID</div>
                <div className="font-mono text-white text-[10px] truncate">{selectedUser.uid}</div>
              </div>
              <div>
                <div className="text-gray-400">Subscription</div>
                <div className="font-bold text-[#FFC107] uppercase">{selectedUser.subscription}</div>
              </div>
              <div>
                <div className="text-gray-400">Favorites</div>
                <div className="font-bold text-white">{selectedUser.favoritesCount} tracks</div>
              </div>
              <div>
                <div className="text-gray-400">Streams</div>
                <div className="font-bold text-[#00C2FF]">{selectedUser.streamsCount || 0} songs</div>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                onClick={() => {
                  alert(`Password reset link dispatched to ${selectedUser.email}`);
                  setSelectedUser(null);
                }}
                className="px-4 py-2 rounded-xl bg-[#001F54] hover:bg-[#0057B8] text-white text-xs font-semibold flex items-center gap-2"
              >
                <Key className="w-3.5 h-3.5" />
                <span>Send Password Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
