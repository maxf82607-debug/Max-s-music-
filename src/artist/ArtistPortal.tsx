import React, { useState, useEffect } from 'react';
import { ArtistTab, CreatorProfile, CreatorSong, CreatorAlbum, FanAnnouncement, CreatorNotification } from './types';
import { artistService } from './services/artistService';
import { ArtistSidebar } from './components/ArtistSidebar';
import { ArtistHeader } from './components/ArtistHeader';
import { ArtistDashboardHome } from './pages/ArtistDashboardHome';
import { ArtistUploadPage } from './pages/ArtistUploadPage';
import { ArtistAlbumsPage } from './pages/ArtistAlbumsPage';
import { ArtistAnalyticsPage } from './pages/ArtistAnalyticsPage';
import { ArtistFollowersPage } from './pages/ArtistFollowersPage';
import { ArtistAnnouncementsPage } from './pages/ArtistAnnouncementsPage';
import { ArtistVerificationPage } from './pages/ArtistVerificationPage';
import { ArtistSettingsPage } from './pages/ArtistSettingsPage';

interface ArtistPortalProps {
  onExitPortal: () => void;
}

export const ArtistPortal: React.FC<ArtistPortalProps> = ({ onExitPortal }) => {
  const [activeTab, setActiveTab] = useState<ArtistTab>('overview');

  const [profile, setProfile] = useState<CreatorProfile>(artistService.getProfile());
  const [songs, setSongs] = useState<CreatorSong[]>(artistService.getSongs());
  const [albums, setAlbums] = useState<CreatorAlbum[]>(artistService.getAlbums());
  const [announcements, setAnnouncements] = useState<FanAnnouncement[]>(artistService.getAnnouncements());
  const [notifications, setNotifications] = useState<CreatorNotification[]>(artistService.getNotifications());

  const refreshData = () => {
    setProfile(artistService.getProfile());
    setSongs(artistService.getSongs());
    setAlbums(artistService.getAlbums());
    setAnnouncements(artistService.getAnnouncements());
    setNotifications(artistService.getNotifications());
  };

  const handleAddSong = (newSong: Omit<CreatorSong, 'id' | 'playCount' | 'likesCount'>) => {
    artistService.addSong(newSong);
    refreshData();
  };

  const handleAddAlbum = (newAlbum: Omit<CreatorAlbum, 'id' | 'tracksCount'>) => {
    artistService.addAlbum(newAlbum);
    refreshData();
  };

  const handlePostAnnouncement = (title: string, content: string) => {
    artistService.postAnnouncement(title, content);
    refreshData();
  };

  const handleSubmitVerification = (docUrl: string) => {
    artistService.submitVerification(docUrl);
    refreshData();
  };

  const handleSaveProfile = (updates: Partial<CreatorProfile>) => {
    artistService.updateProfile(updates);
    refreshData();
  };

  const handleMarkNotifRead = (id: string) => {
    artistService.markNotificationRead(id);
    refreshData();
  };

  return (
    <div className="flex h-screen bg-[#030712] text-gray-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <ArtistSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        verificationStatus={profile.verificationStatus}
        onExitPortal={onExitPortal}
      />

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header Bar */}
        <ArtistHeader
          profile={profile}
          notifications={notifications}
          onMarkRead={handleMarkNotifRead}
          onQuickUpload={() => setActiveTab('upload')}
        />

        {/* View Content */}
        <main className="flex-1 overflow-y-auto bg-[#030712]">
          {activeTab === 'overview' && (
            <ArtistDashboardHome
              profile={profile}
              songs={songs}
              albums={albums}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'upload' && (
            <ArtistUploadPage
              albums={albums}
              onAddSong={handleAddSong}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'albums' && (
            <ArtistAlbumsPage
              albums={albums}
              songs={songs}
              onAddAlbum={handleAddAlbum}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'analytics' && (
            <ArtistAnalyticsPage
              profile={profile}
              songs={songs}
            />
          )}

          {activeTab === 'followers' && (
            <ArtistFollowersPage
              profile={profile}
            />
          )}

          {activeTab === 'announcements' && (
            <ArtistAnnouncementsPage
              announcements={announcements}
              onPostAnnouncement={handlePostAnnouncement}
            />
          )}

          {activeTab === 'verification' && (
            <ArtistVerificationPage
              profile={profile}
              onSubmitVerification={handleSubmitVerification}
            />
          )}

          {activeTab === 'settings' && (
            <ArtistSettingsPage
              profile={profile}
              onSaveProfile={handleSaveProfile}
            />
          )}
        </main>
      </div>
    </div>
  );
};
