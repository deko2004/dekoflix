import React from 'react';
import Icon from '../../../components/AppIcon';

const SettingsNavigation = ({ activeTab, onTabChange, isMobile }) => {
  const tabs = [
    { id: 'account', label: 'Account', icon: 'User' },
    { id: 'viewing', label: 'Viewing Preferences', icon: 'Eye' },
    { id: 'parental', label: 'Parental Controls', icon: 'Shield' },
    { id: 'subscription', label: 'Subscription', icon: 'CreditCard' },
    { id: 'privacy', label: 'Privacy & Security', icon: 'Lock' },
    { id: 'notifications', label: 'Notifications', icon: 'Bell' }
  ];

  if (isMobile) {
    return (
      <div className="mb-6">
        <div className="bg-surface rounded-lg border border-border overflow-hidden">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`w-full flex items-center justify-between p-4 text-left transition-colors ${
                activeTab === tab.id
                  ? 'bg-primary/10 text-primary border-l-4 border-primary' :'text-text-primary hover:bg-background/50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <Icon name={tab.icon} size={20} />
                <span className="font-medium">{tab.label}</span>
              </div>
              <Icon 
                name="ChevronRight" 
                size={16} 
                className={`transition-transform ${activeTab === tab.id ? 'rotate-90' : ''}`}
              />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="flex flex-wrap gap-2 bg-surface rounded-lg p-2 border border-border">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-primary text-primary-foreground shadow-sm'
                : 'text-text-secondary hover:text-text-primary hover:bg-background/50'
            }`}
          >
            <Icon name={tab.icon} size={16} />
            <span className="hidden lg:inline">{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SettingsNavigation;