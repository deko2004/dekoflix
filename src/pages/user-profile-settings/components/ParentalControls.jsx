import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ParentalControls = ({ controls, onControlsUpdate }) => {
  const [localControls, setLocalControls] = useState(controls);
  const [isSettingPin, setIsSettingPin] = useState(false);
  const [pinData, setPinData] = useState({ current: '', new: '', confirm: '' });

  const handleToggle = (key) => {
    const updated = { ...localControls, [key]: !localControls[key] };
    setLocalControls(updated);
    onControlsUpdate(updated);
  };

  const handleMaturityChange = (level) => {
    const updated = { ...localControls, maturityLevel: level };
    setLocalControls(updated);
    onControlsUpdate(updated);
  };

  const handlePinSave = () => {
    if (pinData.new === pinData.confirm && pinData.new.length === 4) {
      const updated = { ...localControls, hasPin: true };
      setLocalControls(updated);
      onControlsUpdate(updated);
      setIsSettingPin(false);
      setPinData({ current: '', new: '', confirm: '' });
    }
  };

  const maturityLevels = [
    { value: 'all', label: 'All Maturity Ratings', description: 'Show all content' },
    { value: 'teen', label: 'Teen and Below', description: 'Hide mature content' },
    { value: 'kids', label: 'Kids Only', description: 'Only show kids content' }
  ];

  return (
    <div className="space-y-6">
      {/* PIN Protection */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary flex items-center">
            <Icon name="Shield" size={20} className="mr-2" />
            PIN Protection
          </h3>
          <div className="flex items-center space-x-2">
            {localControls.hasPin && (
              <span className="text-sm text-accent flex items-center">
                <Icon name="Check" size={16} className="mr-1" />
                Active
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsSettingPin(true)}
              iconName={localControls.hasPin ? "Edit2" : "Plus"}
            >
              {localControls.hasPin ? 'Change PIN' : 'Set PIN'}
            </Button>
          </div>
        </div>
        
        {isSettingPin ? (
          <div className="space-y-4">
            {localControls.hasPin && (
              <Input
                type="password"
                placeholder="Current PIN"
                value={pinData.current}
                onChange={(e) => setPinData({ ...pinData, current: e.target.value })}
                maxLength={4}
                className="w-full"
              />
            )}
            <Input
              type="password"
              placeholder="New 4-digit PIN"
              value={pinData.new}
              onChange={(e) => setPinData({ ...pinData, new: e.target.value })}
              maxLength={4}
              className="w-full"
            />
            <Input
              type="password"
              placeholder="Confirm PIN"
              value={pinData.confirm}
              onChange={(e) => setPinData({ ...pinData, confirm: e.target.value })}
              maxLength={4}
              className="w-full"
            />
            <div className="flex space-x-2">
              <Button variant="primary" onClick={handlePinSave}>
                Save PIN
              </Button>
              <Button
                variant="ghost"
                onClick={() => {
                  setIsSettingPin(false);
                  setPinData({ current: '', new: '', confirm: '' });
                }}
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-text-secondary">
            {localControls.hasPin 
              ? 'PIN protection is enabled for mature content'
              : 'Set a PIN to restrict access to mature content'
            }
          </p>
        )}
      </div>

      {/* Maturity Level */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Users" size={20} className="mr-2" />
          Content Maturity Level
        </h3>
        <div className="space-y-3">
          {maturityLevels.map((level) => (
            <button
              key={level.value}
              onClick={() => handleMaturityChange(level.value)}
              className={`w-full p-4 rounded-lg border text-left transition-all ${
                localControls.maturityLevel === level.value
                  ? 'border-primary bg-primary/10' :'border-border hover:border-border-hover'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className={`font-medium ${
                    localControls.maturityLevel === level.value ? 'text-primary' : 'text-text-primary'
                  }`}>
                    {level.label}
                  </div>
                  <div className="text-sm text-text-secondary">{level.description}</div>
                </div>
                {localControls.maturityLevel === level.value && (
                  <Icon name="Check" size={20} className="text-primary" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Content Filters */}
      <div className="bg-surface rounded-lg p-6 border border-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
          <Icon name="Filter" size={20} className="mr-2" />
          Content Filters
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Block Explicit Content</div>
              <div className="text-sm text-text-secondary">Hide content with explicit language or themes</div>
            </div>
            <button
              onClick={() => handleToggle('blockExplicit')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localControls.blockExplicit ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localControls.blockExplicit ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Block Violence</div>
              <div className="text-sm text-text-secondary">Hide content with violent scenes</div>
            </div>
            <button
              onClick={() => handleToggle('blockViolence')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localControls.blockViolence ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localControls.blockViolence ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <div className="font-medium text-text-primary">Safe Search</div>
              <div className="text-sm text-text-secondary">Filter search results for family-friendly content</div>
            </div>
            <button
              onClick={() => handleToggle('safeSearch')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localControls.safeSearch ? 'bg-primary' : 'bg-border'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localControls.safeSearch ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentalControls;