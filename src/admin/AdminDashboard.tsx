import React, { useState, useEffect } from 'react';
import { adminService } from './services/adminService';
import { AdminTab, AdminUser, AdminArtist, AdminSong, AdminReport, AdminBanner, NotificationCampaign, AuditLog, PlatformSettings } from './types';
import { AdminSidebar } from './components/AdminSidebar';
import { AdminHeader } from './components/AdminHeader';

import { DashboardHome } from './pages/DashboardHome';
import { UserManagementPage } from './pages/UserManagementPage';
import { ArtistManagementPage } from './pages/ArtistManagementPage';
import { MusicManagementPage } from './pages/MusicManagementPage';
import { ReportsPage } from './pages/ReportsPage';
import { BannersPage } from './pages/BannersPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SREMonitoringPage } from './pages/SREMonitoringPage';
import { TestRunnerPage } from './pages/TestRunnerPage';
import { SettingsPage } from './pages/SettingsPage';
import { RolesPage } from './pages/RolesPage';
import { ActivityLogsPage } from './pages/ActivityLogsPage';

interface AdminDashboardProps {
  onExitAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onExitAdmin }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [searchTerm, setSearchTerm] = useState('');

  // State
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [artists, setArtists] = useState<AdminArtist[]>([]);
  const [songs, setSongs] = useState<AdminSong[]>([]);
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [banners, setBanners] = useState<AdminBanner[]>([]);
  const [notifications, setNotifications] = useState<NotificationCampaign[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [settings, setSettings] = useState<PlatformSettings>(adminService.getSettings());

  const refreshData = () => {
    setUsers(adminService.getUsers());
    setArtists(adminService.getArtists());
    setSongs(adminService.getSongs());
    setReports(adminService.getReports());
    setBanners(adminService.getBanners());
    setNotifications(adminService.getNotifications());
    setLogs(adminService.getAuditLogs());
    setSettings(adminService.getSettings());
  };

  useEffect(() => {
    refreshData();
  }, []);

  // Handlers
  const handleUpdateUserStatus = (uid: string, status: 'active' | 'suspended') => {
    adminService.updateUserStatus(uid, status);
    refreshData();
  };

  const handleUpdateUserRole = (uid: string, role: any) => {
    adminService.updateUserRole(uid, role);
    refreshData();
  };

  const handleUpdateArtistStatus = (artistId: string, status: 'approved' | 'rejected' | 'suspended', verified = true) => {
    adminService.updateArtistStatus(artistId, status, verified);
    refreshData();
  };

  const handleToggleSongFeature = (songId: string) => {
    adminService.toggleSongFeature(songId);
    refreshData();
  };

  const handleUpdateSongLicense = (songId: string, licenseStatus: any) => {
    adminService.updateSongLicense(songId, licenseStatus);
    refreshData();
  };

  const handleDeleteSong = (songId: string) => {
    adminService.deleteSong(songId);
    refreshData();
  };

  const handleUpdateReportStatus = (reportId: string, status: any, notes?: string) => {
    adminService.updateReportStatus(reportId, status, notes);
    refreshData();
  };

  const handleToggleBanner = (id: string) => {
    adminService.toggleBanner(id);
    refreshData();
  };

  const handleAddBanner = (banner: Omit<AdminBanner, 'id' | 'clickCount'>) => {
    adminService.addBanner(banner);
    refreshData();
  };

  const handleSendNotification = (campaign: Omit<NotificationCampaign, 'id' | 'sentAt' | 'status' | 'deliveryCount'>) => {
    adminService.sendNotification(campaign);
    refreshData();
  };

  const handleSaveSettings = (newSettings: Partial<PlatformSettings>) => {
    adminService.updateSettings(newSettings);
    refreshData();
  };

  const pendingReportsCount = reports.filter(r => r.status === 'pending').length;
  const pendingArtistsCount = artists.filter(a => a.status === 'pending').length;

  return (
    <div className="flex min-h-screen bg-[#030712] text-gray-100 font-sans antialiased overflow-x-hidden">
      {/* Sidebar Navigation */}
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        pendingReportsCount={pendingReportsCount}
        pendingArtistsCount={pendingArtistsCount}
        onExitAdmin={onExitAdmin}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <AdminHeader
          settings={settings}
          onToggleMaintenance={() => handleSaveSettings({ maintenanceMode: !settings.maintenanceMode })}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto">
          {activeTab === 'overview' && (
            <DashboardHome
              users={users}
              artists={artists}
              songs={songs}
              reports={reports}
              logs={logs}
              onNavigate={(tab) => setActiveTab(tab)}
            />
          )}

          {activeTab === 'users' && (
            <UserManagementPage
              users={users}
              onUpdateStatus={handleUpdateUserStatus}
              onUpdateRole={handleUpdateUserRole}
            />
          )}

          {activeTab === 'artists' && (
            <ArtistManagementPage
              artists={artists}
              onUpdateStatus={handleUpdateArtistStatus}
            />
          )}

          {activeTab === 'music' && (
            <MusicManagementPage
              songs={songs}
              onToggleFeature={handleToggleSongFeature}
              onUpdateLicense={handleUpdateSongLicense}
              onDeleteSong={handleDeleteSong}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsPage
              reports={reports}
              onUpdateReportStatus={handleUpdateReportStatus}
            />
          )}

          {activeTab === 'banners' && (
            <BannersPage
              banners={banners}
              onToggleBanner={handleToggleBanner}
              onAddBanner={handleAddBanner}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationsPage
              notifications={notifications}
              onSendNotification={handleSendNotification}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsPage />
          )}

          {activeTab === 'sre' && (
            <SREMonitoringPage />
          )}

          {activeTab === 'tests' && (
            <TestRunnerPage />
          )}

          {activeTab === 'settings' && (
            <SettingsPage
              settings={settings}
              onSaveSettings={handleSaveSettings}
            />
          )}

          {activeTab === 'roles' && (
            <RolesPage />
          )}

          {activeTab === 'logs' && (
            <ActivityLogsPage logs={logs} />
          )}
        </main>
      </div>
    </div>
  );
};
