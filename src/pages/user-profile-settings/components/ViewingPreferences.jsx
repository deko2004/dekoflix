import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const ViewingPreferences = ({ preferences, onPreferencesUpdate }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences);

  const handleToggle = (key) => {
    const updated = { ...localPreferences, [key]: !localPreferences[key] };
    setLocalPreferences(updated);
    onPreferencesUpdate(updated);
  };

  const handleLanguageChange = (language) => {
    const updated = { ...localPreferences, language };
    setLocalPreferences(updated);
    onPreferencesUpdate(updated);
  };

  const handleQualityChange = (quality) => {
    const updated = { ...localPreferences, videoQuality: quality };
    setLocalPreferences(updated);
    onPreferencesUpdate(updated);
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Spanish' },
    { code: 'fr', name: 'French' },
    { code: 'de', name: 'German' },
    { code: 'it', name: 'Italian' },
    { code: 'pt', name: 'Portuguese' }
  ];

  const qualityOptions = [
    { value: 'auto', label: 'Auto', description: 'Adjusts based on connection' },
    { value: 'low', label: 'Low', description: 'Uses less data' },
    { value: 'medium', label: 'Medium', description: 'Good quality' },
    { value: 'high', label: 'High', description: 'Best quality' },
    { value: '4k', label: '4K Ultra HD', description: 'Premium quality' }
  ];

  return (
    <div className="space-y-6">
      {/* Language Preferences */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Globe" size={20} className="mr-2" />
          Language Preferences
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`p-3 rounded-lg border transition-all ${
                localPreferences.language === lang.code
                  ? 'border-primary bg-primary/10 text-primary' :'border-border text-text-secondary hover:border-border-hover hover:text-text-primary'
              }`}
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>

      {/* Video Quality */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Monitor" size={20} className="mr-2" />
          Video Quality
        </h3>
        <div className="space-y-3">
          {qualityOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleQualityChange(option.value)}
              className={`w-full p-4 rounded-lg border text-left transition-all ${
                localPreferences.videoQuality === option.value
                  ? 'border-primary bg-primary/10' :'border-border hover:border-border-hover'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className={`font-medium ${
                    localPreferences.videoQuality === option.value ? 'text-primary' : 'text-text-primary'
                  }`}>
                    {option.label}
                  </div>
                  <div className="text-sm text-text-secondary">{option.description}</div>
                </div>
                {localPreferences.videoQuality === option.value && (
                  <Icon name="Check" size={20} className="text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Playback Settings */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Play" size={20} className="mr-2" />
          Playback Settings
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Autoplay Next Episode</div>
              <div className="text-sm text-text-secondary">Automatically play the next episode</div>
            </div>
            <button
              onClick={() => handleToggle('autoplayNext')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localPreferences.autoplayNext ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localPreferences.autoplayNext ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Autoplay Previews</div>
              <div className="text-sm text-text-secondary">Play previews while browsing</div>
            </div>
            <button
              onClick={() => handleToggle('autoplayPreviews')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localPreferences.autoplayPreviews ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localPreferences.autoplayPreviews ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Skip Intro</div>
              <div className="text-sm text-text-secondary">Automatically skip intro sequences</div>
            </div>
            <button
              onClick={() => handleToggle('skipIntro')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localPreferences.skipIntro ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localPreferences.skipIntro ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewingPreferences;