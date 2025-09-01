import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const NotificationSettings = ({ notifications, onNotificationsUpdate }) => {
  const [localNotifications, setLocalNotifications] = useState(notifications);

  const handleToggle = (key) => {
    const updated = { ...localNotifications, [key]: !localNotifications[key] };
    setLocalNotifications(updated);
    onNotificationsUpdate(updated);
  };

  const notificationCategories = [
    {
      title: 'Email Notifications',
      icon: 'Mail',
      settings: [
        { key: 'newReleases', label: 'New Releases', description: 'Get notified about new movies and shows' },
        { key: 'recommendations', label: 'Recommendations', description: 'Personalized content suggestions' },
        { key: 'watchlistUpdates', label: 'Watchlist Updates', description: 'When items in your watchlist become available' },
        { key: 'accountUpdates', label: 'Account Updates', description: 'Important account and billing information' }
      ]
    },
    {
      title: 'Push Notifications',
      icon: 'Smartphone',
      settings: [
        { key: 'newEpisodes', label: 'New Episodes', description: 'When new episodes of your shows are available' },
        { key: 'downloadComplete', label: 'Download Complete', description: 'When your downloads finish' },
        { key: 'reminders', label: 'Reminders', description: 'Reminders for shows you want to watch' },
        { key: 'socialActivity', label: 'Social Activity', description: 'When friends share or recommend content' }
      ]
    },
    {
      title: 'Marketing Communications',
      icon: 'Megaphone',
      settings: [
        { key: 'promotions', label: 'Promotions & Offers', description: 'Special deals and promotional content' },
        { key: 'surveys', label: 'Surveys & Feedback', description: 'Requests for feedback and surveys' },
        { key: 'newsletter', label: 'Newsletter', description: 'Monthly newsletter with highlights and updates' },
        { key: 'partnerOffers', label: 'Partner Offers', description: 'Offers from Netflix partners and affiliates' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {notificationCategories.map((category) => (
        <div key={category.title} className="bg-surface rounded-lg p-6 border border-border">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <Icon name={category.icon} size={20} className="mr-2" />
            {category.title}
          </h3>
          <div className="space-y-4">
            {category.settings.map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-text-primary">{setting.label}</div>
                  <div className="text-sm text-text-secondary">{setting.description}</div>
                </div>
                <button
                  onClick={() => handleToggle(setting.key)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ml-4 ${
                    localNotifications[setting.key] ? 'bg-primary' : 'bg-border'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      localNotifications[setting.key] ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Notification Frequency */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Clock" size={20} className="mr-2" />
          Notification Frequency
        </h3>
        <div className="space-y-3">
          {['immediate', 'daily', 'weekly', 'monthly'].map((frequency) => (
            <button
              key={frequency}
              onClick={() => {
                const updated = { ...localNotifications, frequency };
                setLocalNotifications(updated);
                onNotificationsUpdate(updated);
              }}
              className={`w-full p-3 rounded-lg border text-left transition-all ${
                localNotifications.frequency === frequency
                  ? 'border-primary bg-primary/10 text-primary' :'border-border text-text-secondary hover:border-border-hover hover:text-text-primary'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-medium capitalize">{frequency}</span>
                {localNotifications.frequency === frequency && (
                  <Icon name="Check" size={16} className="text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Do Not Disturb */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Moon" size={20} className="mr-2" />
          Do Not Disturb
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Quiet Hours</div>
              <div className="text-sm text-text-secondary">Disable notifications during specified hours</div>
            </div>
            <button
              onClick={() => handleToggle('quietHours')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localNotifications.quietHours ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localNotifications.quietHours ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {localNotifications.quietHours && (
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">From</label>
                <input
                  type="time"
                  value={localNotifications.quietStart || '22:00'}
                  onChange={(e) => {
                    const updated = { ...localNotifications, quietStart: e.target.value };
                    setLocalNotifications(updated);
                    onNotificationsUpdate(updated);
                  }}
                  className="w-full bg-background border border-border rounded px-3 py-2 text-text-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1">To</label>
                <input
                  type="time"
                  value={localNotifications.quietEnd || '08:00'}
                  onChange={(e) => {
                    const updated = { ...localNotifications, quietEnd: e.target.value };
                    setLocalNotifications(updated);
                    onNotificationsUpdate(updated);
                  }}
                  className="w-full bg-background border border-border rounded px-3 py-2 text-text-primary"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;