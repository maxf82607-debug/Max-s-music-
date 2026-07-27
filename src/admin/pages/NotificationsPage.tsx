import React, { useState } from 'react';
import { Bell, Send, CheckCircle2, Users, Radio, MessageSquare } from 'lucide-react';
import { NotificationCampaign } from '../types';

interface NotificationsPageProps {
  notifications: NotificationCampaign[];
  onSendNotification: (campaign: Omit<NotificationCampaign, 'id' | 'sentAt' | 'status' | 'deliveryCount'>) => void;
}

export const NotificationsPage: React.FC<NotificationsPageProps> = ({
  notifications,
  onSendNotification
}) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [targetAudience, setTargetAudience] = useState<'Everyone' | 'Premium Users' | 'Artists' | 'Administrators'>('Everyone');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !body) return;

    onSendNotification({
      title,
      body,
      targetAudience,
      status: 'sent'
    });

    setTitle('');
    setBody('');
  };

  return (
    <div className="space-y-6">
      {/* Title */}
      <div>
        <h2 className="text-xl font-black text-white uppercase tracking-wider font-sans flex items-center gap-2">
          <Bell className="w-5 h-5 text-[#00C2FF]" />
          <span>FIREBASE CLOUD MESSAGING (FCM) PUSH CAMPAIGNS</span>
        </h2>
        <p className="text-xs text-gray-400 mt-0.5">
          Send real-time mobile and web push notifications to segmented user groups.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Campaign Composer */}
        <form
          onSubmit={handleSend}
          className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4 shadow-lg lg:col-span-1"
        >
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <Send className="w-4 h-4 text-[#00C2FF]" />
            <span>Compose Push Broadcast</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-gray-400 mb-1 block font-semibold">Target Audience</label>
              <select
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#001F54]/40 border border-[#001F54] rounded-xl text-white focus:outline-none focus:border-[#00C2FF]"
              >
                <option value="Everyone" className="bg-[#030712]">Everyone (All Registered Listeners)</option>
                <option value="Premium Users" className="bg-[#030712]">Premium VIP Subscribers</option>
                <option value="Artists" className="bg-[#030712]">Verified Artists Only</option>
                <option value="Administrators" className="bg-[#030712]">Admin & Moderators</option>
              </select>
            </div>

            <div>
              <label className="text-gray-400 mb-1 block font-semibold">Notification Title</label>
              <input
                type="text"
                required
                placeholder="e.g. 🎉 New Burna Boy Single Out Now!"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-3 py-2 bg-[#001F54]/40 border border-[#001F54] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00C2FF]"
              />
            </div>

            <div>
              <label className="text-gray-400 mb-1 block font-semibold">Notification Body Message</label>
              <textarea
                required
                rows={3}
                placeholder="Tap to stream instantly in HD Audio."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full px-3 py-2 bg-[#001F54]/40 border border-[#001F54] rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#00C2FF]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#0057B8] to-[#00C2FF] hover:opacity-90 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Broadcast FCM Message</span>
          </button>
        </form>

        {/* Campaign History */}
        <div className="bg-[#030712] border border-[#001F54] rounded-2xl p-5 space-y-4 lg:col-span-2">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#FFC107]" />
            <span>Past Broadcast History & Delivery Stats</span>
          </h3>

          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className="bg-[#001F54]/30 border border-[#001F54] p-4 rounded-xl space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{notif.title}</span>
                  <span className="px-2 py-0.5 rounded bg-[#00C2FF]/20 text-[#00C2FF] font-mono text-[10px] uppercase font-bold">
                    {notif.targetAudience}
                  </span>
                </div>
                <p className="text-gray-300">{notif.body}</p>
                <div className="flex items-center justify-between text-[10px] text-gray-500 pt-1 border-t border-[#001F54] font-mono">
                  <span>Dispatched: {notif.sentAt}</span>
                  <span className="text-emerald-400 font-bold">Delivered: {notif.deliveryCount?.toLocaleString()} devices</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
